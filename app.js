const seedRecipes = [
  {
    id: "tomato-egg",
    name: "番茄炒蛋盖饭",
    cuisine: "中餐",
    type: "素",
    time: 15,
    mode: ["busy", "daily"],
    desc: "酸甜下饭，蛋白质和主食都在线，最适合复习到脑袋发空的时候。",
    color: ["#d97745", "#d9c8b4"],
    ingredients: ["番茄 2 个", "鸡蛋 2 个", "米饭 1 碗", "葱花", "盐", "少量糖"],
    steps: ["鸡蛋打散炒至凝固后盛出。", "番茄切块下锅炒出汁，加盐和少量糖。", "倒回鸡蛋翻匀，盖在热米饭上。"],
  },
  {
    id: "chicken-cucumber",
    name: "黄瓜鸡丁",
    cuisine: "中餐",
    type: "荤",
    time: 20,
    mode: ["busy", "daily"],
    desc: "清爽不油腻，鸡胸肉补蛋白，黄瓜增加脆感。",
    color: ["#8c5d42", "#d9c8b4"],
    ingredients: ["鸡胸肉 180g", "黄瓜 1 根", "蒜末", "生抽", "淀粉", "黑胡椒"],
    steps: ["鸡胸肉切丁，用生抽、淀粉、黑胡椒抓匀。", "热锅炒鸡丁至变色。", "加入黄瓜丁和蒜末快炒 2 分钟。"],
  },
  {
    id: "kimchi-tofu",
    name: "泡菜豆腐汤",
    cuisine: "韩餐",
    type: "素",
    time: 18,
    mode: ["busy", "daily"],
    desc: "一锅完成，热乎开胃，搭配米饭就是完整一餐。",
    color: ["#d97745", "#f7f1e9"],
    ingredients: ["韩式泡菜 120g", "嫩豆腐 1 盒", "金针菇", "鸡蛋 1 个", "韩式辣酱", "米饭"],
    steps: ["泡菜下锅炒香，加水和韩式辣酱煮开。", "放入豆腐和金针菇煮 5 分钟。", "打入鸡蛋，关火焖到半熟。"],
  },
  {
    id: "beef-bibimbap",
    name: "牛肉拌饭",
    cuisine: "韩餐",
    type: "荤",
    time: 25,
    mode: ["daily"],
    desc: "蔬菜、肉、米饭一碗齐，适合稍微有时间的晚上。",
    color: ["#8c5d42", "#3a2e27"],
    ingredients: ["肥牛片 150g", "菠菜", "胡萝卜", "豆芽", "鸡蛋", "拌饭酱", "米饭"],
    steps: ["蔬菜分别焯熟或快炒。", "肥牛片用生抽和蒜末炒熟。", "米饭铺底，摆上配菜、牛肉、煎蛋和拌饭酱。"],
  },
  {
    id: "oyakodon",
    name: "亲子丼",
    cuisine: "日餐",
    type: "荤",
    time: 20,
    mode: ["busy", "daily"],
    desc: "鸡肉和鸡蛋都很温和，适合压力大但还想吃热饭的午餐。",
    color: ["#d9c8b4", "#8c5d42"],
    ingredients: ["鸡腿肉 180g", "鸡蛋 2 个", "洋葱半个", "生抽", "味淋或少量糖", "米饭"],
    steps: ["洋葱切丝，鸡肉切块。", "锅中加生抽、味淋和水，煮洋葱与鸡肉。", "淋入蛋液，半凝固后盖在米饭上。"],
  },
  {
    id: "miso-udon",
    name: "味噌蔬菜乌冬",
    cuisine: "日餐",
    type: "素",
    time: 15,
    mode: ["busy", "daily"],
    desc: "汤面式快手餐，蔬菜可以直接用冷冻混合菜。",
    color: ["#6f594e", "#d9c8b4"],
    ingredients: ["乌冬面 1 包", "味噌 1 勺", "香菇", "青菜", "玉米粒", "海苔碎"],
    steps: ["水煮开后放香菇和青菜。", "下乌冬面煮散。", "关小火化开味噌，撒上海苔碎。"],
  },
  {
    id: "thai-basil-chicken",
    name: "泰式罗勒鸡肉饭",
    cuisine: "泰餐",
    type: "荤",
    time: 18,
    mode: ["busy", "daily"],
    desc: "香气很足，十几分钟就能从低电量切到能继续复习。",
    color: ["#8c5d42", "#d97745"],
    ingredients: ["鸡肉末 180g", "罗勒或九层塔", "蒜末", "小米辣", "鱼露或生抽", "米饭", "鸡蛋"],
    steps: ["蒜末和小米辣爆香。", "加入鸡肉末炒散，用鱼露或生抽调味。", "放罗勒翻匀，配米饭和煎蛋。"],
  },
  {
    id: "thai-curry-veg",
    name: "泰式咖喱蔬菜",
    cuisine: "泰餐",
    type: "素",
    time: 28,
    mode: ["daily"],
    desc: "椰香浓郁，适合一次多煮一点，第二天带饭也好吃。",
    color: ["#d97745", "#d9c8b4"],
    ingredients: ["土豆", "胡萝卜", "西兰花", "椰奶", "黄咖喱酱", "米饭"],
    steps: ["土豆和胡萝卜切块煮到半熟。", "锅中加入咖喱酱和椰奶煮开。", "放入蔬菜煮软，配米饭。"],
  },
];

