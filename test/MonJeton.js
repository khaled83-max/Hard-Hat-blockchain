import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.create();

describe("MonJeton", function () {
  it("attribue l'offre initiale au deployeur", async function () {
    const [alice] = await ethers.getSigners();
    const token = await ethers.deployContract("MonJeton", [1000]);
    expect(await token.name()).to.equal("TekUp Token");
    expect(await token.symbol()).to.equal("TKP");
    expect(await token.totalSupply()).to.equal(ethers.parseEther("1000"));
    expect(await token.balanceOf(alice.address)).to.equal(ethers.parseEther("1000"));
  });

  it("permet de transferer des jetons", async function () {
    const [alice, bob] = await ethers.getSigners();
    const token = await ethers.deployContract("MonJeton", [1000]);
    await token.transfer(bob.address, ethers.parseEther("100"));
    expect(await token.balanceOf(bob.address)).to.equal(ethers.parseEther("100"));
    expect(await token.balanceOf(alice.address)).to.equal(ethers.parseEther("900"));
  });

  it("refuse un transfert superieur au solde", async function () {
    const [, bob] = await ethers.getSigners();
    const token = await ethers.deployContract("MonJeton", [1000]);
    await expect(
      token.connect(bob).transfer(token.target, 1n)
    ).to.be.revert(ethers);
  });

  it("permet approve et allowance", async function () {
    const [alice, bob] = await ethers.getSigners();
    const token = await ethers.deployContract("MonJeton", [1000]);
    await token.approve(bob.address, ethers.parseEther("50"));
    expect(await token.allowance(alice.address, bob.address)).to.equal(ethers.parseEther("50"));
  });

  it("permet transferFrom apres approve", async function () {
    const [alice, bob] = await ethers.getSigners();
    const token = await ethers.deployContract("MonJeton", [1000]);
    await token.approve(bob.address, ethers.parseEther("50"));
    await token.connect(bob).transferFrom(alice.address, bob.address, ethers.parseEther("50"));
    expect(await token.balanceOf(bob.address)).to.equal(ethers.parseEther("50"));
  });
});