const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const comic = {
  alt: "Don't we have enough of these?",
  img: "https://imgs.xkcd.com/comics/barrel_cropped_(1).jpg",
};

async function runScript(fetchImplementation) {
  const image = { src: "", alt: "" };
  const main = { appendChild: jest.fn() };
  const document = {
    querySelector: () => main,
    createElement: () => image,
  };
  const console = { log: jest.fn(), error: jest.fn() };
  const script = fs.readFileSync(path.join(__dirname, "script.js"), "utf8");

  vm.runInNewContext(script, { document, fetch: fetchImplementation, console });
  await new Promise(setImmediate);

  return { image, main, console };
}

test("fetches and appends the latest comic image", async () => {
  const fetchImplementation = jest.fn().mockResolvedValue({
    ok: true,
    json: jest.fn().mockResolvedValue(comic),
  });
  const page = await runScript(fetchImplementation);

  expect(fetchImplementation).toHaveBeenCalledWith(
    "https://xkcd.now.sh/?comic=latest"
  );
  expect(page.main.appendChild).toHaveBeenCalledWith(page.image);
  expect(page.image.src).toBe(comic.img);
  expect(page.image.alt).toBe(comic.alt);
  expect(page.console.log).toHaveBeenCalledWith(comic);
});

test("logs an error if fetching the comic fails", async () => {
  const fetchImplementation = jest
    .fn()
    .mockRejectedValue(new Error("network unavailable"));
  const page = await runScript(fetchImplementation);

  expect(page.console.error).toHaveBeenCalled();
  expect(page.main.appendChild).not.toHaveBeenCalled();
});
