const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("CarbonBridge", function () {
  let owner, alice, bob;
  let dcarbon, bct, otherToken, bridge;
  const AMOUNT = ethers.parseEther("100");

  beforeEach(async function () {
    [owner, alice, bob] = await ethers.getSigners();

    dcarbon = await (await ethers.getContractFactory("DCarbonToken")).deploy();
    await dcarbon.waitForDeployment();

    bct = await (await ethers.getContractFactory("MockBCT")).deploy();
    await bct.waitForDeployment();

    otherToken = await (await ethers.getContractFactory("MockBCT")).deploy();
    await otherToken.waitForDeployment();

    bridge = await (await ethers.getContractFactory("CarbonBridge")).deploy(
      dcarbon.target,
      owner.address
    );
    await bridge.waitForDeployment();

    // A bridge precisa mintar/burnar dCARBON em nome dos usuarios.
    await dcarbon.grantRole(await dcarbon.MINTER_ROLE(), bridge.target);
    await bridge.addToken(bct.target);

    await bct.transfer(alice.address, ethers.parseEther("1000"));
    await otherToken.transfer(alice.address, AMOUNT);
  });

  async function depositAsAlice(amount) {
    await bct.connect(alice).approve(bridge.target, amount);
    return bridge.connect(alice).deposit(bct.target, amount);
  }

  it("deposit mints dCARBON 1:1 and updates totalBacked", async function () {
    const aliceBctBefore = await bct.balanceOf(alice.address);

    await expect(await depositAsAlice(AMOUNT))
      .to.emit(bridge, "Deposit")
      .withArgs(alice.address, bct.target, AMOUNT);

    expect(await dcarbon.balanceOf(alice.address)).to.equal(AMOUNT);
    expect(await bct.balanceOf(alice.address)).to.equal(aliceBctBefore - AMOUNT);
    expect(await bct.balanceOf(bridge.target)).to.equal(AMOUNT);
    expect(await bridge.getBackingBalance(bct.target)).to.equal(AMOUNT);
    expect(await bridge.totalBacked()).to.equal(AMOUNT);
    expect(await bridge.totalDeposited(bct.target)).to.equal(AMOUNT);
    expect(await bridge.userDeposits(alice.address, bct.target)).to.equal(AMOUNT);
  });

  it("deposit rejects a token that is not accepted", async function () {
    await otherToken.connect(alice).approve(bridge.target, AMOUNT);
    await expect(
      bridge.connect(alice).deposit(otherToken.target, AMOUNT)
    ).to.be.revertedWithCustomError(bridge, "TokenNotAccepted");
    expect(await dcarbon.balanceOf(alice.address)).to.equal(0);
    expect(await bridge.totalBacked()).to.equal(0);
  });

  it("deposit rejects zero amount", async function () {
    await expect(
      bridge.connect(alice).deposit(bct.target, 0)
    ).to.be.revertedWithCustomError(bridge, "ZeroAmount");
  });

  it("deposit rejects while paused, and works again after unpausing", async function () {
    await bridge.setPaused(true);
    expect(await bridge.paused()).to.equal(true);
    await bct.connect(alice).approve(bridge.target, AMOUNT);
    await expect(
      bridge.connect(alice).deposit(bct.target, AMOUNT)
    ).to.be.revertedWithCustomError(bridge, "BridgePaused");

    await bridge.setPaused(false);
    await bridge.connect(alice).deposit(bct.target, AMOUNT);
    expect(await dcarbon.balanceOf(alice.address)).to.equal(AMOUNT);
  });

  it("withdraw by a non-depositor holder burns dCARBON and returns backing", async function () {
    await depositAsAlice(AMOUNT);
    // Bob nunca depositou: ele apenas recebeu dCARBON de outra holder.
    const bobAmount = ethers.parseEther("40");
    await dcarbon.connect(alice).transfer(bob.address, bobAmount);
    expect(await bridge.userDeposits(bob.address, bct.target)).to.equal(0);
    expect(await bct.balanceOf(bob.address)).to.equal(0);

    await dcarbon.connect(bob).approve(bridge.target, bobAmount);
    await expect(bridge.connect(bob).withdraw(bct.target, bobAmount))
      .to.emit(bridge, "Withdraw")
      .withArgs(bob.address, bct.target, bobAmount);

    expect(await dcarbon.balanceOf(bob.address)).to.equal(0);
    expect(await bct.balanceOf(bob.address)).to.equal(bobAmount);
    expect(await dcarbon.balanceOf(alice.address)).to.equal(AMOUNT - bobAmount);
    expect(await bct.balanceOf(bridge.target)).to.equal(AMOUNT - bobAmount);
    expect(await bridge.totalBacked()).to.equal(AMOUNT - bobAmount);
  });

  it("withdraw rejects zero amount and unaccepted token", async function () {
    await depositAsAlice(AMOUNT);
    await expect(
      bridge.connect(alice).withdraw(bct.target, 0)
    ).to.be.revertedWithCustomError(bridge, "ZeroAmount");
    await expect(
      bridge.connect(alice).withdraw(otherToken.target, AMOUNT)
    ).to.be.revertedWithCustomError(bridge, "TokenNotAccepted");
  });

  it("retire burns dCARBON, keeps backing locked and totalBacked unchanged", async function () {
    await depositAsAlice(AMOUNT);
    const retireAmount = ethers.parseEther("30");
    await dcarbon.connect(alice).approve(bridge.target, retireAmount);

    await expect(bridge.connect(alice).retire(retireAmount, "offset 2026"))
      .to.emit(bridge, "Retire")
      .withArgs(alice.address, retireAmount, "offset 2026");

    expect(await dcarbon.balanceOf(alice.address)).to.equal(AMOUNT - retireAmount);
    // O lastro aposentado fica travado na bridge e continua contando
    // em totalBacked (regressao: retire nao pode decrementar totalBacked).
    expect(await bct.balanceOf(bridge.target)).to.equal(AMOUNT);
    expect(await bridge.getBackingBalance(bct.target)).to.equal(AMOUNT);
    expect(await bridge.totalBacked()).to.equal(AMOUNT);
  });

  it("withdraw of the remaining balance still works after a retire (no underflow)", async function () {
    await depositAsAlice(AMOUNT);
    const retireAmount = ethers.parseEther("30");
    const remaining = AMOUNT - retireAmount;
    await dcarbon.connect(alice).approve(bridge.target, retireAmount);
    await bridge.connect(alice).retire(retireAmount, "offset 2026");

    await dcarbon.connect(alice).approve(bridge.target, remaining);
    await bridge.connect(alice).withdraw(bct.target, remaining);

    expect(await dcarbon.balanceOf(alice.address)).to.equal(0);
    expect(await bct.balanceOf(alice.address)).to.equal(
      ethers.parseEther("1000") - retireAmount
    );
    // Sobram apenas os 30 aposentados, travados na bridge.
    expect(await bct.balanceOf(bridge.target)).to.equal(retireAmount);
    expect(await bridge.totalBacked()).to.equal(retireAmount);
  });

  it("addToken is restricted to MANAGER_ROLE", async function () {
    const managerRole = await bridge.MANAGER_ROLE();
    await expect(bridge.connect(alice).addToken(otherToken.target))
      .to.be.revertedWithCustomError(bridge, "AccessControlUnauthorizedAccount")
      .withArgs(alice.address, managerRole);
    expect(await bridge.acceptedTokens(otherToken.target)).to.equal(false);

    await expect(bridge.addToken(otherToken.target))
      .to.emit(bridge, "TokenAdded")
      .withArgs(otherToken.target);
    expect(await bridge.acceptedTokens(otherToken.target)).to.equal(true);
  });

  it("removeToken is restricted to MANAGER_ROLE and blocks new deposits", async function () {
    const managerRole = await bridge.MANAGER_ROLE();
    await expect(bridge.connect(alice).removeToken(bct.target))
      .to.be.revertedWithCustomError(bridge, "AccessControlUnauthorizedAccount")
      .withArgs(alice.address, managerRole);
    expect(await bridge.acceptedTokens(bct.target)).to.equal(true);

    await expect(bridge.removeToken(bct.target))
      .to.emit(bridge, "TokenRemoved")
      .withArgs(bct.target);
    expect(await bridge.acceptedTokens(bct.target)).to.equal(false);

    await bct.connect(alice).approve(bridge.target, AMOUNT);
    await expect(
      bridge.connect(alice).deposit(bct.target, AMOUNT)
    ).to.be.revertedWithCustomError(bridge, "TokenNotAccepted");
  });

  it("setPaused is restricted to MANAGER_ROLE", async function () {
    const managerRole = await bridge.MANAGER_ROLE();
    await expect(bridge.connect(alice).setPaused(true))
      .to.be.revertedWithCustomError(bridge, "AccessControlUnauthorizedAccount")
      .withArgs(alice.address, managerRole);
    expect(await bridge.paused()).to.equal(false);
  });
});