const recipeBlueprints = {
  "中餐": {
    colors: ["#d97745", "#8c5d42", "#d9c8b4", "#6f594e"],
    proteins: ["鸡胸肉", "鸡腿肉", "牛肉片", "虾仁", "猪里脊", "鸡蛋", "豆腐", "杏鲍菇", "腐竹", "毛豆"],
    vegetables: ["番茄", "黄瓜", "青椒", "西兰花", "香菇", "土豆", "茄子", "胡萝卜", "菠菜", "包菜"],
    methods: ["快炒", "盖饭", "汤面", "焖饭", "拌面", "蒸蛋", "煎饼", "凉拌"],
    sauces: ["生抽", "蚝油", "豆瓣酱", "黑胡椒", "蒜蓉酱", "番茄酱", "陈醋", "芝麻酱"],
    staples: ["米饭", "面条", "杂粮饭", "馒头片"],
    aromatics: ["葱花", "姜丝", "蒜末"],
  },
  "韩餐": {
    colors: ["#d97745", "#f7f1e9", "#8c5d42", "#6f594e"],
    proteins: ["肥牛片", "鸡腿肉", "鸡蛋", "嫩豆腐", "虾仁", "午餐肉", "金枪鱼", "豆腐", "杏鲍菇", "年糕"],
    vegetables: ["泡菜", "豆芽", "菠菜", "西葫芦", "香菇", "胡萝卜", "洋葱", "海带芽", "包菜", "金针菇"],
    methods: ["拌饭", "泡菜锅", "煎饼", "炒年糕", "汤饭", "石锅饭", "冷拌面", "紫菜卷", "辣炒", "豆腐汤"],
    sauces: ["韩式辣酱", "泡菜汁", "芝麻油", "蒜蓉酱油", "蜂蜜辣酱", "大酱", "海苔碎", "熟芝麻"],
    staples: ["米饭", "年糕", "拉面", "紫菜饭"],
    aromatics: ["蒜末", "葱段", "白芝麻"],
  },
  "日餐": {
    colors: ["#d9c8b4", "#8c5d42", "#6f594e", "#f7f1e9"],
    proteins: ["鸡腿肉", "三文鱼", "虾仁", "鸡蛋", "豆腐", "肥牛片", "金枪鱼", "鳕鱼", "毛豆", "香菇"],
    vegetables: ["洋葱", "海带芽", "菠菜", "玉米粒", "香菇", "卷心菜", "胡萝卜", "秋葵", "西兰花", "南瓜"],
    methods: ["照烧饭", "味噌汤", "乌冬", "荞麦面", "茶泡饭", "咖喱饭", "玉子烧", "饭团", "煮物", "便当"],
    sauces: ["味噌", "生抽", "味淋或糖", "日式咖喱块", "照烧汁", "海苔碎", "芝麻酱", "柚子醋"],
    staples: ["米饭", "乌冬面", "荞麦面", "饭团"],
    aromatics: ["葱花", "海苔碎", "白芝麻"],
  },
  "泰餐": {
    colors: ["#8c5d42", "#d97745", "#d9c8b4", "#6f594e"],
    proteins: ["鸡肉末", "虾仁", "鸡腿肉", "牛肉片", "豆腐", "鸡蛋", "鱼片", "猪肉末", "蘑菇", "鹰嘴豆"],
    vegetables: ["罗勒", "青椒", "洋葱", "豆角", "胡萝卜", "西兰花", "番茄", "南瓜", "空心菜", "蘑菇"],
    methods: ["罗勒饭", "黄咖喱", "绿咖喱", "冬阴功汤", "凉拌粉", "炒河粉", "椰奶汤", "辣炒", "咖喱面", "酸辣饭"],
    sauces: ["鱼露或生抽", "黄咖喱酱", "绿咖喱酱", "椰奶", "青柠汁", "甜辣酱", "小米辣", "花生酱"],
    staples: ["米饭", "河粉", "米粉", "藜麦饭"],
    aromatics: ["蒜末", "小米辣", "青柠"],
  },
};

const importedRecipes = Array.isArray(window.HOWTOCOOK_RECIPES) ? window.HOWTOCOOK_RECIPES : [];
const recipes = buildRecipeCatalog(5000, importedRecipes);

