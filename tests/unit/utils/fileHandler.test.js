const { readJSON, writeJSON } = require("../../../src/utils/fileHandler");

describe("File Handler", () => {
    test("Write and read JSON file", async () => {
        const testData = [{ name: "Test" }];

        await writeJSON("test.json", testData);
        const data = await readJSON("test.json");

        expect(data[0].name).toBe("Test");
    });
});