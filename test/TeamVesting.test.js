const { expect } = require("chai");
const { ethers } = require("hardhat");
const { time } = require("@nomicfoundation/hardhat-network-helpers");

describe("TeamVesting", function () {
  let owner, beneficiary, other;
  let dluz, vesting;
  const DAY = 24 * 60 * 60;
  const CLIFF = 10 * DAY;
  const DURATION = 100 * DAY;
  const TOTAL = ethers.parseEther("1000");

  beforeEach(async function () {
    [owner, beneficiary, other] = await ethers.getSigners();

    dluz = await (await ethers.getContractFactory("DLuzToken")).deploy(owner.address);
    await dluz.waitForDeployment();

    vesting = await (await ethers.getContractFactory("TeamVesting")).deploy(dluz.target);
    await vesting.waitForDeployment();
  });

  // Cria o schedule padrao e devolve o startTime (em segundos).
  async function createVesting() {
    await dluz.approve(vesting.target, TOTAL);
    await expect(
      vesting.createVesting(beneficiary.address, TOTAL, CLIFF, DURATION)
    )
      .to.emit(vesting, "VestingCreated")
      .withArgs(beneficiary.address, TOTAL, CLIFF, DURATION);
    const schedule = await vesting.schedules(beneficiary.address);
    return Number(schedule.startTime);
  }

  it("createVesting funds the contract and claimable is 0 before the cliff", async function () {
    const ownerBefore = await dluz.balanceOf(owner.address);
    const start = await createVesting();

    expect(await dluz.balanceOf(vesting.target)).to.equal(TOTAL);
    expect(await dluz.balanceOf(owner.address)).to.equal(ownerBefore - TOTAL);

    const schedule = await vesting.schedules(beneficiary.address);
    expect(schedule.totalAmount).to.equal(TOTAL);
    expect(schedule.claimed).to.equal(0);
    expect(schedule.cliffDuration).to.equal(CLIFF);
    expect(schedule.vestingDuration).to.equal(DURATION);
    expect(schedule.revoked).to.equal(false);

    expect(await vesting.claimable(beneficiary.address)).to.equal(0);
    await time.increaseTo(start + CLIFF - 2);
    expect(await vesting.claimable(beneficiary.address)).to.equal(0);
    await expect(vesting.connect(beneficiary).claim()).to.be.revertedWith(
      "Nothing to claim"
    );
  });

  it("vests linearly after the cliff until the full amount", async function () {
    const start = await createVesting();

    // No cliff ja vestiu 10/100 do total (a curva comeca no start).
    await time.increaseTo(start + CLIFF);
    expect(await vesting.claimable(beneficiary.address)).to.equal(
      ethers.parseEther("100")
    );

    await time.increaseTo(start + 50 * DAY);
    expect(await vesting.claimable(beneficiary.address)).to.equal(
      ethers.parseEther("500")
    );

    await time.increaseTo(start + DURATION);
    expect(await vesting.claimable(beneficiary.address)).to.equal(TOTAL);

    await time.increaseTo(start + DURATION + 30 * DAY);
    expect(await vesting.claimable(beneficiary.address)).to.equal(TOTAL);
  });

  it("claim pays the vested amount to the beneficiary", async function () {
    const start = await createVesting();

    await time.setNextBlockTimestamp(start + 50 * DAY);
    await expect(vesting.connect(beneficiary).claim())
      .to.emit(vesting, "TokensClaimed")
      .withArgs(beneficiary.address, ethers.parseEther("500"));

    expect(await dluz.balanceOf(beneficiary.address)).to.equal(
      ethers.parseEther("500")
    );
    expect(await dluz.balanceOf(vesting.target)).to.equal(
      ethers.parseEther("500")
    );
    const schedule = await vesting.schedules(beneficiary.address);
    expect(schedule.claimed).to.equal(ethers.parseEther("500"));
    // Nada mais a claimar neste instante.
    expect(await vesting.claimable(beneficiary.address)).to.equal(0);
  });

  it("revoke after partial vesting pays pending to beneficiary and unvested to owner", async function () {
    const start = await createVesting();
    const ownerBefore = await dluz.balanceOf(owner.address);

    // Regressao do bug corrigido no PR #1: o revoke calculava o pending
    // depois de marcar revoked, pagando 0 ao beneficiary.
    await time.setNextBlockTimestamp(start + 50 * DAY);
    await expect(vesting.revoke(beneficiary.address))
      .to.emit(vesting, "VestingRevoked")
      .withArgs(beneficiary.address, ethers.parseEther("500"));

    expect(await dluz.balanceOf(beneficiary.address)).to.equal(
      ethers.parseEther("500")
    );
    expect(await dluz.balanceOf(owner.address)).to.equal(
      ownerBefore + ethers.parseEther("500")
    );
    expect(await dluz.balanceOf(vesting.target)).to.equal(0);

    const schedule = await vesting.schedules(beneficiary.address);
    expect(schedule.revoked).to.equal(true);
    expect(schedule.claimed).to.equal(ethers.parseEther("500"));
    expect(await vesting.claimable(beneficiary.address)).to.equal(0);
    await expect(vesting.connect(beneficiary).claim()).to.be.revertedWith(
      "Nothing to claim"
    );
  });

  it("revoke after a partial claim pays only the remaining pending", async function () {
    const start = await createVesting();
    const ownerBefore = await dluz.balanceOf(owner.address);

    await time.setNextBlockTimestamp(start + 25 * DAY);
    await vesting.connect(beneficiary).claim();
    expect(await dluz.balanceOf(beneficiary.address)).to.equal(
      ethers.parseEther("250")
    );

    await time.setNextBlockTimestamp(start + 50 * DAY);
    await vesting.revoke(beneficiary.address);

    // 250 ja claimados + 250 pendentes; 500 nao vestidos voltam ao owner.
    expect(await dluz.balanceOf(beneficiary.address)).to.equal(
      ethers.parseEther("500")
    );
    expect(await dluz.balanceOf(owner.address)).to.equal(
      ownerBefore + ethers.parseEther("500")
    );
    expect(await dluz.balanceOf(vesting.target)).to.equal(0);
  });

  it("revoke before the cliff returns everything to the owner", async function () {
    await createVesting();
    const ownerBefore = await dluz.balanceOf(owner.address);

    await expect(vesting.revoke(beneficiary.address))
      .to.emit(vesting, "VestingRevoked")
      .withArgs(beneficiary.address, TOTAL);

    expect(await dluz.balanceOf(beneficiary.address)).to.equal(0);
    expect(await dluz.balanceOf(owner.address)).to.equal(ownerBefore + TOTAL);
    expect(await dluz.balanceOf(vesting.target)).to.equal(0);

    const schedule = await vesting.schedules(beneficiary.address);
    expect(schedule.revoked).to.equal(true);
    expect(await vesting.claimable(beneficiary.address)).to.equal(0);
  });

  it("only the owner can create or revoke vesting", async function () {
    await dluz.transfer(other.address, TOTAL);
    await dluz.connect(other).approve(vesting.target, TOTAL);
    await expect(
      vesting.connect(other).createVesting(beneficiary.address, TOTAL, CLIFF, DURATION)
    ).to.be.revertedWithCustomError(vesting, "OwnableUnauthorizedAccount");

    await createVesting();
    await expect(
      vesting.connect(other).revoke(beneficiary.address)
    ).to.be.revertedWithCustomError(vesting, "OwnableUnauthorizedAccount");
  });
});