function buildRecipeCatalog(targetCount, extraRecipes = []) {
  const catalog = [...seedRecipes, ...extraRecipes].slice(0, targetCount);
  const usedNames = new Set(catalog.map((recipe) => recipe.name));
  const cuisinesToBuild = ["中餐", "韩餐", "日餐", "泰餐"];
  const variants = ["期末快手版", "少油版", "高蛋白版", "清爽版", "便当版", "夜宵版", "一锅版", "省洗碗版"];
  let index = 0;
  let safety = 0;

  while (catalog.length < targetCount) {
    if (safety > targetCount * 50) {
      throw new Error("菜谱生成数量不足，请增加食材或变体。");
    }

    const cuisine = cuisinesToBuild[index % cuisinesToBuild.length];
    const blueprint = recipeBlueprints[cuisine];
    const protein = pick(blueprint.proteins, Math.floor(index / 2) + index);
    const vegetable = pickDistinct(blueprint.vegetables, index * 2 + cuisine.length, protein);
    const method = pick(blueprint.methods, Math.floor(index / 3) + index);
    const sauce = sauceForMethod(method, cuisine, blueprint, index);
    const staple = stapleForMethod(method, cuisine, blueprint, index);
    const aromatic = pick(blueprint.aromatics, index);
    const variant = pick(variants, Math.floor(index / 17) + index);
    const type = isVegetarianProtein(protein) ? "素" : "荤";
    const time = 12 + ((index * 7) % 24);
    const mode = time <= 20 ? ["busy", "daily"] : ["daily"];
    const baseName = formatRecipeName(protein, vegetable, method, type, variant);
    const name = uniqueRecipeName(baseName, usedNames, variant);

    catalog.push({
      id: `generated-${catalog.length + 1}`,
      name,
      cuisine,
      type,
      time,
      mode,
      desc: buildDescription(cuisine, type, time, method),
      color: [pick(blueprint.colors, index), pick(blueprint.colors, index + 1)],
      ingredients: buildIngredients(protein, vegetable, sauce, staple, aromatic, type),
      steps: buildSteps(cuisine, protein, vegetable, method, sauce, staple, aromatic, type, time),
    });
    usedNames.add(name);

    index += 1;
    safety += 1;
  }

  return catalog;
}

function pick(items, index) {
  return items[index % items.length];
}

function pickDistinct(items, index, avoid) {
  for (let offset = 0; offset < items.length; offset += 1) {
    const item = pick(items, index + offset);
    if (item !== avoid) {
      return item;
    }
  }
  return pick(items, index);
}

function isVegetarianProtein(protein) {
  return ["鸡蛋", "豆腐", "嫩豆腐", "杏鲍菇", "香菇", "腐竹", "毛豆", "年糕", "蘑菇", "鹰嘴豆"].includes(protein);
}

function stapleForMethod(method, cuisine, blueprint, index) {
  if (method.includes("乌冬")) return "乌冬面";
  if (method.includes("荞麦")) return "荞麦面";
  if (method.includes("河粉") || method.includes("粉")) return cuisine === "泰餐" ? "河粉" : "米粉";
  if (method.includes("年糕")) return "年糕";
  if (method.includes("紫菜卷")) return "紫菜饭";
  if (method.includes("饭") || method.includes("丼") || method.includes("便当")) return "米饭";
  if (method.includes("面")) return pick(["面条", "拉面", "米粉"], index);
  if (method.includes("饼")) return "面粉";
  return "米饭";
}

function sauceForMethod(method, cuisine, blueprint, index) {
  if (method.includes("咖喱")) return cuisine === "日餐" ? "日式咖喱块" : "咖喱酱";
  if (method.includes("味噌")) return "味噌";
  if (method.includes("照烧")) return "照烧汁";
  if (method.includes("泡菜") || method.includes("辣炒") || method.includes("拌饭")) return cuisine === "韩餐" ? "韩式辣酱" : "生抽";
  if (method.includes("罗勒") || method.includes("冬阴功") || method.includes("酸辣")) return "鱼露或生抽";
  if (method.includes("炒河粉")) return "鱼露和花生碎";
  if (method.includes("凉拌") || method.includes("冷拌")) return cuisine === "泰餐" ? "青柠汁" : "芝麻酱";
  if (method.includes("汤")) return cuisine === "日餐" ? "味噌" : "盐";
  if (method.includes("煮物")) return "生抽和味淋";
  if (method.includes("快炒") || method.includes("盖饭") || method.includes("焖饭")) return "生抽";
  return pick(blueprint.sauces, index);
}

function uniqueRecipeName(baseName, usedNames, variant) {
  if (!usedNames.has(baseName)) {
    return baseName;
  }
  const cleanName = baseName.replace(`（${variant}）`, "");
  const alternative = `${cleanName}家常版`;
  if (!usedNames.has(alternative)) {
    return alternative;
  }
  return `${cleanName}改良版`;
}

function formatRecipeName(protein, vegetable, method, type, variant) {
  const suffix = `（${variant}）`;
  const main = type === "素" ? `${vegetable}${protein}` : `${protein}${vegetable}`;
  if (type === "素") {
    return `${main}${method}${suffix}`;
  }
  if (method.includes("饭") || method.includes("面") || method.includes("锅") || method.includes("汤")) {
    return `${main}${method}${suffix}`;
  }
  return `${main}${method}${suffix}`;
}

