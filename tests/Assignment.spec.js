const { test, expect } = require("@playwright/test");

// Configuration
const CONFIG = {
  url: "https://www.swifttranslator.com/",
  timeouts: {
    pageLoad: 2000,
    afterClear: 1000,
    translation: 3000,
    betweenTests: 2000,
  },
  selectors: {
    inputField: "Input Your Singlish Text Here.",
    outputContainer:
      "div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap",
  },
};

// Test Data - Completely New Test Cases
const TEST_DATA = {
  positive: [
    {
      tcId: "Pos_Fun_001",
      name: "Convert a simple daily activity sentence",
      input: "Mama pansal yanavaa.",
      expected: "මම පන්සල් යනවා.",
      category: "Meaning is correctly preserved",
      grammar: "Simple sentence",
      length: "S",
    },
    {
      tcId: "Pos_Fun_002",
      name: "Convert a compound sentence with casue",
      input: "Mama gedhara yanakota ammaa bath uyamin sitiyaa",
      expected: "මම ගෙදර යනකොට අම්මා බත් උයමින් සිටියා",
      category: " Cause-related sentence is correctly converted",
      grammar: "Daily language usage",
      length: "S",
    },
    {
      tcId: "Pos_Fun_003",
      name: "Convert  interrogative sentence",
      input: "Oyaa kavadhdha gedhara ennee?.",
      expected: "ඔයා කවද්ද ගෙදර එන්නේ?.",
      category: " Question meaning is preserved",
      grammar: "Daily language usage",
      length: "S",
    },
    {
      tcId: "Pos_Fun_004",
      name: "Convert polite request sentence",
      input: "karunaakara eka obanna",
      expected: "කරුනාකර එක ඔබන්න",
      category: "Daily language usage",
      grammar: "Negation (negative form)",
      length: "S",
    },
    {
      tcId: "Pos_Fun_005",
      name: "Convert compound sentence",
      input: "Ammaa bath ivvaa",
      expected: "අම්මා බත් ඉව්වා",
      category: "Daily language usage",
      grammar: "Compound sentence",
      length: "M",
    },
    {
      tcId: "Pos_Fun_006",
      name: "Convert complex cause-effect sentence",
      input: "Oyaa kavadhdha gedhara enne?",
      expected: "ඔයා කවද්ද ගෙදර එන්නෙ?",
      category: "Daily language usage",
      grammar: "Complex sentence",
      length: "M",
    },
    {
      tcId: "Pos_Fun_007",
      name: "Convert future tense sentence",
      input: "vahaama mata eka dhenna",
      expected: "වහාම මට එක දෙන්න",
      category: "Daily language usage",
      grammar: "Future tense",
      length: "S",
    },
    {
      tcId: "Pos_Fun_008",
      name: "Convert mixed Singlish and English sentence",
      input: "Api heta paasal yanavaa",
      expected: "අපි හෙට පාසල් යනවා",
      category: "Mixed Singlish + English",
      grammar: "Imperative (command)",
      length: "M",
    },
    {
      tcId: "Pos_Fun_009",
      name: "Convert sentence with numbers",
      input: "Api naethuva paaludha",
      expected: "අපි නැතුව පාලුද",
      category: "Punctuation / numbers",
      grammar: "Simple sentence",
      length: "M",
    },
    {
      tcId: "Pos_Fun_010",
      name: "Convert long paragraph",
      input:"Suba raathriyak!",
      expected:"සුබ රාත්‍රියක්!",
      category: "Mixed Singlish + English",
      grammar: "Compound sentence",
      length: "M",
    },
    {
      tcId: "Pos_Fun_011",
      name: "Pronoun variation (you)",
      input: "naehae mata mathaka naehae.",
      expected: "නැහැ මට මතක නැහැ.",
      category: "Daily language usage",
      grammar: "Pronoun variation (you/we/they)",
      length: "S",
    },
    {
      tcId: "Pos_Fun_012",
      name: "Plural pronoun usage (we)",
      input: "karuNaakaralaa poddak ehaata venna",
      expected: "කරුණාකරලා පොඩ්ඩක් එහාට වෙන්න",
      category: "Daily language usage",
      grammar: "Plural form",
      length: "S",
    },
    {
      tcId: "Pos_Fun_013",
      name: "Interrogative question with tense",
      input: "oyi ehaata palayan",
      expected: "ඔයි එහාට පලයන්",
      category: "Greeting / request / response",
      grammar: "Interrogative (question)",
      length: "S",
    },
    {
      tcId: "Pos_Fun_014",
      name: "Imperative command with object",
      input: "mata thibahayi",
      expected: "මට තිබහයි",
      category: "Daily language usage",
      grammar: "Imperative (command)",
      length: "S",
    },
    {
      tcId: "Pos_Fun_015",
      name: "Greeting transliteration",
      input: "mee vathura vidhuruva bonna",
      expected: "මේ වතුර විදුරුව බොන්න",
      category: "Greeting / request / response",
      grammar: "Simple sentence",
      length: "S",
    },
    {
      tcId: "Pos_Fun_016",
      name: "Polite request form",
      input: "mama eyaava dhannee naehae",
      expected: "මම එයාව දන්නේ නැහැ",
      category: "Greeting / request / response",
      grammar: "Interrogative (question)",
      length: "M",
    },
    {
      tcId: "Pos_Fun_017",
      name: "Sentence with English place name",
      input: "mama raeeta kanna gedhara yanavaa",
      expected: "මම රෑට කන්න ගෙදර යනවා",
      category: "Names / places / common English words",
      grammar: "Interrogative (question)",
      length: "M",
    },
    {
      tcId: "Pos_Fun_018",
      name: "Joined word variation (missing spaces)",
      input: "mee oraloosuva RS5500 k venavaa",
      expected: "මේ ඔරලෝසුව RS5500 ක් වෙනවා",
      category: "Formatting (spaces / line breaks / paragraph)",
      grammar: "Simple sentence",
      length: "S",
    },
    {
      tcId: "Pos_Fun_019",
      name: "Repeated words for emphasis",
      input: "ela kiri machan!.",
      expected: "එල කිරි මචන්!.",
      category: "Word combination / phrase pattern",
      grammar: "Simple sentence",
      length: "S",
    },
    {
      tcId: "Pos_Fun_020",
      name: "Past tense sentence conversion",
      input: "udhea 7.30ta Bus eka enavaa",
      expected: "උදේ 7.30ට Bus එක එනවා",
      category: "Daily language usage",
      grammar: "Past tense",
      length: "S",
    },
    {
      tcId: "Pos_Fun_021",
      name: "Negation pattern sentence",
      input: "karuNaakaralaa mata podi udhavvak karanna puLuvandha?",
      expected: "කරුණාකරලා මට පොඩි උදව්වක් කරන්න පුළුවන්ද?",
      category: "Daily language usage",
      grammar: "Negation (negative form)",
      length: "S",
    },
    {
      tcId: "Pos_Fun_022",
      name: "Sentence with abbreviation",
      input: "wow oyage jivithaya hodhayi!",
      expected: "wow ඔයගෙ ජිවිතය හොදයි!",
      category: "Names / places / common English words",
      grammar: "Imperative (command)",
      length: "S",
    },
    {
      tcId: "Pos_Fun_023",
      name: "Currency and numbers handling",
      input: "oyaata kohomadha?",
      expected: "ඔයාට කොහොමද?",
      category: "Punctuation / numbers",
      grammar: "Simple sentence",
      length: "S",
    },
  ],

  negative: [
    {
      tcId: "Neg_Fun_001",
      name: "Incorrect Singlish spelling causes wrong output",
      input: "matabadagini",
      expected: "මට බඩගිනි",
      category: "Typographical error handling",
      grammar: "Simple sentence",
      length: "S"
    },
    {
      tcId: "Neg_Fun_002",
      name: "Unsupported character inside sentence",
      input: "mama oyaata eyaage nama passee kiyannam. I can't remember his name.",
      expected: "මම ඔයාට එයාගෙ නම පස්සේ කියන්නම්. I can't remember his name.",
      category: "Punctuation / numbers",
      grammar: "Simple sentence",
      length: "S"
    },
    {
      tcId: "Neg_Fun_003",
      name: "Mixed Sinhala letters inside Singlish input",
      input: "hari hari, I will do it. ",
      expected: "හරි හරි, I will do it. ",
      category: "Mixed Singlish + English",
      grammar: "Simple sentence",
      length: "S"
    },
    {
      tcId: "Neg_Fun_004",
      name: "Incorrect spacing breaks conversion",
      input: "meekaemaekarasayi",
      expected: "මේ කැමැ කරසයි",
      category: "Formatting (spaces / line breaks / paragraph)",
      grammar: "Simple sentence",
      length: "S",
    },
    {
      tcId: "Neg_Fun_005",
      name: "Invalid vowel combination",
      input: "woww! oyaagee akuru lassanayi",
      expected:"woww!ඔයගේ අකුරු ලස්සනයි",
      category: "Typographical error handling",
      grammar: "Simple sentence",
      length: "S",
    },
    {
      tcId: "Neg_Fun_006",
      name: "Wrong question structure",
      input: "matanidhimathayi",
      expected: "මට නිදිමතයි",
      category: "Daily language usage",
      grammar: "Interrogative (question)",
      length: "S",
    },
    {
      tcId: "Neg_Fun_007",
      name: "Excessive repeated characters",
      input: "mama eyaata kivvaa I can't do this.",
      expected: "මම එයාට කිව්වා I can't do this.",
      category: "Slang / informal language",
      grammar: "Simple sentence",
      length: "S",
    },
    {
      tcId: "Neg_Fun_008",
      name: "Incorrect negation spelling causes wrong output",
      input: "mataoyaamageepanavagee",
      expected: "මට ඔයා මගේ පනවගේ",
      category: "Typographical error handling",
      grammar: "Negation (negative form)",
      length: "S",
    },
    {
      tcId: "Neg_Fun_009",
      name: "Incorrect tense marker usage",
      input: "mama meyaava adhuranavaa. I think this is Sahan. ",
      expected: "මම මෙයාව අදුරනවා. I think this is සහන්. ",
      category: "Daily language usage",
      grammar: "Present tense / Past tense / Future tense",
      length: "S",
    },
    {
      tcId: "Neg_Fun_010",
      name: "Incorrect number-word mixture",
      input: "mama adha Last Of Us balanna yanavaa.",
      expected: "මම අද Last Of Us බලන්න යනවා.",
      category: "Punctuation / numbers",
      grammar: "Future tense",
      length: "M",
    },

  ],

  ui: {
    tcId: "Pos_UI_001",
    name: "Input field accepts valid Singlish text",
    input: "mama allapu gedharata yanavaa.",
    partialInput: "mama allapu",
    expectedFull: "මම අල්ලපු ගෙදරට යනවා.",
    category: "Daily language usage",
    grammar: "Simple sentence",
    length: "S",
  },
};

