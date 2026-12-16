/* ============================================================
 * 数据文件：两本 Reading A-Z A 级绘本的内容
 * 来源：
 *   A-16 Shapes in Nature  (Written by Rus Buyok)
 *   A-17 Spring and Fall   (Written by Gabriel Harper)
 * ============================================================ */


const BOOKS = [
  {
    id: 'shapes',
    title: 'Shapes in Nature',
    titleZh: '大自然中的形状',
    author: 'Rus Buyok',
    level: 'A',
    cover: 'assets/shapes-cover.jpg',
    accent: '#5bb8e8',
    color: '#eaf6fd',
    intro: '看一看，大自然里藏着哪些形状？',
    words: ['circle', 'square', 'triangle', 'oval', 'star', 'spiral', 'heart', 'shapes'],
    pages: [
      {
        img: 'assets/shapes-01.jpg',
        text: 'I see a circle shape.',
        zh: '我看到一个圆形。',
        key: 'circle',
        keyZh: '圆形',
        cheer: '猫头鹰的眼睛是圆圆的！'
      },
      {
        img: 'assets/shapes-02.jpg',
        text: 'I see a square shape.',
        zh: '我看到一个正方形。',
        key: 'square',
        keyZh: '正方形',
        cheer: '这块石头方方正正的！'
      },
      {
        img: 'assets/shapes-03.jpg',
        text: 'I see a triangle shape.',
        zh: '我看到一个三角形。',
        key: 'triangle',
        keyZh: '三角形',
        cheer: '找到三个角了吗？'
      },
      {
        img: 'assets/shapes-04.jpg',
        text: 'I see an oval shape.',
        zh: '我看到一个椭圆形。',
        key: 'oval',
        keyZh: '椭圆形',
        cheer: '椭圆像被拉长的圆！'
      },
      {
        img: 'assets/shapes-05.jpg',
        text: 'I see a star shape.',
        zh: '我看到一个星形。',
        key: 'star',
        keyZh: '星形',
        cheer: '像天上的小星星！'
      },
      {
        img: 'assets/shapes-06.jpg',
        text: 'I see a spiral shape.',
        zh: '我看到一个螺旋形。',
        key: 'spiral',
        keyZh: '螺旋形',
        cheer: '一圈一圈绕起来！'
      },
      {
        img: 'assets/shapes-07.jpg',
        text: 'I see a heart shape.',
        zh: '我看到一个心形。',
        key: 'heart',
        keyZh: '心形',
        cheer: '一颗爱心的形状！'
      },
      {
        img: 'assets/shapes-08.jpg',
        text: 'I see shapes.',
        zh: '我看到各种各样的形状。',
        key: 'shapes',
        keyZh: '形状（复数）',
        cheer: '大自然里到处都是形状！'
      }
    ]
  },
  {
    id: 'spring',
    title: 'Spring and Fall',
    titleZh: '春天和秋天',
    author: 'Gabriel Harper',
    level: 'A',
    cover: 'assets/spring-cover.jpg',
    accent: '#f0a13c',
    color: '#fff5e8',
    intro: '春天和秋天，大自然有什么不一样？',
    words: ['spring', 'fall', 'leaves', 'birds', 'corn', 'see', 'me'],
    pages: [
      {
        img: 'assets/spring-01.jpg',
        text: 'See leaves in spring.',
        zh: '在春天看到叶子。',
        key: 'spring',
        keyZh: '春天',
        cheer: '春天的叶子绿油油！'
      },
      {
        img: 'assets/spring-02.jpg',
        text: 'See leaves in fall.',
        zh: '在秋天看到叶子。',
        key: 'fall',
        keyZh: '秋天',
        cheer: '秋天的叶子变黄啦！'
      },
      {
        img: 'assets/spring-03.jpg',
        text: 'See birds in spring.',
        zh: '在春天看到小鸟。',
        key: 'birds',
        keyZh: '小鸟',
        cheer: '春天小鸟飞回来！'
      },
      {
        img: 'assets/spring-04.jpg',
        text: 'See birds in fall.',
        zh: '在秋天看到小鸟。',
        key: 'birds',
        keyZh: '小鸟',
        cheer: '秋天小鸟要南飞！'
      },
      {
        img: 'assets/spring-05.jpg',
        text: 'See corn in spring.',
        zh: '在春天看到玉米。',
        key: 'corn',
        keyZh: '玉米',
        cheer: '春天种下小玉米！'
      },
      {
        img: 'assets/spring-06.jpg',
        text: 'See corn in fall.',
        zh: '在秋天看到玉米。',
        key: 'corn',
        keyZh: '玉米',
        cheer: '秋天玉米成熟了！'
      },
      {
        img: 'assets/spring-07.jpg',
        text: 'See me in spring.',
        zh: '在春天看到我。',
        key: 'me',
        keyZh: '我',
        cheer: '春天里也有我！'
      },
      {
        img: 'assets/spring-08.jpg',
        text: 'See me in fall!',
        zh: '在秋天看到我！',
        key: 'me',
        keyZh: '我',
        cheer: '秋天里还有我！'
      }
    ]
  },
  {
    id: "maria",
    title: "Maria Counts Pumpkins",
    titleZh: "玛丽亚数南瓜",
    author: "Kitty Higgins",
    level: 'A',
    cover: "assets/maria-cover.jpg",
    accent: "#f0932b",
    color: "#fff3e6",
    intro: "数一数，玛丽亚有几个南瓜？",
    words: ["one", "two", "three", "four", "five", "six", "seven", "too many"],
    pages: [
      {
        img: "assets/maria-01.jpg",
        text: "Maria has one pumpkin.",
        zh: "玛丽亚有一个南瓜。",
        key: "one",
        keyZh: "一",
        cheer: "一个南瓜！"
      },
      {
        img: "assets/maria-02.jpg",
        text: "Maria has two pumpkins.",
        zh: "玛丽亚有两个南瓜。",
        key: "two",
        keyZh: "二",
        cheer: "两个南瓜啦！"
      },
      {
        img: "assets/maria-03.jpg",
        text: "Maria has three pumpkins.",
        zh: "玛丽亚有三个南瓜。",
        key: "three",
        keyZh: "三",
        cheer: "数到三！"
      },
      {
        img: "assets/maria-04.jpg",
        text: "Maria has four pumpkins.",
        zh: "玛丽亚有四个南瓜。",
        key: "four",
        keyZh: "四",
        cheer: "四个南瓜！"
      },
      {
        img: "assets/maria-05.jpg",
        text: "Maria has five pumpkins.",
        zh: "玛丽亚有五个南瓜。",
        key: "five",
        keyZh: "五",
        cheer: "数到五啦！"
      },
      {
        img: "assets/maria-06.jpg",
        text: "Maria has six pumpkins.",
        zh: "玛丽亚有六个南瓜。",
        key: "six",
        keyZh: "六",
        cheer: "六个南瓜！"
      },
      {
        img: "assets/maria-07.jpg",
        text: "Maria has seven pumpkins.",
        zh: "玛丽亚有七个南瓜。",
        key: "seven",
        keyZh: "七",
        cheer: "数到七！"
      },
      {
        img: "assets/maria-08.jpg",
        text: "Maria has too many pumpkins!",
        zh: "玛丽亚的南瓜太多了！",
        key: "too many",
        keyZh: "太多",
        cheer: "南瓜多得数不完！"
      }
    ]
  },
  {
    id: "carlos",
    title: "Carlos Counts Kittens",
    titleZh: "卡洛斯数小猫",
    author: "Lorena F. Di Bello",
    level: 'A',
    cover: "assets/carlos-cover.jpg",
    accent: "#e8a0bf",
    color: "#fff0f6",
    intro: "数一数，卡洛斯有几只小猫？",
    words: ["one", "two", "three", "four", "five", "six", "seven", "too many"],
    pages: [
      {
        img: "assets/carlos-01.jpg",
        text: "Carlos has one kitten.",
        zh: "卡洛斯有一只小猫。",
        key: "one",
        keyZh: "一",
        cheer: "一只小猫！"
      },
      {
        img: "assets/carlos-02.jpg",
        text: "Carlos has two kittens.",
        zh: "卡洛斯有两只小猫。",
        key: "two",
        keyZh: "二",
        cheer: "两只小猫啦！"
      },
      {
        img: "assets/carlos-03.jpg",
        text: "Carlos has three kittens.",
        zh: "卡洛斯有三只小猫。",
        key: "three",
        keyZh: "三",
        cheer: "数到三！"
      },
      {
        img: "assets/carlos-04.jpg",
        text: "Carlos has four kittens.",
        zh: "卡洛斯有四只小猫。",
        key: "four",
        keyZh: "四",
        cheer: "四只小猫！"
      },
      {
        img: "assets/carlos-05.jpg",
        text: "Carlos has five kittens.",
        zh: "卡洛斯有五只小猫。",
        key: "five",
        keyZh: "五",
        cheer: "数到五啦！"
      },
      {
        img: "assets/carlos-06.jpg",
        text: "Carlos has six kittens.",
        zh: "卡洛斯有六只小猫。",
        key: "six",
        keyZh: "六",
        cheer: "六只小猫！"
      },
      {
        img: "assets/carlos-07.jpg",
        text: "Carlos has seven kittens.",
        zh: "卡洛斯有七只小猫。",
        key: "seven",
        keyZh: "七",
        cheer: "数到七！"
      },
      {
        img: "assets/carlos-08.jpg",
        text: "Carlos has too many kittens!",
        zh: "卡洛斯的小猫太多了！",
        key: "too many",
        keyZh: "太多",
        cheer: "小猫多得数不完！"
      }
    ]
  },
  {
    id: "bedtime",
    title: "Bedtime Counting",
    titleZh: "睡前数数",
    author: "Melissa Benner",
    level: 'A',
    cover: "assets/bedtime-cover.jpg",
    accent: "#7c8fd6",
    color: "#eef0ff",
    intro: "睡觉前，一起来数小羊吧！",
    words: ["one", "two", "three", "four", "five", "six", "seven", "many"],
    pages: [
      {
        img: "assets/bedtime-01.jpg",
        text: "I count one sheep.",
        zh: "我数一只羊。",
        key: "one",
        keyZh: "一",
        cheer: "一只小羊！"
      },
      {
        img: "assets/bedtime-02.jpg",
        text: "I count two sheep.",
        zh: "我数两只羊。",
        key: "two",
        keyZh: "二",
        cheer: "两只小羊啦！"
      },
      {
        img: "assets/bedtime-03.jpg",
        text: "I count three sheep.",
        zh: "我数三只羊。",
        key: "three",
        keyZh: "三",
        cheer: "数到三！"
      },
      {
        img: "assets/bedtime-04.jpg",
        text: "I count four sheep.",
        zh: "我数四只羊。",
        key: "four",
        keyZh: "四",
        cheer: "四只小羊！"
      },
      {
        img: "assets/bedtime-05.jpg",
        text: "I count five sheep.",
        zh: "我数五只羊。",
        key: "five",
        keyZh: "五",
        cheer: "数到五啦！"
      },
      {
        img: "assets/bedtime-06.jpg",
        text: "I count six sheep.",
        zh: "我数六只羊。",
        key: "six",
        keyZh: "六",
        cheer: "六只小羊！"
      },
      {
        img: "assets/bedtime-07.jpg",
        text: "I count seven sheep.",
        zh: "我数七只羊。",
        key: "seven",
        keyZh: "七",
        cheer: "数到七！"
      },
      {
        img: "assets/bedtime-08.jpg",
        text: "I count many sheep!",
        zh: "我数好多羊！",
        key: "many",
        keyZh: "许多",
        cheer: "好多小羊，该睡觉啦！"
      }
    ]
  },
  {
    id: "bake",
    title: "Now We Bake!",
    titleZh: "现在我们来烘焙！",
    author: "Harriet Rosenbloom",
    level: 'A',
    cover: "assets/bake-cover.jpg",
    accent: "#e07a5f",
    color: "#fff0ea",
    intro: "做蛋糕要经过哪些步骤呢？",
    words: ["shop", "mix", "pour", "bake", "wait", "frost", "serve", "eat"],
    pages: [
      {
        img: "assets/bake-01.jpg",
        text: "Now we shop.",
        zh: "现在我们去采购。",
        key: "shop",
        keyZh: "采购",
        cheer: "买好材料！"
      },
      {
        img: "assets/bake-02.jpg",
        text: "Now we mix.",
        zh: "现在我们来搅拌。",
        key: "mix",
        keyZh: "搅拌",
        cheer: "搅一搅！"
      },
      {
        img: "assets/bake-03.jpg",
        text: "Now we pour.",
        zh: "现在我们来倒入。",
        key: "pour",
        keyZh: "倒入",
        cheer: "倒进模具！"
      },
      {
        img: "assets/bake-04.jpg",
        text: "Now we bake.",
        zh: "现在我们来烘烤。",
        key: "bake",
        keyZh: "烘烤",
        cheer: "放进烤箱！"
      },
      {
        img: "assets/bake-05.jpg",
        text: "Now we wait.",
        zh: "现在我们等一等。",
        key: "wait",
        keyZh: "等待",
        cheer: "耐心等待！"
      },
      {
        img: "assets/bake-06.jpg",
        text: "Now we frost.",
        zh: "现在我们抹糖霜。",
        key: "frost",
        keyZh: "抹糖霜",
        cheer: "甜甜的糖霜！"
      },
      {
        img: "assets/bake-07.jpg",
        text: "Now we serve.",
        zh: "现在我们端上桌。",
        key: "serve",
        keyZh: "端上",
        cheer: "分享给大家！"
      },
      {
        img: "assets/bake-08.jpg",
        text: "Now we eat!",
        zh: "现在我们开吃！",
        key: "eat",
        keyZh: "吃",
        cheer: "好好吃呀！"
      }
    ]
  },
  {
    id: "rain",
    title: "The Rainstorm",
    titleZh: "暴风雨",
    author: "Laura Tully Zwickl",
    level: 'A',
    cover: "assets/rain-cover.jpg",
    accent: "#4a90d9",
    color: "#e9f3ff",
    intro: "一场暴风雨里，能看到什么？",
    words: ["Sun", "sky", "clouds", "rain", "lightning", "puddle", "rainbow"],
    pages: [
      {
        img: "assets/rain-01.jpg",
        text: "I see the Sun.",
        zh: "我看见太阳。",
        key: "Sun",
        keyZh: "太阳",
        cheer: "暖暖的太阳！"
      },
      {
        img: "assets/rain-02.jpg",
        text: "I see the sky.",
        zh: "我看见天空。",
        key: "sky",
        keyZh: "天空",
        cheer: "蓝蓝的天空！"
      },
      {
        img: "assets/rain-03.jpg",
        text: "I see the clouds.",
        zh: "我看见云。",
        key: "clouds",
        keyZh: "云",
        cheer: "乌云来了！"
      },
      {
        img: "assets/rain-04.jpg",
        text: "I see the rain.",
        zh: "我看见雨。",
        key: "rain",
        keyZh: "雨",
        cheer: "下雨啦！"
      },
      {
        img: "assets/rain-05.jpg",
        text: "I see the lightning.",
        zh: "我看见闪电。",
        key: "lightning",
        keyZh: "闪电",
        cheer: "轰隆隆！"
      },
      {
        img: "assets/rain-06.jpg",
        text: "I see the puddle.",
        zh: "我看见水坑。",
        key: "puddle",
        keyZh: "水坑",
        cheer: "踩水坑真好玩！"
      },
      {
        img: "assets/rain-07.jpg",
        text: "I see the rainbow.",
        zh: "我看见彩虹。",
        key: "rainbow",
        keyZh: "彩虹",
        cheer: "雨过天晴啦！"
      },
      {
        img: "assets/rain-08.jpg",
        text: "I see the Sun.",
        zh: "我又看见太阳。",
        key: "Sun",
        keyZh: "太阳",
        cheer: "太阳出来啦！"
      }
    ]
  },
  {
    id: "insect",
    title: "This Insect",
    titleZh: "这只昆虫",
    author: "Nigel Pepperhouse",
    level: 'A',
    cover: "assets/insect-cover.jpg",
    accent: "#5aa469",
    color: "#eaf7ec",
    intro: "这些昆虫长什么样？",
    words: ["strong", "fast", "furry", "skinny", "shiny", "spotted", "striped", "beautiful"],
    pages: [
      {
        img: "assets/insect-01.jpg",
        text: "This insect is strong.",
        zh: "这只昆虫很强壮。",
        key: "strong",
        keyZh: "强壮的",
        cheer: "力气很大！"
      },
      {
        img: "assets/insect-02.jpg",
        text: "This insect is fast.",
        zh: "这只昆虫很快。",
        key: "fast",
        keyZh: "快的",
        cheer: "跑得飞快！"
      },
      {
        img: "assets/insect-03.jpg",
        text: "This insect is furry.",
        zh: "这只昆虫毛茸茸的。",
        key: "furry",
        keyZh: "毛茸茸的",
        cheer: "毛茸茸真可爱！"
      },
      {
        img: "assets/insect-04.jpg",
        text: "This insect is skinny.",
        zh: "这只昆虫很瘦。",
        key: "skinny",
        keyZh: "瘦的",
        cheer: "细细长长的！"
      },
      {
        img: "assets/insect-05.jpg",
        text: "This insect is shiny.",
        zh: "这只昆虫亮晶晶。",
        key: "shiny",
        keyZh: "闪亮的",
        cheer: "闪闪发光！"
      },
      {
        img: "assets/insect-06.jpg",
        text: "This insect is spotted.",
        zh: "这只昆虫有斑点。",
        key: "spotted",
        keyZh: "有斑点的",
        cheer: "身上有斑点！"
      },
      {
        img: "assets/insect-07.jpg",
        text: "This insect is striped.",
        zh: "这只昆虫有条纹。",
        key: "striped",
        keyZh: "有条纹的",
        cheer: "一条一条的！"
      },
      {
        img: "assets/insect-08.jpg",
        text: "This insect is beautiful.",
        zh: "这只昆虫很漂亮。",
        key: "beautiful",
        keyZh: "美丽的",
        cheer: "真漂亮呀！"
      }
    ]
  },
  {
    id: "snake",
    title: "Snake Colors",
    titleZh: "蛇的颜色",
    author: "Mary Ann Marazzi",
    level: 'A',
    cover: "assets/snake-cover.jpg",
    accent: "#6ab04c",
    color: "#eef8e8",
    intro: "这些蛇都有什么颜色？",
    words: ["white", "yellow", "orange", "blue", "green", "pink", "red", "black"],
    pages: [
      {
        img: "assets/snake-01.jpg",
        text: "This snake is white.",
        zh: "这条蛇是白色的。",
        key: "white",
        keyZh: "白色",
        cheer: "白白的蛇！"
      },
      {
        img: "assets/snake-02.jpg",
        text: "This snake is yellow.",
        zh: "这条蛇是黄色的。",
        key: "yellow",
        keyZh: "黄色",
        cheer: "黄黄的蛇！"
      },
      {
        img: "assets/snake-03.jpg",
        text: "This snake is orange.",
        zh: "这条蛇是橙色的。",
        key: "orange",
        keyZh: "橙色",
        cheer: "橙色的蛇！"
      },
      {
        img: "assets/snake-04.jpg",
        text: "This snake is blue.",
        zh: "这条蛇是蓝色的。",
        key: "blue",
        keyZh: "蓝色",
        cheer: "蓝蓝的蛇！"
      },
      {
        img: "assets/snake-05.jpg",
        text: "This snake is green.",
        zh: "这条蛇是绿色的。",
        key: "green",
        keyZh: "绿色",
        cheer: "绿绿的蛇！"
      },
      {
        img: "assets/snake-06.jpg",
        text: "This snake is pink.",
        zh: "这条蛇是粉色的。",
        key: "pink",
        keyZh: "粉色",
        cheer: "粉粉的蛇！"
      },
      {
        img: "assets/snake-07.jpg",
        text: "This snake is red.",
        zh: "这条蛇是红色的。",
        key: "red",
        keyZh: "红色",
        cheer: "红红的蛇！"
      },
      {
        img: "assets/snake-08.jpg",
        text: "This snake is black.",
        zh: "这条蛇是黑色的。",
        key: "black",
        keyZh: "黑色",
        cheer: "黑黑的蛇！"
      }
    ]
  },
  {
    id: "rabbits",
    title: "Rabbits",
    titleZh: "兔子",
    author: "Kim Brown",
    level: 'A',
    cover: "assets/rabbits-cover.jpg",
    accent: "#d98aa0",
    color: "#fff0f3",
    intro: "这些兔子有什么不一样？",
    words: ["big", "small", "black", "white", "fluffy", "tall", "short", "fast"],
    pages: [
      {
        img: "assets/rabbits-01.jpg",
        text: "This rabbit is big.",
        zh: "这只兔子很大。",
        key: "big",
        keyZh: "大的",
        cheer: "好大一只！"
      },
      {
        img: "assets/rabbits-02.jpg",
        text: "This rabbit is small.",
        zh: "这只兔子很小。",
        key: "small",
        keyZh: "小的",
        cheer: "好小一只！"
      },
      {
        img: "assets/rabbits-03.jpg",
        text: "This rabbit is black.",
        zh: "这只兔子是黑色的。",
        key: "black",
        keyZh: "黑色",
        cheer: "黑黑的兔子！"
      },
      {
        img: "assets/rabbits-04.jpg",
        text: "This rabbit is white.",
        zh: "这只兔子是白色的。",
        key: "white",
        keyZh: "白色",
        cheer: "白白的兔子！"
      },
      {
        img: "assets/rabbits-05.jpg",
        text: "This rabbit is fluffy.",
        zh: "这只兔子毛茸茸的。",
        key: "fluffy",
        keyZh: "毛茸茸的",
        cheer: "摸起来软软的！"
      },
      {
        img: "assets/rabbits-06.jpg",
        text: "This rabbit is tall.",
        zh: "这只兔子很高。",
        key: "tall",
        keyZh: "高的",
        cheer: "好高呀！"
      },
      {
        img: "assets/rabbits-07.jpg",
        text: "This rabbit is short.",
        zh: "这只兔子很矮。",
        key: "short",
        keyZh: "矮的",
        cheer: "好矮呀！"
      },
      {
        img: "assets/rabbits-08.jpg",
        text: "This rabbit is fast.",
        zh: "这只兔子跑得快。",
        key: "fast",
        keyZh: "快的",
        cheer: "跑得真快！"
      }
    ]
  },
  {
    id: "icolor",
    title: "I See My Colors",
    titleZh: "我看见我的颜色",
    author: "Maribeth Boelts",
    level: 'A',
    cover: "assets/icolor-cover.jpg",
    accent: "#e67e9b",
    color: "#fff0f6",
    intro: "你看见了哪些颜色？",
    words: ["blue", "green", "purple", "brown", "pink", "red", "orange", "gold"],
    pages: [
      {
        img: "assets/icolor-01.jpg",
        text: "I see blue.",
        zh: "我看见蓝色。",
        key: "blue",
        keyZh: "蓝色",
        cheer: "蓝蓝的！"
      },
      {
        img: "assets/icolor-02.jpg",
        text: "I see green.",
        zh: "我看见绿色。",
        key: "green",
        keyZh: "绿色",
        cheer: "绿绿的！"
      },
      {
        img: "assets/icolor-03.jpg",
        text: "I see purple.",
        zh: "我看见紫色。",
        key: "purple",
        keyZh: "紫色",
        cheer: "紫紫的！"
      },
      {
        img: "assets/icolor-04.jpg",
        text: "I see brown.",
        zh: "我看见棕色。",
        key: "brown",
        keyZh: "棕色",
        cheer: "棕棕的！"
      },
      {
        img: "assets/icolor-05.jpg",
        text: "I see pink.",
        zh: "我看见粉色。",
        key: "pink",
        keyZh: "粉色",
        cheer: "粉粉的！"
      },
      {
        img: "assets/icolor-06.jpg",
        text: "I see red.",
        zh: "我看见红色。",
        key: "red",
        keyZh: "红色",
        cheer: "红红的！"
      },
      {
        img: "assets/icolor-07.jpg",
        text: "I see orange.",
        zh: "我看见橙色。",
        key: "orange",
        keyZh: "橙色",
        cheer: "橙橙的！"
      },
      {
        img: "assets/icolor-08.jpg",
        text: "I see gold.",
        zh: "我看见金色。",
        key: "gold",
        keyZh: "金色",
        cheer: "金灿灿的！"
      }
    ]
  },
  {
    id: "bird",
    title: "Bird Colors",
    titleZh: "鸟的颜色",
    author: "Anthony Curran",
    level: 'A',
    cover: "assets/bird-cover.jpg",
    accent: "#3498db",
    color: "#eaf5ff",
    intro: "这些小鸟都有什么颜色？",
    words: ["green", "yellow", "red", "blue", "purple", "pink", "brown", "orange"],
    pages: [
      {
        img: "assets/bird-01.jpg",
        text: "This bird is green.",
        zh: "这只鸟是绿色的。",
        key: "green",
        keyZh: "绿色",
        cheer: "绿绿的鸟！"
      },
      {
        img: "assets/bird-02.jpg",
        text: "This bird is yellow.",
        zh: "这只鸟是黄色的。",
        key: "yellow",
        keyZh: "黄色",
        cheer: "黄黄的鸟！"
      },
      {
        img: "assets/bird-03.jpg",
        text: "This bird is red.",
        zh: "这只鸟是红色的。",
        key: "red",
        keyZh: "红色",
        cheer: "红红的鸟！"
      },
      {
        img: "assets/bird-04.jpg",
        text: "This bird is blue.",
        zh: "这只鸟是蓝色的。",
        key: "blue",
        keyZh: "蓝色",
        cheer: "蓝蓝的鸟！"
      },
      {
        img: "assets/bird-05.jpg",
        text: "This bird is purple.",
        zh: "这只鸟是紫色的。",
        key: "purple",
        keyZh: "紫色",
        cheer: "紫紫的鸟！"
      },
      {
        img: "assets/bird-06.jpg",
        text: "This bird is pink.",
        zh: "这只鸟是粉色的。",
        key: "pink",
        keyZh: "粉色",
        cheer: "粉粉的鸟！"
      },
      {
        img: "assets/bird-07.jpg",
        text: "This bird is brown.",
        zh: "这只鸟是棕色的。",
        key: "brown",
        keyZh: "棕色",
        cheer: "棕棕的鸟！"
      },
      {
        img: "assets/bird-08.jpg",
        text: "This bird is orange.",
        zh: "这只鸟是橙色的。",
        key: "orange",
        keyZh: "橙色",
        cheer: "橙橙的鸟！"
      }
    ]
  },
  {
    id: "halloween",
    title: "Halloween Pumpkins",
    titleZh: "万圣节南瓜",
    author: "Margot Oliver",
    level: 'A',
    cover: "assets/halloween-cover.jpg",
    accent: "#e8792b",
    color: "#fff0e4",
    intro: "万圣节，来做南瓜灯吧！",
    words: ["face", "cat", "ghost", "spider", "bat", "house", "monster", "Halloween"],
    pages: [
      {
        img: "assets/halloween-01.jpg",
        text: "Make a face pumpkin.",
        zh: "做一个鬼脸南瓜。",
        key: "face",
        keyZh: "脸",
        cheer: "鬼脸南瓜！"
      },
      {
        img: "assets/halloween-02.jpg",
        text: "Make a cat pumpkin.",
        zh: "做一个猫咪南瓜。",
        key: "cat",
        keyZh: "猫",
        cheer: "猫咪南瓜！"
      },
      {
        img: "assets/halloween-03.jpg",
        text: "Make a ghost pumpkin.",
        zh: "做一个幽灵南瓜。",
        key: "ghost",
        keyZh: "幽灵",
        cheer: "幽灵南瓜！"
      },
      {
        img: "assets/halloween-04.jpg",
        text: "Make a spider pumpkin.",
        zh: "做一个蜘蛛南瓜。",
        key: "spider",
        keyZh: "蜘蛛",
        cheer: "蜘蛛南瓜！"
      },
      {
        img: "assets/halloween-05.jpg",
        text: "Make a bat pumpkin.",
        zh: "做一个蝙蝠南瓜。",
        key: "bat",
        keyZh: "蝙蝠",
        cheer: "蝙蝠南瓜！"
      },
      {
        img: "assets/halloween-06.jpg",
        text: "Make a house pumpkin.",
        zh: "做一个房子南瓜。",
        key: "house",
        keyZh: "房子",
        cheer: "房子南瓜！"
      },
      {
        img: "assets/halloween-07.jpg",
        text: "Make a monster pumpkin.",
        zh: "做一个怪兽南瓜。",
        key: "monster",
        keyZh: "怪兽",
        cheer: "怪兽南瓜！"
      },
      {
        img: "assets/halloween-08.jpg",
        text: "Make Halloween pumpkins.",
        zh: "做万圣节南瓜吧。",
        key: "Halloween",
        keyZh: "万圣节",
        cheer: "万圣节快乐！"
      }
    ]
  },
  {
    id: "places",
    title: "Going Places",
    titleZh: "去游玩",
    author: "Chuck Garofano",
    level: 'A',
    cover: "assets/places-cover.jpg",
    accent: "#4aa3b8",
    color: "#e8f7fa",
    intro: "你可以坐什么交通工具去游玩？",
    words: ["plane", "train", "boat", "car", "bus", "bike", "skateboard", "horse"],
    pages: [
      {
        img: "assets/places-01.jpg",
        text: "You can go on a plane.",
        zh: "你可以坐飞机去。",
        key: "plane",
        keyZh: "飞机",
        cheer: "坐飞机啦！"
      },
      {
        img: "assets/places-02.jpg",
        text: "You can go on a train.",
        zh: "你可以坐火车去。",
        key: "train",
        keyZh: "火车",
        cheer: "坐火车啦！"
      },
      {
        img: "assets/places-03.jpg",
        text: "You can go on a boat.",
        zh: "你可以坐船去。",
        key: "boat",
        keyZh: "船",
        cheer: "坐船啦！"
      },
      {
        img: "assets/places-04.jpg",
        text: "You can go in a car.",
        zh: "你可以坐小汽车去。",
        key: "car",
        keyZh: "小汽车",
        cheer: "坐汽车啦！"
      },
      {
        img: "assets/places-05.jpg",
        text: "You can go in a bus.",
        zh: "你可以坐公交车去。",
        key: "bus",
        keyZh: "公交车",
        cheer: "坐公交啦！"
      },
      {
        img: "assets/places-06.jpg",
        text: "You can go on a bike.",
        zh: "你可以骑自行车去。",
        key: "bike",
        keyZh: "自行车",
        cheer: "骑车真开心！"
      },
      {
        img: "assets/places-07.jpg",
        text: "You can go on a skateboard.",
        zh: "你可以玩滑板去。",
        key: "skateboard",
        keyZh: "滑板",
        cheer: "玩滑板啦！"
      },
      {
        img: "assets/places-08.jpg",
        text: "You can go on a horse.",
        zh: "你可以骑马去。",
        key: "horse",
        keyZh: "马",
        cheer: "骑马真威风！"
      }
    ]
  }
];

/* 把句子拆成 {word, start, end}，用于逐词点读与卡拉OK高亮 */
function tokenize(sentence) {
  const tokens = [];
  const re = /\S+/g;
  let m;
  while ((m = re.exec(sentence)) !== null) {
    tokens.push({
      word: m[0],
      clean: m[0].replace(/[.,!?;:]/g, ''),
      start: m.index,
      end: m.index + m[0].length
    });
  }
  return tokens;
}