function buildDescription(cuisine, type, time, method) {
  const speed = time <= 20 ? "快手省心" : "更适合日常慢慢做";
  const balance = type === "荤" ? "补足蛋白质" : "蔬菜和清爽感更足";
  return `${cuisine}${method}，${speed}，${balance}，适合期末周按精力选择。`;
}

function buildIngredients(protein, vegetable, sauce, staple, aromatic, type) {
  const proteinAmount = type === "荤" ? `${protein} 180g` : `${protein} 1 份`;
  return [proteinAmount, `${vegetable} 1 份`, `${staple} 1 份`, sauce, aromatic, "盐或糖少量"];
}

function buildSteps(cuisine, protein, vegetable, method, sauce, staple, aromatic, type, time) {
  const prep = type === "荤" ? `${protein}切小块，用${sauce}简单抓匀。` : `${protein}和${vegetable}切成容易入口的大小。`;
  const cook = time <= 20 ? `热锅放${aromatic}，加入${protein}和${vegetable}快速翻炒。` : `先放${aromatic}炒香，再加入${protein}和${vegetable}小火煮到入味。`;
  const finish = method.includes("汤")
    ? `加水或高汤煮开，配${staple}一起吃。`
    : `用${sauce}调味，搭配${staple}装盘。`;
  const note = cuisine === "泰餐" ? "最后挤一点青柠会更清爽。" : "出锅前尝味道，按自己的咸淡调整。";
  return [prep, cook, finish, note];
}

const cuisines = ["全部", "中餐", "韩餐", "日餐", "泰餐"];
let state = {
  mode: "busy",
  cuisine: "全部",
  search: "",
  shuffle: 0,
  fridge: loadFridgeItems(),
  checkins: loadCheckins(),
};

const modeCopy = {
  busy: "繁忙模式会优先展示 20 分钟内完成、步骤少、洗碗少的菜。",
  daily: "日常模式会加入更完整的炖煮、拌饭和咖喱，适合稍微放松一点的饭点。",
};

const pantryItems = ["盐", "糖", "少量糖", "盐或糖少量", "生抽", "葱花", "姜丝", "蒜末", "葱段", "白芝麻", "熟芝麻"];
const shoppingCategories = {
  "蛋白质": ["鸡", "牛", "猪", "虾", "鱼", "蛋", "豆腐", "腐竹", "午餐肉", "金枪鱼"],
  "蔬菜": ["番茄", "黄瓜", "青椒", "西兰花", "香菇", "土豆", "茄子", "胡萝卜", "菠菜", "包菜", "泡菜", "豆芽", "西葫芦", "洋葱", "海带", "金针菇", "罗勒", "豆角", "南瓜", "空心菜", "蘑菇", "青菜", "玉米", "秋葵"],
  "主食": ["米饭", "大米", "面", "乌冬", "荞麦", "年糕", "河粉", "米粉", "饭团", "藜麦", "馒头"],
  "调味": ["酱", "汁", "油", "醋", "味噌", "咖喱", "椰奶", "鱼露", "海苔", "小米辣", "青柠", "黑胡椒", "蚝油", "豆瓣", "芝麻"],
};

const cuisineFilterContainers = document.querySelectorAll("[data-cuisine-filters]");
const recipeGrid = document.querySelector("#recipeGrid");
const recommendations = document.querySelector("#recommendations");
const shoppingList = document.querySelector("#shoppingList");
const template = document.querySelector("#recipeCardTemplate");
const modeCopyEl = document.querySelector("#modeCopy");
const searchInput = document.querySelector("#searchInput");
const libraryPanel = document.querySelector("#recipeLibrary");
const libraryOverlay = document.querySelector("#libraryOverlay");
const libraryToggle = document.querySelector("#libraryToggle");
const libraryClose = document.querySelector("#libraryClose");
const fridgePanel = document.querySelector("#fridgePanel");
const fridgeToggle = document.querySelector("#fridgeToggle");
const fridgeClose = document.querySelector("#fridgeClose");
const fridgeForm = document.querySelector("#fridgeForm");
const fridgeInput = document.querySelector("#fridgeInput");
const fridgeChips = document.querySelector("#fridgeChips");
const checkinForm = document.querySelector("#checkinForm");
const checkinPhoto = document.querySelector("#checkinPhoto");
const checkinName = document.querySelector("#checkinName");
const photoPickerText = document.querySelector("#photoPickerText");
const checkinGallery = document.querySelector("#checkinGallery");
const checkinStats = document.querySelector("#checkinStats");
const recipeNames = document.querySelector("#recipeNames");
const weekLabels = ["今天", "明天", "后天", "第 4 天", "第 5 天", "第 6 天", "第 7 天"];
const recipeRenderLimit = 240;

function init() {
  renderCuisineFilters();
  renderRecipeNameOptions();
  bindEvents();
  render();
}

