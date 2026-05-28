import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join, relative } from "node:path";

const sourceRoot = process.argv[2];
const outputPath = process.argv[3] || "howtocook-recipes.js";

if (!sourceRoot) {
  throw new Error("Usage: node scripts/import-howtocook.mjs /path/to/HowToCook [output]");
}

const categoryMap = {
  aquatic: "中餐",
  breakfast: "中餐",
  condiment: "中餐",
  dessert: "中餐",
  drink: "中餐",
  meat_dish: "中餐",
  "semi-finished": "中餐",
  soup: "中餐",
  staple: "中餐",
  vegetable_dish: "中餐",
};

const excludedCategories = new Set(["condiment", "drink", "semi-finished", "template"]);
const toolKeywords = ["锅", "锅铲", "筷子", "刀", "砧板", "容器", "模具", "烤箱", "微波炉", "电饭煲", "搅拌工具", "圆碟子", "蒸架"];
const nonIngredientPatterns = [/支撑.*成年人/, /一般.*人.*食用/, /根据.*情况/, /水量能/, /视就餐者/];

const palette = [
  ["#d97745", "#d9c8b4"],
  ["#8c5d42", "#d9c8b4"],
  ["#d97745", "#f7f1e9"],
  ["#8c5d42", "#3a2e27"],
  ["#d9c8b4", "#8c5d42"],
  ["#6f594e", "#d9c8b4"],
];

const meatKeywords = ["肉", "鸡", "牛", "羊", "猪", "鱼", "虾", "鸭", "排骨", "培根", "火腿", "腊肠", "蟹"];

function walk(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    const stats = statSync(path);
    if (stats.isDirectory()) {
      return walk(path);
    }
    return path.endsWith(".md") ? [path] : [];
  });
}

function section(markdown, title) {
  const escaped = title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = markdown.match(new RegExp(`## ${escaped}\\s*\\n([\\s\\S]*?)(?=\\n## |$)`));
  return match?.[1]?.trim() || "";
}

function bullets(text) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => /^[-*]\s+/.test(line))
    .map((line) => line.replace(/^[-*]\s+/, "").trim())
    .filter(Boolean);
}

function orderedSteps(text) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => /^\d+[.、]\s+/.test(line))
    .map((line) => line.replace(/^\d+[.、]\s+/, "").trim())
    .filter((line) => line && !line.startsWith("!"));
}

function firstParagraph(markdown) {
  return markdown
    .replace(/^# .*\n/, "")
    .split("\n\n")
    .map((part) => part.trim())
    .find((part) => part && !part.startsWith("预估") && !part.startsWith("##") && !part.startsWith("!"));
}

function parseTime(markdown, difficulty) {
  const minuteMatch = markdown.match(/(\d+)\s*分钟/);
  if (minuteMatch) {
    return Math.min(Math.max(Number(minuteMatch[1]), 8), 90);
  }
  return difficulty <= 2 ? 18 : difficulty === 3 ? 30 : 45;
}

function parseDifficulty(markdown) {
  const match = markdown.match(/预估烹饪难度：([★☆]+)/);
  return match ? [...match[1]].filter((char) => char === "★").length : 2;
}

function recipeType(name, ingredients, category) {
  if (category === "meat_dish" || category === "aquatic") {
    return "荤";
  }
  const haystack = [name, ...ingredients].join("");
  return meatKeywords.some((keyword) => haystack.includes(keyword)) ? "荤" : "素";
}

function categoryFromPath(path) {
  const parts = relative(join(sourceRoot, "dishes"), path).split("/");
  return parts[0];
}

function toRecipe(path, index) {
  const markdown = readFileSync(path, "utf8");
  if (path.includes("/template/") || markdown.includes("菜名的做法")) {
    return null;
  }

  const heading = markdown.match(/^#\s+(.+?)(?:的做法)?\s*$/m);
  const name = heading?.[1]?.trim() || basename(dirname(path));
  const category = categoryFromPath(path);
  if (excludedCategories.has(category)) {
    return null;
  }
  const rawIngredients = bullets(section(markdown, "必备原料和工具"));
  const measuredIngredients = bullets(section(markdown, "计算"));
  const ingredients = (measuredIngredients.length ? measuredIngredients : rawIngredients)
    .filter((item) => !toolKeywords.some((keyword) => item.includes(keyword)))
    .filter((item) => !nonIngredientPatterns.some((pattern) => pattern.test(item)))
    .slice(0, 12);
  const steps = orderedSteps(section(markdown, "操作")).slice(0, 10);

  if (!name || ingredients.length < 2 || steps.length < 2) {
    return null;
  }

  const difficulty = parseDifficulty(markdown);
  const time = parseTime(markdown, difficulty);
  const type = recipeType(name, ingredients, category);
  const color = palette[index % palette.length];

  return {
    id: `howtocook-${index + 1}`,
    name,
    cuisine: categoryMap[category] || "中餐",
    type,
    time,
    mode: time <= 20 ? ["busy", "daily"] : ["daily"],
    desc: firstParagraph(markdown) || "来自 HowToCook 开源菜谱库的结构化家常菜。",
    color,
    ingredients,
    steps,
    source: "HowToCook",
    sourceCategory: category,
  };
}

const recipes = walk(join(sourceRoot, "dishes"))
  .map(toRecipe)
  .filter(Boolean)
  .sort((a, b) => a.name.localeCompare(b.name, "zh-Hans-CN"));

const content = `// Generated from Anduin2017/HowToCook. Source license: Unlicense.\nwindow.HOWTOCOOK_RECIPES = ${JSON.stringify(recipes, null, 2)};\n`;
writeFileSync(outputPath, content);

console.log(`Imported ${recipes.length} HowToCook recipes into ${outputPath}`);