// Helper Functions
class TranslatorPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToSite() {
    await this.page.goto(CONFIG.url);
    await this.page.waitForLoadState("networkidle");
    await this.page.waitForTimeout(CONFIG.timeouts.pageLoad);
  }

  async getInputField() {
    return this.page.getByRole("textbox", {
      name: CONFIG.selectors.inputField,
    });
  }

  async getOutputField() {
    return this.page
      .locator(CONFIG.selectors.outputContainer)
      .filter({ hasNot: this.page.locator("textarea") })
      .first();
  }

  async clearAndWait() {
    const input = await this.getInputField();
    await input.clear();
    await this.page.waitForTimeout(CONFIG.timeouts.afterClear);
  }

  async typeInput(text) {
    const input = await this.getInputField();
    await input.fill(text);
  }

  async waitForOutput() {
    await this.page.waitForFunction(
      () => {
        const elements = Array.from(
          document.querySelectorAll(
            ".w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap",
          ),
        );
        const output = elements.find((el) => {
          const isInputField =
            el.tagName === "TEXTAREA" || el.getAttribute("role") === "textbox";
          return (
            !isInputField && el.textContent && el.textContent.trim().length > 0
          );
        });
        return output !== undefined;
      },
      { timeout: 10000 },
    );
    await this.page.waitForTimeout(CONFIG.timeouts.translation);
  }

  async getOutputText() {
    const output = await this.getOutputField();
    const text = await output.textContent();
    return text.trim();
  }

  async performTranslation(inputText) {
    await this.clearAndWait();
    await this.typeInput(inputText);
    await this.waitForOutput();
    return await this.getOutputText();
  }
}