function bindEvents() {
  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      state.mode = button.dataset.mode;
      state.shuffle = 0;
      document.querySelectorAll("[data-mode]").forEach((item) => item.classList.toggle("active", item === button));
      render();
    });
  });

  searchInput.addEventListener("input", (event) => {
    state.search = event.target.value.trim();
    renderRecipes();
  });

  document.querySelector("#shuffleBtn").addEventListener("click", () => {
    state.shuffle += 1;
    render();
  });

  document.querySelectorAll("[data-open-library]").forEach((button) => {
    button.addEventListener("click", openLibrary);
  });

  document.querySelectorAll("[data-open-fridge]").forEach((button) => {
    button.addEventListener("click", openFridge);
  });

  libraryToggle.addEventListener("click", () => {
    const isOpen = libraryPanel.classList.contains("open");
    if (isOpen) {
      closeLibrary();
    } else {
      openLibrary();
    }
  });

  libraryClose.addEventListener("click", closeLibrary);
  fridgeToggle.addEventListener("click", () => {
    const isOpen = fridgePanel.classList.contains("open");
    if (isOpen) {
      closeFridge();
    } else {
      openFridge();
    }
  });
  fridgeClose.addEventListener("click", closeFridge);
  libraryOverlay.addEventListener("click", closeLibrary);
  libraryOverlay.addEventListener("click", closeFridge);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLibrary();
      closeFridge();
    }
  });

  fridgeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addFridgeItem(fridgeInput.value);
    fridgeInput.value = "";
  });

  checkinPhoto.addEventListener("change", () => {
    photoPickerText.textContent = checkinPhoto.files[0]?.name || "上传今天做的菜";
  });

  checkinForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    await addCheckin();
  });

  document.querySelector("#copyListBtn").addEventListener("click", async () => {
    const text = Object.entries(getShoppingGroups())
      .map(([group, items]) => `${group}\n${items.map((item) => `- ${item}`).join("\n")}`)
      .join("\n\n");
    const copied = await copyText(text);
    document.querySelector("#copyListBtn").textContent = copied ? "已复制" : "请手动复制";
    setTimeout(() => {
      document.querySelector("#copyListBtn").textContent = "复制清单";
    }, 1400);
  });
}

function render() {
  modeCopyEl.textContent = modeCopy[state.mode];
  renderCuisineFilters();
  renderRecommendations();
  renderShoppingList();
  renderFridge();
  renderCheckins();
  renderRecipes();
  renderStats();
}

function renderRecipeNameOptions() {
  recipeNames.innerHTML = recipes
    .slice(0, 120)
    .map((recipe) => `<option value="${recipe.name}"></option>`)
    .join("");
}

function renderCuisineFilters() {
  cuisineFilterContainers.forEach((container) => {
    container.innerHTML = "";
    cuisines.forEach((cuisine) => {
      const count = cuisine === "全部" ? recipes.length : recipes.filter((recipe) => recipe.cuisine === cuisine).length;
      const button = document.createElement("button");
      button.className = `filter-button ${state.cuisine === cuisine ? "active" : ""}`;
      button.type = "button";
      button.innerHTML = `<span>${cuisine}</span><strong>${count}</strong>`;
      button.addEventListener("click", () => {
        state.cuisine = cuisine;
        render();
      });
      container.appendChild(button);
    });
  });
}

function getVisibleRecipes() {
  const query = state.search.toLowerCase();
  return recipes.filter((recipe) => {
    const cuisineMatch = state.cuisine === "全部" || recipe.cuisine === state.cuisine;
    const searchText = [recipe.name, recipe.cuisine, recipe.type, recipe.desc, ...recipe.ingredients].join(" ").toLowerCase();
    return cuisineMatch && (!query || searchText.includes(query));
  });
}

function getModeRecipes() {
  return recipes.filter((recipe) => recipe.mode.includes(state.mode));
}

function getRecommendationPool() {
  const modeRecipes = getModeRecipes();
  const reliableRecipes = modeRecipes.filter((recipe) => !recipe.id.startsWith("generated-"));
  const meatCount = reliableRecipes.filter((recipe) => recipe.type === "荤").length;
  const vegCount = reliableRecipes.filter((recipe) => recipe.type === "素").length;
  return meatCount >= 7 && vegCount >= 7 ? reliableRecipes : modeRecipes;
}

function getWeekPlan() {
  const pool = getRecommendationPool();
  const usedIds = new Set();
  const usedCuisineCounts = {};
  return weekLabels.map((label, dayIndex) => {
    const dayCuisines = new Set();
    const meat = pickRecommendedRecipe(pool, "荤", dayIndex, usedIds, usedCuisineCounts, dayCuisines);
    if (meat) {
      usedCuisineCounts[meat.cuisine] = (usedCuisineCounts[meat.cuisine] || 0) + 1;
      dayCuisines.add(meat.cuisine);
    }
    const veg = pickRecommendedRecipe(pool, "素", dayIndex, usedIds, usedCuisineCounts, dayCuisines);
    if (veg) {
      usedCuisineCounts[veg.cuisine] = (usedCuisineCounts[veg.cuisine] || 0) + 1;
      dayCuisines.add(veg.cuisine);
    }
    return {
      label,
      recipes: [meat, veg].filter(Boolean),
    };
  });
}

