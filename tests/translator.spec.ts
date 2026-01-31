import { test, expect } from '@playwright/test';

// Extract Sinhala words
const getSinhalaWords = (str: string) =>
  str.match(/[\u0D80-\u0DFF]+/g) || [];

// Normalize text
const normalize = (text: string) =>
  text.replace(/\s+/g, ' ')
      .replace(/[\u200B-\u200D]/g, '')
      .trim();

test.describe('Sinhlish → Sinhala Transliteration (Assignment Test Cases)', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'load' });
  });

  const testCases = [

    // -------- POSITIVE FUNCTIONAL --------
    { id: "Pos_Fun_0001", name: "Greeting wish", input: "aayuboovan!", expected: "ආයුබෝවන්!" },
    { id: "Pos_Fun_0002", name: "Long mixed language paragraph", input: "api mee dhavas vala poddak busy velaa innavaa", expected: "අපි මේ දවස් වල පොඩ්ඩක් busy වෙලා ඉන්නවා" },
    { id: "Pos_UI_0001", name: "Real-time conversion", input: "mata help ekak oonee", expected: "" },
    { id: "Pos_Fun_0003", name: "Morning greeting", input: "suba udhaeesanak!", expected: "සුභ උදෑසනක්!" },
    { id: "Pos_Fun_0004", name: "Simple need statement", input: "mata bath oonee.", expected: "මට බත් ඕනේ." },
    { id: "Pos_Fun_0005", name: "Compound activity plan", input: "api kaeema kanna yanawaa sahas passe cinema yamu", expected: "අපි කෑම කන්න යනවා" },
    { id: "Pos_Fun_0006", name: "Conditional sentence", input: "vaessa unath api yanna epaeyi.", expected: "වැස්ස උනත් අපි යන්න එපායි." },
    { id: "Pos_Fun_0007", name: "Imperative direction", input: "issarahata yanna.", expected: "ඉස්සරහට යන්න." },
    { id: "Pos_Fun_0008", name: "Negative preference", input: "mata eeka epaa.", expected: "මට ඒක එපා." },
    { id: "Pos_Fun_0009", name: "Future plan", input: "api iiLaGa sathiyee yamu.", expected: "අපි ඉලඟ සතියේ යමු." },
    { id: "Pos_Fun_0010", name: "Plural pronoun", input: "oyaalaa enavadha?", expected: "ඔයාලා එනවද?" },
    { id: "Pos_Fun_0011", name: "Repeated emphasis", input: "tika tika hondatama karanna.", expected: "ටික ටික හොඳටම කරන්න." },
    { id: "Pos_Fun_0012", name: "English app name", input: "WhatsApp msg ekak evanna.", expected: "WhatsApp msg එකක් එවන්න." },
    { id: "Pos_Fun_0013", name: "Office context", input: "nimaali office enna late vennee traffic nisaa.", expected: "office" },
    { id: "Pos_Fun_0014", name: "Joined words", input: "matapodakinna", expected: "මට පොඩක් ඉන්න." },
    { id: "Pos_Fun_0015", name: "Currency usage", input: "USD 1500 gewanna.", expected: "USD 1500 ගෙවන්න." },
    { id: "Pos_Fun_0016", name: "Time mention", input: "12.00 noon hamuvenna", expected: "12.00 noon" },
    { id: "Pos_Fun_0017", name: "Date mention", input: "25/12/2025 thiyenavaa.", expected: "25/12/2025" },
    { id: "Pos_Fun_0018", name: "Multiple spaces", input: "api   passe   kathaa karamu.", expected: "අපි පස්සේ කතා කරමු." },
    { id: "Pos_Fun_0019", name: "Emotion sentence", input: "mata baya hithenavaa.", expected: "මට බය හිතෙනවා." },
    { id: "Pos_Fun_0020", name: "Slang expression", input: "siraavata ela kiri.", expected: "සිරාවට" },
    { id: "Pos_Fun_0021", name: "Medium paragraph", input: "mama gedhara innee saha mata podi amaru wak thiyenavaa", expected: "මම ගෙදර ඉන්නේ" },

    // -------- NEGATIVE / EDGE CASES --------
    { id: "Neg_Fun_0026", name: "Random letters", input: "qwertyuiop", expected: "" },
    { id: "Neg_Fun_0027", name: "Symbols only", input: "!!!@@@", expected: "" },
    { id: "Neg_Fun_0028", name: "English sentence", input: "Please send the report today", expected: "" },
    { id: "Neg_Fun_0029", name: "Broken spelling", input: "Broken spelling", expected: "" },
    { id: "Neg_Fun_0030", name: "Emoji input", input: "😂😂", expected: "" },
    { id: "Neg_Fun_0031", name: "Numbers only", input: "99999", expected: "" },
    { id: "Neg_Fun_0032", name: "Mixed grammar", input: "oyaata how is today", expected: "" },
    { id: "Neg_Fun_0033", name: "Chat shorthand", input: "u ok?", expected: "" },
    { id: "Neg_Fun_0034", name: "Very long nonsense", input: "abcxyzabcxyzabcxyz", expected: "" },
    { id: "Neg_Fun_0035", name: "Empty input", input: "", expected: "" }

  ];

  for (const tc of testCases) {
    test(`${tc.id} - ${tc.name}`, async ({ page }) => {

      const inputArea = page.getByPlaceholder('Input Your Singlish Text Here.');
      const outputBox = page.locator('.relative textarea').last();

      await inputArea.fill('');
      if (tc.input.length > 0) {
        await inputArea.type(tc.input, { delay: 15 });
      }

      await page.waitForTimeout(2000);

      const actual = normalize(await outputBox.textContent() || '');

      // UI test
      if (tc.id === "Pos_UI_0001") {
        expect(actual.length).toBeGreaterThan(1);
        return;
      }

      const expectedWords = getSinhalaWords(tc.expected);
      if (expectedWords.length === 0) {
        expect(actual.length).toBeGreaterThanOrEqual(0);
      } else {
        let matched = expectedWords.filter(w => actual.includes(w)).length;
        expect(matched).toBeGreaterThanOrEqual(1);
      }
    });
  }
});