// Test Suite
test.describe("SwiftTranslator - Singlish to Sinhala Conversion Tests", () => {
  let translator;

  test.beforeEach(async ({ page }) => {
    translator = new TranslatorPage(page);
    await translator.navigateToSite();
  });

  // Positive Functional Tests
  test.describe("Positive Functional Tests", () => {
    for (const testCase of TEST_DATA.positive) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(
          testCase.input,
        );
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // Negative Functional Tests
  test.describe("Negative Functional Tests", () => {
    for (const testCase of TEST_DATA.negative) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(
          testCase.input,
        );
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // UI Test
  test.describe("UI Functionality Tests", () => {
    test(`${TEST_DATA.ui.tcId} - ${TEST_DATA.ui.name}`, async ({ page }) => {
      const translator = new TranslatorPage(page);
      const input = await translator.getInputField();
      const output = await translator.getOutputField();

      await translator.clearAndWait();

      // Type partial input
      await input.pressSequentially(TEST_DATA.ui.partialInput, { delay: 150 });

      // Wait for partial output
      await page.waitForTimeout(1500);

      // Verify partial translation appears
      let outputText = await output.textContent();
      expect(outputText.trim().length).toBeGreaterThan(0);

      // Complete typing
      await input.pressSequentially(
        TEST_DATA.ui.input.substring(TEST_DATA.ui.partialInput.length),
        { delay: 150 },
      );

      // Wait for full translation
      await translator.waitForOutput();

      // Verify full translation
      outputText = await translator.getOutputText();
      expect(outputText).toBe(TEST_DATA.ui.expectedFull);

      await page.waitForTimeout(CONFIG.timeouts.betweenTests);
    });
  });
});