function pickRecommendedRecipe(pool, type, dayIndex, usedIds, usedCuisineCounts, dayCuisines) {
  const candidates = pool
    .filter((recipe) => recipe.type === type)
    .map((recipe) => ({
      recipe,
      score: getSmartScore(recipe, usedCuisineCounts, dayCuisines),
    }))
    .sort((a, b) => b.score - a.score || a.recipe.time - b.recipe.time || a.recipe.name.localeCompare(b.recipe.name, "zh-Hans-CN"));
  const offset = state.shuffle + dayIndex * 3;
  for (let index = 0; index < candidates.length; index += 1) {
    const recipe = candidates[(offset + index) % candidates.length]?.recipe;
    if (recipe && !usedIds.has(recipe.id)) {
      usedIds.add(recipe.id);
      return recipe;
    }
  }
  return candidates[offset % candidates.length]?.recipe;
}

function getFridgeScore(recipe) {
  return getFridgeMatches(recipe).length;
}

function getSmartScore(recipe, usedCuisineCounts, dayCuisines) {
  const matches = getFridgeMatches(recipe).length;
  const missing = getMissingIngredients(recipe).length;
  const cuisinePenalty = (usedCuisineCounts[recipe.cuisine] || 0) * 7;
  const sameDayPenalty = dayCuisines.has(recipe.cuisine) ? 14 : 0;
  const quickBonus = recipe.time <= 20 ? 8 : 0;
  return matches * 45 - missing * 5 - recipe.time * 0.25 - cuisinePenalty - sameDayPenalty + quickBonus;
}

function getRecipeIngredients(recipe) {
  return recipe.ingredients
    .map((ingredient) => ({
      label: ingredient,
      normalized: normalizeIngredient(ingredient),
    }))
    .filter((ingredient) => ingredient.normalized && !isPantryItem(ingredient.normalized));
}

function getFridgeMatches(recipe) {
  const matches = getRecipeIngredients(recipe).filter((ingredient) => isInFridge(ingredient.normalized));
  return uniqueLabels(matches.map((ingredient) => ingredient.normalized));
}

function getMissingIngredients(recipe) {
  const missing = getRecipeIngredients(recipe).filter((ingredient) => !isInFridge(ingredient.normalized));
  return uniqueLabels(missing.map((ingredient) => ingredient.label));
}

function uniqueLabels(items) {
  return [...new Set(items.filter(Boolean))];
}

function getDaySummary(day) {
  const matches = uniqueLabels(day.recipes.flatMap((recipe) => getFridgeMatches(recipe)));
  const missing = uniqueLabels(day.recipes.flatMap((recipe) => getMissingIngredients(recipe)));
  if (matches.length) {
    return `冰箱命中 ${matches.length} · 需购 ${missing.length}`;
  }
  return `需购 ${missing.length} · 自动轮换菜系`;
}

function renderRecommendations() {
  recommendations.innerHTML = "";
  getWeekPlan().forEach((day) => {
    const dayCard = document.createElement("article");
    dayCard.className = "day-card";

    const heading = document.createElement("div");
    heading.className = "day-heading";
    heading.innerHTML = `<span>${day.label}</span><strong>${getDaySummary(day)}</strong>`;
    dayCard.appendChild(heading);

    const dayMeals = document.createElement("div");
    dayMeals.className = "day-meals";
    day.recipes.forEach((recipe) => dayMeals.appendChild(createRecipeCard(recipe, day.label)));
    dayCard.appendChild(dayMeals);
    recommendations.appendChild(dayCard);
  });
}

function renderRecipes() {
  recipeGrid.innerHTML = "";
  const visibleRecipes = getVisibleRecipes();
  visibleRecipes.slice(0, recipeRenderLimit).forEach((recipe) => recipeGrid.appendChild(createRecipeCard(recipe)));
  if (!visibleRecipes.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "没有找到对应菜谱，换个关键词试试。";
    recipeGrid.appendChild(empty);
  } else if (visibleRecipes.length > recipeRenderLimit) {
    const note = document.createElement("p");
    note.className = "result-note";
    note.textContent = `共 ${visibleRecipes.length} 条，当前显示前 ${recipeRenderLimit} 条。输入食材或菜名可以更精确地筛选。`;
    recipeGrid.appendChild(note);
  }
}

function createRecipeCard(recipe, recommendationLabel = "") {
  const node = template.content.firstElementChild.cloneNode(true);
  node.querySelector(".recipe-art").style.background = `
    radial-gradient(circle at 24% 34%, rgba(255,255,255,.92) 0 10%, transparent 11%),
    radial-gradient(circle at 74% 42%, rgba(255,255,255,.78) 0 8%, transparent 9%),
    linear-gradient(135deg, ${recipe.color[0]}, ${recipe.color[1]})
  `;
  const metaLabel = recommendationLabel ? `${recommendationLabel}推荐` : "菜谱";
  node.querySelector(".recipe-meta").textContent = `${recipe.cuisine} · ${recipe.time} 分钟 · ${metaLabel}`;
  node.querySelector("h3").textContent = recipe.name;
  node.querySelector(".recipe-desc").textContent = recipe.desc;

  const tagRow = node.querySelector(".tag-row");
  addTag(tagRow, recipe.type, recipe.type === "荤" ? "meat" : "veg");
  addTag(tagRow, recipe.time <= 20 ? "快手" : "慢一点", recipe.time <= 20 ? "fast" : "");
  if (getFridgeScore(recipe) > 0) {
    addTag(tagRow, "用冰箱食材", "fridge");
  }
  if (recipe.source) {
    addTag(tagRow, "开源真实菜谱", "source");
  } else if (recipe.id.startsWith("generated-")) {
    addTag(tagRow, "灵感组合", "source");
  }
  recipe.mode.forEach((mode) => addTag(tagRow, mode === "busy" ? "繁忙可做" : "日常"));

  const smartNote = document.createElement("div");
  smartNote.className = "smart-note";
  smartNote.textContent = getSmartNote(recipe);
  tagRow.after(smartNote);

  const ingredients = node.querySelector(".ingredients");
  recipe.ingredients.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    ingredients.appendChild(li);
  });

  const steps = node.querySelector(".steps");
  recipe.steps.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    steps.appendChild(li);
  });
  return node;
}

function getSmartNote(recipe) {
  const matches = getFridgeMatches(recipe);
  const missing = getMissingIngredients(recipe).slice(0, 3);
  if (matches.length) {
    return `智能推荐：可用 ${matches.join("、")}；还缺 ${missing.join("、") || "很少食材"}。`;
  }
  return `智能推荐：${recipe.time} 分钟完成；需要 ${missing.join("、") || "基础食材"}。`;
}

function addTag(parent, text, variant = "") {
  const span = document.createElement("span");
  span.className = `tag ${variant}`;
  span.textContent = text;
  parent.appendChild(span);
}

function renderShoppingList() {
  shoppingList.innerHTML = "";
  const groups = getShoppingGroups();
  Object.entries(groups).forEach(([group, items]) => {
    const card = document.createElement("article");
    card.className = "shopping-card";
    card.innerHTML = `<h3>${group}</h3><ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
    shoppingList.appendChild(card);
  });
  if (!Object.keys(groups).length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "后面 6 天推荐菜需要的食材，冰箱里都有了。";
    shoppingList.appendChild(empty);
  }
}

function getShoppingGroups() {
  const plannedRecipes = getWeekPlan().slice(1).flatMap((day) => day.recipes);
  const items = new Map();
  plannedRecipes.forEach((recipe) => {
    recipe.ingredients.forEach((ingredient) => {
      const normalized = normalizeIngredient(ingredient);
      if (!normalized || isPantryItem(normalized) || isInFridge(normalized)) {
        return;
      }
      if (!items.has(normalized)) {
        items.set(normalized, ingredient);
      }
    });
  });

  return [...items.entries()].reduce((groups, [normalized, label]) => {
    const category = getShoppingCategory(normalized);
    groups[category] = groups[category] || [];
    groups[category].push(label);
    return groups;
  }, {});
}

function normalizeIngredient(ingredient) {
  return ingredient
    .replace(/\d+(\.\d+)?\s*(g|个|根|碗|盒|包|勺|份|颗|把|片|块|杯)?/gi, "")
    .replace(/[，,、]/g, " ")
    .replace(/或.*/g, "")
    .replace(/少量/g, "")
    .trim();
}

function isPantryItem(item) {
  return pantryItems.some((pantryItem) => item.includes(pantryItem) || pantryItem.includes(item));
}

function isInFridge(item) {
  return state.fridge.some((fridgeItem) => item.includes(fridgeItem) || fridgeItem.includes(item));
}

function getShoppingCategory(item) {
  const category = Object.entries(shoppingCategories).find(([, keywords]) => {
    return keywords.some((keyword) => item.includes(keyword));
  });
  return category?.[0] || "其他";
}

function renderFridge() {
  fridgeChips.innerHTML = "";
  if (!state.fridge.length) {
    const empty = document.createElement("p");
    empty.className = "fridge-empty";
    empty.textContent = "还没有添加食材。";
    fridgeChips.appendChild(empty);
    return;
  }
  state.fridge.forEach((item) => {
    const chip = document.createElement("button");
    chip.className = "fridge-chip";
    chip.type = "button";
    chip.textContent = `${item} ×`;
    chip.addEventListener("click", () => removeFridgeItem(item));
    fridgeChips.appendChild(chip);
  });
}

function renderStats() {
  const weekPool = getModeRecipes();
  document.querySelector("#meatCount").textContent = weekPool.filter((recipe) => recipe.type === "荤").length;
  document.querySelector("#vegCount").textContent = weekPool.filter((recipe) => recipe.type === "素").length;
  document.querySelector("#quickCount").textContent = weekPool.filter((recipe) => recipe.time <= 20).length;
}

async function addCheckin() {
  const file = checkinPhoto.files[0];
  const name = checkinName.value.trim();
  if (!file || !name) {
    photoPickerText.textContent = "请选择图片并填写菜名";
    return;
  }

  const image = await readImageFile(file);
  const checkin = {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}`,
    name,
    image,
    date: new Date().toISOString(),
  };
  state.checkins = [checkin, ...state.checkins].slice(0, 60);
  saveCheckins();
  checkinForm.reset();
  photoPickerText.textContent = "上传今天做的菜";
  renderCheckins();
}

function readImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function renderCheckins() {
  checkinStats.innerHTML = "";
  checkinGallery.innerHTML = "";

  const total = state.checkins.length;
  const uniqueDays = new Set(state.checkins.map((checkin) => formatDate(checkin.date))).size;
  const latest = state.checkins[0] ? formatDate(state.checkins[0].date) : "还没开始";
  checkinStats.innerHTML = `
    <div><strong>${total}</strong><span>总打卡</span></div>
    <div><strong>${uniqueDays}</strong><span>做饭天数</span></div>
    <div><strong>${latest}</strong><span>最近一次</span></div>
  `;

  if (!state.checkins.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "还没有打卡。做完一道菜后上传照片，这里会变成你的做菜相册。";
    checkinGallery.appendChild(empty);
    return;
  }

  state.checkins.forEach((checkin) => {
    const card = document.createElement("article");
    card.className = "checkin-card";
    card.innerHTML = `
      <img src="${checkin.image}" alt="${checkin.name}" />
      <div class="checkin-card-body">
        <div>
          <h3>${checkin.name}</h3>
          <p>${formatDate(checkin.date)}</p>
        </div>
        <button class="checkin-delete" type="button" aria-label="删除 ${checkin.name}">×</button>
      </div>
    `;
    card.querySelector(".checkin-delete").addEventListener("click", () => removeCheckin(checkin.id));
    checkinGallery.appendChild(card);
  });
}

function removeCheckin(id) {
  state.checkins = state.checkins.filter((checkin) => checkin.id !== id);
  saveCheckins();
  renderCheckins();
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "numeric",
    day: "numeric",
  }).format(new Date(dateString));
}

function openLibrary() {
  libraryPanel.classList.add("open");
  libraryPanel.setAttribute("aria-hidden", "false");
  libraryOverlay.hidden = false;
  libraryToggle.setAttribute("aria-expanded", "true");
  document.body.classList.add("library-open");
}

function closeLibrary() {
  libraryPanel.classList.remove("open");
  libraryPanel.setAttribute("aria-hidden", "true");
  syncOverlay();
  libraryToggle.setAttribute("aria-expanded", "false");
  syncBodyOpenState();
}

function openFridge() {
  fridgePanel.classList.add("open");
  fridgePanel.setAttribute("aria-hidden", "false");
  fridgeOverlayOn();
  fridgeToggle.setAttribute("aria-expanded", "true");
  document.body.classList.add("library-open");
  fridgeInput.focus();
}

function closeFridge() {
  fridgePanel.classList.remove("open");
  fridgePanel.setAttribute("aria-hidden", "true");
  syncOverlay();
  fridgeToggle.setAttribute("aria-expanded", "false");
  syncBodyOpenState();
}

function fridgeOverlayOn() {
  libraryOverlay.hidden = false;
}

function syncOverlay() {
  libraryOverlay.hidden = !(libraryPanel.classList.contains("open") || fridgePanel.classList.contains("open"));
}

function syncBodyOpenState() {
  document.body.classList.toggle("library-open", !libraryOverlay.hidden);
}

function addFridgeItem(value) {
  const item = value.trim();
  if (!item || state.fridge.includes(item)) {
    return;
  }
  state.fridge = [...state.fridge, item];
  saveFridgeItems();
  state.shuffle = 0;
  render();
}

function removeFridgeItem(item) {
  state.fridge = state.fridge.filter((fridgeItem) => fridgeItem !== item);
  saveFridgeItems();
  render();
}

function loadFridgeItems() {
  try {
    return JSON.parse(localStorage.getItem("recipe-fridge-items")) || [];
  } catch (error) {
    return [];
  }
}

function saveFridgeItems() {
  localStorage.setItem("recipe-fridge-items", JSON.stringify(state.fridge));
}

function loadCheckins() {
  try {
    return JSON.parse(localStorage.getItem("recipe-checkins")) || [];
  } catch (error) {
    return [];
  }
}

function saveCheckins() {
  try {
    localStorage.setItem("recipe-checkins", JSON.stringify(state.checkins));
  } catch (error) {
    photoPickerText.textContent = "图片太大，换一张小一点的";
  }
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      return fallbackCopy(text);
    }
  }
  return fallbackCopy(text);
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  return copied;
}

init();
