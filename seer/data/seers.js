const SEERS = {
    "布布种子": {
        "name": "布布种子",
        "id": 1,
        "type": "草",
        "baseStats": {
            "total": 320,
            "hp": 55,
            "atk": 69,
            "def": 65,
            "spa": 45,
            "spd": 55,
            "spe": 31
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 18,
            "to": "布布草"
        },
        "minLevel": 1,
        "maxLevel": 17,
        "moves": "布布花"
    },
    "布布草": {
        "name": "布布草",
        "id": 2,
        "type": "草",
        "baseStats": {
            "total": 410,
            "hp": 75,
            "atk": 89,
            "def": 85,
            "spa": 55,
            "spd": 65,
            "spe": 41
        },
        "evolveFrom": {
            "level": 18,
            "from": "布布种子"
        },
        "evolveTo": {
            "level": 32,
            "to": "布布花"
        },
        "minLevel": 18,
        "maxLevel": 31,
        "moves": "布布花"
    },
    "布布花": {
        "name": "布布花",
        "id": 3,
        "type": "草",
        "baseStats": {
            "total": 525,
            "hp": 95,
            "atk": 109,
            "def": 105,
            "spa": 75,
            "spd": 85,
            "spe": 56
        },
        "evolveFrom": {
            "level": 32,
            "from": "布布草"
        },
        "evolveTo": null,
        "minLevel": 32,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 4,
                "name": "缩头"
            },
            {
                "level": 9,
                "name": "吸取"
            },
            {
                "level": 13,
                "name": "疾风刃"
            },
            {
                "level": 17,
                "name": "诅咒"
            },
            {
                "level": 22,
                "name": "齿突"
            },
            {
                "level": 27,
                "name": "强力吸取"
            },
            {
                "level": 32,
                "name": "舍身撞击"
            },
            {
                "level": 33,
                "name": "地震"
            },
            {
                "level": 34,
                "name": "寄生种子"
            },
            {
                "level": 39,
                "name": "光合作用"
            },
            {
                "level": 45,
                "name": "咬碎"
            },
            {
                "level": 51,
                "name": "超级吸取"
            },
            {
                "level": 57,
                "name": "飞叶风暴"
            }
        ]
    },
    "伊优": {
        "name": "伊优",
        "id": 4,
        "type": "水",
        "baseStats": {
            "total": 314,
            "hp": 53,
            "atk": 51,
            "def": 53,
            "spa": 61,
            "spd": 56,
            "spe": 40
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 16,
            "to": "尤里安"
        },
        "minLevel": 1,
        "maxLevel": 15,
        "moves": "巴鲁斯"
    },
    "尤里安": {
        "name": "尤里安",
        "id": 5,
        "type": "水",
        "baseStats": {
            "total": 405,
            "hp": 64,
            "atk": 66,
            "def": 68,
            "spa": 81,
            "spd": 76,
            "spe": 50
        },
        "evolveFrom": {
            "level": 16,
            "from": "伊优"
        },
        "evolveTo": {
            "level": 36,
            "to": "巴鲁斯"
        },
        "minLevel": 16,
        "maxLevel": 35,
        "moves": "巴鲁斯"
    },
    "巴鲁斯": {
        "name": "巴鲁斯",
        "id": 6,
        "type": "水",
        "baseStats": {
            "total": 535,
            "hp": 84,
            "atk": 86,
            "def": 88,
            "spa": 111,
            "spd": 101,
            "spe": 65
        },
        "evolveFrom": {
            "level": 36,
            "from": "尤里安"
        },
        "evolveTo": null,
        "minLevel": 36,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "拍打"
            },
            {
                "level": 4,
                "name": "鸣叫"
            },
            {
                "level": 8,
                "name": "泡沫"
            },
            {
                "level": 11,
                "name": "玩水"
            },
            {
                "level": 15,
                "name": "飞击"
            },
            {
                "level": 16,
                "name": "钢之爪"
            },
            {
                "level": 19,
                "name": "克制"
            },
            {
                "level": 24,
                "name": "泡沫光线"
            },
            {
                "level": 28,
                "name": "乱突"
            },
            {
                "level": 33,
                "name": "潮汐"
            },
            {
                "level": 36,
                "name": "剑舞"
            },
            {
                "level": 37,
                "name": "虚张声势"
            },
            {
                "level": 38,
                "name": "水流喷射"
            },
            {
                "level": 39,
                "name": "漩涡"
            },
            {
                "level": 46,
                "name": "白雾"
            },
            {
                "level": 52,
                "name": "猛攻"
            },
            {
                "level": 59,
                "name": "高压水枪"
            }
        ]
    },
    "小火猴": {
        "name": "小火猴",
        "id": 7,
        "type": "火",
        "baseStats": {
            "total": 309,
            "hp": 44,
            "atk": 58,
            "def": 44,
            "spa": 58,
            "spd": 44,
            "spe": 61
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 14,
            "to": "烈火猴"
        },
        "minLevel": 1,
        "maxLevel": 13,
        "moves": "烈焰猩猩"
    },
    "烈火猴": {
        "name": "烈火猴",
        "id": 8,
        "type": "火",
        "baseStats": {
            "total": 405,
            "hp": 64,
            "atk": 78,
            "def": 52,
            "spa": 78,
            "spd": 52,
            "spe": 81
        },
        "evolveFrom": {
            "level": 14,
            "from": "小火猴"
        },
        "evolveTo": {
            "level": 36,
            "to": "烈焰猩猩"
        },
        "minLevel": 14,
        "maxLevel": 35,
        "moves": "烈焰猩猩"
    },
    "烈焰猩猩": {
        "name": "烈焰猩猩",
        "id": 9,
        "type": "火",
        "baseStats": {
            "total": 534,
            "hp": 76,
            "atk": 104,
            "def": 71,
            "spa": 104,
            "spd": 71,
            "spe": 108
        },
        "evolveFrom": {
            "level": 36,
            "from": "烈火猴"
        },
        "evolveTo": null,
        "minLevel": 36,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "抓"
            },
            {
                "level": 3,
                "name": "瞪眼"
            },
            {
                "level": 7,
                "name": "火花"
            },
            {
                "level": 9,
                "name": "挑拨"
            },
            {
                "level": 14,
                "name": "音速拳"
            },
            {
                "level": 16,
                "name": "疯狂乱抓"
            },
            {
                "level": 19,
                "name": "火焰车"
            },
            {
                "level": 26,
                "name": "佯攻"
            },
            {
                "level": 29,
                "name": "折磨"
            },
            {
                "level": 36,
                "name": "惩罚"
            },
            {
                "level": 41,
                "name": "全力一击"
            },
            {
                "level": 45,
                "name": "火焰漩涡"
            },
            {
                "level": 53,
                "name": "冥想"
            },
            {
                "level": 57,
                "name": "烈焰冲撞"
            }
        ]
    },
    "皮皮": {
        "name": "皮皮",
        "id": 10,
        "type": "飞行",
        "baseStats": {
            "total": 245,
            "hp": 40,
            "atk": 55,
            "def": 30,
            "spa": 30,
            "spd": 30,
            "spe": 60
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 14,
            "to": "比波"
        },
        "minLevel": 1,
        "maxLevel": 13,
        "moves": "波克尔"
    },
    "比波": {
        "name": "比波",
        "id": 11,
        "type": "飞行",
        "baseStats": {
            "total": 340,
            "hp": 55,
            "atk": 75,
            "def": 50,
            "spa": 40,
            "spd": 40,
            "spe": 80
        },
        "evolveFrom": {
            "level": 14,
            "from": "皮皮"
        },
        "evolveTo": {
            "level": 34,
            "to": "波克尔"
        },
        "minLevel": 14,
        "maxLevel": 33,
        "moves": "波克尔"
    },
    "波克尔": {
        "name": "波克尔",
        "id": 12,
        "type": "飞行",
        "baseStats": {
            "total": 480,
            "hp": 85,
            "atk": 120,
            "def": 70,
            "spa": 50,
            "spd": 55,
            "spe": 100
        },
        "evolveFrom": {
            "level": 34,
            "from": "比波"
        },
        "evolveTo": null,
        "minLevel": 34,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 3,
                "name": "鸣叫"
            },
            {
                "level": 5,
                "name": "电光火石"
            },
            {
                "level": 9,
                "name": "飞翼拍击"
            },
            {
                "level": 13,
                "name": "诱惑"
            },
            {
                "level": 16,
                "name": "手下留情"
            },
            {
                "level": 18,
                "name": "同生共死"
            },
            {
                "level": 23,
                "name": "吹飞"
            },
            {
                "level": 28,
                "name": "燕返"
            },
            {
                "level": 33,
                "name": "突进"
            },
            {
                "level": 37,
                "name": "全力一击"
            },
            {
                "level": 41,
                "name": "高速移动"
            },
            {
                "level": 49,
                "name": "猛禽"
            }
        ]
    },
    "比比鼠": {
        "name": "比比鼠",
        "id": 13,
        "type": "电",
        "baseStats": {
            "total": 263,
            "hp": 45,
            "atk": 65,
            "def": 34,
            "spa": 40,
            "spd": 34,
            "spe": 45
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 15,
            "to": "闪电鼠"
        },
        "minLevel": 1,
        "maxLevel": 14,
        "moves": "天雷鼠"
    },
    "闪电鼠": {
        "name": "闪电鼠",
        "id": 14,
        "type": "电",
        "baseStats": {
            "total": 363,
            "hp": 60,
            "atk": 85,
            "def": 49,
            "spa": 60,
            "spd": 49,
            "spe": 60
        },
        "evolveFrom": {
            "level": 15,
            "from": "比比鼠"
        },
        "evolveTo": {
            "level": 30,
            "to": "天雷鼠"
        },
        "minLevel": 15,
        "maxLevel": 29,
        "moves": "天雷鼠"
    },
    "天雷鼠": {
        "name": "天雷鼠",
        "id": 15,
        "type": "电",
        "baseStats": {
            "total": 522,
            "hp": 80,
            "atk": 120,
            "def": 79,
            "spa": 95,
            "spd": 78,
            "spe": 70
        },
        "evolveFrom": {
            "level": 30,
            "from": "闪电鼠"
        },
        "evolveTo": null,
        "minLevel": 30,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 5,
                "name": "瞪眼"
            },
            {
                "level": 9,
                "name": "充电"
            },
            {
                "level": 13,
                "name": "齿突"
            },
            {
                "level": 18,
                "name": "电火花"
            },
            {
                "level": 23,
                "name": "吹飞"
            },
            {
                "level": 28,
                "name": "虚张声势"
            },
            {
                "level": 35,
                "name": "雷之牙"
            },
            {
                "level": 42,
                "name": "咬碎"
            },
            {
                "level": 49,
                "name": "鬼脸"
            },
            {
                "level": 56,
                "name": "放电"
            }
        ]
    },
    "仙人球": {
        "name": "仙人球",
        "id": 16,
        "type": "草",
        "baseStats": {
            "total": 318,
            "hp": 45,
            "atk": 49,
            "def": 49,
            "spa": 65,
            "spd": 65,
            "spe": 45
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 16,
            "to": "仙人掌"
        },
        "minLevel": 1,
        "maxLevel": 15,
        "moves": "巨型仙人掌"
    },
    "仙人掌": {
        "name": "仙人掌",
        "id": 17,
        "type": "草",
        "baseStats": {
            "total": 405,
            "hp": 60,
            "atk": 62,
            "def": 63,
            "spa": 80,
            "spd": 80,
            "spe": 60
        },
        "evolveFrom": {
            "level": 16,
            "from": "仙人球"
        },
        "evolveTo": {
            "level": 32,
            "to": "巨型仙人掌"
        },
        "minLevel": 16,
        "maxLevel": 31,
        "moves": "巨型仙人掌"
    },
    "巨型仙人掌": {
        "name": "巨型仙人掌",
        "id": 18,
        "type": "草",
        "baseStats": {
            "total": 525,
            "hp": 80,
            "atk": 82,
            "def": 83,
            "spa": 100,
            "spd": 100,
            "spe": 80
        },
        "evolveFrom": {
            "level": 32,
            "from": "仙人掌"
        },
        "evolveTo": null,
        "minLevel": 32,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 3,
                "name": "鸣叫"
            },
            {
                "level": 7,
                "name": "寄生种子"
            },
            {
                "level": 9,
                "name": "针刺"
            },
            {
                "level": 13,
                "name": "催眠粉"
            },
            {
                "level": 14,
                "name": "毒粉"
            },
            {
                "level": 15,
                "name": "突进"
            },
            {
                "level": 20,
                "name": "疾风刃"
            },
            {
                "level": 23,
                "name": "香甜气息"
            },
            {
                "level": 28,
                "name": "生长"
            },
            {
                "level": 31,
                "name": "舍身撞击"
            },
            {
                "level": 32,
                "name": "花瓣舞"
            },
            {
                "level": 45,
                "name": "光合作用"
            },
            {
                "level": 53,
                "name": "阳光烈焰"
            }
        ]
    },
    "利利": {
        "name": "利利",
        "id": 19,
        "type": "电",
        "baseStats": {
            "total": 280,
            "hp": 55,
            "atk": 40,
            "def": 40,
            "spa": 65,
            "spd": 45,
            "spe": 35
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 21,
            "to": "绵绵"
        },
        "minLevel": 1,
        "maxLevel": 20,
        "moves": "电击兔"
    },
    "绵绵": {
        "name": "绵绵",
        "id": 20,
        "type": "电",
        "baseStats": {
            "total": 370,
            "hp": 70,
            "atk": 55,
            "def": 55,
            "spa": 80,
            "spd": 65,
            "spe": 45
        },
        "evolveFrom": {
            "level": 21,
            "from": "利利"
        },
        "evolveTo": {
            "level": 37,
            "to": "电击兔"
        },
        "minLevel": 21,
        "maxLevel": 36,
        "moves": "电击兔"
    },
    "电击兔": {
        "name": "电击兔",
        "id": 21,
        "type": "电",
        "baseStats": {
            "total": 500,
            "hp": 90,
            "atk": 75,
            "def": 75,
            "spa": 115,
            "spd": 90,
            "spe": 55
        },
        "evolveFrom": {
            "level": 37,
            "from": "绵绵"
        },
        "evolveTo": null,
        "minLevel": 37,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 5,
                "name": "鸣叫"
            },
            {
                "level": 10,
                "name": "电磁波"
            },
            {
                "level": 18,
                "name": "鬼脸"
            },
            {
                "level": 21,
                "name": "电气震"
            },
            {
                "level": 25,
                "name": "充电"
            },
            {
                "level": 29,
                "name": "放电"
            },
            {
                "level": 33,
                "name": "火焰拳"
            },
            {
                "level": 38,
                "name": "雷电拳"
            },
            {
                "level": 42,
                "name": "电光波"
            },
            {
                "level": 51,
                "name": "光之壁"
            },
            {
                "level": 59,
                "name": "能量冲击"
            },
            {
                "level": 68,
                "name": "轰天雷"
            }
        ]
    },
    "毛毛": {
        "name": "毛毛",
        "id": 22,
        "type": "飞行",
        "baseStats": {
            "total": 261,
            "hp": 40,
            "atk": 45,
            "def": 40,
            "spa": 40,
            "spd": 35,
            "spe": 61
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 14,
            "to": "卡洛"
        },
        "minLevel": 1,
        "maxLevel": 13,
        "moves": "巴洛卡"
    },
    "卡洛": {
        "name": "卡洛",
        "id": 23,
        "type": "飞行",
        "baseStats": {
            "total": 364,
            "hp": 63,
            "atk": 60,
            "def": 55,
            "spa": 60,
            "spd": 50,
            "spe": 76
        },
        "evolveFrom": {
            "level": 14,
            "from": "毛毛"
        },
        "evolveTo": {
            "level": 34,
            "to": "巴洛卡"
        },
        "minLevel": 14,
        "maxLevel": 33,
        "moves": "巴洛卡"
    },
    "巴洛卡": {
        "name": "巴洛卡",
        "id": 24,
        "type": "飞行",
        "baseStats": {
            "total": 499,
            "hp": 83,
            "atk": 80,
            "def": 75,
            "spa": 95,
            "spd": 70,
            "spe": 96
        },
        "evolveFrom": {
            "level": 34,
            "from": "卡洛"
        },
        "evolveTo": null,
        "minLevel": 34,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 4,
                "name": "扔沙"
            },
            {
                "level": 9,
                "name": "旋风"
            },
            {
                "level": 13,
                "name": "电光火石"
            },
            {
                "level": 17,
                "name": "吹飞"
            },
            {
                "level": 22,
                "name": "龙卷风"
            },
            {
                "level": 27,
                "name": "风之舞"
            },
            {
                "level": 32,
                "name": "高速移动"
            },
            {
                "level": 38,
                "name": "飞翼拍击"
            },
            {
                "level": 44,
                "name": "栖息"
            },
            {
                "level": 50,
                "name": "顺风"
            },
            {
                "level": 56,
                "name": "模仿术"
            },
            {
                "level": 62,
                "name": "空气切裂"
            }
        ]
    },
    "幽浮": {
        "name": "幽浮",
        "id": 25,
        "type": "飞行",
        "baseStats": {
            "total": 262,
            "hp": 40,
            "atk": 60,
            "def": 30,
            "spa": 31,
            "spd": 31,
            "spe": 70
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 20,
            "to": "哈尔浮"
        },
        "minLevel": 1,
        "maxLevel": 19,
        "moves": "哈尔浮"
    },
    "哈尔浮": {
        "name": "哈尔浮",
        "id": 26,
        "type": "飞行",
        "baseStats": {
            "total": 457,
            "hp": 70,
            "atk": 100,
            "def": 70,
            "spa": 56,
            "spd": 61,
            "spe": 100
        },
        "evolveFrom": {
            "level": 20,
            "from": "幽浮"
        },
        "evolveTo": null,
        "minLevel": 20,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "飞击"
            },
            {
                "level": 4,
                "name": "加速"
            },
            {
                "level": 9,
                "name": "乱突"
            },
            {
                "level": 12,
                "name": "追击"
            },
            {
                "level": 15,
                "name": "瞪眼"
            },
            {
                "level": 18,
                "name": "燕返"
            },
            {
                "level": 23,
                "name": "模仿术"
            },
            {
                "level": 29,
                "name": "飞撞"
            },
            {
                "level": 35,
                "name": "快击"
            },
            {
                "level": 41,
                "name": "高速移动"
            },
            {
                "level": 47,
                "name": "栖息"
            },
            {
                "level": 52,
                "name": "旋转冲击"
            }
        ]
    },
    "小豆芽": {
        "name": "小豆芽",
        "id": 27,
        "type": "草",
        "baseStats": {
            "total": 300,
            "hp": 50,
            "atk": 75,
            "def": 35,
            "spa": 70,
            "spd": 30,
            "spe": 40
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 21,
            "to": "叮叮"
        },
        "minLevel": 1,
        "maxLevel": 20,
        "moves": "魔花仙子"
    },
    "叮叮": {
        "name": "叮叮",
        "id": 28,
        "type": "草",
        "baseStats": {
            "total": 390,
            "hp": 65,
            "atk": 90,
            "def": 50,
            "spa": 85,
            "spd": 45,
            "spe": 55
        },
        "evolveFrom": {
            "level": 21,
            "from": "小豆芽"
        },
        "evolveTo": {
            "level": 37,
            "to": "魔花仙子"
        },
        "minLevel": 21,
        "maxLevel": 36,
        "moves": "魔花仙子"
    },
    "魔花仙子": {
        "name": "魔花仙子",
        "id": 29,
        "type": "草",
        "baseStats": {
            "total": 490,
            "hp": 80,
            "atk": 115,
            "def": 65,
            "spa": 100,
            "spd": 60,
            "spe": 70
        },
        "evolveFrom": {
            "level": 37,
            "from": "叮叮"
        },
        "evolveTo": null,
        "minLevel": 37,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "针刺"
            },
            {
                "level": 5,
                "name": "生长"
            },
            {
                "level": 9,
                "name": "卷紧"
            },
            {
                "level": 13,
                "name": "催眠粉"
            },
            {
                "level": 16,
                "name": "毒粉"
            },
            {
                "level": 19,
                "name": "麻痹粉"
            },
            {
                "level": 23,
                "name": "溶解液"
            },
            {
                "level": 26,
                "name": "消化不良"
            },
            {
                "level": 28,
                "name": "香甜气息"
            },
            {
                "level": 30,
                "name": "胃液"
            },
            {
                "level": 32,
                "name": "疾风刃"
            },
            {
                "level": 34,
                "name": "刀叶"
            },
            {
                "level": 36,
                "name": "榨取"
            },
            {
                "level": 39,
                "name": "能量储存"
            },
            {
                "level": 41,
                "name": "能量吸收"
            },
            {
                "level": 47,
                "name": "能量放出"
            },
            {
                "level": 55,
                "name": "要害攻击"
            },
            {
                "level": 63,
                "name": "飞叶风暴"
            }
        ]
    },
    "贝尔": {
        "name": "贝尔",
        "id": 30,
        "type": "水",
        "baseStats": {
            "total": 314,
            "hp": 44,
            "atk": 48,
            "def": 65,
            "spa": 50,
            "spd": 64,
            "spe": 43
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 16,
            "to": "阿布"
        },
        "minLevel": 1,
        "maxLevel": 15,
        "moves": "巴拉龟"
    },
    "阿布": {
        "name": "阿布",
        "id": 31,
        "type": "水",
        "baseStats": {
            "total": 405,
            "hp": 59,
            "atk": 63,
            "def": 80,
            "spa": 65,
            "spd": 80,
            "spe": 58
        },
        "evolveFrom": {
            "level": 16,
            "from": "贝尔"
        },
        "evolveTo": {
            "level": 36,
            "to": "巴拉龟"
        },
        "minLevel": 16,
        "maxLevel": 35,
        "moves": "巴拉龟"
    },
    "巴拉龟": {
        "name": "巴拉龟",
        "id": 32,
        "type": "水",
        "baseStats": {
            "total": 530,
            "hp": 79,
            "atk": 83,
            "def": 100,
            "spa": 85,
            "spd": 105,
            "spe": 78
        },
        "evolveFrom": {
            "level": 36,
            "from": "阿布"
        },
        "evolveTo": null,
        "minLevel": 36,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 4,
                "name": "摇尾巴"
            },
            {
                "level": 7,
                "name": "泡沫"
            },
            {
                "level": 10,
                "name": "缩头"
            },
            {
                "level": 13,
                "name": "水枪"
            },
            {
                "level": 15,
                "name": "突破"
            },
            {
                "level": 19,
                "name": "高速旋转"
            },
            {
                "level": 23,
                "name": "保护"
            },
            {
                "level": 28,
                "name": "水之波动"
            },
            {
                "level": 33,
                "name": "水之尾"
            },
            {
                "level": 39,
                "name": "火箭头槌"
            },
            {
                "level": 43,
                "name": "铁臂"
            },
            {
                "level": 48,
                "name": "祈雨"
            },
            {
                "level": 53,
                "name": "高压水枪"
            },
            {
                "level": 61,
                "name": "光栅炮"
            }
        ]
    },
    "利牙鱼": {
        "name": "利牙鱼",
        "id": 33,
        "type": "水",
        "baseStats": {
            "total": 300,
            "hp": 45,
            "atk": 85,
            "def": 20,
            "spa": 65,
            "spd": 20,
            "spe": 65
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 20,
            "to": "钢牙鲨"
        },
        "minLevel": 1,
        "maxLevel": 19,
        "moves": "钢牙鲨"
    },
    "钢牙鲨": {
        "name": "钢牙鲨",
        "id": 34,
        "type": "水",
        "baseStats": {
            "total": 480,
            "hp": 70,
            "atk": 120,
            "def": 50,
            "spa": 95,
            "spd": 50,
            "spe": 95
        },
        "evolveFrom": {
            "level": 20,
            "from": "利牙鱼"
        },
        "evolveTo": null,
        "minLevel": 20,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "齿突"
            },
            {
                "level": 4,
                "name": "瞪眼"
            },
            {
                "level": 7,
                "name": "愤怒"
            },
            {
                "level": 10,
                "name": "蓄气"
            },
            {
                "level": 12,
                "name": "鬼脸"
            },
            {
                "level": 14,
                "name": "冰之牙"
            },
            {
                "level": 16,
                "name": "噪音"
            },
            {
                "level": 18,
                "name": "虚张声势"
            },
            {
                "level": 21,
                "name": "猛击"
            },
            {
                "level": 26,
                "name": "咬碎"
            },
            {
                "level": 30,
                "name": "水流喷射"
            },
            {
                "level": 34,
                "name": "突进"
            },
            {
                "level": 37,
                "name": "威慑"
            },
            {
                "level": 41,
                "name": "高速移动"
            },
            {
                "level": 46,
                "name": "切裂"
            },
            {
                "level": 50,
                "name": "佯攻"
            },
            {
                "level": 56,
                "name": "火箭头槌"
            },
            {
                "level": 62,
                "name": "钢牙击"
            }
        ]
    },
    "吉尔": {
        "name": "吉尔",
        "id": 35,
        "type": "火",
        "baseStats": {
            "total": 309,
            "hp": 39,
            "atk": 52,
            "def": 43,
            "spa": 60,
            "spd": 50,
            "spe": 65
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 20,
            "to": "里诺"
        },
        "minLevel": 1,
        "maxLevel": 19,
        "moves": "洛吉拉斯"
    },
    "里诺": {
        "name": "里诺",
        "id": 36,
        "type": "火",
        "baseStats": {
            "total": 405,
            "hp": 58,
            "atk": 64,
            "def": 58,
            "spa": 80,
            "spd": 65,
            "spe": 80
        },
        "evolveFrom": {
            "level": 20,
            "from": "吉尔"
        },
        "evolveTo": {
            "level": 36,
            "to": "洛吉拉斯"
        },
        "minLevel": 20,
        "maxLevel": 35,
        "moves": "洛吉拉斯"
    },
    "洛吉拉斯": {
        "name": "洛吉拉斯",
        "id": 37,
        "type": "火",
        "baseStats": {
            "total": 534,
            "hp": 78,
            "atk": 84,
            "def": 78,
            "spa": 109,
            "spd": 85,
            "spe": 100
        },
        "evolveFrom": {
            "level": 36,
            "from": "里诺"
        },
        "evolveTo": null,
        "minLevel": 36,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "抓"
            },
            {
                "level": 5,
                "name": "鸣叫"
            },
            {
                "level": 8,
                "name": "火花"
            },
            {
                "level": 12,
                "name": "烟幕"
            },
            {
                "level": 19,
                "name": "火之牙"
            },
            {
                "level": 24,
                "name": "鬼脸"
            },
            {
                "level": 29,
                "name": "龙之怒"
            },
            {
                "level": 33,
                "name": "切裂"
            },
            {
                "level": 38,
                "name": "龙之爪"
            },
            {
                "level": 41,
                "name": "热量集合"
            },
            {
                "level": 44,
                "name": "空气切裂"
            },
            {
                "level": 47,
                "name": "火焰喷射"
            },
            {
                "level": 51,
                "name": "暗影爪"
            },
            {
                "level": 53,
                "name": "意志集中"
            },
            {
                "level": 56,
                "name": "飞翼拍击"
            },
            {
                "level": 59,
                "name": "龙翔击"
            },
            {
                "level": 62,
                "name": "烈焰冲撞"
            },
            {
                "level": 67,
                "name": "高温旋风"
            }
        ]
    },
    "火炎贝": {
        "name": "火炎贝",
        "id": 38,
        "type": "火",
        "baseStats": {
            "total": 317,
            "hp": 52,
            "atk": 55,
            "def": 58,
            "spa": 60,
            "spd": 54,
            "spe": 38
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 17,
            "to": "贝拉米"
        },
        "minLevel": 1,
        "maxLevel": 16,
        "moves": "贝尔鲁斯"
    },
    "贝拉米": {
        "name": "贝拉米",
        "id": 39,
        "type": "火",
        "baseStats": {
            "total": 394,
            "hp": 67,
            "atk": 70,
            "def": 73,
            "spa": 70,
            "spd": 69,
            "spe": 45
        },
        "evolveFrom": {
            "level": 17,
            "from": "火炎贝"
        },
        "evolveTo": {
            "level": 34,
            "to": "贝尔鲁斯"
        },
        "minLevel": 17,
        "maxLevel": 33,
        "moves": "贝尔鲁斯"
    },
    "贝尔鲁斯": {
        "name": "贝尔鲁斯",
        "id": 40,
        "type": "火",
        "baseStats": {
            "total": 499,
            "hp": 92,
            "atk": 85,
            "def": 93,
            "spa": 85,
            "spd": 89,
            "spe": 55
        },
        "evolveFrom": {
            "level": 34,
            "from": "贝拉米"
        },
        "evolveTo": null,
        "minLevel": 34,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "冲顶"
            },
            {
                "level": 5,
                "name": "坚硬"
            },
            {
                "level": 9,
                "name": "火球"
            },
            {
                "level": 13,
                "name": "加温"
            },
            {
                "level": 18,
                "name": "旋转冲顶"
            },
            {
                "level": 21,
                "name": "致命撞击"
            },
            {
                "level": 24,
                "name": "烟幕"
            },
            {
                "level": 27,
                "name": "双管火焰"
            },
            {
                "level": 31,
                "name": "火焰碰撞"
            },
            {
                "level": 35,
                "name": "乾坤一击"
            },
            {
                "level": 38,
                "name": "冒火"
            },
            {
                "level": 41,
                "name": "炙热火焰"
            },
            {
                "level": 44,
                "name": "威慑"
            },
            {
                "level": 49,
                "name": "爆炎烈击"
            },
            {
                "level": 54,
                "name": "火射八方"
            }
        ]
    },
    "胡里亚": {
        "name": "胡里亚",
        "id": 41,
        "type": "火",
        "baseStats": {
            "total": 289,
            "hp": 38,
            "atk": 41,
            "def": 40,
            "spa": 50,
            "spd": 65,
            "spe": 55
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 30,
            "to": "里奥斯"
        },
        "minLevel": 1,
        "maxLevel": 29,
        "moves": "里奥斯"
    },
    "里奥斯": {
        "name": "里奥斯",
        "id": 42,
        "type": "火",
        "baseStats": {
            "total": 540,
            "hp": 73,
            "atk": 81,
            "def": 75,
            "spa": 111,
            "spd": 100,
            "spe": 100
        },
        "evolveFrom": {
            "level": 30,
            "from": "胡里亚"
        },
        "evolveTo": null,
        "minLevel": 30,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "电光火石"
            },
            {
                "level": 3,
                "name": "火花"
            },
            {
                "level": 5,
                "name": "摇尾巴"
            },
            {
                "level": 8,
                "name": "鬼火"
            },
            {
                "level": 12,
                "name": "火焰喷射"
            },
            {
                "level": 15,
                "name": "封印"
            },
            {
                "level": 18,
                "name": "螺旋火焰"
            },
            {
                "level": 21,
                "name": "神秘守护"
            },
            {
                "level": 24,
                "name": "报复"
            },
            {
                "level": 27,
                "name": "引诱"
            },
            {
                "level": 29,
                "name": "密集火网"
            },
            {
                "level": 32,
                "name": "回击"
            },
            {
                "level": 36,
                "name": "阴谋"
            },
            {
                "level": 41,
                "name": "火十字"
            },
            {
                "level": 47,
                "name": "幻影"
            },
            {
                "level": 51,
                "name": "怨念"
            },
            {
                "level": 56,
                "name": "烈火燎原"
            }
        ]
    },
    "罗奇": {
        "name": "罗奇",
        "id": 43,
        "type": "电",
        "baseStats": {
            "total": 205,
            "hp": 20,
            "atk": 40,
            "def": 15,
            "spa": 35,
            "spd": 35,
            "spe": 60
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 21,
            "to": "基罗拉"
        },
        "minLevel": 1,
        "maxLevel": 20,
        "moves": "西萨琉拉"
    },
    "基罗拉": {
        "name": "基罗拉",
        "id": 44,
        "type": "电",
        "baseStats": {
            "total": 300,
            "hp": 35,
            "atk": 55,
            "def": 30,
            "spa": 50,
            "spd": 40,
            "spe": 90
        },
        "evolveFrom": {
            "level": 21,
            "from": "罗奇"
        },
        "evolveTo": {
            "level": 38,
            "to": "西萨琉拉"
        },
        "minLevel": 21,
        "maxLevel": 37,
        "moves": "西萨琉拉"
    },
    "西萨琉拉": {
        "name": "西萨琉拉",
        "id": 45,
        "type": "电",
        "baseStats": {
            "total": 495,
            "hp": 70,
            "atk": 90,
            "def": 55,
            "spa": 100,
            "spd": 80,
            "spe": 100
        },
        "evolveFrom": {
            "level": 38,
            "from": "基罗拉"
        },
        "evolveTo": null,
        "minLevel": 38,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 5,
                "name": "电磁波"
            },
            {
                "level": 10,
                "name": "电气震"
            },
            {
                "level": 16,
                "name": "阴谋"
            },
            {
                "level": 22,
                "name": "电光火石"
            },
            {
                "level": 25,
                "name": "电光弹"
            },
            {
                "level": 28,
                "name": "高速移动"
            },
            {
                "level": 31,
                "name": "佯攻"
            },
            {
                "level": 34,
                "name": "铁头功"
            },
            {
                "level": 37,
                "name": "电光射线"
            },
            {
                "level": 40,
                "name": "电流撞击"
            },
            {
                "level": 43,
                "name": "电磁炮"
            },
            {
                "level": 46,
                "name": "光之壁"
            },
            {
                "level": 49,
                "name": "雷光击"
            },
            {
                "level": 52,
                "name": "电光轮"
            },
            {
                "level": 55,
                "name": "充电"
            },
            {
                "level": 58,
                "name": "雷霆万钧"
            },
            {
                "level": 61,
                "name": "雷神"
            }
        ]
    },
    "小蘑菇": {
        "name": "小蘑菇",
        "id": 46,
        "type": "草",
        "baseStats": {
            "total": 275,
            "hp": 50,
            "atk": 45,
            "def": 50,
            "spa": 45,
            "spd": 55,
            "spe": 30
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 20,
            "to": "蘑菇怪"
        },
        "minLevel": 1,
        "maxLevel": 19,
        "moves": "蘑菇怪"
    },
    "蘑菇怪": {
        "name": "蘑菇怪",
        "id": 47,
        "type": "草",
        "baseStats": {
            "total": 505,
            "hp": 90,
            "atk": 85,
            "def": 90,
            "spa": 85,
            "spd": 95,
            "spe": 60
        },
        "evolveFrom": {
            "level": 20,
            "from": "小蘑菇"
        },
        "evolveTo": null,
        "minLevel": 20,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 4,
                "name": "瞪眼"
            },
            {
                "level": 7,
                "name": "针刺"
            },
            {
                "level": 10,
                "name": "毒粉"
            },
            {
                "level": 13,
                "name": "弹跳踢"
            },
            {
                "level": 17,
                "name": "毒泡"
            },
            {
                "level": 21,
                "name": "毒气冲击"
            },
            {
                "level": 24,
                "name": "栖息"
            },
            {
                "level": 27,
                "name": "毒雾"
            },
            {
                "level": 31,
                "name": "毒气集中"
            },
            {
                "level": 35,
                "name": "地震"
            },
            {
                "level": 39,
                "name": "四方刀叶"
            },
            {
                "level": 43,
                "name": "防护罩"
            },
            {
                "level": 47,
                "name": "泰山压顶"
            },
            {
                "level": 51,
                "name": "光能射线"
            },
            {
                "level": 55,
                "name": "光源波"
            }
        ]
    },
    "索拉": {
        "name": "索拉",
        "id": 48,
        "type": "冰",
        "baseStats": {
            "total": 327,
            "hp": 54,
            "atk": 56,
            "def": 48,
            "spa": 65,
            "spd": 53,
            "spe": 51
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 18,
            "to": "赫拉丝"
        },
        "minLevel": 1,
        "maxLevel": 17,
        "moves": "阿克希亚"
    },
    "赫拉丝": {
        "name": "赫拉丝",
        "id": 49,
        "type": "冰",
        "baseStats": {
            "total": 437,
            "hp": 69,
            "atk": 76,
            "def": 63,
            "spa": 90,
            "spd": 73,
            "spe": 66
        },
        "evolveFrom": {
            "level": 18,
            "from": "索拉"
        },
        "evolveTo": {
            "level": 38,
            "to": "阿克希亚"
        },
        "minLevel": 18,
        "maxLevel": 37,
        "moves": "阿克希亚"
    },
    "阿克希亚": {
        "name": "阿克希亚",
        "id": 50,
        "type": "冰",
        "baseStats": {
            "total": 572,
            "hp": 89,
            "atk": 101,
            "def": 83,
            "spa": 120,
            "spd": 93,
            "spe": 86
        },
        "evolveFrom": {
            "level": 38,
            "from": "赫拉丝"
        },
        "evolveTo": null,
        "minLevel": 38,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "冰之刃"
            },
            {
                "level": 5,
                "name": "甩尾"
            },
            {
                "level": 9,
                "name": "霜甲"
            },
            {
                "level": 13,
                "name": "冰甲"
            },
            {
                "level": 17,
                "name": "冷冻光线"
            },
            {
                "level": 20,
                "name": "寒冰冻气"
            },
            {
                "level": 25,
                "name": "破冰尾"
            },
            {
                "level": 30,
                "name": "寒流"
            },
            {
                "level": 35,
                "name": "玄冰箭"
            },
            {
                "level": 40,
                "name": "碎冰"
            },
            {
                "level": 43,
                "name": "寒冰护体"
            },
            {
                "level": 47,
                "name": "凝冻冰雹"
            },
            {
                "level": 50,
                "name": "冰封"
            },
            {
                "level": 55,
                "name": "冰天雪地"
            },
            {
                "level": 60,
                "name": "圣灵闪"
            },
            {
                "level": 67,
                "name": "极冰风暴"
            },
            {
                "level": 75,
                "name": "极度冰点"
            }
        ]
    },
    "玄冰兽": {
        "name": "玄冰兽",
        "id": 51,
        "type": "冰",
        "baseStats": {
            "total": 310,
            "hp": 50,
            "atk": 67,
            "def": 55,
            "spa": 52,
            "spd": 42,
            "spe": 44
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 27,
            "to": "急冻兽"
        },
        "minLevel": 1,
        "maxLevel": 26,
        "moves": "急冻兽"
    },
    "急冻兽": {
        "name": "急冻兽",
        "id": 52,
        "type": "冰",
        "baseStats": {
            "total": 500,
            "hp": 75,
            "atk": 112,
            "def": 90,
            "spa": 87,
            "spd": 67,
            "spe": 69
        },
        "evolveFrom": {
            "level": 27,
            "from": "玄冰兽"
        },
        "evolveTo": null,
        "minLevel": 27,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "拍打"
            },
            {
                "level": 5,
                "name": "冷冻光线"
            },
            {
                "level": 10,
                "name": "冰甲"
            },
            {
                "level": 15,
                "name": "降温"
            },
            {
                "level": 20,
                "name": "玄冰锥"
            },
            {
                "level": 25,
                "name": "冰冻击打"
            },
            {
                "level": 30,
                "name": "突破"
            },
            {
                "level": 34,
                "name": "冷冻气"
            },
            {
                "level": 38,
                "name": "冰之爪"
            },
            {
                "level": 42,
                "name": "冻结之风"
            },
            {
                "level": 45,
                "name": "霜冻"
            },
            {
                "level": 48,
                "name": "猛攻"
            },
            {
                "level": 52,
                "name": "急冻光波"
            },
            {
                "level": 55,
                "name": "冰凌镜"
            },
            {
                "level": 58,
                "name": "裂冰连击"
            },
            {
                "level": 61,
                "name": "冰天雪地"
            },
            {
                "level": 66,
                "name": "零度冰破"
            }
        ]
    },
    "莫比": {
        "name": "莫比",
        "id": 53,
        "type": "地面",
        "baseStats": {
            "total": 279,
            "hp": 53,
            "atk": 66,
            "def": 47,
            "spa": 35,
            "spd": 40,
            "spe": 38
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 17,
            "to": "格格尔"
        },
        "minLevel": 1,
        "maxLevel": 16,
        "moves": "鲁加斯"
    },
    "格格尔": {
        "name": "格格尔",
        "id": 54,
        "type": "地面",
        "baseStats": {
            "total": 384,
            "hp": 68,
            "atk": 86,
            "def": 67,
            "spa": 55,
            "spd": 55,
            "spe": 53
        },
        "evolveFrom": {
            "level": 17,
            "from": "莫比"
        },
        "evolveTo": {
            "level": 37,
            "to": "鲁加斯"
        },
        "minLevel": 17,
        "maxLevel": 36,
        "moves": "鲁加斯"
    },
    "鲁加斯": {
        "name": "鲁加斯",
        "id": 55,
        "type": "地面",
        "baseStats": {
            "total": 504,
            "hp": 88,
            "atk": 111,
            "def": 87,
            "spa": 75,
            "spd": 75,
            "spe": 68
        },
        "evolveFrom": {
            "level": 37,
            "from": "格格尔"
        },
        "evolveTo": null,
        "minLevel": 37,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "冲顶"
            },
            {
                "level": 5,
                "name": "坚硬"
            },
            {
                "level": 9,
                "name": "震动打击"
            },
            {
                "level": 12,
                "name": "瞄准"
            },
            {
                "level": 15,
                "name": "地裂"
            },
            {
                "level": 20,
                "name": "猛击"
            },
            {
                "level": 23,
                "name": "扔沙"
            },
            {
                "level": 26,
                "name": "尘土飞扬"
            },
            {
                "level": 30,
                "name": "碎裂撞击"
            },
            {
                "level": 34,
                "name": "大地之力"
            },
            {
                "level": 39,
                "name": "地震"
            },
            {
                "level": 43,
                "name": "泥浆翻滚"
            },
            {
                "level": 47,
                "name": "大地之墙"
            },
            {
                "level": 51,
                "name": "沙尘暴"
            },
            {
                "level": 55,
                "name": "爆裂拳"
            }
        ]
    },
    "奇洛": {
        "name": "奇洛",
        "id": 56,
        "type": "地面",
        "baseStats": {
            "total": 275,
            "hp": 55,
            "atk": 54,
            "def": 55,
            "spa": 30,
            "spd": 48,
            "spe": 33
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 16,
            "to": "杰拉特"
        },
        "minLevel": 1,
        "maxLevel": 15,
        "moves": "塔奇拉顿"
    },
    "杰拉特": {
        "name": "杰拉特",
        "id": 57,
        "type": "地面",
        "baseStats": {
            "total": 375,
            "hp": 75,
            "atk": 74,
            "def": 70,
            "spa": 40,
            "spd": 68,
            "spe": 48
        },
        "evolveFrom": {
            "level": 16,
            "from": "奇洛"
        },
        "evolveTo": {
            "level": 35,
            "to": "塔奇拉顿"
        },
        "minLevel": 16,
        "maxLevel": 34,
        "moves": "塔奇拉顿"
    },
    "塔奇拉顿": {
        "name": "塔奇拉顿",
        "id": 58,
        "type": "地面",
        "baseStats": {
            "total": 490,
            "hp": 100,
            "atk": 99,
            "def": 90,
            "spa": 50,
            "spd": 88,
            "spe": 63
        },
        "evolveFrom": {
            "level": 35,
            "from": "杰拉特"
        },
        "evolveTo": null,
        "minLevel": 35,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "叩击"
            },
            {
                "level": 5,
                "name": "瞪眼"
            },
            {
                "level": 10,
                "name": "冲撞"
            },
            {
                "level": 15,
                "name": "灰尘"
            },
            {
                "level": 19,
                "name": "冲锋"
            },
            {
                "level": 23,
                "name": "大地之墙"
            },
            {
                "level": 27,
                "name": "大地之拳"
            },
            {
                "level": 31,
                "name": "威慑"
            },
            {
                "level": 36,
                "name": "碎裂撞击"
            },
            {
                "level": 40,
                "name": "超重拳"
            },
            {
                "level": 44,
                "name": "大地之盾"
            },
            {
                "level": 48,
                "name": "硬化冲击"
            },
            {
                "level": 52,
                "name": "反击风暴"
            },
            {
                "level": 57,
                "name": "冲烈破"
            }
        ]
    },
    "西塔": {
        "name": "西塔",
        "id": 59,
        "type": "机械",
        "baseStats": {
            "total": 310,
            "hp": 54,
            "atk": 48,
            "def": 46,
            "spa": 60,
            "spd": 57,
            "spe": 45
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 18,
            "to": "铁达斯"
        },
        "minLevel": 1,
        "maxLevel": 17,
        "moves": "雷吉欧斯"
    },
    "铁达斯": {
        "name": "铁达斯",
        "id": 60,
        "type": "机械",
        "baseStats": {
            "total": 415,
            "hp": 69,
            "atk": 63,
            "def": 66,
            "spa": 80,
            "spd": 77,
            "spe": 60
        },
        "evolveFrom": {
            "level": 18,
            "from": "西塔"
        },
        "evolveTo": {
            "level": 38,
            "to": "雷吉欧斯"
        },
        "minLevel": 18,
        "maxLevel": 37,
        "moves": "雷吉欧斯"
    },
    "雷吉欧斯": {
        "name": "雷吉欧斯",
        "id": 61,
        "type": "机械",
        "baseStats": {
            "total": 545,
            "hp": 89,
            "atk": 83,
            "def": 86,
            "spa": 110,
            "spd": 97,
            "spe": 80
        },
        "evolveFrom": {
            "level": 38,
            "from": "铁达斯"
        },
        "evolveTo": null,
        "minLevel": 38,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 5,
                "name": "金属声波"
            },
            {
                "level": 11,
                "name": "钢之爪"
            },
            {
                "level": 16,
                "name": "合金铁弹"
            },
            {
                "level": 20,
                "name": "散弹速射"
            },
            {
                "level": 24,
                "name": "铁臂"
            },
            {
                "level": 28,
                "name": "猛击"
            },
            {
                "level": 32,
                "name": "引力磁场"
            },
            {
                "level": 36,
                "name": "金属爆破"
            },
            {
                "level": 40,
                "name": "电光射线"
            },
            {
                "level": 43,
                "name": "电流撞击"
            },
            {
                "level": 47,
                "name": "充能"
            },
            {
                "level": 50,
                "name": "全弹发射"
            },
            {
                "level": 54,
                "name": "钢铁冲击"
            },
            {
                "level": 57,
                "name": "全副武装"
            },
            {
                "level": 60,
                "name": "加农光波"
            },
            {
                "level": 65,
                "name": "能量轰击"
            }
        ]
    },
    "格林": {
        "name": "格林",
        "id": 62,
        "type": "地面",
        "baseStats": {
            "total": 286,
            "hp": 50,
            "atk": 48,
            "def": 42,
            "spa": 55,
            "spd": 46,
            "spe": 45
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 16,
            "to": "格力姆"
        },
        "minLevel": 1,
        "maxLevel": 15,
        "moves": "格鲁奇高"
    },
    "格力姆": {
        "name": "格力姆",
        "id": 63,
        "type": "地面",
        "baseStats": {
            "total": 381,
            "hp": 65,
            "atk": 63,
            "def": 57,
            "spa": 75,
            "spd": 61,
            "spe": 60
        },
        "evolveFrom": {
            "level": 16,
            "from": "格林"
        },
        "evolveTo": {
            "level": 36,
            "to": "格鲁奇高"
        },
        "minLevel": 16,
        "maxLevel": 35,
        "moves": "格鲁奇高"
    },
    "格鲁奇高": {
        "name": "格鲁奇高",
        "id": 64,
        "type": "地面",
        "baseStats": {
            "total": 506,
            "hp": 85,
            "atk": 83,
            "def": 77,
            "spa": 105,
            "spd": 81,
            "spe": 75
        },
        "evolveFrom": {
            "level": 36,
            "from": "格力姆"
        },
        "evolveTo": null,
        "minLevel": 36,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 5,
                "name": "灰尘"
            },
            {
                "level": 10,
                "name": "连打"
            },
            {
                "level": 15,
                "name": "尘土"
            },
            {
                "level": 20,
                "name": "卷土"
            },
            {
                "level": 24,
                "name": "沙暴连打"
            },
            {
                "level": 28,
                "name": "飞泥"
            },
            {
                "level": 32,
                "name": "土龙闪"
            },
            {
                "level": 37,
                "name": "沙暴冲撞"
            },
            {
                "level": 41,
                "name": "沙尘冲击"
            },
            {
                "level": 45,
                "name": "神秘之力"
            },
            {
                "level": 49,
                "name": "烈冲破"
            },
            {
                "level": 53,
                "name": "地之守护"
            },
            {
                "level": 57,
                "name": "沙尘烈冲"
            },
            {
                "level": 62,
                "name": "天摇地动"
            }
        ]
    },
    "林克": {
        "name": "林克",
        "id": 65,
        "type": "冰",
        "baseStats": {
            "total": 305,
            "hp": 49,
            "atk": 47,
            "def": 43,
            "spa": 60,
            "spd": 51,
            "spe": 55
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 17,
            "to": "林斯奇"
        },
        "minLevel": 1,
        "maxLevel": 16,
        "moves": "布林克斯"
    },
    "林斯奇": {
        "name": "林斯奇",
        "id": 66,
        "type": "冰",
        "baseStats": {
            "total": 405,
            "hp": 64,
            "atk": 62,
            "def": 58,
            "spa": 80,
            "spd": 66,
            "spe": 75
        },
        "evolveFrom": {
            "level": 17,
            "from": "林克"
        },
        "evolveTo": {
            "level": 36,
            "to": "布林克斯"
        },
        "minLevel": 17,
        "maxLevel": 35,
        "moves": "布林克斯"
    },
    "布林克斯": {
        "name": "布林克斯",
        "id": 67,
        "type": "冰",
        "baseStats": {
            "total": 525,
            "hp": 79,
            "atk": 82,
            "def": 78,
            "spa": 105,
            "spd": 86,
            "spe": 95
        },
        "evolveFrom": {
            "level": 36,
            "from": "林斯奇"
        },
        "evolveTo": null,
        "minLevel": 36,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "抓"
            },
            {
                "level": 5,
                "name": "冰霜"
            },
            {
                "level": 10,
                "name": "冷气泡"
            },
            {
                "level": 15,
                "name": "寒冰冻气"
            },
            {
                "level": 19,
                "name": "疯狂乱抓"
            },
            {
                "level": 23,
                "name": "冰之爪"
            },
            {
                "level": 27,
                "name": "宝石能量"
            },
            {
                "level": 31,
                "name": "冰凌之光"
            },
            {
                "level": 35,
                "name": "裂冰连击"
            },
            {
                "level": 39,
                "name": "裂空刃"
            },
            {
                "level": 43,
                "name": "冷冻气"
            },
            {
                "level": 47,
                "name": "宝石光线"
            },
            {
                "level": 51,
                "name": "凝结之气"
            },
            {
                "level": 55,
                "name": "宝石原力"
            },
            {
                "level": 59,
                "name": "月光闪"
            },
            {
                "level": 64,
                "name": "聚能光炮"
            }
        ]
    },
    "米拉美": {
        "name": "米拉美",
        "id": 68,
        "type": "飞行",
        "baseStats": {
            "total": 323,
            "hp": 50,
            "atk": 55,
            "def": 40,
            "spa": 60,
            "spd": 43,
            "spe": 75
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 28,
            "to": "提亚斯"
        },
        "minLevel": 1,
        "maxLevel": 27,
        "moves": "提亚斯"
    },
    "提亚斯": {
        "name": "提亚斯",
        "id": 69,
        "type": "飞行",
        "baseStats": {
            "total": 528,
            "hp": 80,
            "atk": 90,
            "def": 75,
            "spa": 100,
            "spd": 78,
            "spe": 105
        },
        "evolveFrom": {
            "level": 28,
            "from": "米拉美"
        },
        "evolveTo": null,
        "minLevel": 28,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "突击"
            },
            {
                "level": 4,
                "name": "瞪眼"
            },
            {
                "level": 8,
                "name": "旋风"
            },
            {
                "level": 12,
                "name": "飞翼拍击"
            },
            {
                "level": 16,
                "name": "飓风"
            },
            {
                "level": 20,
                "name": "高速移动"
            },
            {
                "level": 24,
                "name": "飞翼连击"
            },
            {
                "level": 27,
                "name": "羽翼飞散"
            },
            {
                "level": 30,
                "name": "飞空斩"
            },
            {
                "level": 34,
                "name": "精神干涉"
            },
            {
                "level": 38,
                "name": "飞翔之光"
            },
            {
                "level": 42,
                "name": "飞空俯冲"
            },
            {
                "level": 46,
                "name": "精神同步"
            },
            {
                "level": 50,
                "name": "螺旋烈风"
            },
            {
                "level": 54,
                "name": "愤怒意志"
            },
            {
                "level": 59,
                "name": "魔能暴风"
            }
        ]
    },
    "雷伊": {
        "name": "雷伊",
        "id": 70,
        "type": "电",
        "baseStats": {
            "total": 610,
            "hp": 101,
            "atk": 118,
            "def": 85,
            "spa": 105,
            "spd": 87,
            "spe": 114
        },
        "evolveFrom": null,
        "evolveTo": null,
        "minLevel": 1,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "抓"
            },
            {
                "level": 4,
                "name": "充电"
            },
            {
                "level": 8,
                "name": "风驰电掣"
            },
            {
                "level": 12,
                "name": "雷电击"
            },
            {
                "level": 16,
                "name": "瞪眼"
            },
            {
                "level": 20,
                "name": "闪光击"
            },
            {
                "level": 24,
                "name": "电击光束"
            },
            {
                "level": 28,
                "name": "雷祭"
            },
            {
                "level": 32,
                "name": "放电"
            },
            {
                "level": 36,
                "name": "惊雷切"
            },
            {
                "level": 40,
                "name": "电闪雷鸣"
            },
            {
                "level": 43,
                "name": "雷雨天"
            },
            {
                "level": 47,
                "name": "霹雳斩"
            },
            {
                "level": 51,
                "name": "万丈光芒"
            },
            {
                "level": 55,
                "name": "白光刃"
            },
            {
                "level": 60,
                "name": "电闪光"
            },
            {
                "level": 64,
                "name": "极电千鸟"
            },
            {
                "level": 70,
                "name": "瞬雷天闪"
            }
        ]
    },
    "派派": {
        "name": "派派",
        "id": 71,
        "type": "机械",
        "baseStats": {
            "total": 298,
            "hp": 55,
            "atk": 58,
            "def": 50,
            "spa": 45,
            "spd": 44,
            "spe": 46
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 17,
            "to": "派鲁克"
        },
        "minLevel": 1,
        "maxLevel": 16,
        "moves": "派鲁基达"
    },
    "派鲁克": {
        "name": "派鲁克",
        "id": 72,
        "type": "机械",
        "baseStats": {
            "total": 408,
            "hp": 70,
            "atk": 78,
            "def": 70,
            "spa": 65,
            "spd": 64,
            "spe": 61
        },
        "evolveFrom": {
            "level": 17,
            "from": "派派"
        },
        "evolveTo": {
            "level": 36,
            "to": "派鲁基达"
        },
        "minLevel": 17,
        "maxLevel": 35,
        "moves": "派鲁基达"
    },
    "派鲁基达": {
        "name": "派鲁基达",
        "id": 73,
        "type": "机械",
        "baseStats": {
            "total": 543,
            "hp": 90,
            "atk": 108,
            "def": 95,
            "spa": 85,
            "spd": 84,
            "spe": 81
        },
        "evolveFrom": {
            "level": 36,
            "from": "派鲁克"
        },
        "evolveTo": null,
        "minLevel": 36,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "冲撞"
            },
            {
                "level": 5,
                "name": "瞄准"
            },
            {
                "level": 10,
                "name": "派派光线"
            },
            {
                "level": 15,
                "name": "引力磁场"
            },
            {
                "level": 19,
                "name": "钢铁飞踢"
            },
            {
                "level": 23,
                "name": "蓄力"
            },
            {
                "level": 28,
                "name": "金属爆破"
            },
            {
                "level": 33,
                "name": "钢铁冲击"
            },
            {
                "level": 37,
                "name": "导力能量"
            },
            {
                "level": 40,
                "name": "导力光波"
            },
            {
                "level": 43,
                "name": "硬化冲击"
            },
            {
                "level": 46,
                "name": "机能修复"
            },
            {
                "level": 49,
                "name": "导力光束"
            },
            {
                "level": 52,
                "name": "究极神力"
            },
            {
                "level": 55,
                "name": "钢铁意志"
            },
            {
                "level": 58,
                "name": "全弹发射"
            },
            {
                "level": 65,
                "name": "神风烈踢"
            }
        ]
    },
    "果冻鸭": {
        "name": "果冻鸭",
        "id": 74,
        "type": "水",
        "baseStats": {
            "total": 301,
            "hp": 46,
            "atk": 60,
            "def": 47,
            "spa": 53,
            "spd": 50,
            "spe": 45
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 18,
            "to": "波浪鸭"
        },
        "minLevel": 1,
        "maxLevel": 17,
        "moves": "水晶鸭"
    },
    "波浪鸭": {
        "name": "波浪鸭",
        "id": 75,
        "type": "水",
        "baseStats": {
            "total": 406,
            "hp": 61,
            "atk": 80,
            "def": 62,
            "spa": 73,
            "spd": 65,
            "spe": 65
        },
        "evolveFrom": {
            "level": 18,
            "from": "果冻鸭"
        },
        "evolveTo": {
            "level": 35,
            "to": "水晶鸭"
        },
        "minLevel": 18,
        "maxLevel": 34,
        "moves": "水晶鸭"
    },
    "水晶鸭": {
        "name": "水晶鸭",
        "id": 76,
        "type": "水",
        "baseStats": {
            "total": 541,
            "hp": 81,
            "atk": 110,
            "def": 82,
            "spa": 98,
            "spd": 85,
            "spe": 85
        },
        "evolveFrom": {
            "level": 35,
            "from": "波浪鸭"
        },
        "evolveTo": null,
        "minLevel": 35,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "拍打"
            },
            {
                "level": 5,
                "name": "玩水"
            },
            {
                "level": 10,
                "name": "透明术"
            },
            {
                "level": 15,
                "name": "跳跳果冻"
            },
            {
                "level": 20,
                "name": "追风拳"
            },
            {
                "level": 24,
                "name": "水墙"
            },
            {
                "level": 28,
                "name": "水之波动"
            },
            {
                "level": 32,
                "name": "水之刃"
            },
            {
                "level": 36,
                "name": "海啸"
            },
            {
                "level": 40,
                "name": "凝结之气"
            },
            {
                "level": 42,
                "name": "踏浪"
            },
            {
                "level": 46,
                "name": "连击破"
            },
            {
                "level": 50,
                "name": "龙卷水击"
            },
            {
                "level": 53,
                "name": "水神护体"
            },
            {
                "level": 56,
                "name": "疾空连斩"
            },
            {
                "level": 59,
                "name": "翻江倒海"
            },
            {
                "level": 64,
                "name": "水晶烈冲"
            }
        ]
    },
    "尼尔": {
        "name": "尼尔",
        "id": 77,
        "type": "超能",
        "baseStats": {
            "total": 287,
            "hp": 49,
            "atk": 48,
            "def": 38,
            "spa": 65,
            "spd": 40,
            "spe": 47
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 17,
            "to": "菲斯利"
        },
        "minLevel": 1,
        "maxLevel": 16,
        "moves": "艾斯菲亚"
    },
    "菲斯利": {
        "name": "菲斯利",
        "id": 78,
        "type": "超能",
        "baseStats": {
            "total": 392,
            "hp": 64,
            "atk": 68,
            "def": 53,
            "spa": 85,
            "spd": 55,
            "spe": 67
        },
        "evolveFrom": {
            "level": 17,
            "from": "尼尔"
        },
        "evolveTo": {
            "level": 37,
            "to": "艾斯菲亚"
        },
        "minLevel": 17,
        "maxLevel": 36,
        "moves": "艾斯菲亚"
    },
    "艾斯菲亚": {
        "name": "艾斯菲亚",
        "id": 79,
        "type": "超能",
        "baseStats": {
            "total": 522,
            "hp": 84,
            "atk": 88,
            "def": 73,
            "spa": 115,
            "spd": 75,
            "spe": 87
        },
        "evolveFrom": {
            "level": 37,
            "from": "菲斯利"
        },
        "evolveTo": null,
        "minLevel": 37,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "速攻"
            },
            {
                "level": 5,
                "name": "变化术"
            },
            {
                "level": 11,
                "name": "空间跳跃"
            },
            {
                "level": 16,
                "name": "念力射线"
            },
            {
                "level": 20,
                "name": "迅猛击"
            },
            {
                "level": 25,
                "name": "奇幻光波"
            },
            {
                "level": 30,
                "name": "感应"
            },
            {
                "level": 35,
                "name": "重力压制"
            },
            {
                "level": 39,
                "name": "飞燕斩击"
            },
            {
                "level": 42,
                "name": "精神控制"
            },
            {
                "level": 45,
                "name": "意念干扰"
            },
            {
                "level": 48,
                "name": "飞空冲撞"
            },
            {
                "level": 51,
                "name": "灵光反冲"
            },
            {
                "level": 54,
                "name": "闪光流星"
            },
            {
                "level": 57,
                "name": "极速旋转"
            },
            {
                "level": 60,
                "name": "灵感"
            },
            {
                "level": 66,
                "name": "宇宙幻影"
            }
        ]
    },
    "帕诺": {
        "name": "帕诺",
        "id": 80,
        "type": "机械",
        "baseStats": {
            "total": 303,
            "hp": 49,
            "atk": 55,
            "def": 47,
            "spa": 56,
            "spd": 45,
            "spe": 51
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 16,
            "to": "帕拉丝"
        },
        "minLevel": 1,
        "maxLevel": 15,
        "moves": "帕尔西丝"
    },
    "帕拉丝": {
        "name": "帕拉丝",
        "id": 81,
        "type": "机械",
        "baseStats": {
            "total": 403,
            "hp": 64,
            "atk": 75,
            "def": 62,
            "spa": 76,
            "spd": 60,
            "spe": 66
        },
        "evolveFrom": {
            "level": 16,
            "from": "帕诺"
        },
        "evolveTo": {
            "level": 35,
            "to": "帕尔西丝"
        },
        "minLevel": 16,
        "maxLevel": 34,
        "moves": "帕尔西丝"
    },
    "帕尔西丝": {
        "name": "帕尔西丝",
        "id": 82,
        "type": "机械",
        "baseStats": {
            "total": 543,
            "hp": 84,
            "atk": 100,
            "def": 82,
            "spa": 106,
            "spd": 80,
            "spe": 91
        },
        "evolveFrom": {
            "level": 35,
            "from": "帕拉丝"
        },
        "evolveTo": null,
        "minLevel": 35,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "快攻"
            },
            {
                "level": 5,
                "name": "闪光弹"
            },
            {
                "level": 10,
                "name": "探知"
            },
            {
                "level": 15,
                "name": "磁力波"
            },
            {
                "level": 20,
                "name": "冲击"
            },
            {
                "level": 24,
                "name": "激光"
            },
            {
                "level": 28,
                "name": "太阳能"
            },
            {
                "level": 32,
                "name": "能量光波"
            },
            {
                "level": 36,
                "name": "钢铁冲撞"
            },
            {
                "level": 40,
                "name": "攻击模式"
            },
            {
                "level": 43,
                "name": "高能射线"
            },
            {
                "level": 46,
                "name": "飞翔之翼"
            },
            {
                "level": 49,
                "name": "防御模式"
            },
            {
                "level": 52,
                "name": "凌光"
            },
            {
                "level": 55,
                "name": "飞空斩击"
            },
            {
                "level": 59,
                "name": "协调模式"
            },
            {
                "level": 65,
                "name": "聚能光线"
            }
        ]
    },
    "依依": {
        "name": "依依",
        "id": 83,
        "type": "草",
        "baseStats": {
            "total": 302,
            "hp": 48,
            "atk": 60,
            "def": 43,
            "spa": 62,
            "spd": 44,
            "spe": 45
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 17,
            "to": "依丁丝"
        },
        "minLevel": 1,
        "maxLevel": 16,
        "moves": "依卡莱恩"
    },
    "依丁丝": {
        "name": "依丁丝",
        "id": 84,
        "type": "草",
        "baseStats": {
            "total": 397,
            "hp": 68,
            "atk": 75,
            "def": 58,
            "spa": 77,
            "spd": 59,
            "spe": 60
        },
        "evolveFrom": {
            "level": 17,
            "from": "依依"
        },
        "evolveTo": {
            "level": 35,
            "to": "依卡莱恩"
        },
        "minLevel": 17,
        "maxLevel": 34,
        "moves": "依卡莱恩"
    },
    "依卡莱恩": {
        "name": "依卡莱恩",
        "id": 85,
        "type": "草",
        "baseStats": {
            "total": 532,
            "hp": 88,
            "atk": 105,
            "def": 78,
            "spa": 102,
            "spd": 79,
            "spe": 80
        },
        "evolveFrom": {
            "level": 35,
            "from": "依丁丝"
        },
        "evolveTo": null,
        "minLevel": 35,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "尖顶"
            },
            {
                "level": 5,
                "name": "毒粉"
            },
            {
                "level": 11,
                "name": "白雾"
            },
            {
                "level": 16,
                "name": "飞叶"
            },
            {
                "level": 21,
                "name": "突刺"
            },
            {
                "level": 25,
                "name": "浓缩精华"
            },
            {
                "level": 29,
                "name": "浓缩汁液"
            },
            {
                "level": 33,
                "name": "刀叶"
            },
            {
                "level": 37,
                "name": "突进"
            },
            {
                "level": 41,
                "name": "寄生种子"
            },
            {
                "level": 44,
                "name": "绿光波"
            },
            {
                "level": 47,
                "name": "凝聚"
            },
            {
                "level": 50,
                "name": "四方刀叶"
            },
            {
                "level": 53,
                "name": "千叶斩"
            },
            {
                "level": 56,
                "name": "再生"
            },
            {
                "level": 59,
                "name": "绿叶仙子"
            },
            {
                "level": 64,
                "name": "风华乱舞"
            }
        ]
    },
    "纳格": {
        "name": "纳格",
        "id": 86,
        "type": "地面",
        "baseStats": {
            "total": 278,
            "hp": 55,
            "atk": 48,
            "def": 52,
            "spa": 40,
            "spd": 50,
            "spe": 33
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 17,
            "to": "纳奇鲁"
        },
        "minLevel": 1,
        "maxLevel": 16,
        "moves": "纳多雷"
    },
    "纳奇鲁": {
        "name": "纳奇鲁",
        "id": 87,
        "type": "地面",
        "baseStats": {
            "total": 383,
            "hp": 80,
            "atk": 63,
            "def": 72,
            "spa": 55,
            "spd": 70,
            "spe": 43
        },
        "evolveFrom": {
            "level": 17,
            "from": "纳格"
        },
        "evolveTo": {
            "level": 38,
            "to": "纳多雷"
        },
        "minLevel": 17,
        "maxLevel": 37,
        "moves": "纳多雷"
    },
    "纳多雷": {
        "name": "纳多雷",
        "id": 88,
        "type": "地面",
        "baseStats": {
            "total": 528,
            "hp": 110,
            "atk": 83,
            "def": 102,
            "spa": 75,
            "spd": 100,
            "spe": 58
        },
        "evolveFrom": {
            "level": 38,
            "from": "纳奇鲁"
        },
        "evolveTo": null,
        "minLevel": 38,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "叩击"
            },
            {
                "level": 5,
                "name": "坚硬"
            },
            {
                "level": 11,
                "name": "坚强"
            },
            {
                "level": 16,
                "name": "地裂"
            },
            {
                "level": 21,
                "name": "突破"
            },
            {
                "level": 26,
                "name": "飞尘"
            },
            {
                "level": 31,
                "name": "威慑"
            },
            {
                "level": 36,
                "name": "猛冲"
            },
            {
                "level": 40,
                "name": "磁力波"
            },
            {
                "level": 44,
                "name": "地之守护"
            },
            {
                "level": 48,
                "name": "钢砂"
            },
            {
                "level": 52,
                "name": "气绝冲"
            },
            {
                "level": 55,
                "name": "大地精华"
            },
            {
                "level": 58,
                "name": "空掌破"
            },
            {
                "level": 61,
                "name": "风尘沙暴"
            },
            {
                "level": 64,
                "name": "风沙暴击"
            },
            {
                "level": 70,
                "name": "属性反转"
            }
        ]
    },
    "迪达": {
        "name": "迪达",
        "id": 89,
        "type": "火",
        "baseStats": {
            "total": 290,
            "hp": 40,
            "atk": 48,
            "def": 55,
            "spa": 42,
            "spd": 56,
            "spe": 49
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 28,
            "to": "迪尔克"
        },
        "minLevel": 1,
        "maxLevel": 27,
        "moves": "迪尔克"
    },
    "迪尔克": {
        "name": "迪尔克",
        "id": 90,
        "type": "火",
        "baseStats": {
            "total": 520,
            "hp": 80,
            "atk": 88,
            "def": 95,
            "spa": 77,
            "spd": 96,
            "spe": 84
        },
        "evolveFrom": {
            "level": 28,
            "from": "迪达"
        },
        "evolveTo": null,
        "minLevel": 28,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "痛击"
            },
            {
                "level": 5,
                "name": "蓄气"
            },
            {
                "level": 9,
                "name": "喷火"
            },
            {
                "level": 13,
                "name": "猛击"
            },
            {
                "level": 17,
                "name": "冒火"
            },
            {
                "level": 21,
                "name": "火光弹"
            },
            {
                "level": 24,
                "name": "凌厉"
            },
            {
                "level": 27,
                "name": "炎王击"
            },
            {
                "level": 30,
                "name": "空烈闪"
            },
            {
                "level": 34,
                "name": "火焰之力"
            },
            {
                "level": 38,
                "name": "螺旋火焰"
            },
            {
                "level": 42,
                "name": "炎舞阵"
            },
            {
                "level": 46,
                "name": "燃烧脉冲"
            },
            {
                "level": 50,
                "name": "爆炎碎裂"
            },
            {
                "level": 55,
                "name": "浴火重生"
            }
        ]
    },
    "悠悠": {
        "name": "悠悠",
        "id": 91,
        "type": "普通",
        "baseStats": {
            "total": 465,
            "hp": 75,
            "atk": 85,
            "def": 73,
            "spa": 80,
            "spd": 72,
            "spe": 80
        },
        "evolveFrom": null,
        "evolveTo": null,
        "minLevel": 1,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 6,
                "name": "冲锋"
            },
            {
                "level": 11,
                "name": "瞪眼"
            },
            {
                "level": 16,
                "name": "悠悠光线"
            },
            {
                "level": 21,
                "name": "连击"
            },
            {
                "level": 25,
                "name": "气力"
            },
            {
                "level": 30,
                "name": "爱心"
            },
            {
                "level": 36,
                "name": "鸣叫"
            },
            {
                "level": 42,
                "name": "点头"
            },
            {
                "level": 50,
                "name": "五芒星"
            }
        ]
    },
    "蝠迪": {
        "name": "蝠迪",
        "id": 92,
        "type": "飞行",
        "baseStats": {
            "total": 540,
            "hp": 82,
            "atk": 107,
            "def": 81,
            "spa": 90,
            "spd": 82,
            "spe": 98
        },
        "evolveFrom": {
            "level": 20,
            "from": "悠悠"
        },
        "evolveTo": null,
        "minLevel": 20,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 6,
                "name": "冲锋"
            },
            {
                "level": 11,
                "name": "瞪眼"
            },
            {
                "level": 16,
                "name": "悠悠光线"
            },
            {
                "level": 24,
                "name": "飓风"
            },
            {
                "level": 28,
                "name": "噪音"
            },
            {
                "level": 32,
                "name": "风压"
            },
            {
                "level": 37,
                "name": "极速俯冲"
            },
            {
                "level": 40,
                "name": "超声波"
            },
            {
                "level": 44,
                "name": "回风袭"
            },
            {
                "level": 48,
                "name": "风切术"
            },
            {
                "level": 51,
                "name": "疾风追击"
            },
            {
                "level": 55,
                "name": "干扰音波"
            },
            {
                "level": 60,
                "name": "螺旋烈风"
            },
            {
                "level": 67,
                "name": "天翔连闪"
            }
        ]
    },
    "希拉": {
        "name": "希拉",
        "id": 93,
        "type": "电",
        "baseStats": {
            "total": 544,
            "hp": 79,
            "atk": 90,
            "def": 80,
            "spa": 103,
            "spd": 90,
            "spe": 102
        },
        "evolveFrom": {
            "level": 20,
            "from": "悠悠"
        },
        "evolveTo": null,
        "minLevel": 20,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 6,
                "name": "冲锋"
            },
            {
                "level": 11,
                "name": "瞪眼"
            },
            {
                "level": 16,
                "name": "悠悠光线"
            },
            {
                "level": 24,
                "name": "落雷"
            },
            {
                "level": 28,
                "name": "电击光束"
            },
            {
                "level": 32,
                "name": "静电"
            },
            {
                "level": 37,
                "name": "交叉闪电"
            },
            {
                "level": 40,
                "name": "电极"
            },
            {
                "level": 44,
                "name": "穿击电流"
            },
            {
                "level": 48,
                "name": "流星冲"
            },
            {
                "level": 51,
                "name": "雷电射线"
            },
            {
                "level": 55,
                "name": "电能聚合"
            },
            {
                "level": 60,
                "name": "雷霆闪"
            },
            {
                "level": 67,
                "name": "闪电风暴"
            }
        ]
    },
    "柯蓝": {
        "name": "柯蓝",
        "id": 94,
        "type": "冰",
        "baseStats": {
            "total": 548,
            "hp": 85,
            "atk": 106,
            "def": 88,
            "spa": 91,
            "spd": 86,
            "spe": 92
        },
        "evolveFrom": {
            "level": 20,
            "from": "悠悠"
        },
        "evolveTo": null,
        "minLevel": 20,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 6,
                "name": "冲锋"
            },
            {
                "level": 11,
                "name": "瞪眼"
            },
            {
                "level": 16,
                "name": "悠悠光线"
            },
            {
                "level": 24,
                "name": "冷冻光线"
            },
            {
                "level": 28,
                "name": "冻结之风"
            },
            {
                "level": 32,
                "name": "冰凌镜"
            },
            {
                "level": 37,
                "name": "冻气拳"
            },
            {
                "level": 40,
                "name": "冰之球"
            },
            {
                "level": 44,
                "name": "冰晶寒甲"
            },
            {
                "level": 48,
                "name": "柔软拳"
            },
            {
                "level": 51,
                "name": "暴风雪"
            },
            {
                "level": 55,
                "name": "寒冰之力"
            },
            {
                "level": 60,
                "name": "天寒地冻"
            },
            {
                "level": 67,
                "name": "极冰烈闪"
            }
        ]
    },
    "尼布": {
        "name": "尼布",
        "id": 95,
        "type": "水",
        "baseStats": {
            "total": 372,
            "hp": 85,
            "atk": 78,
            "def": 60,
            "spa": 41,
            "spd": 68,
            "spe": 40
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 27,
            "to": "尼斯克"
        },
        "minLevel": 1,
        "maxLevel": 26,
        "moves": "尼斯克"
    },
    "尼斯克": {
        "name": "尼斯克",
        "id": 96,
        "type": "水",
        "baseStats": {
            "total": 552,
            "hp": 120,
            "atk": 108,
            "def": 90,
            "spa": 71,
            "spd": 98,
            "spe": 65
        },
        "evolveFrom": {
            "level": 27,
            "from": "尼布"
        },
        "evolveTo": null,
        "minLevel": 27,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "突击"
            },
            {
                "level": 5,
                "name": "齿突"
            },
            {
                "level": 9,
                "name": "洒水"
            },
            {
                "level": 13,
                "name": "水流喷射"
            },
            {
                "level": 17,
                "name": "诅咒"
            },
            {
                "level": 20,
                "name": "水柱"
            },
            {
                "level": 23,
                "name": "水墙"
            },
            {
                "level": 26,
                "name": "水之牙"
            },
            {
                "level": 30,
                "name": "水之尾"
            },
            {
                "level": 34,
                "name": "蓄力"
            },
            {
                "level": 38,
                "name": "水流飞溅"
            },
            {
                "level": 42,
                "name": "咬碎"
            },
            {
                "level": 46,
                "name": "阻挠"
            },
            {
                "level": 50,
                "name": "海浪"
            },
            {
                "level": 55,
                "name": "水流冲撞"
            }
        ]
    },
    "鲁克": {
        "name": "鲁克",
        "id": 97,
        "type": "电",
        "baseStats": {
            "total": 301,
            "hp": 55,
            "atk": 46,
            "def": 47,
            "spa": 62,
            "spd": 51,
            "spe": 40
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 19,
            "to": "卡鲁加"
        },
        "minLevel": 1,
        "maxLevel": 18,
        "moves": "卡尔加斯"
    },
    "卡鲁加": {
        "name": "卡鲁加",
        "id": 98,
        "type": "电",
        "baseStats": {
            "total": 406,
            "hp": 75,
            "atk": 66,
            "def": 62,
            "spa": 82,
            "spd": 71,
            "spe": 50
        },
        "evolveFrom": {
            "level": 19,
            "from": "鲁克"
        },
        "evolveTo": {
            "level": 37,
            "to": "卡尔加斯"
        },
        "minLevel": 19,
        "maxLevel": 36,
        "moves": "卡尔加斯"
    },
    "卡尔加斯": {
        "name": "卡尔加斯",
        "id": 99,
        "type": "电",
        "baseStats": {
            "total": 546,
            "hp": 100,
            "atk": 91,
            "def": 82,
            "spa": 112,
            "spd": 96,
            "spe": 65
        },
        "evolveFrom": {
            "level": 37,
            "from": "卡鲁加"
        },
        "evolveTo": null,
        "minLevel": 37,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 5,
                "name": "充电"
            },
            {
                "level": 11,
                "name": "雷电击"
            },
            {
                "level": 17,
                "name": "电磁波"
            },
            {
                "level": 21,
                "name": "急转冲顶"
            },
            {
                "level": 25,
                "name": "电光轮"
            },
            {
                "level": 30,
                "name": "电网"
            },
            {
                "level": 35,
                "name": "连锁闪电"
            },
            {
                "level": 39,
                "name": "迅雷击"
            },
            {
                "level": 43,
                "name": "打雷"
            },
            {
                "level": 47,
                "name": "玄雷阵"
            },
            {
                "level": 50,
                "name": "破防击"
            },
            {
                "level": 53,
                "name": "雷震"
            },
            {
                "level": 56,
                "name": "绿色闪电"
            },
            {
                "level": 59,
                "name": "雷鸣闪"
            },
            {
                "level": 62,
                "name": "雷暴"
            },
            {
                "level": 68,
                "name": "闪光雷电"
            }
        ]
    },
    "卡西": {
        "name": "卡西",
        "id": 100,
        "type": "机械",
        "baseStats": {
            "total": 339,
            "hp": 53,
            "atk": 61,
            "def": 58,
            "spa": 55,
            "spd": 52,
            "spe": 60
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 29,
            "to": "卡尔特"
        },
        "minLevel": 1,
        "maxLevel": 28,
        "moves": "卡尔特"
    },
    "卡尔特": {
        "name": "卡尔特",
        "id": 101,
        "type": "机械",
        "baseStats": {
            "total": 544,
            "hp": 88,
            "atk": 101,
            "def": 93,
            "spa": 90,
            "spd": 82,
            "spe": 90
        },
        "evolveFrom": {
            "level": 29,
            "from": "卡西"
        },
        "evolveTo": null,
        "minLevel": 29,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "冲撞"
            },
            {
                "level": 5,
                "name": "加速"
            },
            {
                "level": 9,
                "name": "极速冲撞"
            },
            {
                "level": 13,
                "name": "大地之力"
            },
            {
                "level": 17,
                "name": "跟踪弹"
            },
            {
                "level": 21,
                "name": "钢铁冲击"
            },
            {
                "level": 25,
                "name": "护盾"
            },
            {
                "level": 28,
                "name": "激光"
            },
            {
                "level": 31,
                "name": "闪光"
            },
            {
                "level": 35,
                "name": "火光弹"
            },
            {
                "level": 40,
                "name": "强击"
            },
            {
                "level": 43,
                "name": "强化"
            },
            {
                "level": 47,
                "name": "能量射线"
            },
            {
                "level": 50,
                "name": "攻城锤击"
            },
            {
                "level": 54,
                "name": "原子能量"
            },
            {
                "level": 58,
                "name": "原子光波"
            },
            {
                "level": 63,
                "name": "岩碎斩"
            }
        ]
    },
    "奇塔": {
        "name": "奇塔",
        "id": 102,
        "type": "机械",
        "baseStats": {
            "total": 311,
            "hp": 56,
            "atk": 61,
            "def": 56,
            "spa": 47,
            "spd": 45,
            "spe": 46
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 18,
            "to": "钢塔斯"
        },
        "minLevel": 1,
        "maxLevel": 17,
        "moves": "雷吉姆斯"
    },
    "钢塔斯": {
        "name": "钢塔斯",
        "id": 103,
        "type": "机械",
        "baseStats": {
            "total": 406,
            "hp": 71,
            "atk": 81,
            "def": 71,
            "spa": 62,
            "spd": 60,
            "spe": 61
        },
        "evolveFrom": {
            "level": 18,
            "from": "奇塔"
        },
        "evolveTo": {
            "level": 38,
            "to": "雷吉姆斯"
        },
        "minLevel": 18,
        "maxLevel": 37,
        "moves": "雷吉姆斯"
    },
    "雷吉姆斯": {
        "name": "雷吉姆斯",
        "id": 104,
        "type": "机械",
        "baseStats": {
            "total": 546,
            "hp": 91,
            "atk": 111,
            "def": 96,
            "spa": 87,
            "spd": 80,
            "spe": 81
        },
        "evolveFrom": {
            "level": 38,
            "from": "钢塔斯"
        },
        "evolveTo": null,
        "minLevel": 38,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "冲撞"
            },
            {
                "level": 5,
                "name": "瞄准"
            },
            {
                "level": 10,
                "name": "钢之爪"
            },
            {
                "level": 15,
                "name": "合金铁弹"
            },
            {
                "level": 20,
                "name": "强攻"
            },
            {
                "level": 25,
                "name": "金属声波"
            },
            {
                "level": 30,
                "name": "金属爆破"
            },
            {
                "level": 35,
                "name": "钢铁冲击"
            },
            {
                "level": 40,
                "name": "火焰碰撞"
            },
            {
                "level": 44,
                "name": "守护"
            },
            {
                "level": 48,
                "name": "双管火焰"
            },
            {
                "level": 51,
                "name": "狂攻"
            },
            {
                "level": 54,
                "name": "蓄力"
            },
            {
                "level": 57,
                "name": "高能光波"
            },
            {
                "level": 60,
                "name": "原始能量"
            },
            {
                "level": 63,
                "name": "热能激光"
            },
            {
                "level": 67,
                "name": "百裂冲击"
            }
        ]
    },
    "丁格": {
        "name": "丁格",
        "id": 105,
        "type": "地面",
        "baseStats": {
            "total": 270,
            "hp": 56,
            "atk": 48,
            "def": 41,
            "spa": 49,
            "spd": 43,
            "spe": 33
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 17,
            "to": "丁加鲁"
        },
        "minLevel": 1,
        "maxLevel": 16,
        "moves": "丁鲁特"
    },
    "丁加鲁": {
        "name": "丁加鲁",
        "id": 106,
        "type": "地面",
        "baseStats": {
            "total": 375,
            "hp": 81,
            "atk": 63,
            "def": 56,
            "spa": 69,
            "spd": 58,
            "spe": 48
        },
        "evolveFrom": {
            "level": 17,
            "from": "丁格"
        },
        "evolveTo": {
            "level": 37,
            "to": "丁鲁特"
        },
        "minLevel": 17,
        "maxLevel": 36,
        "moves": "丁鲁特"
    },
    "丁鲁特": {
        "name": "丁鲁特",
        "id": 107,
        "type": "地面",
        "baseStats": {
            "total": 540,
            "hp": 116,
            "atk": 88,
            "def": 81,
            "spa": 99,
            "spd": 83,
            "spe": 73
        },
        "evolveFrom": {
            "level": 37,
            "from": "丁加鲁"
        },
        "evolveTo": null,
        "minLevel": 37,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 6,
                "name": "坚硬"
            },
            {
                "level": 11,
                "name": "旋转"
            },
            {
                "level": 16,
                "name": "碎裂"
            },
            {
                "level": 20,
                "name": "碎石击"
            },
            {
                "level": 25,
                "name": "精准"
            },
            {
                "level": 29,
                "name": "地裂"
            },
            {
                "level": 34,
                "name": "猛冲"
            },
            {
                "level": 38,
                "name": "飞沙"
            },
            {
                "level": 41,
                "name": "巨石破"
            },
            {
                "level": 44,
                "name": "大地之护"
            },
            {
                "level": 47,
                "name": "追风沙尘"
            },
            {
                "level": 50,
                "name": "风沙冲击"
            },
            {
                "level": 53,
                "name": "旋转沙暴"
            },
            {
                "level": 56,
                "name": "螺旋拳"
            },
            {
                "level": 59,
                "name": "地之意志"
            },
            {
                "level": 64,
                "name": "震动大地"
            }
        ]
    },
    "布鲁": {
        "name": "布鲁",
        "id": 108,
        "type": "水",
        "baseStats": {
            "total": 278,
            "hp": 47,
            "atk": 44,
            "def": 40,
            "spa": 56,
            "spd": 46,
            "spe": 45
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 18,
            "to": "布鲁布"
        },
        "minLevel": 1,
        "maxLevel": 17,
        "moves": "布鲁克克"
    },
    "布鲁布": {
        "name": "布鲁布",
        "id": 109,
        "type": "水",
        "baseStats": {
            "total": 388,
            "hp": 67,
            "atk": 59,
            "def": 55,
            "spa": 81,
            "spd": 66,
            "spe": 60
        },
        "evolveFrom": {
            "level": 18,
            "from": "布鲁"
        },
        "evolveTo": {
            "level": 39,
            "to": "布鲁克克"
        },
        "minLevel": 18,
        "maxLevel": 38,
        "moves": "布鲁克克"
    },
    "布鲁克克": {
        "name": "布鲁克克",
        "id": 110,
        "type": "水",
        "baseStats": {
            "total": 558,
            "hp": 97,
            "atk": 84,
            "def": 80,
            "spa": 116,
            "spd": 96,
            "spe": 85
        },
        "evolveFrom": {
            "level": 39,
            "from": "布鲁布"
        },
        "evolveTo": null,
        "minLevel": 39,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 6,
                "name": "瞪眼"
            },
            {
                "level": 11,
                "name": "洒水"
            },
            {
                "level": 16,
                "name": "水泡"
            },
            {
                "level": 21,
                "name": "水射线"
            },
            {
                "level": 26,
                "name": "挥舞"
            },
            {
                "level": 31,
                "name": "吸水"
            },
            {
                "level": 36,
                "name": "水流飞溅"
            },
            {
                "level": 40,
                "name": "波涛碰撞"
            },
            {
                "level": 44,
                "name": "贯穿水枪"
            },
            {
                "level": 48,
                "name": "呐喊"
            },
            {
                "level": 52,
                "name": "海浪咆哮"
            },
            {
                "level": 55,
                "name": "闪光一击"
            },
            {
                "level": 58,
                "name": "暴风雨"
            },
            {
                "level": 61,
                "name": "破浪冲击"
            },
            {
                "level": 64,
                "name": "蓝光水泵"
            },
            {
                "level": 70,
                "name": "海洋之心"
            }
        ]
    },
    "雷格": {
        "name": "雷格",
        "id": 111,
        "type": "机械",
        "baseStats": {
            "total": 288,
            "hp": 56,
            "atk": 42,
            "def": 55,
            "spa": 50,
            "spd": 45,
            "spe": 40
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 19,
            "to": "雷顿塔"
        },
        "minLevel": 1,
        "maxLevel": 18,
        "moves": "雷纳多"
    },
    "雷顿塔": {
        "name": "雷顿塔",
        "id": 112,
        "type": "机械",
        "baseStats": {
            "total": 388,
            "hp": 76,
            "atk": 57,
            "def": 70,
            "spa": 70,
            "spd": 60,
            "spe": 55
        },
        "evolveFrom": {
            "level": 19,
            "from": "雷格"
        },
        "evolveTo": {
            "level": 39,
            "to": "雷纳多"
        },
        "minLevel": 19,
        "maxLevel": 38,
        "moves": "雷纳多"
    },
    "雷纳多": {
        "name": "雷纳多",
        "id": 113,
        "type": "机械",
        "baseStats": {
            "total": 548,
            "hp": 106,
            "atk": 82,
            "def": 95,
            "spa": 100,
            "spd": 85,
            "spe": 80
        },
        "evolveFrom": {
            "level": 39,
            "from": "雷顿塔"
        },
        "evolveTo": null,
        "minLevel": 39,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "叩击"
            },
            {
                "level": 5,
                "name": "坚硬"
            },
            {
                "level": 10,
                "name": "坚强"
            },
            {
                "level": 15,
                "name": "光波"
            },
            {
                "level": 20,
                "name": "重力波"
            },
            {
                "level": 25,
                "name": "重击"
            },
            {
                "level": 30,
                "name": "虚弱光线"
            },
            {
                "level": 35,
                "name": "激光扫射"
            },
            {
                "level": 40,
                "name": "铁臂撞击"
            },
            {
                "level": 44,
                "name": "穿透光束"
            },
            {
                "level": 48,
                "name": "充能"
            },
            {
                "level": 51,
                "name": "极速射线"
            },
            {
                "level": 54,
                "name": "金刚击"
            },
            {
                "level": 57,
                "name": "激光四射"
            },
            {
                "level": 60,
                "name": "野蛮横扫"
            },
            {
                "level": 63,
                "name": "魔动能量"
            },
            {
                "level": 68,
                "name": "属性复制"
            }
        ]
    },
    "小树精": {
        "name": "小树精",
        "id": 114,
        "type": "草",
        "baseStats": {
            "total": 263,
            "hp": 50,
            "atk": 40,
            "def": 44,
            "spa": 52,
            "spd": 47,
            "spe": 30
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 29,
            "to": "巨型树妖"
        },
        "minLevel": 1,
        "maxLevel": 28,
        "moves": "巨型树妖"
    },
    "巨型树妖": {
        "name": "巨型树妖",
        "id": 115,
        "type": "草",
        "baseStats": {
            "total": 533,
            "hp": 100,
            "atk": 85,
            "def": 89,
            "spa": 112,
            "spd": 92,
            "spe": 55
        },
        "evolveFrom": {
            "level": 29,
            "from": "小树精"
        },
        "evolveTo": null,
        "minLevel": 29,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "重击"
            },
            {
                "level": 4,
                "name": "毒粉"
            },
            {
                "level": 9,
                "name": "飞叶"
            },
            {
                "level": 13,
                "name": "生长"
            },
            {
                "level": 17,
                "name": "愤怒"
            },
            {
                "level": 21,
                "name": "绿光波"
            },
            {
                "level": 25,
                "name": "木叶"
            },
            {
                "level": 28,
                "name": "变异生长"
            },
            {
                "level": 32,
                "name": "刀叶"
            },
            {
                "level": 36,
                "name": "藤鞭"
            },
            {
                "level": 40,
                "name": "防护罩"
            },
            {
                "level": 44,
                "name": "践踏"
            },
            {
                "level": 48,
                "name": "千针叶"
            },
            {
                "level": 52,
                "name": "藤蔓乱打"
            },
            {
                "level": 56,
                "name": "飞叶连射"
            },
            {
                "level": 60,
                "name": "扎根"
            },
            {
                "level": 65,
                "name": "木叶光波"
            }
        ]
    },
    "卡卡": {
        "name": "卡卡",
        "id": 116,
        "type": "冰",
        "baseStats": {
            "total": 301,
            "hp": 51,
            "atk": 56,
            "def": 47,
            "spa": 49,
            "spd": 48,
            "spe": 50
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 16,
            "to": "利兹"
        },
        "minLevel": 1,
        "maxLevel": 15,
        "moves": "克洛亚"
    },
    "利兹": {
        "name": "利兹",
        "id": 117,
        "type": "冰",
        "baseStats": {
            "total": 406,
            "hp": 66,
            "atk": 76,
            "def": 62,
            "spa": 69,
            "spd": 63,
            "spe": 70
        },
        "evolveFrom": {
            "level": 16,
            "from": "卡卡"
        },
        "evolveTo": {
            "level": 36,
            "to": "克洛亚"
        },
        "minLevel": 16,
        "maxLevel": 35,
        "moves": "克洛亚"
    },
    "克洛亚": {
        "name": "克洛亚",
        "id": 118,
        "type": "冰",
        "baseStats": {
            "total": 546,
            "hp": 86,
            "atk": 106,
            "def": 82,
            "spa": 94,
            "spd": 83,
            "spe": 95
        },
        "evolveFrom": {
            "level": 36,
            "from": "利兹"
        },
        "evolveTo": null,
        "minLevel": 36,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "痛击"
            },
            {
                "level": 5,
                "name": "冰甲"
            },
            {
                "level": 10,
                "name": "破冰尾"
            },
            {
                "level": 15,
                "name": "冷气泡"
            },
            {
                "level": 19,
                "name": "冰刺"
            },
            {
                "level": 24,
                "name": "提神"
            },
            {
                "level": 29,
                "name": "流冰"
            },
            {
                "level": 34,
                "name": "寒冰击"
            },
            {
                "level": 38,
                "name": "冰凝球"
            },
            {
                "level": 42,
                "name": "寒气流动"
            },
            {
                "level": 46,
                "name": "回旋击"
            },
            {
                "level": 50,
                "name": "冷旋风"
            },
            {
                "level": 54,
                "name": "冻结"
            },
            {
                "level": 58,
                "name": "冰震"
            },
            {
                "level": 61,
                "name": "冰雪世界"
            },
            {
                "level": 64,
                "name": "寒冰碎裂"
            },
            {
                "level": 69,
                "name": "冰霜乱舞"
            }
        ]
    },
    "莱尼": {
        "name": "莱尼",
        "id": 119,
        "type": "普通",
        "baseStats": {
            "total": 299,
            "hp": 50,
            "atk": 53,
            "def": 49,
            "spa": 52,
            "spd": 47,
            "spe": 48
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 17,
            "to": "特鲁尼"
        },
        "minLevel": 1,
        "maxLevel": 16,
        "moves": "伊卡罗尼"
    },
    "特鲁尼": {
        "name": "特鲁尼",
        "id": 120,
        "type": "普通",
        "baseStats": {
            "total": 399,
            "hp": 65,
            "atk": 73,
            "def": 64,
            "spa": 72,
            "spd": 62,
            "spe": 63
        },
        "evolveFrom": {
            "level": 17,
            "from": "莱尼"
        },
        "evolveTo": {
            "level": 37,
            "to": "伊卡罗尼"
        },
        "minLevel": 17,
        "maxLevel": 36,
        "moves": "伊卡罗尼"
    },
    "伊卡罗尼": {
        "name": "伊卡罗尼",
        "id": 121,
        "type": "普通",
        "baseStats": {
            "total": 534,
            "hp": 85,
            "atk": 103,
            "def": 84,
            "spa": 97,
            "spd": 82,
            "spe": 83
        },
        "evolveFrom": {
            "level": 37,
            "from": "特鲁尼"
        },
        "evolveTo": null,
        "minLevel": 37,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 6,
                "name": "急转"
            },
            {
                "level": 11,
                "name": "旋转冲顶"
            },
            {
                "level": 16,
                "name": "扔泥"
            },
            {
                "level": 20,
                "name": "强击"
            },
            {
                "level": 25,
                "name": "折磨"
            },
            {
                "level": 30,
                "name": "灰色射线"
            },
            {
                "level": 35,
                "name": "飞旋击"
            },
            {
                "level": 39,
                "name": "暮光波"
            },
            {
                "level": 43,
                "name": "聚合"
            },
            {
                "level": 47,
                "name": "回击"
            },
            {
                "level": 51,
                "name": "波动气"
            },
            {
                "level": 54,
                "name": "扰乱"
            },
            {
                "level": 57,
                "name": "空旋斩"
            },
            {
                "level": 60,
                "name": "星空闪光"
            },
            {
                "level": 63,
                "name": "灵光"
            },
            {
                "level": 68,
                "name": "翔星刃"
            }
        ]
    },
    "达尔": {
        "name": "达尔",
        "id": 122,
        "type": "战斗",
        "baseStats": {
            "total": 330,
            "hp": 60,
            "atk": 60,
            "def": 50,
            "spa": 55,
            "spd": 50,
            "spe": 55
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 20,
            "to": "希路达"
        },
        "minLevel": 1,
        "maxLevel": 19,
        "moves": "希路达"
    },
    "希路达": {
        "name": "希路达",
        "id": 123,
        "type": "战斗",
        "baseStats": {
            "total": 455,
            "hp": 80,
            "atk": 85,
            "def": 65,
            "spa": 80,
            "spd": 65,
            "spe": 80
        },
        "evolveFrom": {
            "level": 20,
            "from": "达尔"
        },
        "evolveTo": null,
        "minLevel": 20,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "突斩"
            },
            {
                "level": 7,
                "name": "力量"
            },
            {
                "level": 12,
                "name": "刃气"
            },
            {
                "level": 17,
                "name": "弧月闪"
            },
            {
                "level": 21,
                "name": "翔月双闪"
            },
            {
                "level": 26,
                "name": "双刃刀光"
            },
            {
                "level": 32,
                "name": "神速"
            },
            {
                "level": 38,
                "name": "空旋斩"
            }
        ]
    },
    "英卡洛斯": {
        "name": "英卡洛斯",
        "id": 124,
        "type": "战斗",
        "baseStats": {
            "total": 635,
            "hp": 110,
            "atk": 125,
            "def": 85,
            "spa": 115,
            "spd": 85,
            "spe": 115
        },
        "evolveFrom": {
            "level": 20,
            "from": "希路达"
        },
        "evolveTo": null,
        "minLevel": 20,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "突斩"
            },
            {
                "level": 7,
                "name": "力量"
            },
            {
                "level": 12,
                "name": "刃气"
            },
            {
                "level": 17,
                "name": "弧月闪"
            },
            {
                "level": 21,
                "name": "翔月双闪"
            },
            {
                "level": 26,
                "name": "双刃刀光"
            },
            {
                "level": 32,
                "name": "神速"
            },
            {
                "level": 38,
                "name": "空旋斩"
            },
            {
                "level": 43,
                "name": "守护方阵"
            },
            {
                "level": 48,
                "name": "星影连波"
            },
            {
                "level": 53,
                "name": "真空千烈破"
            },
            {
                "level": 58,
                "name": "净化"
            },
            {
                "level": 63,
                "name": "破邪十字军"
            },
            {
                "level": 68,
                "name": "斩空天翔剑"
            },
            {
                "level": 73,
                "name": "袭天舞"
            },
            {
                "level": 78,
                "name": "翔破裂闪光"
            },
            {
                "level": 85,
                "name": "天翔苍破斩"
            },
            {
                "level": 86,
                "name": "斗气护体"
            },
            {
                "level": 87,
                "name": "碎梦袭"
            },
            {
                "level": 88,
                "name": "骁勇战魂"
            },
            {
                "level": 89,
                "name": "幻影双刃"
            }
        ]
    },
    "萨格罗斯": {
        "name": "萨格罗斯",
        "id": 125,
        "type": "战斗",
        "baseStats": {
            "total": 640,
            "hp": 132,
            "atk": 122,
            "def": 100,
            "spa": 75,
            "spd": 98,
            "spe": 113
        },
        "evolveFrom": null,
        "evolveTo": null,
        "minLevel": 1,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "突斩"
            },
            {
                "level": 7,
                "name": "力量"
            },
            {
                "level": 12,
                "name": "刃气"
            },
            {
                "level": 17,
                "name": "弧月闪"
            },
            {
                "level": 21,
                "name": "翔月双闪"
            },
            {
                "level": 26,
                "name": "双刃刀光"
            },
            {
                "level": 32,
                "name": "神速"
            },
            {
                "level": 38,
                "name": "空旋斩"
            },
            {
                "level": 43,
                "name": "影舞"
            },
            {
                "level": 48,
                "name": "爪龙连牙弹"
            },
            {
                "level": 53,
                "name": "幻魔空牙冲"
            },
            {
                "level": 58,
                "name": "刺刃甲壳"
            },
            {
                "level": 63,
                "name": "魔王炎击波"
            },
            {
                "level": 68,
                "name": "冥空斩翔剑"
            },
            {
                "level": 73,
                "name": "魔神功"
            },
            {
                "level": 78,
                "name": "利刃魔神波"
            },
            {
                "level": 85,
                "name": "牙连绝袭击"
            }
        ]
    },
    "拉博": {
        "name": "拉博",
        "id": 126,
        "type": "战斗",
        "baseStats": {
            "total": 314,
            "hp": 53,
            "atk": 61,
            "def": 49,
            "spa": 54,
            "spd": 47,
            "spe": 50
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 29,
            "to": "库博"
        },
        "minLevel": 1,
        "maxLevel": 28,
        "moves": "库博"
    },
    "库博": {
        "name": "库博",
        "id": 127,
        "type": "战斗",
        "baseStats": {
            "total": 539,
            "hp": 93,
            "atk": 106,
            "def": 84,
            "spa": 89,
            "spd": 77,
            "spe": 90
        },
        "evolveFrom": {
            "level": 29,
            "from": "拉博"
        },
        "evolveTo": null,
        "minLevel": 29,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "搏斗"
            },
            {
                "level": 5,
                "name": "乱突"
            },
            {
                "level": 9,
                "name": "气力"
            },
            {
                "level": 13,
                "name": "元气波"
            },
            {
                "level": 17,
                "name": "左右互搏"
            },
            {
                "level": 21,
                "name": "蓄气"
            },
            {
                "level": 25,
                "name": "隔空掌"
            },
            {
                "level": 28,
                "name": "猛攻"
            },
            {
                "level": 32,
                "name": "拳气"
            },
            {
                "level": 36,
                "name": "斗志"
            },
            {
                "level": 40,
                "name": "气绝掌"
            },
            {
                "level": 44,
                "name": "气功波"
            },
            {
                "level": 48,
                "name": "坚韧"
            },
            {
                "level": 52,
                "name": "绝一闪"
            },
            {
                "level": 56,
                "name": "爆裂气"
            },
            {
                "level": 60,
                "name": "斗气"
            },
            {
                "level": 65,
                "name": "破釜沉舟"
            }
        ]
    },
    "波古": {
        "name": "波古",
        "id": 128,
        "type": "暗影",
        "baseStats": {
            "total": 290,
            "hp": 49,
            "atk": 48,
            "def": 40,
            "spa": 65,
            "spd": 42,
            "spe": 46
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 16,
            "to": "吉拉"
        },
        "minLevel": 1,
        "maxLevel": 15,
        "moves": "吉古拉"
    },
    "吉拉": {
        "name": "吉拉",
        "id": 129,
        "type": "暗影",
        "baseStats": {
            "total": 395,
            "hp": 64,
            "atk": 68,
            "def": 55,
            "spa": 85,
            "spd": 57,
            "spe": 66
        },
        "evolveFrom": {
            "level": 16,
            "from": "波古"
        },
        "evolveTo": {
            "level": 36,
            "to": "吉古拉"
        },
        "minLevel": 16,
        "maxLevel": 35,
        "moves": "吉古拉"
    },
    "吉古拉": {
        "name": "吉古拉",
        "id": 130,
        "type": "暗影",
        "baseStats": {
            "total": 525,
            "hp": 84,
            "atk": 88,
            "def": 75,
            "spa": 110,
            "spd": 77,
            "spe": 91
        },
        "evolveFrom": {
            "level": 36,
            "from": "吉拉"
        },
        "evolveTo": null,
        "minLevel": 36,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 5,
                "name": "连撞"
            },
            {
                "level": 10,
                "name": "影分身"
            },
            {
                "level": 15,
                "name": "影球"
            },
            {
                "level": 20,
                "name": "暗影箭"
            },
            {
                "level": 25,
                "name": "念动力"
            },
            {
                "level": 30,
                "name": "暗流击"
            },
            {
                "level": 35,
                "name": "暗影爆炸"
            },
            {
                "level": 40,
                "name": "遮蔽之眼"
            },
            {
                "level": 44,
                "name": "魔影"
            },
            {
                "level": 48,
                "name": "暗之利刃"
            },
            {
                "level": 51,
                "name": "黑暗之云"
            },
            {
                "level": 54,
                "name": "暗影集中"
            },
            {
                "level": 57,
                "name": "献祭"
            },
            {
                "level": 60,
                "name": "黑月极闪"
            },
            {
                "level": 63,
                "name": "恶梦"
            },
            {
                "level": 68,
                "name": "黑色幻影"
            }
        ]
    },
    "影球": {
        "name": "影球",
        "id": 131,
        "type": "暗影",
        "baseStats": {
            "total": 305,
            "hp": 55,
            "atk": 51,
            "def": 41,
            "spa": 70,
            "spd": 43,
            "spe": 45
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 30,
            "to": "尤纳斯"
        },
        "minLevel": 1,
        "maxLevel": 29,
        "moves": "尤纳斯"
    },
    "尤纳斯": {
        "name": "尤纳斯",
        "id": 132,
        "type": "暗影",
        "baseStats": {
            "total": 550,
            "hp": 95,
            "atk": 91,
            "def": 76,
            "spa": 115,
            "spd": 83,
            "spe": 90
        },
        "evolveFrom": {
            "level": 30,
            "from": "影球"
        },
        "evolveTo": null,
        "minLevel": 30,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "痛击"
            },
            {
                "level": 4,
                "name": "黑射线"
            },
            {
                "level": 8,
                "name": "战栗"
            },
            {
                "level": 12,
                "name": "穿刺"
            },
            {
                "level": 16,
                "name": "魔网"
            },
            {
                "level": 20,
                "name": "毁灭打击"
            },
            {
                "level": 24,
                "name": "心灵震爆"
            },
            {
                "level": 29,
                "name": "黑色闪电"
            },
            {
                "level": 34,
                "name": "暗影屏障"
            },
            {
                "level": 38,
                "name": "黑火焰"
            },
            {
                "level": 42,
                "name": "夜袭"
            },
            {
                "level": 46,
                "name": "魔动光波"
            },
            {
                "level": 50,
                "name": "灵魂附体"
            },
            {
                "level": 54,
                "name": "暗影魔球"
            },
            {
                "level": 58,
                "name": "瞬影烈刃"
            },
            {
                "level": 63,
                "name": "黑暗之核"
            },
            {
                "level": 70,
                "name": "黑暗之门"
            }
        ]
    },
    "巴多": {
        "name": "巴多",
        "id": 133,
        "type": "火",
        "baseStats": {
            "total": 272,
            "hp": 42,
            "atk": 56,
            "def": 44,
            "spa": 48,
            "spd": 43,
            "spe": 39
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 19,
            "to": "巴奈特"
        },
        "minLevel": 1,
        "maxLevel": 18,
        "moves": "巴法尔"
    },
    "巴奈特": {
        "name": "巴奈特",
        "id": 134,
        "type": "火",
        "baseStats": {
            "total": 377,
            "hp": 62,
            "atk": 76,
            "def": 59,
            "spa": 63,
            "spd": 58,
            "spe": 59
        },
        "evolveFrom": {
            "level": 19,
            "from": "巴多"
        },
        "evolveTo": {
            "level": 37,
            "to": "巴法尔"
        },
        "minLevel": 19,
        "maxLevel": 36,
        "moves": "巴法尔"
    },
    "巴法尔": {
        "name": "巴法尔",
        "id": 135,
        "type": "火",
        "baseStats": {
            "total": 512,
            "hp": 87,
            "atk": 101,
            "def": 79,
            "spa": 83,
            "spd": 78,
            "spe": 84
        },
        "evolveFrom": {
            "level": 37,
            "from": "巴奈特"
        },
        "evolveTo": null,
        "minLevel": 37,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "重击"
            },
            {
                "level": 6,
                "name": "火球"
            },
            {
                "level": 11,
                "name": "奋斗"
            },
            {
                "level": 16,
                "name": "强攻"
            },
            {
                "level": 21,
                "name": "火环"
            },
            {
                "level": 26,
                "name": "折磨"
            },
            {
                "level": 30,
                "name": "火炎击"
            },
            {
                "level": 34,
                "name": "炎爆"
            },
            {
                "level": 39,
                "name": "灼烧"
            },
            {
                "level": 43,
                "name": "火焰雨"
            },
            {
                "level": 47,
                "name": "走火"
            },
            {
                "level": 50,
                "name": "防御强化"
            },
            {
                "level": 53,
                "name": "灼热熔岩"
            },
            {
                "level": 56,
                "name": "狂暴攻击"
            },
            {
                "level": 59,
                "name": "燃烧烈焰"
            },
            {
                "level": 62,
                "name": "力量强化"
            },
            {
                "level": 67,
                "name": "炽热之痛"
            }
        ]
    },
    "卢比": {
        "name": "卢比",
        "id": 136,
        "type": "暗影",
        "baseStats": {
            "total": 293,
            "hp": 46,
            "atk": 61,
            "def": 38,
            "spa": 58,
            "spd": 40,
            "spe": 50
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 17,
            "to": "伊克多"
        },
        "minLevel": 1,
        "maxLevel": 16,
        "moves": "洛比特"
    },
    "伊克多": {
        "name": "伊克多",
        "id": 137,
        "type": "暗影",
        "baseStats": {
            "total": 398,
            "hp": 61,
            "atk": 81,
            "def": 53,
            "spa": 78,
            "spd": 55,
            "spe": 70
        },
        "evolveFrom": {
            "level": 17,
            "from": "卢比"
        },
        "evolveTo": {
            "level": 37,
            "to": "洛比特"
        },
        "minLevel": 17,
        "maxLevel": 36,
        "moves": "洛比特"
    },
    "洛比特": {
        "name": "洛比特",
        "id": 138,
        "type": "暗影",
        "baseStats": {
            "total": 533,
            "hp": 81,
            "atk": 106,
            "def": 73,
            "spa": 103,
            "spd": 75,
            "spe": 95
        },
        "evolveFrom": {
            "level": 37,
            "from": "伊克多"
        },
        "evolveTo": null,
        "minLevel": 37,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "快攻"
            },
            {
                "level": 6,
                "name": "连打"
            },
            {
                "level": 11,
                "name": "极速"
            },
            {
                "level": 16,
                "name": "黒之环"
            },
            {
                "level": 21,
                "name": "黑雾"
            },
            {
                "level": 25,
                "name": "暗影箭"
            },
            {
                "level": 30,
                "name": "遮蔽之眼"
            },
            {
                "level": 35,
                "name": "邪恶攻击"
            },
            {
                "level": 40,
                "name": "蓄气"
            },
            {
                "level": 44,
                "name": "穿影弹"
            },
            {
                "level": 48,
                "name": "裂空刃"
            },
            {
                "level": 52,
                "name": "恐吓"
            },
            {
                "level": 56,
                "name": "影月刀光"
            },
            {
                "level": 60,
                "name": "无影阵"
            },
            {
                "level": 63,
                "name": "暗黑加持"
            },
            {
                "level": 66,
                "name": "黑洞"
            },
            {
                "level": 70,
                "name": "灭魔冲旋"
            }
        ]
    },
    "迪卢卡": {
        "name": "迪卢卡",
        "id": 139,
        "type": "超能",
        "baseStats": {
            "total": 285,
            "hp": 47,
            "atk": 50,
            "def": 42,
            "spa": 60,
            "spd": 41,
            "spe": 45
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 30,
            "to": "艾迪希洛"
        },
        "minLevel": 1,
        "maxLevel": 29,
        "moves": "艾迪希洛"
    },
    "艾迪希洛": {
        "name": "艾迪希洛",
        "id": 140,
        "type": "超能",
        "baseStats": {
            "total": 525,
            "hp": 82,
            "atk": 95,
            "def": 77,
            "spa": 110,
            "spd": 76,
            "spe": 85
        },
        "evolveFrom": {
            "level": 30,
            "from": "迪卢卡"
        },
        "evolveTo": null,
        "minLevel": 30,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "拍打"
            },
            {
                "level": 4,
                "name": "猛击"
            },
            {
                "level": 9,
                "name": "感应"
            },
            {
                "level": 14,
                "name": "念力波"
            },
            {
                "level": 19,
                "name": "精神控制"
            },
            {
                "level": 23,
                "name": "四散光线"
            },
            {
                "level": 26,
                "name": "超闪光"
            },
            {
                "level": 29,
                "name": "炎火冲"
            },
            {
                "level": 34,
                "name": "清除术"
            },
            {
                "level": 39,
                "name": "海浪翻滚"
            },
            {
                "level": 44,
                "name": "迅捷突击"
            },
            {
                "level": 49,
                "name": "星光"
            },
            {
                "level": 54,
                "name": "护体光环"
            },
            {
                "level": 57,
                "name": "极限光波"
            },
            {
                "level": 60,
                "name": "真空刃"
            },
            {
                "level": 63,
                "name": "超能力"
            },
            {
                "level": 67,
                "name": "流星陨落"
            }
        ]
    },
    "肯": {
        "name": "肯",
        "id": 141,
        "type": "战斗",
        "baseStats": {
            "total": 310,
            "hp": 49,
            "atk": 65,
            "def": 50,
            "spa": 46,
            "spd": 45,
            "spe": 55
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 30,
            "to": "肯扎特"
        },
        "minLevel": 1,
        "maxLevel": 29,
        "moves": "肯扎特"
    },
    "肯扎特": {
        "name": "肯扎特",
        "id": 142,
        "type": "战斗",
        "baseStats": {
            "total": 535,
            "hp": 89,
            "atk": 110,
            "def": 85,
            "spa": 81,
            "spd": 75,
            "spe": 95
        },
        "evolveFrom": {
            "level": 30,
            "from": "肯"
        },
        "evolveTo": null,
        "minLevel": 30,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "飞踢"
            },
            {
                "level": 5,
                "name": "气力"
            },
            {
                "level": 10,
                "name": "脚刃"
            },
            {
                "level": 14,
                "name": "膝撞"
            },
            {
                "level": 19,
                "name": "斗志"
            },
            {
                "level": 23,
                "name": "回旋利刃"
            },
            {
                "level": 26,
                "name": "飞燕连脚"
            },
            {
                "level": 29,
                "name": "破胆"
            },
            {
                "level": 33,
                "name": "瞬踢"
            },
            {
                "level": 37,
                "name": "交叉步"
            },
            {
                "level": 40,
                "name": "旋风脚"
            },
            {
                "level": 44,
                "name": "迷惑"
            },
            {
                "level": 48,
                "name": "岚脚"
            },
            {
                "level": 52,
                "name": "空牙烈蹴"
            },
            {
                "level": 57,
                "name": "脚部强化"
            },
            {
                "level": 61,
                "name": "真空烈闪"
            },
            {
                "level": 66,
                "name": "袭爪飞龙脚"
            }
        ]
    },
    "卡塔": {
        "name": "卡塔",
        "id": 143,
        "type": "机械",
        "baseStats": {
            "total": 331,
            "hp": 56,
            "atk": 53,
            "def": 68,
            "spa": 51,
            "spd": 64,
            "spe": 39
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 28,
            "to": "赫卡特"
        },
        "minLevel": 1,
        "maxLevel": 27,
        "moves": "赫卡特"
    },
    "赫卡特": {
        "name": "赫卡特",
        "id": 144,
        "type": "机械",
        "baseStats": {
            "total": 556,
            "hp": 96,
            "atk": 88,
            "def": 108,
            "spa": 86,
            "spd": 104,
            "spe": 74
        },
        "evolveFrom": {
            "level": 28,
            "from": "卡塔"
        },
        "evolveTo": null,
        "minLevel": 28,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 5,
                "name": "重击"
            },
            {
                "level": 9,
                "name": "铁臂"
            },
            {
                "level": 13,
                "name": "激光"
            },
            {
                "level": 17,
                "name": "金属声波"
            },
            {
                "level": 21,
                "name": "钢铁冲击"
            },
            {
                "level": 24,
                "name": "信号波"
            },
            {
                "level": 27,
                "name": "电光射线"
            },
            {
                "level": 31,
                "name": "炸裂飞弹"
            },
            {
                "level": 35,
                "name": "旋转铁拳"
            },
            {
                "level": 39,
                "name": "紧急防御"
            },
            {
                "level": 43,
                "name": "螺旋光线"
            },
            {
                "level": 47,
                "name": "岩铁碎"
            },
            {
                "level": 51,
                "name": "软化光线"
            },
            {
                "level": 55,
                "name": "千斤重锤"
            },
            {
                "level": 60,
                "name": "铜墙铁壁"
            },
            {
                "level": 65,
                "name": "充能光炮"
            }
        ]
    },
    "吉斯": {
        "name": "吉斯",
        "id": 145,
        "type": "电",
        "baseStats": {
            "total": 297,
            "hp": 44,
            "atk": 60,
            "def": 55,
            "spa": 45,
            "spd": 43,
            "spe": 50
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 18,
            "to": "亚米拉"
        },
        "minLevel": 1,
        "maxLevel": 17,
        "moves": "吉尼亚斯"
    },
    "亚米拉": {
        "name": "亚米拉",
        "id": 146,
        "type": "电",
        "baseStats": {
            "total": 407,
            "hp": 64,
            "atk": 80,
            "def": 70,
            "spa": 60,
            "spd": 58,
            "spe": 75
        },
        "evolveFrom": {
            "level": 18,
            "from": "吉斯"
        },
        "evolveTo": {
            "level": 38,
            "to": "吉尼亚斯"
        },
        "minLevel": 18,
        "maxLevel": 37,
        "moves": "吉尼亚斯"
    },
    "吉尼亚斯": {
        "name": "吉尼亚斯",
        "id": 147,
        "type": "电",
        "baseStats": {
            "total": 542,
            "hp": 89,
            "atk": 110,
            "def": 90,
            "spa": 80,
            "spd": 78,
            "spe": 95
        },
        "evolveFrom": {
            "level": 38,
            "from": "亚米拉"
        },
        "evolveTo": null,
        "minLevel": 38,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 6,
                "name": "发电"
            },
            {
                "level": 11,
                "name": "回转"
            },
            {
                "level": 16,
                "name": "电光圈"
            },
            {
                "level": 21,
                "name": "折磨"
            },
            {
                "level": 26,
                "name": "电光轮"
            },
            {
                "level": 31,
                "name": "电网"
            },
            {
                "level": 36,
                "name": "电流撞击"
            },
            {
                "level": 40,
                "name": "电磁射线"
            },
            {
                "level": 44,
                "name": "正电荷"
            },
            {
                "level": 48,
                "name": "雷电突刺"
            },
            {
                "level": 52,
                "name": "雷之枪"
            },
            {
                "level": 55,
                "name": "负电荷"
            },
            {
                "level": 58,
                "name": "猛烈撞击"
            },
            {
                "level": 61,
                "name": "超电波"
            },
            {
                "level": 64,
                "name": "电气磁场"
            },
            {
                "level": 68,
                "name": "奔雷极闪"
            }
        ]
    },
    "尼克": {
        "name": "尼克",
        "id": 148,
        "type": "战斗",
        "baseStats": {
            "total": 318,
            "hp": 51,
            "atk": 68,
            "def": 50,
            "spa": 44,
            "spd": 52,
            "spe": 53
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 30,
            "to": "贝特卡恩"
        },
        "minLevel": 1,
        "maxLevel": 29,
        "moves": "贝特卡恩"
    },
    "贝特卡恩": {
        "name": "贝特卡恩",
        "id": 149,
        "type": "战斗",
        "baseStats": {
            "total": 538,
            "hp": 91,
            "atk": 113,
            "def": 80,
            "spa": 79,
            "spd": 82,
            "spe": 93
        },
        "evolveFrom": {
            "level": 30,
            "from": "尼克"
        },
        "evolveTo": null,
        "minLevel": 30,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "搏斗"
            },
            {
                "level": 5,
                "name": "气力"
            },
            {
                "level": 9,
                "name": "元气波"
            },
            {
                "level": 13,
                "name": "猛击"
            },
            {
                "level": 17,
                "name": "破胆"
            },
            {
                "level": 21,
                "name": "拳气"
            },
            {
                "level": 25,
                "name": "邪恶爪击"
            },
            {
                "level": 29,
                "name": "集气法"
            },
            {
                "level": 33,
                "name": "瞬迅击"
            },
            {
                "level": 37,
                "name": "咆哮"
            },
            {
                "level": 41,
                "name": "气功弹"
            },
            {
                "level": 45,
                "name": "撕裂"
            },
            {
                "level": 49,
                "name": "怒吼"
            },
            {
                "level": 53,
                "name": "穿击光波"
            },
            {
                "level": 57,
                "name": "烈震天冲"
            },
            {
                "level": 61,
                "name": "狂暴"
            },
            {
                "level": 66,
                "name": "猛虎连击破"
            }
        ]
    },
    "查克": {
        "name": "查克",
        "id": 150,
        "type": "普通",
        "baseStats": {
            "total": 287,
            "hp": 49,
            "atk": 45,
            "def": 46,
            "spa": 55,
            "spd": 47,
            "spe": 45
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 16,
            "to": "查莫斯"
        },
        "minLevel": 1,
        "maxLevel": 15,
        "moves": "查理几斯"
    },
    "查莫斯": {
        "name": "查莫斯",
        "id": 151,
        "type": "普通",
        "baseStats": {
            "total": 382,
            "hp": 64,
            "atk": 60,
            "def": 61,
            "spa": 75,
            "spd": 62,
            "spe": 60
        },
        "evolveFrom": {
            "level": 16,
            "from": "查克"
        },
        "evolveTo": {
            "level": 36,
            "to": "查理几斯"
        },
        "minLevel": 16,
        "maxLevel": 35,
        "moves": "查理几斯"
    },
    "查理几斯": {
        "name": "查理几斯",
        "id": 152,
        "type": "普通",
        "baseStats": {
            "total": 519,
            "hp": 86,
            "atk": 82,
            "def": 83,
            "spa": 102,
            "spd": 84,
            "spe": 82
        },
        "evolveFrom": {
            "level": 36,
            "from": "查莫斯"
        },
        "evolveTo": null,
        "minLevel": 36,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 5,
                "name": "急转"
            },
            {
                "level": 10,
                "name": "旋转冲顶"
            },
            {
                "level": 15,
                "name": "眼部光线"
            },
            {
                "level": 20,
                "name": "刺眼光波"
            },
            {
                "level": 25,
                "name": "惊吓"
            },
            {
                "level": 30,
                "name": "灰色射线"
            },
            {
                "level": 35,
                "name": "白光"
            },
            {
                "level": 39,
                "name": "飞旋击"
            },
            {
                "level": 43,
                "name": "聚合"
            },
            {
                "level": 47,
                "name": "暮光波"
            },
            {
                "level": 51,
                "name": "怪力打击"
            },
            {
                "level": 54,
                "name": "紧缩"
            },
            {
                "level": 57,
                "name": "集合炮"
            },
            {
                "level": 60,
                "name": "空旋斩"
            },
            {
                "level": 63,
                "name": "恢复"
            },
            {
                "level": 67,
                "name": "回转射线"
            }
        ]
    },
    "小莹蜂": {
        "name": "小莹蜂",
        "id": 153,
        "type": "飞行",
        "baseStats": {
            "total": 282,
            "hp": 39,
            "atk": 50,
            "def": 38,
            "spa": 53,
            "spd": 40,
            "spe": 62
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 17,
            "to": "迅黄蜂"
        },
        "minLevel": 1,
        "maxLevel": 16,
        "moves": "灵翼蜂"
    },
    "迅黄蜂": {
        "name": "迅黄蜂",
        "id": 154,
        "type": "飞行",
        "baseStats": {
            "total": 387,
            "hp": 54,
            "atk": 65,
            "def": 53,
            "spa": 73,
            "spd": 60,
            "spe": 82
        },
        "evolveFrom": {
            "level": 17,
            "from": "小莹蜂"
        },
        "evolveTo": {
            "level": 37,
            "to": "灵翼蜂"
        },
        "minLevel": 17,
        "maxLevel": 36,
        "moves": "灵翼蜂"
    },
    "灵翼蜂": {
        "name": "灵翼蜂",
        "id": 155,
        "type": "飞行",
        "baseStats": {
            "total": 522,
            "hp": 74,
            "atk": 85,
            "def": 73,
            "spa": 98,
            "spd": 85,
            "spe": 107
        },
        "evolveFrom": {
            "level": 37,
            "from": "迅黄蜂"
        },
        "evolveTo": null,
        "minLevel": 37,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "飞击"
            },
            {
                "level": 5,
                "name": "高速移动"
            },
            {
                "level": 10,
                "name": "旋风"
            },
            {
                "level": 15,
                "name": "飞翼连击"
            },
            {
                "level": 20,
                "name": "吹飞"
            },
            {
                "level": 25,
                "name": "折翼"
            },
            {
                "level": 30,
                "name": "翼片飞射"
            },
            {
                "level": 35,
                "name": "舞动"
            },
            {
                "level": 39,
                "name": "回风袭"
            },
            {
                "level": 43,
                "name": "飞翼撞击"
            },
            {
                "level": 47,
                "name": "毒粉"
            },
            {
                "level": 51,
                "name": "羽翼齐射"
            },
            {
                "level": 54,
                "name": "飞翼猛冲"
            },
            {
                "level": 57,
                "name": "翅膀包围"
            },
            {
                "level": 60,
                "name": "剧毒针刺"
            },
            {
                "level": 63,
                "name": "追击式"
            },
            {
                "level": 67,
                "name": "龙卷狂风"
            }
        ]
    },
    "迪度": {
        "name": "迪度",
        "id": 156,
        "type": "冰",
        "baseStats": {
            "total": 315,
            "hp": 60,
            "atk": 51,
            "def": 55,
            "spa": 48,
            "spd": 58,
            "spe": 43
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 30,
            "to": "巴尔克"
        },
        "minLevel": 1,
        "maxLevel": 29,
        "moves": "巴尔克"
    },
    "巴尔克": {
        "name": "巴尔克",
        "id": 157,
        "type": "冰",
        "baseStats": {
            "total": 515,
            "hp": 90,
            "atk": 96,
            "def": 90,
            "spa": 83,
            "spd": 88,
            "spe": 68
        },
        "evolveFrom": {
            "level": 30,
            "from": "迪度"
        },
        "evolveTo": null,
        "minLevel": 30,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 5,
                "name": "气力"
            },
            {
                "level": 9,
                "name": "冷气泡"
            },
            {
                "level": 13,
                "name": "压顶"
            },
            {
                "level": 17,
                "name": "降温"
            },
            {
                "level": 21,
                "name": "玄冰锥"
            },
            {
                "level": 25,
                "name": "冰之牙"
            },
            {
                "level": 29,
                "name": "瞄准"
            },
            {
                "level": 33,
                "name": "缠斗"
            },
            {
                "level": 37,
                "name": "吓唬"
            },
            {
                "level": 41,
                "name": "冻气波"
            },
            {
                "level": 45,
                "name": "冻气冲撞"
            },
            {
                "level": 49,
                "name": "冷冻炮"
            },
            {
                "level": 53,
                "name": "利齿"
            },
            {
                "level": 57,
                "name": "阴冷之地"
            },
            {
                "level": 61,
                "name": "冷冻旋风"
            },
            {
                "level": 66,
                "name": "冰震击打"
            }
        ]
    },
    "托尼": {
        "name": "托尼",
        "id": 158,
        "type": "冰",
        "baseStats": {
            "total": 307,
            "hp": 40,
            "atk": 44,
            "def": 50,
            "spa": 65,
            "spd": 57,
            "spe": 51
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 20,
            "to": "托尼亚"
        },
        "minLevel": 1,
        "maxLevel": 19,
        "moves": "斯托利亚"
    },
    "托尼亚": {
        "name": "托尼亚",
        "id": 159,
        "type": "冰",
        "baseStats": {
            "total": 412,
            "hp": 55,
            "atk": 64,
            "def": 65,
            "spa": 85,
            "spd": 72,
            "spe": 71
        },
        "evolveFrom": {
            "level": 20,
            "from": "托尼"
        },
        "evolveTo": {
            "level": 39,
            "to": "斯托利亚"
        },
        "minLevel": 20,
        "maxLevel": 38,
        "moves": "斯托利亚"
    },
    "斯托利亚": {
        "name": "斯托利亚",
        "id": 160,
        "type": "冰",
        "baseStats": {
            "total": 547,
            "hp": 75,
            "atk": 89,
            "def": 85,
            "spa": 110,
            "spd": 92,
            "spe": 96
        },
        "evolveFrom": {
            "level": 39,
            "from": "托尼亚"
        },
        "evolveTo": null,
        "minLevel": 39,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 6,
                "name": "冷冻气"
            },
            {
                "level": 11,
                "name": "冰冻击打"
            },
            {
                "level": 16,
                "name": "寒冰冻气"
            },
            {
                "level": 21,
                "name": "奇袭"
            },
            {
                "level": 26,
                "name": "寒气流动"
            },
            {
                "level": 31,
                "name": "冰结晶"
            },
            {
                "level": 36,
                "name": "低温"
            },
            {
                "level": 40,
                "name": "冷旋风"
            },
            {
                "level": 44,
                "name": "冰结"
            },
            {
                "level": 48,
                "name": "冰霜之角"
            },
            {
                "level": 52,
                "name": "冰凌球"
            },
            {
                "level": 55,
                "name": "深冻"
            },
            {
                "level": 58,
                "name": "冰霜飓风"
            },
            {
                "level": 61,
                "name": "残影"
            },
            {
                "level": 64,
                "name": "冰雪天"
            },
            {
                "level": 69,
                "name": "极寒之地"
            }
        ]
    },
    "米鲁": {
        "name": "米鲁",
        "id": 161,
        "type": "冰",
        "baseStats": {
            "total": 307,
            "hp": 51,
            "atk": 49,
            "def": 45,
            "spa": 62,
            "spd": 48,
            "spe": 52
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 19,
            "to": "谢鲁米"
        },
        "minLevel": 1,
        "maxLevel": 18,
        "moves": "达鲁切尔"
    },
    "谢鲁米": {
        "name": "谢鲁米",
        "id": 162,
        "type": "冰",
        "baseStats": {
            "total": 412,
            "hp": 66,
            "atk": 69,
            "def": 60,
            "spa": 82,
            "spd": 63,
            "spe": 72
        },
        "evolveFrom": {
            "level": 19,
            "from": "米鲁"
        },
        "evolveTo": {
            "level": 38,
            "to": "达鲁切尔"
        },
        "minLevel": 19,
        "maxLevel": 37,
        "moves": "达鲁切尔"
    },
    "达鲁切尔": {
        "name": "达鲁切尔",
        "id": 163,
        "type": "冰",
        "baseStats": {
            "total": 552,
            "hp": 86,
            "atk": 94,
            "def": 80,
            "spa": 112,
            "spd": 83,
            "spe": 97
        },
        "evolveFrom": {
            "level": 38,
            "from": "谢鲁米"
        },
        "evolveTo": null,
        "minLevel": 38,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 6,
                "name": "狼吞虎咽"
            },
            {
                "level": 11,
                "name": "雪球"
            },
            {
                "level": 16,
                "name": "雪拳"
            },
            {
                "level": 20,
                "name": "呕吐"
            },
            {
                "level": 25,
                "name": "冰刺"
            },
            {
                "level": 30,
                "name": "冷冻气"
            },
            {
                "level": 35,
                "name": "冻气飓风"
            },
            {
                "level": 39,
                "name": "超大雪球"
            },
            {
                "level": 43,
                "name": "踏雪无痕"
            },
            {
                "level": 47,
                "name": "冰冻撞击"
            },
            {
                "level": 51,
                "name": "碎冰风暴"
            },
            {
                "level": 55,
                "name": "雪护盾"
            },
            {
                "level": 59,
                "name": "冰霜新星"
            },
            {
                "level": 63,
                "name": "飞雪一击"
            },
            {
                "level": 66,
                "name": "寒冬能量"
            },
            {
                "level": 70,
                "name": "深冬之寒"
            }
        ]
    },
    "闪光皮皮": {
        "name": "闪光皮皮",
        "id": 164,
        "type": "飞行",
        "baseStats": {
            "total": 270,
            "hp": 45,
            "atk": 55,
            "def": 40,
            "spa": 30,
            "spd": 35,
            "spe": 65
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 20,
            "to": "闪光比波"
        },
        "minLevel": 1,
        "maxLevel": 19,
        "moves": "闪光波克尔"
    },
    "闪光比波": {
        "name": "闪光比波",
        "id": 165,
        "type": "飞行",
        "baseStats": {
            "total": 365,
            "hp": 60,
            "atk": 75,
            "def": 55,
            "spa": 40,
            "spd": 50,
            "spe": 85
        },
        "evolveFrom": {
            "level": 20,
            "from": "闪光皮皮"
        },
        "evolveTo": {
            "level": 40,
            "to": "闪光波克尔"
        },
        "minLevel": 20,
        "maxLevel": 39,
        "moves": "闪光波克尔"
    },
    "闪光波克尔": {
        "name": "闪光波克尔",
        "id": 166,
        "type": "飞行",
        "baseStats": {
            "total": 510,
            "hp": 90,
            "atk": 120,
            "def": 75,
            "spa": 50,
            "spd": 70,
            "spe": 105
        },
        "evolveFrom": {
            "level": 40,
            "from": "闪光比波"
        },
        "evolveTo": null,
        "minLevel": 40,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 5,
                "name": "鸣叫"
            },
            {
                "level": 9,
                "name": "电光火石"
            },
            {
                "level": 13,
                "name": "诱惑"
            },
            {
                "level": 16,
                "name": "飞翼拍击"
            },
            {
                "level": 19,
                "name": "魅惑"
            },
            {
                "level": 22,
                "name": "手下留情"
            },
            {
                "level": 26,
                "name": "同生共死"
            },
            {
                "level": 29,
                "name": "吹飞"
            },
            {
                "level": 32,
                "name": "燕返"
            },
            {
                "level": 35,
                "name": "峰回路转"
            },
            {
                "level": 38,
                "name": "突进"
            },
            {
                "level": 41,
                "name": "全力一击"
            },
            {
                "level": 45,
                "name": "千里追击"
            },
            {
                "level": 50,
                "name": "高速移动"
            },
            {
                "level": 55,
                "name": "猛禽"
            },
            {
                "level": 60,
                "name": "红韵"
            },
            {
                "level": 67,
                "name": "挥翼飘舞"
            }
        ]
    },
    "黑刺球": {
        "name": "黑刺球",
        "id": 167,
        "type": "草",
        "baseStats": {
            "total": 323,
            "hp": 50,
            "atk": 65,
            "def": 65,
            "spa": 49,
            "spd": 49,
            "spe": 45
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 25,
            "to": "卡布尔"
        },
        "minLevel": 1,
        "maxLevel": 24,
        "moves": "卡特斯"
    },
    "卡布尔": {
        "name": "卡布尔",
        "id": 168,
        "type": "草",
        "baseStats": {
            "total": 413,
            "hp": 65,
            "atk": 80,
            "def": 80,
            "spa": 64,
            "spd": 64,
            "spe": 60
        },
        "evolveFrom": {
            "level": 25,
            "from": "黑刺球"
        },
        "evolveTo": {
            "level": 45,
            "to": "卡特斯"
        },
        "minLevel": 25,
        "maxLevel": 44,
        "moves": "卡特斯"
    },
    "卡特斯": {
        "name": "卡特斯",
        "id": 169,
        "type": "草",
        "baseStats": {
            "total": 533,
            "hp": 85,
            "atk": 100,
            "def": 100,
            "spa": 84,
            "spd": 84,
            "spe": 80
        },
        "evolveFrom": {
            "level": 45,
            "from": "卡布尔"
        },
        "evolveTo": null,
        "minLevel": 45,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 5,
                "name": "鸣叫"
            },
            {
                "level": 9,
                "name": "快刀"
            },
            {
                "level": 13,
                "name": "寄生种子"
            },
            {
                "level": 16,
                "name": "针刺"
            },
            {
                "level": 19,
                "name": "催眠粉"
            },
            {
                "level": 21,
                "name": "毒粉"
            },
            {
                "level": 24,
                "name": "突进"
            },
            {
                "level": 28,
                "name": "疾风刃"
            },
            {
                "level": 32,
                "name": "香甜气息"
            },
            {
                "level": 35,
                "name": "刺身撞击"
            },
            {
                "level": 39,
                "name": "生长"
            },
            {
                "level": 42,
                "name": "舍身撞击"
            },
            {
                "level": 44,
                "name": "硬化"
            },
            {
                "level": 48,
                "name": "毒刺"
            },
            {
                "level": 52,
                "name": "花瓣舞"
            },
            {
                "level": 56,
                "name": "光合作用"
            },
            {
                "level": 60,
                "name": "阳光烈焰"
            },
            {
                "level": 65,
                "name": "疾风快刀"
            }
        ]
    },
    "利齿鱼": {
        "name": "利齿鱼",
        "id": 170,
        "type": "水",
        "baseStats": {
            "total": 325,
            "hp": 50,
            "atk": 65,
            "def": 30,
            "spa": 85,
            "spd": 30,
            "spe": 65
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 40,
            "to": "魔牙鲨"
        },
        "minLevel": 1,
        "maxLevel": 39,
        "moves": "魔牙鲨"
    },
    "魔牙鲨": {
        "name": "魔牙鲨",
        "id": 171,
        "type": "水",
        "baseStats": {
            "total": 505,
            "hp": 75,
            "atk": 95,
            "def": 60,
            "spa": 120,
            "spd": 60,
            "spe": 95
        },
        "evolveFrom": {
            "level": 40,
            "from": "利齿鱼"
        },
        "evolveTo": null,
        "minLevel": 40,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "齿突"
            },
            {
                "level": 5,
                "name": "瞪眼"
            },
            {
                "level": 9,
                "name": "蓄气"
            },
            {
                "level": 13,
                "name": "愤怒"
            },
            {
                "level": 17,
                "name": "鬼脸"
            },
            {
                "level": 21,
                "name": "水流喷射"
            },
            {
                "level": 25,
                "name": "冰之牙"
            },
            {
                "level": 29,
                "name": "噪音"
            },
            {
                "level": 33,
                "name": "潮水"
            },
            {
                "level": 37,
                "name": "虚张声势"
            },
            {
                "level": 41,
                "name": "猛击"
            },
            {
                "level": 44,
                "name": "咬碎"
            },
            {
                "level": 47,
                "name": "突进"
            },
            {
                "level": 50,
                "name": "凶暴"
            },
            {
                "level": 53,
                "name": "巨浪"
            },
            {
                "level": 55,
                "name": "贯穿水枪"
            },
            {
                "level": 57,
                "name": "切裂"
            },
            {
                "level": 59,
                "name": "佯攻"
            },
            {
                "level": 61,
                "name": "威慑"
            },
            {
                "level": 63,
                "name": "渗透水线"
            },
            {
                "level": 65,
                "name": "火箭头槌"
            },
            {
                "level": 67,
                "name": "高速移动"
            },
            {
                "level": 69,
                "name": "钢牙击"
            },
            {
                "level": 71,
                "name": "激流波动"
            }
        ]
    },
    "黑火贝": {
        "name": "黑火贝",
        "id": 172,
        "type": "火",
        "baseStats": {
            "total": 317,
            "hp": 57,
            "atk": 55,
            "def": 54,
            "spa": 55,
            "spd": 58,
            "spe": 38
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 19,
            "to": "贝米拉"
        },
        "minLevel": 1,
        "maxLevel": 18,
        "moves": "贝鲁基德"
    },
    "贝米拉": {
        "name": "贝米拉",
        "id": 173,
        "type": "火",
        "baseStats": {
            "total": 397,
            "hp": 72,
            "atk": 70,
            "def": 69,
            "spa": 65,
            "spd": 73,
            "spe": 48
        },
        "evolveFrom": {
            "level": 19,
            "from": "黑火贝"
        },
        "evolveTo": {
            "level": 39,
            "to": "贝鲁基德"
        },
        "minLevel": 19,
        "maxLevel": 38,
        "moves": "贝鲁基德"
    },
    "贝鲁基德": {
        "name": "贝鲁基德",
        "id": 174,
        "type": "火",
        "baseStats": {
            "total": 512,
            "hp": 97,
            "atk": 90,
            "def": 89,
            "spa": 80,
            "spd": 93,
            "spe": 63
        },
        "evolveFrom": {
            "level": 39,
            "from": "贝米拉"
        },
        "evolveTo": null,
        "minLevel": 39,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "冲顶"
            },
            {
                "level": 5,
                "name": "坚硬"
            },
            {
                "level": 10,
                "name": "火球"
            },
            {
                "level": 14,
                "name": "加温"
            },
            {
                "level": 18,
                "name": "吐火"
            },
            {
                "level": 22,
                "name": "旋转冲顶"
            },
            {
                "level": 25,
                "name": "烟幕"
            },
            {
                "level": 28,
                "name": "致命撞击"
            },
            {
                "level": 31,
                "name": "双管火焰"
            },
            {
                "level": 34,
                "name": "熔化"
            },
            {
                "level": 38,
                "name": "火焰碰撞"
            },
            {
                "level": 41,
                "name": "火焰贝壳"
            },
            {
                "level": 44,
                "name": "炙热火焰"
            },
            {
                "level": 47,
                "name": "乾坤一击"
            },
            {
                "level": 50,
                "name": "冒火"
            },
            {
                "level": 53,
                "name": "爆炎烈击"
            },
            {
                "level": 56,
                "name": "熔岩爆发"
            },
            {
                "level": 59,
                "name": "威慑"
            },
            {
                "level": 62,
                "name": "火射八方"
            },
            {
                "level": 66,
                "name": "灼热痛击"
            }
        ]
    },
    "希洛": {
        "name": "希洛",
        "id": 175,
        "type": "飞行",
        "baseStats": {
            "total": 280,
            "hp": 46,
            "atk": 45,
            "def": 40,
            "spa": 40,
            "spd": 45,
            "spe": 64
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 19,
            "to": "卡弗"
        },
        "minLevel": 1,
        "maxLevel": 18,
        "moves": "巴弗洛"
    },
    "卡弗": {
        "name": "卡弗",
        "id": 176,
        "type": "飞行",
        "baseStats": {
            "total": 380,
            "hp": 66,
            "atk": 65,
            "def": 55,
            "spa": 55,
            "spd": 60,
            "spe": 79
        },
        "evolveFrom": {
            "level": 19,
            "from": "希洛"
        },
        "evolveTo": {
            "level": 39,
            "to": "巴弗洛"
        },
        "minLevel": 19,
        "maxLevel": 38,
        "moves": "巴弗洛"
    },
    "巴弗洛": {
        "name": "巴弗洛",
        "id": 177,
        "type": "飞行",
        "baseStats": {
            "total": 520,
            "hp": 91,
            "atk": 95,
            "def": 75,
            "spa": 80,
            "spd": 80,
            "spe": 99
        },
        "evolveFrom": {
            "level": 39,
            "from": "卡弗"
        },
        "evolveTo": null,
        "minLevel": 39,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 3,
                "name": "扔沙"
            },
            {
                "level": 6,
                "name": "电光火石"
            },
            {
                "level": 10,
                "name": "旋风"
            },
            {
                "level": 14,
                "name": "吹飞"
            },
            {
                "level": 18,
                "name": "袭击"
            },
            {
                "level": 23,
                "name": "风之舞"
            },
            {
                "level": 28,
                "name": "龙卷风"
            },
            {
                "level": 33,
                "name": "风翼连打"
            },
            {
                "level": 38,
                "name": "高速移动"
            },
            {
                "level": 42,
                "name": "飞翼拍击"
            },
            {
                "level": 44,
                "name": "栖息"
            },
            {
                "level": 48,
                "name": "顺风"
            },
            {
                "level": 52,
                "name": "空气切裂"
            },
            {
                "level": 56,
                "name": "模仿术"
            },
            {
                "level": 60,
                "name": "风压极闪"
            },
            {
                "level": 64,
                "name": "弦乐夜曲"
            },
            {
                "level": 70,
                "name": "镇魂歌"
            }
        ]
    },
    "达比拉": {
        "name": "达比拉",
        "id": 178,
        "type": "地面",
        "baseStats": {
            "total": 284,
            "hp": 49,
            "atk": 60,
            "def": 46,
            "spa": 37,
            "spd": 42,
            "spe": 50
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 18,
            "to": "达拉克"
        },
        "minLevel": 1,
        "maxLevel": 17,
        "moves": "卡斯达克"
    },
    "达拉克": {
        "name": "达拉克",
        "id": 179,
        "type": "地面",
        "baseStats": {
            "total": 389,
            "hp": 69,
            "atk": 80,
            "def": 61,
            "spa": 52,
            "spd": 57,
            "spe": 70
        },
        "evolveFrom": {
            "level": 18,
            "from": "达比拉"
        },
        "evolveTo": {
            "level": 38,
            "to": "卡斯达克"
        },
        "minLevel": 18,
        "maxLevel": 37,
        "moves": "卡斯达克"
    },
    "卡斯达克": {
        "name": "卡斯达克",
        "id": 180,
        "type": "地面",
        "baseStats": {
            "total": 524,
            "hp": 94,
            "atk": 105,
            "def": 81,
            "spa": 72,
            "spd": 77,
            "spe": 95
        },
        "evolveFrom": {
            "level": 38,
            "from": "达拉克"
        },
        "evolveTo": null,
        "minLevel": 38,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "叩击"
            },
            {
                "level": 6,
                "name": "挖洞"
            },
            {
                "level": 11,
                "name": "碎裂"
            },
            {
                "level": 16,
                "name": "利爪"
            },
            {
                "level": 21,
                "name": "锯齿之爪"
            },
            {
                "level": 26,
                "name": "气力"
            },
            {
                "level": 31,
                "name": "土龙闪"
            },
            {
                "level": 36,
                "name": "三连爪"
            },
            {
                "level": 40,
                "name": "土盾"
            },
            {
                "level": 44,
                "name": "穿心刺"
            },
            {
                "level": 48,
                "name": "飞土"
            },
            {
                "level": 52,
                "name": "土龙破"
            },
            {
                "level": 55,
                "name": "绝地突击"
            },
            {
                "level": 58,
                "name": "破甲"
            },
            {
                "level": 61,
                "name": "地裂光"
            },
            {
                "level": 64,
                "name": "大地之力"
            },
            {
                "level": 68,
                "name": "极连突闪"
            }
        ]
    },
    "洛奇": {
        "name": "洛奇",
        "id": 181,
        "type": "地面",
        "baseStats": {
            "total": 292,
            "hp": 60,
            "atk": 40,
            "def": 48,
            "spa": 54,
            "spd": 55,
            "spe": 35
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 18,
            "to": "拉杰特"
        },
        "minLevel": 1,
        "maxLevel": 17,
        "moves": "奇拉塔顿"
    },
    "拉杰特": {
        "name": "拉杰特",
        "id": 182,
        "type": "地面",
        "baseStats": {
            "total": 402,
            "hp": 80,
            "atk": 60,
            "def": 68,
            "spa": 74,
            "spd": 70,
            "spe": 50
        },
        "evolveFrom": {
            "level": 18,
            "from": "洛奇"
        },
        "evolveTo": {
            "level": 38,
            "to": "奇拉塔顿"
        },
        "minLevel": 18,
        "maxLevel": 37,
        "moves": "奇拉塔顿"
    },
    "奇拉塔顿": {
        "name": "奇拉塔顿",
        "id": 183,
        "type": "地面",
        "baseStats": {
            "total": 522,
            "hp": 105,
            "atk": 80,
            "def": 88,
            "spa": 94,
            "spd": 90,
            "spe": 65
        },
        "evolveFrom": {
            "level": 38,
            "from": "拉杰特"
        },
        "evolveTo": null,
        "minLevel": 38,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "叩击"
            },
            {
                "level": 5,
                "name": "瞪眼"
            },
            {
                "level": 9,
                "name": "地刺"
            },
            {
                "level": 13,
                "name": "冲撞"
            },
            {
                "level": 17,
                "name": "灰尘"
            },
            {
                "level": 21,
                "name": "冲锋"
            },
            {
                "level": 25,
                "name": "大地之墙"
            },
            {
                "level": 29,
                "name": "地面突起"
            },
            {
                "level": 33,
                "name": "大地之拳"
            },
            {
                "level": 37,
                "name": "威慑"
            },
            {
                "level": 40,
                "name": "碎裂撞击"
            },
            {
                "level": 43,
                "name": "大地之盾"
            },
            {
                "level": 46,
                "name": "超重拳"
            },
            {
                "level": 49,
                "name": "雷霆地震"
            },
            {
                "level": 52,
                "name": "硬化冲击"
            },
            {
                "level": 55,
                "name": "震耳欲聋"
            },
            {
                "level": 58,
                "name": "冲烈破"
            },
            {
                "level": 61,
                "name": "反击风暴"
            },
            {
                "level": 65,
                "name": "震天动地"
            }
        ]
    },
    "古鲁": {
        "name": "古鲁",
        "id": 184,
        "type": "普通",
        "baseStats": {
            "total": 298,
            "hp": 46,
            "atk": 50,
            "def": 43,
            "spa": 65,
            "spd": 44,
            "spe": 50
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 27,
            "to": "梅鲁"
        },
        "minLevel": 1,
        "maxLevel": 26,
        "moves": "梅鲁"
    },
    "梅鲁": {
        "name": "梅鲁",
        "id": 185,
        "type": "普通",
        "baseStats": {
            "total": 513,
            "hp": 81,
            "atk": 85,
            "def": 78,
            "spa": 105,
            "spd": 79,
            "spe": 85
        },
        "evolveFrom": {
            "level": 27,
            "from": "古鲁"
        },
        "evolveTo": null,
        "minLevel": 27,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 5,
                "name": "瞪眼"
            },
            {
                "level": 9,
                "name": "眼部光线"
            },
            {
                "level": 12,
                "name": "猛击"
            },
            {
                "level": 15,
                "name": "鸣叫"
            },
            {
                "level": 18,
                "name": "刺眼光波"
            },
            {
                "level": 22,
                "name": "鬼脸"
            },
            {
                "level": 26,
                "name": "白光"
            },
            {
                "level": 30,
                "name": "切裂"
            },
            {
                "level": 34,
                "name": "惊吓"
            },
            {
                "level": 38,
                "name": "集合炮"
            },
            {
                "level": 42,
                "name": "强击"
            },
            {
                "level": 46,
                "name": "紧缩"
            },
            {
                "level": 50,
                "name": "回转射线"
            },
            {
                "level": 54,
                "name": "怪力打击"
            },
            {
                "level": 58,
                "name": "恢复"
            },
            {
                "level": 63,
                "name": "冷凝之光"
            }
        ]
    },
    "露露": {
        "name": "露露",
        "id": 186,
        "type": "普通",
        "baseStats": {
            "total": 725,
            "hp": 167,
            "atk": 130,
            "def": 115,
            "spa": 70,
            "spd": 115,
            "spe": 128
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 30,
            "to": "魔狮迪露"
        },
        "minLevel": 1,
        "maxLevel": 29,
        "moves": "魔狮迪露"
    },
    "魔狮迪露": {
        "name": "魔狮迪露",
        "id": 187,
        "type": "普通",
        "baseStats": {
            "total": 518,
            "hp": 135,
            "atk": 80,
            "def": 70,
            "spa": 75,
            "spd": 70,
            "spe": 88
        },
        "evolveFrom": {
            "level": 30,
            "from": "露露"
        },
        "evolveTo": null,
        "minLevel": 30,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "抽打"
            },
            {
                "level": 5,
                "name": "慧眼"
            },
            {
                "level": 9,
                "name": "勒紧"
            },
            {
                "level": 13,
                "name": "诱惑"
            },
            {
                "level": 17,
                "name": "原力光线"
            },
            {
                "level": 21,
                "name": "角鞭"
            },
            {
                "level": 25,
                "name": "迟缓"
            },
            {
                "level": 29,
                "name": "星之光"
            },
            {
                "level": 33,
                "name": "闪光波"
            },
            {
                "level": 37,
                "name": "魔眼"
            },
            {
                "level": 41,
                "name": "崩山震"
            },
            {
                "level": 45,
                "name": "疯狂慧星"
            },
            {
                "level": 49,
                "name": "镜影术"
            },
            {
                "level": 53,
                "name": "魔翔天駆"
            },
            {
                "level": 57,
                "name": "流星雨"
            },
            {
                "level": 61,
                "name": "天降甘露"
            },
            {
                "level": 68,
                "name": "粉尘烈破冲"
            }
        ]
    },
    "加格": {
        "name": "加格",
        "id": 188,
        "type": "战斗",
        "baseStats": {
            "total": 320,
            "hp": 59,
            "atk": 67,
            "def": 64,
            "spa": 38,
            "spd": 42,
            "spe": 50
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 28,
            "to": "加格尔"
        },
        "minLevel": 1,
        "maxLevel": 27,
        "moves": "加格尔"
    },
    "加格尔": {
        "name": "加格尔",
        "id": 189,
        "type": "战斗",
        "baseStats": {
            "total": 530,
            "hp": 94,
            "atk": 107,
            "def": 94,
            "spa": 73,
            "spd": 72,
            "spe": 90
        },
        "evolveFrom": {
            "level": 28,
            "from": "加格"
        },
        "evolveTo": null,
        "minLevel": 28,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "拳击"
            },
            {
                "level": 5,
                "name": "气力"
            },
            {
                "level": 9,
                "name": "元气波"
            },
            {
                "level": 13,
                "name": "三连击"
            },
            {
                "level": 17,
                "name": "防守"
            },
            {
                "level": 21,
                "name": "拳光"
            },
            {
                "level": 24,
                "name": "组合击"
            },
            {
                "level": 27,
                "name": "蓄气"
            },
            {
                "level": 30,
                "name": "拳气"
            },
            {
                "level": 34,
                "name": "威慑"
            },
            {
                "level": 38,
                "name": "交叉拳"
            },
            {
                "level": 42,
                "name": "拳击旋风"
            },
            {
                "level": 46,
                "name": "防御姿态"
            },
            {
                "level": 50,
                "name": "重力拳"
            },
            {
                "level": 54,
                "name": "刚正之气"
            },
            {
                "level": 58,
                "name": "攻击姿态"
            },
            {
                "level": 64,
                "name": "倒地追打"
            }
        ]
    },
    "林奇": {
        "name": "林奇",
        "id": 190,
        "type": "冰",
        "baseStats": {
            "total": 309,
            "hp": 53,
            "atk": 60,
            "def": 51,
            "spa": 47,
            "spd": 43,
            "spe": 55
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 20,
            "to": "林修斯"
        },
        "minLevel": 1,
        "maxLevel": 19,
        "moves": "克林卡修"
    },
    "林修斯": {
        "name": "林修斯",
        "id": 191,
        "type": "冰",
        "baseStats": {
            "total": 409,
            "hp": 68,
            "atk": 80,
            "def": 66,
            "spa": 62,
            "spd": 58,
            "spe": 75
        },
        "evolveFrom": {
            "level": 20,
            "from": "林奇"
        },
        "evolveTo": {
            "level": 40,
            "to": "克林卡修"
        },
        "minLevel": 20,
        "maxLevel": 39,
        "moves": "克林卡修"
    },
    "克林卡修": {
        "name": "克林卡修",
        "id": 192,
        "type": "冰",
        "baseStats": {
            "total": 539,
            "hp": 83,
            "atk": 110,
            "def": 86,
            "spa": 87,
            "spd": 78,
            "spe": 95
        },
        "evolveFrom": {
            "level": 40,
            "from": "林修斯"
        },
        "evolveTo": null,
        "minLevel": 40,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "抓"
            },
            {
                "level": 5,
                "name": "冷气泡"
            },
            {
                "level": 10,
                "name": "冰霜"
            },
            {
                "level": 15,
                "name": "寒冰冻气"
            },
            {
                "level": 19,
                "name": "裂冰刺"
            },
            {
                "level": 23,
                "name": "疯狂乱抓"
            },
            {
                "level": 27,
                "name": "冰之爪"
            },
            {
                "level": 30,
                "name": "宝石能量"
            },
            {
                "level": 33,
                "name": "冰凌之光"
            },
            {
                "level": 36,
                "name": "一闪"
            },
            {
                "level": 39,
                "name": "裂冰连击"
            },
            {
                "level": 43,
                "name": "冰镜反射"
            },
            {
                "level": 46,
                "name": "宝石光线"
            },
            {
                "level": 49,
                "name": "裂空刃"
            },
            {
                "level": 52,
                "name": "冷冻气"
            },
            {
                "level": 55,
                "name": "凝结之气"
            },
            {
                "level": 58,
                "name": "宝石原力"
            },
            {
                "level": 61,
                "name": "月光闪"
            },
            {
                "level": 64,
                "name": "聚能光炮"
            },
            {
                "level": 67,
                "name": "宝石潜能"
            },
            {
                "level": 70,
                "name": "碎冰极突"
            }
        ]
    },
    "奇达": {
        "name": "奇达",
        "id": 193,
        "type": "电",
        "baseStats": {
            "total": 220,
            "hp": 30,
            "atk": 40,
            "def": 35,
            "spa": 35,
            "spd": 20,
            "spe": 60
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 22,
            "to": "罗卡尔"
        },
        "minLevel": 1,
        "maxLevel": 21,
        "moves": "西萨拉斯"
    },
    "罗卡尔": {
        "name": "罗卡尔",
        "id": 194,
        "type": "电",
        "baseStats": {
            "total": 320,
            "hp": 50,
            "atk": 55,
            "def": 45,
            "spa": 50,
            "spd": 30,
            "spe": 90
        },
        "evolveFrom": {
            "level": 22,
            "from": "奇达"
        },
        "evolveTo": {
            "level": 39,
            "to": "西萨拉斯"
        },
        "minLevel": 22,
        "maxLevel": 38,
        "moves": "西萨拉斯"
    },
    "西萨拉斯": {
        "name": "西萨拉斯",
        "id": 195,
        "type": "电",
        "baseStats": {
            "total": 510,
            "hp": 80,
            "atk": 105,
            "def": 80,
            "spa": 85,
            "spd": 60,
            "spe": 100
        },
        "evolveFrom": {
            "level": 39,
            "from": "罗卡尔"
        },
        "evolveTo": null,
        "minLevel": 39,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 5,
                "name": "电磁波"
            },
            {
                "level": 10,
                "name": "电气震"
            },
            {
                "level": 15,
                "name": "雷刀"
            },
            {
                "level": 20,
                "name": "阴谋"
            },
            {
                "level": 23,
                "name": "电光火石"
            },
            {
                "level": 26,
                "name": "佯攻"
            },
            {
                "level": 29,
                "name": "电光弹"
            },
            {
                "level": 32,
                "name": "铁头功"
            },
            {
                "level": 34,
                "name": "高速移动"
            },
            {
                "level": 36,
                "name": "电光射线"
            },
            {
                "level": 38,
                "name": "硬体攻击"
            },
            {
                "level": 40,
                "name": "电磁炮"
            },
            {
                "level": 43,
                "name": "光之壁"
            },
            {
                "level": 46,
                "name": "电光轮"
            },
            {
                "level": 49,
                "name": "电流撞击"
            },
            {
                "level": 52,
                "name": "雷霆万钧"
            },
            {
                "level": 55,
                "name": "雷光击"
            },
            {
                "level": 58,
                "name": "充电"
            },
            {
                "level": 61,
                "name": "雷神"
            },
            {
                "level": 64,
                "name": "电之壁垒"
            },
            {
                "level": 68,
                "name": "雷霆霹雳"
            }
        ]
    },
    "祖拉": {
        "name": "祖拉",
        "id": 196,
        "type": "超能",
        "baseStats": {
            "total": 300,
            "hp": 52,
            "atk": 58,
            "def": 37,
            "spa": 63,
            "spd": 44,
            "spe": 46
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 30,
            "to": "亚梅丝"
        },
        "minLevel": 1,
        "maxLevel": 29,
        "moves": "亚梅丝"
    },
    "亚梅丝": {
        "name": "亚梅丝",
        "id": 197,
        "type": "超能",
        "baseStats": {
            "total": 535,
            "hp": 92,
            "atk": 93,
            "def": 72,
            "spa": 108,
            "spd": 79,
            "spe": 91
        },
        "evolveFrom": {
            "level": 30,
            "from": "祖拉"
        },
        "evolveTo": null,
        "minLevel": 30,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "触角"
            },
            {
                "level": 5,
                "name": "精神控制"
            },
            {
                "level": 9,
                "name": "念力射线"
            },
            {
                "level": 14,
                "name": "模仿术"
            },
            {
                "level": 18,
                "name": "四散光线"
            },
            {
                "level": 22,
                "name": "猛击"
            },
            {
                "level": 26,
                "name": "魔眼"
            },
            {
                "level": 29,
                "name": "超闪光"
            },
            {
                "level": 33,
                "name": "疾风刃"
            },
            {
                "level": 37,
                "name": "无力光线"
            },
            {
                "level": 41,
                "name": "藤鞭"
            },
            {
                "level": 45,
                "name": "空烈闪"
            },
            {
                "level": 50,
                "name": "意念集中"
            },
            {
                "level": 54,
                "name": "黑光波"
            },
            {
                "level": 58,
                "name": "软体攻击"
            },
            {
                "level": 62,
                "name": "幻影斗篷"
            },
            {
                "level": 66,
                "name": "透明光束"
            }
        ]
    },
    "小鳍鱼": {
        "name": "小鳍鱼",
        "id": 198,
        "type": "水",
        "baseStats": {
            "total": 282,
            "hp": 55,
            "atk": 48,
            "def": 39,
            "spa": 53,
            "spd": 44,
            "spe": 43
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 17,
            "to": "贝壳鱼"
        },
        "minLevel": 1,
        "maxLevel": 16,
        "moves": "鳞甲龙鱼"
    },
    "贝壳鱼": {
        "name": "贝壳鱼",
        "id": 199,
        "type": "水",
        "baseStats": {
            "total": 392,
            "hp": 75,
            "atk": 63,
            "def": 54,
            "spa": 78,
            "spd": 64,
            "spe": 58
        },
        "evolveFrom": {
            "level": 17,
            "from": "小鳍鱼"
        },
        "evolveTo": {
            "level": 37,
            "to": "鳞甲龙鱼"
        },
        "minLevel": 17,
        "maxLevel": 36,
        "moves": "鳞甲龙鱼"
    },
    "鳞甲龙鱼": {
        "name": "鳞甲龙鱼",
        "id": 200,
        "type": "水",
        "baseStats": {
            "total": 557,
            "hp": 105,
            "atk": 88,
            "def": 79,
            "spa": 113,
            "spd": 89,
            "spe": 83
        },
        "evolveFrom": {
            "level": 37,
            "from": "贝壳鱼"
        },
        "evolveTo": null,
        "minLevel": 37,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "甩尾"
            },
            {
                "level": 5,
                "name": "摆尾"
            },
            {
                "level": 10,
                "name": "喷水"
            },
            {
                "level": 15,
                "name": "浪花"
            },
            {
                "level": 20,
                "name": "冲撞"
            },
            {
                "level": 25,
                "name": "水柱"
            },
            {
                "level": 30,
                "name": "吸水"
            },
            {
                "level": 35,
                "name": "水之尾"
            },
            {
                "level": 39,
                "name": "水盾"
            },
            {
                "level": 43,
                "name": "贯穿水枪"
            },
            {
                "level": 47,
                "name": "破浪冲击"
            },
            {
                "level": 51,
                "name": "逆流"
            },
            {
                "level": 55,
                "name": "海浪"
            },
            {
                "level": 58,
                "name": "双翼夹击"
            },
            {
                "level": 61,
                "name": "乘风破浪"
            },
            {
                "level": 64,
                "name": "水神祝福"
            },
            {
                "level": 68,
                "name": "怒海狂涛"
            }
        ]
    },
    "SRT": {
        "name": "SRT",
        "id": 201,
        "type": "机械",
        "baseStats": {
            "total": 335,
            "hp": 60,
            "atk": 50,
            "def": 50,
            "spa": 70,
            "spd": 60,
            "spe": 45
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 20,
            "to": "SRX"
        },
        "minLevel": 1,
        "maxLevel": 19,
        "moves": "SRX"
    },
    "SRX": {
        "name": "SRX",
        "id": 202,
        "type": "机械",
        "baseStats": {
            "total": 560,
            "hp": 100,
            "atk": 85,
            "def": 85,
            "spa": 115,
            "spd": 95,
            "spe": 80
        },
        "evolveFrom": {
            "level": 20,
            "from": "SRT"
        },
        "evolveTo": null,
        "minLevel": 20,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 5,
                "name": "金属声波"
            },
            {
                "level": 10,
                "name": "磁力波"
            },
            {
                "level": 14,
                "name": "猛击"
            },
            {
                "level": 17,
                "name": "瞄准"
            },
            {
                "level": 20,
                "name": "钢铁冲击"
            },
            {
                "level": 23,
                "name": "导力能量"
            },
            {
                "level": 26,
                "name": "旋转光盘"
            },
            {
                "level": 30,
                "name": "机能修复"
            },
            {
                "level": 35,
                "name": "急速飞镖"
            },
            {
                "level": 40,
                "name": "铁臂夹击"
            },
            {
                "level": 44,
                "name": "L射线"
            },
            {
                "level": 48,
                "name": "G形态"
            },
            {
                "level": 52,
                "name": "刀轮冲撞"
            },
            {
                "level": 56,
                "name": "W折射波"
            },
            {
                "level": 60,
                "name": "V形态"
            },
            {
                "level": 65,
                "name": "X光线炮"
            }
        ]
    },
    "晶岩兽": {
        "name": "晶岩兽",
        "id": 203,
        "type": "地面",
        "baseStats": {
            "total": 305,
            "hp": 60,
            "atk": 54,
            "def": 55,
            "spa": 46,
            "spd": 50,
            "spe": 40
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 27,
            "to": "塔姆拉"
        },
        "minLevel": 1,
        "maxLevel": 26,
        "moves": "塔姆拉"
    },
    "塔姆拉": {
        "name": "塔姆拉",
        "id": 204,
        "type": "地面",
        "baseStats": {
            "total": 540,
            "hp": 105,
            "atk": 94,
            "def": 100,
            "spa": 81,
            "spd": 90,
            "spe": 70
        },
        "evolveFrom": {
            "level": 27,
            "from": "晶岩兽"
        },
        "evolveTo": null,
        "minLevel": 27,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "甩尾"
            },
            {
                "level": 5,
                "name": "灰尘"
            },
            {
                "level": 10,
                "name": "尘土"
            },
            {
                "level": 14,
                "name": "卷尾"
            },
            {
                "level": 17,
                "name": "飞泥"
            },
            {
                "level": 20,
                "name": "震碎"
            },
            {
                "level": 23,
                "name": "猛冲"
            },
            {
                "level": 26,
                "name": "挖洞"
            },
            {
                "level": 30,
                "name": "沙尘冲击"
            },
            {
                "level": 35,
                "name": "地之守护"
            },
            {
                "level": 40,
                "name": "巨尾之触"
            },
            {
                "level": 44,
                "name": "尘泥飞溅"
            },
            {
                "level": 47,
                "name": "震荡"
            },
            {
                "level": 50,
                "name": "旋转突破"
            },
            {
                "level": 53,
                "name": "尘土风暴"
            },
            {
                "level": 56,
                "name": "大地之力"
            },
            {
                "level": 61,
                "name": "晶岩裂震"
            }
        ]
    },
    "阿兹": {
        "name": "阿兹",
        "id": 205,
        "type": "普通",
        "baseStats": {
            "total": 304,
            "hp": 50,
            "atk": 46,
            "def": 48,
            "spa": 61,
            "spd": 47,
            "spe": 52
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 18,
            "to": "科利"
        },
        "minLevel": 1,
        "maxLevel": 17,
        "moves": "星吉拉"
    },
    "科利": {
        "name": "科利",
        "id": 206,
        "type": "普通",
        "baseStats": {
            "total": 399,
            "hp": 65,
            "atk": 61,
            "def": 63,
            "spa": 81,
            "spd": 62,
            "spe": 67
        },
        "evolveFrom": {
            "level": 18,
            "from": "阿兹"
        },
        "evolveTo": {
            "level": 38,
            "to": "星吉拉"
        },
        "minLevel": 18,
        "maxLevel": 37,
        "moves": "星吉拉"
    },
    "星吉拉": {
        "name": "星吉拉",
        "id": 207,
        "type": "普通",
        "baseStats": {
            "total": 524,
            "hp": 85,
            "atk": 81,
            "def": 83,
            "spa": 106,
            "spd": 82,
            "spe": 87
        },
        "evolveFrom": {
            "level": 38,
            "from": "科利"
        },
        "evolveTo": null,
        "minLevel": 38,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 6,
                "name": "无力光线"
            },
            {
                "level": 11,
                "name": "原力光线"
            },
            {
                "level": 16,
                "name": "急转"
            },
            {
                "level": 20,
                "name": "冲击"
            },
            {
                "level": 25,
                "name": "迟缓"
            },
            {
                "level": 30,
                "name": "刺眼光波"
            },
            {
                "level": 35,
                "name": "突进"
            },
            {
                "level": 40,
                "name": "闪光波"
            },
            {
                "level": 44,
                "name": "恢复"
            },
            {
                "level": 48,
                "name": "强击"
            },
            {
                "level": 52,
                "name": "透明光波"
            },
            {
                "level": 56,
                "name": "原能护盾"
            },
            {
                "level": 60,
                "name": "灵石碎击"
            },
            {
                "level": 63,
                "name": "灵气强光"
            },
            {
                "level": 66,
                "name": "原能精华"
            },
            {
                "level": 70,
                "name": "晶能之光"
            }
        ]
    },
    "火晶兽": {
        "name": "火晶兽",
        "id": 208,
        "type": "火",
        "baseStats": {
            "total": 308,
            "hp": 55,
            "atk": 49,
            "def": 50,
            "spa": 53,
            "spd": 54,
            "spe": 47
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 18,
            "to": "艮吉兽"
        },
        "minLevel": 1,
        "maxLevel": 17,
        "moves": "多鲁姆"
    },
    "艮吉兽": {
        "name": "艮吉兽",
        "id": 209,
        "type": "火",
        "baseStats": {
            "total": 418,
            "hp": 75,
            "atk": 64,
            "def": 70,
            "spa": 73,
            "spd": 74,
            "spe": 62
        },
        "evolveFrom": {
            "level": 18,
            "from": "火晶兽"
        },
        "evolveTo": {
            "level": 38,
            "to": "多鲁姆"
        },
        "minLevel": 18,
        "maxLevel": 37,
        "moves": "多鲁姆"
    },
    "多鲁姆": {
        "name": "多鲁姆",
        "id": 210,
        "type": "火",
        "baseStats": {
            "total": 558,
            "hp": 100,
            "atk": 84,
            "def": 95,
            "spa": 98,
            "spd": 99,
            "spe": 82
        },
        "evolveFrom": {
            "level": 38,
            "from": "艮吉兽"
        },
        "evolveTo": null,
        "minLevel": 38,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 6,
                "name": "加温"
            },
            {
                "level": 11,
                "name": "喷火"
            },
            {
                "level": 16,
                "name": "烟幕"
            },
            {
                "level": 20,
                "name": "强攻"
            },
            {
                "level": 25,
                "name": "火环"
            },
            {
                "level": 30,
                "name": "吸气"
            },
            {
                "level": 35,
                "name": "追击"
            },
            {
                "level": 39,
                "name": "双管火焰"
            },
            {
                "level": 43,
                "name": "猛火攻击"
            },
            {
                "level": 47,
                "name": "集火"
            },
            {
                "level": 51,
                "name": "疯狂燃烧"
            },
            {
                "level": 54,
                "name": "熔化"
            },
            {
                "level": 57,
                "name": "火焰飞弹"
            },
            {
                "level": 60,
                "name": "蒸汽之击"
            },
            {
                "level": 63,
                "name": "火焰之力"
            },
            {
                "level": 67,
                "name": "烈焰风暴"
            }
        ]
    },
    "水草蛙": {
        "name": "水草蛙",
        "id": 211,
        "type": "草",
        "baseStats": {
            "total": 278,
            "hp": 49,
            "atk": 40,
            "def": 43,
            "spa": 45,
            "spd": 54,
            "spe": 47
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 28,
            "to": "卡其沙"
        },
        "minLevel": 1,
        "maxLevel": 27,
        "moves": "卡其沙"
    },
    "卡其沙": {
        "name": "卡其沙",
        "id": 212,
        "type": "草",
        "baseStats": {
            "total": 548,
            "hp": 99,
            "atk": 80,
            "def": 88,
            "spa": 100,
            "spd": 94,
            "spe": 87
        },
        "evolveFrom": {
            "level": 28,
            "from": "水草蛙"
        },
        "evolveTo": null,
        "minLevel": 28,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 6,
                "name": "瞪眼"
            },
            {
                "level": 11,
                "name": "毒泡"
            },
            {
                "level": 14,
                "name": "弹跳踢"
            },
            {
                "level": 17,
                "name": "毒雾"
            },
            {
                "level": 20,
                "name": "践踏"
            },
            {
                "level": 23,
                "name": "毒粉"
            },
            {
                "level": 27,
                "name": "浓缩汁液"
            },
            {
                "level": 31,
                "name": "栖息"
            },
            {
                "level": 35,
                "name": "水射线"
            },
            {
                "level": 39,
                "name": "跳跃踏击"
            },
            {
                "level": 43,
                "name": "腐蚀"
            },
            {
                "level": 47,
                "name": "油性皮肤"
            },
            {
                "level": 51,
                "name": "软体冲撞"
            },
            {
                "level": 55,
                "name": "毒雨"
            },
            {
                "level": 59,
                "name": "水草能量"
            },
            {
                "level": 64,
                "name": "剧毒喷射"
            }
        ]
    },
    "TOE": {
        "name": "TOE",
        "id": 213,
        "type": "机械",
        "baseStats": {
            "total": 315,
            "hp": 70,
            "atk": 40,
            "def": 60,
            "spa": 50,
            "spd": 55,
            "spe": 40
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 29,
            "to": "TOH"
        },
        "minLevel": 1,
        "maxLevel": 28,
        "moves": "TOH"
    },
    "TOH": {
        "name": "TOH",
        "id": 214,
        "type": "机械",
        "baseStats": {
            "total": 555,
            "hp": 120,
            "atk": 75,
            "def": 100,
            "spa": 90,
            "spd": 95,
            "spe": 75
        },
        "evolveFrom": {
            "level": 29,
            "from": "TOE"
        },
        "evolveTo": null,
        "minLevel": 29,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 6,
                "name": "金属声波"
            },
            {
                "level": 11,
                "name": "光波"
            },
            {
                "level": 14,
                "name": "致命撞击"
            },
            {
                "level": 18,
                "name": "机能修复"
            },
            {
                "level": 20,
                "name": "激光"
            },
            {
                "level": 24,
                "name": "钢铁冲击"
            },
            {
                "level": 28,
                "name": "导力光波"
            },
            {
                "level": 32,
                "name": "疯狂冲撞"
            },
            {
                "level": 36,
                "name": "铜墙铁壁"
            },
            {
                "level": 40,
                "name": "束能光线"
            },
            {
                "level": 44,
                "name": "体挡"
            },
            {
                "level": 48,
                "name": "完全修复"
            },
            {
                "level": 52,
                "name": "TH爆破"
            },
            {
                "level": 56,
                "name": "TE超重击"
            },
            {
                "level": 60,
                "name": "能量灌注"
            },
            {
                "level": 65,
                "name": "TH轰击炮"
            }
        ]
    },
    "哈莫": {
        "name": "哈莫",
        "id": 215,
        "type": "龙",
        "baseStats": {
            "total": 416,
            "hp": 90,
            "atk": 80,
            "def": 60,
            "spa": 65,
            "spd": 55,
            "spe": 66
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 30,
            "to": "哈莫雷特"
        },
        "minLevel": 1,
        "maxLevel": 29,
        "moves": "哈莫雷特"
    },
    "哈莫雷特": {
        "name": "哈莫雷特",
        "id": 216,
        "type": "龙",
        "baseStats": {
            "total": 626,
            "hp": 125,
            "atk": 120,
            "def": 95,
            "spa": 95,
            "spd": 90,
            "spe": 101
        },
        "evolveFrom": {
            "level": 30,
            "from": "哈莫"
        },
        "evolveTo": null,
        "minLevel": 30,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "龙爪"
            },
            {
                "level": 6,
                "name": "锋利"
            },
            {
                "level": 11,
                "name": "龙吼"
            },
            {
                "level": 15,
                "name": "碎石"
            },
            {
                "level": 19,
                "name": "回避"
            },
            {
                "level": 23,
                "name": "龙磷光"
            },
            {
                "level": 26,
                "name": "音速撞击"
            },
            {
                "level": 29,
                "name": "锁敌"
            },
            {
                "level": 33,
                "name": "绿光珠"
            },
            {
                "level": 37,
                "name": "狂龙战吼"
            },
            {
                "level": 41,
                "name": "水流弹"
            },
            {
                "level": 45,
                "name": "超速腾飞"
            },
            {
                "level": 50,
                "name": "炎火球"
            },
            {
                "level": 55,
                "name": "龙爪闪空破"
            },
            {
                "level": 60,
                "name": "龙王波"
            },
            {
                "level": 70,
                "name": "龙之意志"
            },
            {
                "level": 80,
                "name": "龙王灭碎阵"
            }
        ]
    },
    "扎克": {
        "name": "扎克",
        "id": 217,
        "type": "暗影",
        "baseStats": {
            "total": 315,
            "hp": 60,
            "atk": 48,
            "def": 40,
            "spa": 75,
            "spd": 50,
            "spe": 42
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 30,
            "to": "扎夫特"
        },
        "minLevel": 1,
        "maxLevel": 29,
        "moves": "扎夫特"
    },
    "扎夫特": {
        "name": "扎夫特",
        "id": 218,
        "type": "暗影",
        "baseStats": {
            "total": 560,
            "hp": 100,
            "atk": 88,
            "def": 75,
            "spa": 120,
            "spd": 90,
            "spe": 87
        },
        "evolveFrom": {
            "level": 30,
            "from": "扎克"
        },
        "evolveTo": null,
        "minLevel": 30,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "痛击"
            },
            {
                "level": 6,
                "name": "遮蔽之眼"
            },
            {
                "level": 11,
                "name": "黑射线"
            },
            {
                "level": 15,
                "name": "邪恶攻击"
            },
            {
                "level": 18,
                "name": "黑光"
            },
            {
                "level": 22,
                "name": "暗影箭"
            },
            {
                "level": 25,
                "name": "黑雾"
            },
            {
                "level": 28,
                "name": "黑色闪电"
            },
            {
                "level": 32,
                "name": "暗之利刃"
            },
            {
                "level": 36,
                "name": "战栗"
            },
            {
                "level": 40,
                "name": "心灵震荡"
            },
            {
                "level": 44,
                "name": "黑暗缠绕"
            },
            {
                "level": 48,
                "name": "黑暗能源"
            },
            {
                "level": 52,
                "name": "绝影光线"
            },
            {
                "level": 56,
                "name": "无影追击"
            },
            {
                "level": 60,
                "name": "移形换影"
            },
            {
                "level": 65,
                "name": "魂飞魄散"
            }
        ]
    },
    "依卢": {
        "name": "依卢",
        "id": 219,
        "type": "光",
        "baseStats": {
            "total": 350,
            "hp": 61,
            "atk": 55,
            "def": 43,
            "spa": 75,
            "spd": 51,
            "spe": 65
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 30,
            "to": "依希亚"
        },
        "minLevel": 1,
        "maxLevel": 29,
        "moves": "依希亚"
    },
    "依希亚": {
        "name": "依希亚",
        "id": 220,
        "type": "光",
        "baseStats": {
            "total": 570,
            "hp": 101,
            "atk": 90,
            "def": 73,
            "spa": 120,
            "spd": 81,
            "spe": 105
        },
        "evolveFrom": {
            "level": 30,
            "from": "依卢"
        },
        "evolveTo": null,
        "minLevel": 30,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 6,
                "name": "闪光"
            },
            {
                "level": 11,
                "name": "光弹"
            },
            {
                "level": 15,
                "name": "电光火石"
            },
            {
                "level": 18,
                "name": "封印"
            },
            {
                "level": 22,
                "name": "四散光波"
            },
            {
                "level": 25,
                "name": "感应"
            },
            {
                "level": 28,
                "name": "裂空刃"
            },
            {
                "level": 33,
                "name": "金光闪烁"
            },
            {
                "level": 37,
                "name": "明亮"
            },
            {
                "level": 41,
                "name": "光闪击"
            },
            {
                "level": 45,
                "name": "五彩灵光"
            },
            {
                "level": 49,
                "name": "聚焦"
            },
            {
                "level": 53,
                "name": "聚光波"
            },
            {
                "level": 57,
                "name": "炫光冲击"
            },
            {
                "level": 61,
                "name": "凝神"
            },
            {
                "level": 66,
                "name": "阳光普照"
            }
        ]
    },
    "卡博": {
        "name": "卡博",
        "id": 221,
        "type": "战斗",
        "baseStats": {
            "total": 325,
            "hp": 63,
            "atk": 54,
            "def": 47,
            "spa": 61,
            "spd": 49,
            "spe": 51
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 31,
            "to": "卡库"
        },
        "minLevel": 1,
        "maxLevel": 30,
        "moves": "卡库"
    },
    "卡库": {
        "name": "卡库",
        "id": 222,
        "type": "战斗",
        "baseStats": {
            "total": 555,
            "hp": 103,
            "atk": 89,
            "def": 82,
            "spa": 106,
            "spd": 84,
            "spe": 91
        },
        "evolveFrom": {
            "level": 31,
            "from": "卡博"
        },
        "evolveTo": null,
        "minLevel": 31,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "搏斗"
            },
            {
                "level": 5,
                "name": "气力"
            },
            {
                "level": 9,
                "name": "元气波"
            },
            {
                "level": 12,
                "name": "乱突"
            },
            {
                "level": 15,
                "name": "蓄气"
            },
            {
                "level": 18,
                "name": "隔空掌"
            },
            {
                "level": 21,
                "name": "左右互搏"
            },
            {
                "level": 24,
                "name": "集合"
            },
            {
                "level": 27,
                "name": "拳风"
            },
            {
                "level": 30,
                "name": "猛攻"
            },
            {
                "level": 33,
                "name": "拳气"
            },
            {
                "level": 36,
                "name": "斗志"
            },
            {
                "level": 39,
                "name": "气绝掌"
            },
            {
                "level": 42,
                "name": "气功波"
            },
            {
                "level": 45,
                "name": "坚韧"
            },
            {
                "level": 48,
                "name": "绝一闪"
            },
            {
                "level": 51,
                "name": "冲击波"
            },
            {
                "level": 54,
                "name": "斗气"
            },
            {
                "level": 57,
                "name": "破釜沉舟"
            },
            {
                "level": 60,
                "name": "爆裂气"
            },
            {
                "level": 63,
                "name": "斗魂"
            },
            {
                "level": 67,
                "name": "狂暴斗气"
            }
        ]
    },
    "德塔": {
        "name": "德塔",
        "id": 223,
        "type": "机械",
        "baseStats": {
            "total": 337,
            "hp": 61,
            "atk": 68,
            "def": 53,
            "spa": 64,
            "spd": 51,
            "spe": 40
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 31,
            "to": "赫德卡"
        },
        "minLevel": 1,
        "maxLevel": 30,
        "moves": "赫德卡"
    },
    "赫德卡": {
        "name": "赫德卡",
        "id": 224,
        "type": "机械",
        "baseStats": {
            "total": 562,
            "hp": 101,
            "atk": 108,
            "def": 88,
            "spa": 104,
            "spd": 86,
            "spe": 75
        },
        "evolveFrom": {
            "level": 31,
            "from": "德塔"
        },
        "evolveTo": null,
        "minLevel": 31,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 5,
                "name": "铁臂"
            },
            {
                "level": 9,
                "name": "激光"
            },
            {
                "level": 12,
                "name": "重击"
            },
            {
                "level": 15,
                "name": "金属声波"
            },
            {
                "level": 18,
                "name": "电光射线"
            },
            {
                "level": 21,
                "name": "钢铁冲击"
            },
            {
                "level": 24,
                "name": "信号波"
            },
            {
                "level": 27,
                "name": "钢壳炸弹"
            },
            {
                "level": 30,
                "name": "火焰击打"
            },
            {
                "level": 33,
                "name": "牵引光束"
            },
            {
                "level": 36,
                "name": "炸裂飞弹"
            },
            {
                "level": 39,
                "name": "旋转铁拳"
            },
            {
                "level": 42,
                "name": "紧急防御"
            },
            {
                "level": 45,
                "name": "螺旋光线"
            },
            {
                "level": 48,
                "name": "岩铁碎"
            },
            {
                "level": 51,
                "name": "念力射线"
            },
            {
                "level": 54,
                "name": "充能光炮"
            },
            {
                "level": 57,
                "name": "铜墙铁壁"
            },
            {
                "level": 60,
                "name": "千斤重锤"
            },
            {
                "level": 63,
                "name": "固若金汤"
            },
            {
                "level": 67,
                "name": "追尾激光"
            }
        ]
    },
    "罗尼": {
        "name": "罗尼",
        "id": 225,
        "type": "普通",
        "baseStats": {
            "total": 325,
            "hp": 60,
            "atk": 52,
            "def": 52,
            "spa": 60,
            "spd": 51,
            "spe": 50
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 19,
            "to": "吉鲁尼"
        },
        "minLevel": 1,
        "maxLevel": 18,
        "moves": "伊兰罗尼"
    },
    "吉鲁尼": {
        "name": "吉鲁尼",
        "id": 226,
        "type": "普通",
        "baseStats": {
            "total": 425,
            "hp": 75,
            "atk": 72,
            "def": 67,
            "spa": 80,
            "spd": 66,
            "spe": 65
        },
        "evolveFrom": {
            "level": 19,
            "from": "罗尼"
        },
        "evolveTo": {
            "level": 39,
            "to": "伊兰罗尼"
        },
        "minLevel": 19,
        "maxLevel": 38,
        "moves": "伊兰罗尼"
    },
    "伊兰罗尼": {
        "name": "伊兰罗尼",
        "id": 227,
        "type": "普通",
        "baseStats": {
            "total": 565,
            "hp": 100,
            "atk": 97,
            "def": 87,
            "spa": 110,
            "spd": 86,
            "spe": 85
        },
        "evolveFrom": {
            "level": 39,
            "from": "吉鲁尼"
        },
        "evolveTo": null,
        "minLevel": 39,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 5,
                "name": "扔泥"
            },
            {
                "level": 10,
                "name": "急转"
            },
            {
                "level": 14,
                "name": "旋转冲顶"
            },
            {
                "level": 18,
                "name": "大型泥块"
            },
            {
                "level": 22,
                "name": "强击"
            },
            {
                "level": 26,
                "name": "折磨"
            },
            {
                "level": 30,
                "name": "灰色射线"
            },
            {
                "level": 34,
                "name": "飞旋击"
            },
            {
                "level": 38,
                "name": "转圈"
            },
            {
                "level": 40,
                "name": "暮光波"
            },
            {
                "level": 43,
                "name": "聚合"
            },
            {
                "level": 45,
                "name": "回击"
            },
            {
                "level": 48,
                "name": "波动气"
            },
            {
                "level": 50,
                "name": "扰乱"
            },
            {
                "level": 53,
                "name": "空旋斩"
            },
            {
                "level": 55,
                "name": "气压波"
            },
            {
                "level": 58,
                "name": "灵光"
            },
            {
                "level": 60,
                "name": "翔星刃"
            },
            {
                "level": 63,
                "name": "星空闪光"
            },
            {
                "level": 66,
                "name": "纯净能量"
            },
            {
                "level": 69,
                "name": "六芒星"
            }
        ]
    },
    "查斯": {
        "name": "查斯",
        "id": 228,
        "type": "战斗",
        "baseStats": {
            "total": 350,
            "hp": 70,
            "atk": 55,
            "def": 80,
            "spa": 40,
            "spd": 60,
            "spe": 45
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 29,
            "to": "查尔顿"
        },
        "minLevel": 1,
        "maxLevel": 28,
        "moves": "查尔顿"
    },
    "查尔顿": {
        "name": "查尔顿",
        "id": 229,
        "type": "战斗",
        "baseStats": {
            "total": 575,
            "hp": 110,
            "atk": 90,
            "def": 120,
            "spa": 75,
            "spd": 95,
            "spe": 85
        },
        "evolveFrom": {
            "level": 29,
            "from": "查斯"
        },
        "evolveTo": null,
        "minLevel": 29,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "冲撞"
            },
            {
                "level": 4,
                "name": "气力"
            },
            {
                "level": 8,
                "name": "爪刃"
            },
            {
                "level": 12,
                "name": "三连击"
            },
            {
                "level": 16,
                "name": "坚韧"
            },
            {
                "level": 20,
                "name": "连刃"
            },
            {
                "level": 24,
                "name": "邪恶爪击"
            },
            {
                "level": 28,
                "name": "威慑"
            },
            {
                "level": 32,
                "name": "撕裂"
            },
            {
                "level": 36,
                "name": "虚张声势"
            },
            {
                "level": 40,
                "name": "恐惧战意"
            },
            {
                "level": 44,
                "name": "防守反击"
            },
            {
                "level": 48,
                "name": "反击风暴"
            },
            {
                "level": 52,
                "name": "战斗气息"
            },
            {
                "level": 56,
                "name": "激进猛击"
            },
            {
                "level": 60,
                "name": "固若金汤"
            },
            {
                "level": 65,
                "name": "凶猛冲撞"
            }
        ]
    },
    "硬甲蟹": {
        "name": "硬甲蟹",
        "id": 230,
        "type": "普通",
        "baseStats": {
            "total": 338,
            "hp": 65,
            "atk": 66,
            "def": 59,
            "spa": 50,
            "spd": 58,
            "spe": 40
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 29,
            "to": "刺爪蟹"
        },
        "minLevel": 1,
        "maxLevel": 28,
        "moves": "刺爪蟹"
    },
    "刺爪蟹": {
        "name": "刺爪蟹",
        "id": 231,
        "type": "普通",
        "baseStats": {
            "total": 563,
            "hp": 105,
            "atk": 106,
            "def": 94,
            "spa": 90,
            "spd": 93,
            "spe": 75
        },
        "evolveFrom": {
            "level": 29,
            "from": "硬甲蟹"
        },
        "evolveTo": null,
        "minLevel": 29,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 4,
                "name": "缩头"
            },
            {
                "level": 8,
                "name": "原力光线"
            },
            {
                "level": 12,
                "name": "冲锋"
            },
            {
                "level": 16,
                "name": "烟幕"
            },
            {
                "level": 20,
                "name": "灰色射线"
            },
            {
                "level": 24,
                "name": "一闪"
            },
            {
                "level": 28,
                "name": "保护"
            },
            {
                "level": 32,
                "name": "钻孔"
            },
            {
                "level": 36,
                "name": "破甲"
            },
            {
                "level": 40,
                "name": "刃气波"
            },
            {
                "level": 44,
                "name": "极地突破"
            },
            {
                "level": 48,
                "name": "压迫"
            },
            {
                "level": 52,
                "name": "能量风暴"
            },
            {
                "level": 56,
                "name": "穿刺一击"
            },
            {
                "level": 60,
                "name": "攻击强化"
            },
            {
                "level": 65,
                "name": "急转连突刺"
            }
        ]
    },
    "伊娃": {
        "name": "伊娃",
        "id": 232,
        "type": "超能",
        "baseStats": {
            "total": 327,
            "hp": 65,
            "atk": 38,
            "def": 49,
            "spa": 60,
            "spd": 70,
            "spe": 45
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 18,
            "to": "伊妮娅"
        },
        "minLevel": 1,
        "maxLevel": 17,
        "moves": "伊娅丝"
    },
    "伊妮娅": {
        "name": "伊妮娅",
        "id": 233,
        "type": "超能",
        "baseStats": {
            "total": 432,
            "hp": 80,
            "atk": 58,
            "def": 64,
            "spa": 80,
            "spd": 90,
            "spe": 60
        },
        "evolveFrom": {
            "level": 18,
            "from": "伊娃"
        },
        "evolveTo": {
            "level": 38,
            "to": "伊娅丝"
        },
        "minLevel": 18,
        "maxLevel": 37,
        "moves": "伊娅丝"
    },
    "伊娅丝": {
        "name": "伊娅丝",
        "id": 234,
        "type": "超能",
        "baseStats": {
            "total": 562,
            "hp": 100,
            "atk": 78,
            "def": 84,
            "spa": 100,
            "spd": 120,
            "spe": 80
        },
        "evolveFrom": {
            "level": 38,
            "from": "伊妮娅"
        },
        "evolveTo": null,
        "minLevel": 38,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "冲顶"
            },
            {
                "level": 6,
                "name": "虚弱光线"
            },
            {
                "level": 11,
                "name": "念力波"
            },
            {
                "level": 16,
                "name": "视觉干扰"
            },
            {
                "level": 21,
                "name": "奇幻光波"
            },
            {
                "level": 26,
                "name": "迅猛击"
            },
            {
                "level": 31,
                "name": "振铃"
            },
            {
                "level": 36,
                "name": "重力压制"
            },
            {
                "level": 40,
                "name": "烈焰鞭"
            },
            {
                "level": 44,
                "name": "感应"
            },
            {
                "level": 48,
                "name": "念力切割"
            },
            {
                "level": 51,
                "name": "角刃"
            },
            {
                "level": 54,
                "name": "灵光反冲"
            },
            {
                "level": 57,
                "name": "魔力针刺"
            },
            {
                "level": 60,
                "name": "冲击钻"
            },
            {
                "level": 63,
                "name": "精神集中"
            },
            {
                "level": 66,
                "name": "六重汲取"
            }
        ]
    },
    "米隆": {
        "name": "米隆",
        "id": 235,
        "type": "地面",
        "baseStats": {
            "total": 348,
            "hp": 70,
            "atk": 52,
            "def": 50,
            "spa": 72,
            "spd": 56,
            "spe": 48
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 26,
            "to": "米洛尼"
        },
        "minLevel": 1,
        "maxLevel": 25,
        "moves": "米洛尼"
    },
    "米洛尼": {
        "name": "米洛尼",
        "id": 236,
        "type": "地面",
        "baseStats": {
            "total": 563,
            "hp": 110,
            "atk": 82,
            "def": 85,
            "spa": 112,
            "spd": 91,
            "spe": 83
        },
        "evolveFrom": {
            "level": 26,
            "from": "米隆"
        },
        "evolveTo": null,
        "minLevel": 26,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "痛击"
            },
            {
                "level": 4,
                "name": "气力"
            },
            {
                "level": 7,
                "name": "碎裂"
            },
            {
                "level": 10,
                "name": "坚韧"
            },
            {
                "level": 13,
                "name": "地裂"
            },
            {
                "level": 16,
                "name": "碎石击"
            },
            {
                "level": 20,
                "name": "灰尘"
            },
            {
                "level": 24,
                "name": "地面突起"
            },
            {
                "level": 28,
                "name": "巨石破"
            },
            {
                "level": 32,
                "name": "凶暴"
            },
            {
                "level": 36,
                "name": "沙砾投射"
            },
            {
                "level": 40,
                "name": "尾锤"
            },
            {
                "level": 44,
                "name": "锤地"
            },
            {
                "level": 48,
                "name": "地面爆破"
            },
            {
                "level": 52,
                "name": "潜伏突刺"
            },
            {
                "level": 56,
                "name": "大地源泉"
            },
            {
                "level": 60,
                "name": "百万震波"
            }
        ]
    },
    "吉宝": {
        "name": "吉宝",
        "id": 237,
        "type": "光",
        "baseStats": {
            "total": 323,
            "hp": 58,
            "atk": 44,
            "def": 42,
            "spa": 62,
            "spd": 57,
            "spe": 60
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 20,
            "to": "吉娜"
        },
        "minLevel": 1,
        "maxLevel": 19,
        "moves": "吉娜斯"
    },
    "吉娜": {
        "name": "吉娜",
        "id": 238,
        "type": "光",
        "baseStats": {
            "total": 433,
            "hp": 78,
            "atk": 59,
            "def": 57,
            "spa": 82,
            "spd": 77,
            "spe": 80
        },
        "evolveFrom": {
            "level": 20,
            "from": "吉宝"
        },
        "evolveTo": {
            "level": 40,
            "to": "吉娜斯"
        },
        "minLevel": 20,
        "maxLevel": 39,
        "moves": "吉娜斯"
    },
    "吉娜斯": {
        "name": "吉娜斯",
        "id": 239,
        "type": "光",
        "baseStats": {
            "total": 568,
            "hp": 103,
            "atk": 79,
            "def": 77,
            "spa": 107,
            "spd": 97,
            "spe": 105
        },
        "evolveFrom": {
            "level": 40,
            "from": "吉娜"
        },
        "evolveTo": null,
        "minLevel": 40,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "拍打"
            },
            {
                "level": 6,
                "name": "虹光射线"
            },
            {
                "level": 11,
                "name": "霜甲"
            },
            {
                "level": 16,
                "name": "重击"
            },
            {
                "level": 21,
                "name": "光弹"
            },
            {
                "level": 26,
                "name": "防护罩"
            },
            {
                "level": 31,
                "name": "幻影突袭"
            },
            {
                "level": 36,
                "name": "封印"
            },
            {
                "level": 41,
                "name": "水之刃"
            },
            {
                "level": 44,
                "name": "荧光"
            },
            {
                "level": 47,
                "name": "四散光波"
            },
            {
                "level": 50,
                "name": "强击"
            },
            {
                "level": 53,
                "name": "冰凌镜"
            },
            {
                "level": 56,
                "name": "水晶之柩"
            },
            {
                "level": 59,
                "name": "辉煌"
            },
            {
                "level": 62,
                "name": "圣洁寒冰"
            },
            {
                "level": 65,
                "name": "极光领域"
            }
        ]
    },
    "斯内克": {
        "name": "斯内克",
        "id": 240,
        "type": "暗影",
        "baseStats": {
            "total": 335,
            "hp": 68,
            "atk": 42,
            "def": 50,
            "spa": 61,
            "spd": 63,
            "spe": 51
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 20,
            "to": "比格尔"
        },
        "minLevel": 1,
        "maxLevel": 19,
        "moves": "海德拉"
    },
    "比格尔": {
        "name": "比格尔",
        "id": 241,
        "type": "暗影",
        "baseStats": {
            "total": 440,
            "hp": 88,
            "atk": 57,
            "def": 65,
            "spa": 81,
            "spd": 83,
            "spe": 66
        },
        "evolveFrom": {
            "level": 20,
            "from": "斯内克"
        },
        "evolveTo": {
            "level": 40,
            "to": "海德拉"
        },
        "minLevel": 20,
        "maxLevel": 39,
        "moves": "海德拉"
    },
    "海德拉": {
        "name": "海德拉",
        "id": 242,
        "type": "暗影",
        "baseStats": {
            "total": 570,
            "hp": 113,
            "atk": 77,
            "def": 85,
            "spa": 101,
            "spd": 108,
            "spe": 86
        },
        "evolveFrom": {
            "level": 40,
            "from": "比格尔"
        },
        "evolveTo": null,
        "minLevel": 40,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 6,
                "name": "互动"
            },
            {
                "level": 11,
                "name": "影球"
            },
            {
                "level": 16,
                "name": "错咬"
            },
            {
                "level": 21,
                "name": "坚强"
            },
            {
                "level": 26,
                "name": "邪恶撕咬"
            },
            {
                "level": 31,
                "name": "暗流击"
            },
            {
                "level": 36,
                "name": "胃液"
            },
            {
                "level": 41,
                "name": "枷锁"
            },
            {
                "level": 44,
                "name": "舌液"
            },
            {
                "level": 47,
                "name": "战栗"
            },
            {
                "level": 50,
                "name": "暗影爆炸"
            },
            {
                "level": 53,
                "name": "怪异攻势"
            },
            {
                "level": 56,
                "name": "疲乏撕咬"
            },
            {
                "level": 59,
                "name": "黑月极闪"
            },
            {
                "level": 62,
                "name": "无限再生"
            },
            {
                "level": 65,
                "name": "昏暗领域"
            }
        ]
    },
    "宾波": {
        "name": "宾波",
        "id": 243,
        "type": "草",
        "baseStats": {
            "total": 317,
            "hp": 63,
            "atk": 67,
            "def": 51,
            "spa": 49,
            "spd": 39,
            "spe": 48
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 19,
            "to": "宾多拉"
        },
        "minLevel": 1,
        "maxLevel": 18,
        "moves": "宾尼纳拉"
    },
    "宾多拉": {
        "name": "宾多拉",
        "id": 244,
        "type": "草",
        "baseStats": {
            "total": 422,
            "hp": 83,
            "atk": 87,
            "def": 66,
            "spa": 64,
            "spd": 54,
            "spe": 68
        },
        "evolveFrom": {
            "level": 19,
            "from": "宾波"
        },
        "evolveTo": {
            "level": 39,
            "to": "宾尼纳拉"
        },
        "minLevel": 19,
        "maxLevel": 38,
        "moves": "宾尼纳拉"
    },
    "宾尼纳拉": {
        "name": "宾尼纳拉",
        "id": 245,
        "type": "草",
        "baseStats": {
            "total": 557,
            "hp": 108,
            "atk": 112,
            "def": 86,
            "spa": 84,
            "spd": 74,
            "spe": 93
        },
        "evolveFrom": {
            "level": 39,
            "from": "宾多拉"
        },
        "evolveTo": null,
        "minLevel": 39,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 6,
                "name": "鸣叫"
            },
            {
                "level": 11,
                "name": "针刺"
            },
            {
                "level": 16,
                "name": "围攻"
            },
            {
                "level": 20,
                "name": "齿突"
            },
            {
                "level": 25,
                "name": "溶解液"
            },
            {
                "level": 30,
                "name": "剧毒孢子"
            },
            {
                "level": 35,
                "name": "荆棘"
            },
            {
                "level": 40,
                "name": "浓缩汁液"
            },
            {
                "level": 44,
                "name": "摆尾"
            },
            {
                "level": 48,
                "name": "纠缠"
            },
            {
                "level": 52,
                "name": "伪装孢子"
            },
            {
                "level": 56,
                "name": "连打"
            },
            {
                "level": 60,
                "name": "弹射叶刃"
            },
            {
                "level": 63,
                "name": "香味炸弹"
            },
            {
                "level": 66,
                "name": "麻痹孢子"
            },
            {
                "level": 69,
                "name": "必杀头槌"
            }
        ]
    },
    "艾格": {
        "name": "艾格",
        "id": 246,
        "type": "超能",
        "baseStats": {
            "total": 329,
            "hp": 70,
            "atk": 64,
            "def": 60,
            "spa": 42,
            "spd": 58,
            "spe": 35
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 20,
            "to": "艾尔特"
        },
        "minLevel": 1,
        "maxLevel": 19,
        "moves": "艾贝多芬"
    },
    "艾尔特": {
        "name": "艾尔特",
        "id": 247,
        "type": "超能",
        "baseStats": {
            "total": 434,
            "hp": 90,
            "atk": 84,
            "def": 80,
            "spa": 57,
            "spd": 73,
            "spe": 50
        },
        "evolveFrom": {
            "level": 20,
            "from": "艾格"
        },
        "evolveTo": {
            "level": 40,
            "to": "艾贝多芬"
        },
        "minLevel": 20,
        "maxLevel": 39,
        "moves": "艾贝多芬"
    },
    "艾贝多芬": {
        "name": "艾贝多芬",
        "id": 248,
        "type": "超能",
        "baseStats": {
            "total": 569,
            "hp": 115,
            "atk": 109,
            "def": 105,
            "spa": 77,
            "spd": 93,
            "spe": 70
        },
        "evolveFrom": {
            "level": 40,
            "from": "艾尔特"
        },
        "evolveTo": null,
        "minLevel": 40,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "叩击"
            },
            {
                "level": 6,
                "name": "鸣叫"
            },
            {
                "level": 12,
                "name": "念力波"
            },
            {
                "level": 17,
                "name": "美妙之音"
            },
            {
                "level": 22,
                "name": "冲击"
            },
            {
                "level": 27,
                "name": "加速"
            },
            {
                "level": 32,
                "name": "残念"
            },
            {
                "level": 37,
                "name": "精神冲击"
            },
            {
                "level": 41,
                "name": "幻光波"
            },
            {
                "level": 45,
                "name": "低频共振"
            },
            {
                "level": 49,
                "name": "回击"
            },
            {
                "level": 53,
                "name": "精神鞭挞"
            },
            {
                "level": 57,
                "name": "噪音"
            },
            {
                "level": 61,
                "name": "低沉之音"
            },
            {
                "level": 64,
                "name": "浩瀚苍穹"
            },
            {
                "level": 67,
                "name": "心灵共鸣"
            },
            {
                "level": 70,
                "name": "天籁之音"
            }
        ]
    },
    "浮空苗": {
        "name": "浮空苗",
        "id": 249,
        "type": "飞行",
        "baseStats": {
            "total": 281,
            "hp": 45,
            "atk": 39,
            "def": 40,
            "spa": 62,
            "spd": 40,
            "spe": 55
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 17,
            "to": "浮空鱼"
        },
        "minLevel": 1,
        "maxLevel": 16,
        "moves": "萨洛姆斯"
    },
    "浮空鱼": {
        "name": "浮空鱼",
        "id": 250,
        "type": "飞行",
        "baseStats": {
            "total": 386,
            "hp": 65,
            "atk": 54,
            "def": 55,
            "spa": 82,
            "spd": 55,
            "spe": 75
        },
        "evolveFrom": {
            "level": 17,
            "from": "浮空苗"
        },
        "evolveTo": {
            "level": 37,
            "to": "萨洛姆斯"
        },
        "minLevel": 17,
        "maxLevel": 36,
        "moves": "萨洛姆斯"
    },
    "萨洛姆斯": {
        "name": "萨洛姆斯",
        "id": 251,
        "type": "飞行",
        "baseStats": {
            "total": 521,
            "hp": 90,
            "atk": 74,
            "def": 75,
            "spa": 107,
            "spd": 75,
            "spe": 100
        },
        "evolveFrom": {
            "level": 37,
            "from": "浮空鱼"
        },
        "evolveTo": null,
        "minLevel": 37,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "冲顶"
            },
            {
                "level": 6,
                "name": "吹飞"
            },
            {
                "level": 11,
                "name": "旋风"
            },
            {
                "level": 16,
                "name": "漂浮撞击"
            },
            {
                "level": 20,
                "name": "鸣叫"
            },
            {
                "level": 25,
                "name": "气体喷吐"
            },
            {
                "level": 30,
                "name": "飞撞"
            },
            {
                "level": 35,
                "name": "瞪眼"
            },
            {
                "level": 40,
                "name": "燕返"
            },
            {
                "level": 44,
                "name": "雷光击"
            },
            {
                "level": 48,
                "name": "信号光"
            },
            {
                "level": 52,
                "name": "不稳气流"
            },
            {
                "level": 56,
                "name": "透明术"
            },
            {
                "level": 60,
                "name": "球状闪电"
            },
            {
                "level": 63,
                "name": "气泵冲锋"
            },
            {
                "level": 66,
                "name": "季风"
            },
            {
                "level": 69,
                "name": "疾动压力炮"
            }
        ]
    },
    "嘟噜噜": {
        "name": "嘟噜噜",
        "id": 252,
        "type": "普通",
        "baseStats": {
            "total": 345,
            "hp": 60,
            "atk": 70,
            "def": 51,
            "spa": 60,
            "spd": 49,
            "spe": 55
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 30,
            "to": "嘟噜噜王"
        },
        "minLevel": 1,
        "maxLevel": 29,
        "moves": "嘟噜噜王"
    },
    "嘟噜噜王": {
        "name": "嘟噜噜王",
        "id": 253,
        "type": "普通",
        "baseStats": {
            "total": 570,
            "hp": 95,
            "atk": 110,
            "def": 86,
            "spa": 100,
            "spd": 84,
            "spe": 95
        },
        "evolveFrom": {
            "level": 30,
            "from": "嘟噜噜"
        },
        "evolveTo": null,
        "minLevel": 30,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 5,
                "name": "瞪眼"
            },
            {
                "level": 9,
                "name": "魔法星星"
            },
            {
                "level": 13,
                "name": "蹦跳"
            },
            {
                "level": 17,
                "name": "重击"
            },
            {
                "level": 21,
                "name": "魔法火红泡"
            },
            {
                "level": 25,
                "name": "诅咒"
            },
            {
                "level": 29,
                "name": "缠斗"
            },
            {
                "level": 33,
                "name": "魔法天蓝泡"
            },
            {
                "level": 37,
                "name": "鬼脸"
            },
            {
                "level": 41,
                "name": "浆果炸弹"
            },
            {
                "level": 45,
                "name": "魔法叶绿泡"
            },
            {
                "level": 49,
                "name": "力量之泉"
            },
            {
                "level": 53,
                "name": "嘟噜风火轮"
            },
            {
                "level": 57,
                "name": "魔法元素泡"
            },
            {
                "level": 61,
                "name": "时空感应"
            },
            {
                "level": 65,
                "name": "百万吨冲顶"
            }
        ]
    },
    "嘟咕噜": {
        "name": "嘟咕噜",
        "id": 254,
        "type": "普通",
        "baseStats": {
            "total": 344,
            "hp": 60,
            "atk": 49,
            "def": 53,
            "spa": 70,
            "spd": 55,
            "spe": 57
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 20,
            "to": "嘟咕噜达"
        },
        "minLevel": 1,
        "maxLevel": 19,
        "moves": "嘟咕噜王"
    },
    "嘟咕噜达": {
        "name": "嘟咕噜达",
        "id": 255,
        "type": "普通",
        "baseStats": {
            "total": 449,
            "hp": 75,
            "atk": 69,
            "def": 68,
            "spa": 90,
            "spd": 70,
            "spe": 77
        },
        "evolveFrom": {
            "level": 20,
            "from": "嘟咕噜"
        },
        "evolveTo": {
            "level": 40,
            "to": "嘟咕噜王"
        },
        "minLevel": 20,
        "maxLevel": 39,
        "moves": "嘟咕噜王"
    },
    "嘟咕噜王": {
        "name": "嘟咕噜王",
        "id": 256,
        "type": "普通",
        "baseStats": {
            "total": 589,
            "hp": 100,
            "atk": 94,
            "def": 88,
            "spa": 115,
            "spd": 90,
            "spe": 102
        },
        "evolveFrom": {
            "level": 40,
            "from": "嘟咕噜达"
        },
        "evolveTo": null,
        "minLevel": 40,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 7,
                "name": "诱惑"
            },
            {
                "level": 13,
                "name": "魔法星星"
            },
            {
                "level": 19,
                "name": "聚焦"
            },
            {
                "level": 21,
                "name": "魔法火红泡"
            },
            {
                "level": 25,
                "name": "重击"
            },
            {
                "level": 29,
                "name": "魔法天蓝泡"
            },
            {
                "level": 33,
                "name": "凝神"
            },
            {
                "level": 37,
                "name": "魔法叶绿泡"
            },
            {
                "level": 41,
                "name": "沉默"
            },
            {
                "level": 45,
                "name": "浆果炸弹"
            },
            {
                "level": 49,
                "name": "魔法先知球"
            },
            {
                "level": 53,
                "name": "星辰守护"
            },
            {
                "level": 57,
                "name": "魔法元素泡"
            },
            {
                "level": 61,
                "name": "神灵之怒"
            },
            {
                "level": 65,
                "name": "百变随心"
            },
            {
                "level": 69,
                "name": "远古六芒阵"
            }
        ]
    },
    "埃闻": {
        "name": "埃闻",
        "id": 257,
        "type": "地面",
        "baseStats": {
            "total": 336,
            "hp": 75,
            "atk": 62,
            "def": 62,
            "spa": 41,
            "spd": 51,
            "spe": 45
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 20,
            "to": "埃瑞克"
        },
        "minLevel": 1,
        "maxLevel": 19,
        "moves": "埃里克斯"
    },
    "埃瑞克": {
        "name": "埃瑞克",
        "id": 258,
        "type": "地面",
        "baseStats": {
            "total": 441,
            "hp": 95,
            "atk": 82,
            "def": 82,
            "spa": 56,
            "spd": 66,
            "spe": 60
        },
        "evolveFrom": {
            "level": 20,
            "from": "埃闻"
        },
        "evolveTo": {
            "level": 40,
            "to": "埃里克斯"
        },
        "minLevel": 20,
        "maxLevel": 39,
        "moves": "埃里克斯"
    },
    "埃里克斯": {
        "name": "埃里克斯",
        "id": 259,
        "type": "地面",
        "baseStats": {
            "total": 576,
            "hp": 120,
            "atk": 107,
            "def": 107,
            "spa": 76,
            "spd": 86,
            "spe": 80
        },
        "evolveFrom": {
            "level": 40,
            "from": "埃瑞克"
        },
        "evolveTo": null,
        "minLevel": 40,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "抓"
            },
            {
                "level": 7,
                "name": "威慑"
            },
            {
                "level": 13,
                "name": "尘土"
            },
            {
                "level": 19,
                "name": "灰尘"
            },
            {
                "level": 24,
                "name": "落石"
            },
            {
                "level": 29,
                "name": "地裂"
            },
            {
                "level": 34,
                "name": "神秘之力"
            },
            {
                "level": 39,
                "name": "土遁击"
            },
            {
                "level": 41,
                "name": "尖刺飞镖"
            },
            {
                "level": 45,
                "name": "挖洞"
            },
            {
                "level": 49,
                "name": "掘地穿刺"
            },
            {
                "level": 53,
                "name": "地面爆破"
            },
            {
                "level": 57,
                "name": "岩石迷阵"
            },
            {
                "level": 61,
                "name": "泰山压顶"
            },
            {
                "level": 65,
                "name": "沙尘瀑布"
            },
            {
                "level": 69,
                "name": "流沙陷阱"
            },
            {
                "level": 73,
                "name": "百尺沟壑"
            }
        ]
    },
    "提坦": {
        "name": "提坦",
        "id": 260,
        "type": "战斗",
        "baseStats": {
            "total": 360,
            "hp": 55,
            "atk": 74,
            "def": 57,
            "spa": 61,
            "spd": 48,
            "spe": 65
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 31,
            "to": "盖亚"
        },
        "minLevel": 1,
        "maxLevel": 30,
        "moves": "盖亚"
    },
    "盖亚": {
        "name": "盖亚",
        "id": 261,
        "type": "战斗",
        "baseStats": {
            "total": 590,
            "hp": 105,
            "atk": 119,
            "def": 87,
            "spa": 96,
            "spd": 78,
            "spe": 105
        },
        "evolveFrom": {
            "level": 31,
            "from": "提坦"
        },
        "evolveTo": null,
        "minLevel": 31,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "叩击"
            },
            {
                "level": 5,
                "name": "气力"
            },
            {
                "level": 9,
                "name": "渗透劲"
            },
            {
                "level": 13,
                "name": "战意"
            },
            {
                "level": 16,
                "name": "破元闪"
            },
            {
                "level": 19,
                "name": "怒嚎"
            },
            {
                "level": 22,
                "name": "气合斩"
            },
            {
                "level": 25,
                "name": "碎梦吟"
            },
            {
                "level": 28,
                "name": "擒九域"
            },
            {
                "level": 32,
                "name": "神经修复"
            },
            {
                "level": 36,
                "name": "灭生啸"
            },
            {
                "level": 40,
                "name": "连环摔投"
            },
            {
                "level": 44,
                "name": "群影乱舞"
            },
            {
                "level": 48,
                "name": "天罗地网"
            },
            {
                "level": 52,
                "name": "不灭斗气"
            },
            {
                "level": 56,
                "name": "日月皆伤"
            },
            {
                "level": 60,
                "name": "末日宣告"
            },
            {
                "level": 64,
                "name": "返璞归真"
            },
            {
                "level": 68,
                "name": "石破天惊"
            }
        ]
    },
    "奈姬": {
        "name": "奈姬",
        "id": 262,
        "type": "超能",
        "baseStats": {
            "total": 340,
            "hp": 65,
            "atk": 60,
            "def": 45,
            "spa": 75,
            "spd": 50,
            "spe": 45
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 20,
            "to": "奈诺伊"
        },
        "minLevel": 1,
        "maxLevel": 19,
        "moves": "奈尼芬多"
    },
    "奈诺伊": {
        "name": "奈诺伊",
        "id": 263,
        "type": "超能",
        "baseStats": {
            "total": 450,
            "hp": 85,
            "atk": 80,
            "def": 60,
            "spa": 95,
            "spd": 65,
            "spe": 65
        },
        "evolveFrom": {
            "level": 20,
            "from": "奈姬"
        },
        "evolveTo": {
            "level": 40,
            "to": "奈尼芬多"
        },
        "minLevel": 20,
        "maxLevel": 39,
        "moves": "奈尼芬多"
    },
    "奈尼芬多": {
        "name": "奈尼芬多",
        "id": 264,
        "type": "超能",
        "baseStats": {
            "total": 590,
            "hp": 110,
            "atk": 105,
            "def": 80,
            "spa": 120,
            "spd": 85,
            "spe": 90
        },
        "evolveFrom": {
            "level": 40,
            "from": "奈诺伊"
        },
        "evolveTo": null,
        "minLevel": 40,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 7,
                "name": "摆尾"
            },
            {
                "level": 13,
                "name": "念力射线"
            },
            {
                "level": 19,
                "name": "前奏"
            },
            {
                "level": 24,
                "name": "冲锋"
            },
            {
                "level": 29,
                "name": "残念"
            },
            {
                "level": 34,
                "name": "自勉"
            },
            {
                "level": 39,
                "name": "意念干扰"
            },
            {
                "level": 41,
                "name": "预感"
            },
            {
                "level": 45,
                "name": "跳跃践踏"
            },
            {
                "level": 49,
                "name": "寰宇劲乐"
            },
            {
                "level": 53,
                "name": "药剂反噬"
            },
            {
                "level": 57,
                "name": "临危一击"
            },
            {
                "level": 61,
                "name": "幻想迷乐"
            },
            {
                "level": 65,
                "name": "五彩音域"
            },
            {
                "level": 69,
                "name": "痛苦尖叫"
            },
            {
                "level": 73,
                "name": "塞壬极乐"
            }
        ]
    },
    "帕尼": {
        "name": "帕尼",
        "id": 265,
        "type": "普通",
        "baseStats": {
            "total": 366,
            "hp": 72,
            "atk": 68,
            "def": 52,
            "spa": 56,
            "spd": 54,
            "spe": 64
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 29,
            "to": "帕格尼尼"
        },
        "minLevel": 1,
        "maxLevel": 28,
        "moves": "帕格尼尼"
    },
    "帕格尼尼": {
        "name": "帕格尼尼",
        "id": 266,
        "type": "普通",
        "baseStats": {
            "total": 576,
            "hp": 107,
            "atk": 108,
            "def": 92,
            "spa": 86,
            "spd": 84,
            "spe": 99
        },
        "evolveFrom": {
            "level": 29,
            "from": "帕尼"
        },
        "evolveTo": null,
        "minLevel": 29,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 5,
                "name": "瞪眼"
            },
            {
                "level": 9,
                "name": "眼部光线"
            },
            {
                "level": 13,
                "name": "互动"
            },
            {
                "level": 17,
                "name": "抱摔"
            },
            {
                "level": 21,
                "name": "灰色射线"
            },
            {
                "level": 24,
                "name": "噪音"
            },
            {
                "level": 27,
                "name": "高音分贝"
            },
            {
                "level": 31,
                "name": "爱心"
            },
            {
                "level": 35,
                "name": "弦乐夜曲"
            },
            {
                "level": 39,
                "name": "猛烈撞击"
            },
            {
                "level": 43,
                "name": "聆听"
            },
            {
                "level": 47,
                "name": "梦幻连击"
            },
            {
                "level": 51,
                "name": "摇篮曲"
            },
            {
                "level": 55,
                "name": "睡梦"
            },
            {
                "level": 59,
                "name": "安可曲"
            },
            {
                "level": 63,
                "name": "十万分贝"
            }
        ]
    },
    "乌凯": {
        "name": "乌凯",
        "id": 267,
        "type": "飞行",
        "baseStats": {
            "total": 327,
            "hp": 55,
            "atk": 53,
            "def": 43,
            "spa": 58,
            "spd": 54,
            "spe": 64
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 30,
            "to": "乌力朴"
        },
        "minLevel": 1,
        "maxLevel": 29,
        "moves": "乌力朴"
    },
    "乌力朴": {
        "name": "乌力朴",
        "id": 268,
        "type": "飞行",
        "baseStats": {
            "total": 572,
            "hp": 105,
            "atk": 98,
            "def": 73,
            "spa": 108,
            "spd": 84,
            "spe": 104
        },
        "evolveFrom": {
            "level": 30,
            "from": "乌凯"
        },
        "evolveTo": null,
        "minLevel": 30,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "拍打"
            },
            {
                "level": 5,
                "name": "诱惑"
            },
            {
                "level": 9,
                "name": "念力波"
            },
            {
                "level": 13,
                "name": "白雾"
            },
            {
                "level": 17,
                "name": "紧勒"
            },
            {
                "level": 21,
                "name": "风刃"
            },
            {
                "level": 25,
                "name": "黑雾"
            },
            {
                "level": 29,
                "name": "意念干扰"
            },
            {
                "level": 33,
                "name": "迂回"
            },
            {
                "level": 37,
                "name": "飞旋击"
            },
            {
                "level": 41,
                "name": "不稳气流"
            },
            {
                "level": 45,
                "name": "锐化"
            },
            {
                "level": 49,
                "name": "空袭"
            },
            {
                "level": 53,
                "name": "宝石脉冲"
            },
            {
                "level": 57,
                "name": "蓝色彗星"
            },
            {
                "level": 61,
                "name": "窒息弧线"
            },
            {
                "level": 65,
                "name": "风暴之眼"
            }
        ]
    },
    "眼球": {
        "name": "眼球",
        "id": 269,
        "type": "普通",
        "baseStats": {
            "total": 475,
            "hp": 90,
            "atk": 90,
            "def": 70,
            "spa": 80,
            "spd": 65,
            "spe": 80
        },
        "evolveFrom": null,
        "evolveTo": null,
        "minLevel": 1,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "敲打"
            },
            {
                "level": 5,
                "name": "视觉干扰"
            },
            {
                "level": 9,
                "name": "能量弹"
            },
            {
                "level": 13,
                "name": "眼部光线"
            },
            {
                "level": 17,
                "name": "洞察之视"
            },
            {
                "level": 21,
                "name": "缠斗"
            },
            {
                "level": 25,
                "name": "贯穿射线"
            },
            {
                "level": 29,
                "name": "遮蔽屏障"
            },
            {
                "level": 33,
                "name": "伤害射线"
            },
            {
                "level": 37,
                "name": "回转射线"
            },
            {
                "level": 41,
                "name": "愤怒之视"
            },
            {
                "level": 45,
                "name": "混乱射线"
            },
            {
                "level": 49,
                "name": "防护罩"
            },
            {
                "level": 53,
                "name": "疯狂射线"
            },
            {
                "level": 57,
                "name": "战栗之视"
            },
            {
                "level": 61,
                "name": "毁灭射线"
            }
        ]
    },
    "刹洛眼": {
        "name": "刹洛眼",
        "id": 270,
        "type": "超能",
        "baseStats": {
            "total": 580,
            "hp": 105,
            "atk": 90,
            "def": 80,
            "spa": 110,
            "spd": 95,
            "spe": 100
        },
        "evolveFrom": {
            "level": 30,
            "from": "眼球"
        },
        "evolveTo": null,
        "minLevel": 30,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "敲打"
            },
            {
                "level": 5,
                "name": "视觉干扰"
            },
            {
                "level": 9,
                "name": "能量弹"
            },
            {
                "level": 13,
                "name": "眼部光线"
            },
            {
                "level": 17,
                "name": "洞察之视"
            },
            {
                "level": 21,
                "name": "缠斗"
            },
            {
                "level": 25,
                "name": "贯穿射线"
            },
            {
                "level": 29,
                "name": "遮蔽屏障"
            },
            {
                "level": 34,
                "name": "瓦解射线"
            },
            {
                "level": 38,
                "name": "失神之视"
            },
            {
                "level": 42,
                "name": "痛苦射线"
            },
            {
                "level": 46,
                "name": "假眼"
            },
            {
                "level": 50,
                "name": "未来射线"
            },
            {
                "level": 54,
                "name": "眼球的掌控"
            },
            {
                "level": 58,
                "name": "心智利刃"
            },
            {
                "level": 62,
                "name": "千目警示波"
            }
        ]
    },
    "迪修眼": {
        "name": "迪修眼",
        "id": 271,
        "type": "地面",
        "baseStats": {
            "total": 585,
            "hp": 120,
            "atk": 110,
            "def": 105,
            "spa": 75,
            "spd": 90,
            "spe": 85
        },
        "evolveFrom": {
            "level": 30,
            "from": "眼球"
        },
        "evolveTo": null,
        "minLevel": 30,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "敲打"
            },
            {
                "level": 5,
                "name": "视觉干扰"
            },
            {
                "level": 9,
                "name": "能量弹"
            },
            {
                "level": 13,
                "name": "眼部光线"
            },
            {
                "level": 17,
                "name": "洞察之视"
            },
            {
                "level": 21,
                "name": "缠斗"
            },
            {
                "level": 25,
                "name": "贯穿射线"
            },
            {
                "level": 29,
                "name": "遮蔽屏障"
            },
            {
                "level": 34,
                "name": "重力碾压"
            },
            {
                "level": 38,
                "name": "撼地震波"
            },
            {
                "level": 42,
                "name": "泥石奔腾"
            },
            {
                "level": 46,
                "name": "惯性拳"
            },
            {
                "level": 50,
                "name": "岩之铠甲"
            },
            {
                "level": 54,
                "name": "地动山摇"
            },
            {
                "level": 58,
                "name": "地泉喷涌"
            },
            {
                "level": 62,
                "name": "星体粉碎拳"
            }
        ]
    },
    "詹士眼": {
        "name": "詹士眼",
        "id": 272,
        "type": "战斗",
        "baseStats": {
            "total": 580,
            "hp": 115,
            "atk": 115,
            "def": 90,
            "spa": 85,
            "spd": 72,
            "spe": 103
        },
        "evolveFrom": {
            "level": 30,
            "from": "眼球"
        },
        "evolveTo": null,
        "minLevel": 30,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "敲打"
            },
            {
                "level": 5,
                "name": "视觉干扰"
            },
            {
                "level": 9,
                "name": "能量弹"
            },
            {
                "level": 13,
                "name": "眼部光线"
            },
            {
                "level": 17,
                "name": "洞察之视"
            },
            {
                "level": 21,
                "name": "缠斗"
            },
            {
                "level": 25,
                "name": "贯穿射线"
            },
            {
                "level": 29,
                "name": "遮蔽屏障"
            },
            {
                "level": 34,
                "name": "铁山靠"
            },
            {
                "level": 38,
                "name": "回转射线"
            },
            {
                "level": 42,
                "name": "威吓之视"
            },
            {
                "level": 46,
                "name": "破绽打击"
            },
            {
                "level": 50,
                "name": "决斗之视"
            },
            {
                "level": 54,
                "name": "疯狂射线"
            },
            {
                "level": 58,
                "name": "真实残影"
            },
            {
                "level": 62,
                "name": "超光速空翻"
            }
        ]
    },
    "塔米": {
        "name": "塔米",
        "id": 273,
        "type": "龙",
        "baseStats": {
            "total": 411,
            "hp": 100,
            "atk": 80,
            "def": 70,
            "spa": 60,
            "spd": 45,
            "spe": 56
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 31,
            "to": "塔克林"
        },
        "minLevel": 1,
        "maxLevel": 30,
        "moves": "塔克林"
    },
    "塔克林": {
        "name": "塔克林",
        "id": 274,
        "type": "龙",
        "baseStats": {
            "total": 611,
            "hp": 130,
            "atk": 120,
            "def": 100,
            "spa": 95,
            "spd": 80,
            "spe": 86
        },
        "evolveFrom": {
            "level": 31,
            "from": "塔米"
        },
        "evolveTo": null,
        "minLevel": 31,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "龙爪"
            },
            {
                "level": 5,
                "name": "恐怖姿态"
            },
            {
                "level": 9,
                "name": "地之痕"
            },
            {
                "level": 13,
                "name": "龙吼"
            },
            {
                "level": 17,
                "name": "狂暴"
            },
            {
                "level": 21,
                "name": "锋利之牙"
            },
            {
                "level": 25,
                "name": "元素喷吐"
            },
            {
                "level": 29,
                "name": "大地之护"
            },
            {
                "level": 33,
                "name": "神龙摆尾"
            },
            {
                "level": 37,
                "name": "龙王波"
            },
            {
                "level": 41,
                "name": "龙性图腾"
            },
            {
                "level": 45,
                "name": "灰飞烟灭"
            },
            {
                "level": 49,
                "name": "龙之威仪"
            },
            {
                "level": 53,
                "name": "猛龙陷地步"
            },
            {
                "level": 57,
                "name": "咆哮震九天"
            },
            {
                "level": 61,
                "name": "潜龙伏地啸"
            }
        ]
    },
    "尹赫": {
        "name": "尹赫",
        "id": 275,
        "type": "战斗",
        "baseStats": {
            "total": 335,
            "hp": 57,
            "atk": 62,
            "def": 44,
            "spa": 56,
            "spd": 54,
            "spe": 62
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 20,
            "to": "尹泰奇"
        },
        "minLevel": 1,
        "maxLevel": 19,
        "moves": "尹泰拉多"
    },
    "尹泰奇": {
        "name": "尹泰奇",
        "id": 276,
        "type": "战斗",
        "baseStats": {
            "total": 441,
            "hp": 72,
            "atk": 82,
            "def": 59,
            "spa": 71,
            "spd": 75,
            "spe": 82
        },
        "evolveFrom": {
            "level": 20,
            "from": "尹赫"
        },
        "evolveTo": {
            "level": 40,
            "to": "尹泰拉多"
        },
        "minLevel": 20,
        "maxLevel": 39,
        "moves": "尹泰拉多"
    },
    "尹泰拉多": {
        "name": "尹泰拉多",
        "id": 277,
        "type": "战斗",
        "baseStats": {
            "total": 567,
            "hp": 93,
            "atk": 107,
            "def": 79,
            "spa": 91,
            "spd": 95,
            "spe": 102
        },
        "evolveFrom": {
            "level": 40,
            "from": "尹泰奇"
        },
        "evolveTo": null,
        "minLevel": 40,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "突袭"
            },
            {
                "level": 6,
                "name": "气力"
            },
            {
                "level": 11,
                "name": "左右互搏"
            },
            {
                "level": 16,
                "name": "扔泥"
            },
            {
                "level": 20,
                "name": "阳炎"
            },
            {
                "level": 24,
                "name": "流星冲"
            },
            {
                "level": 28,
                "name": "冲击"
            },
            {
                "level": 32,
                "name": "预感"
            },
            {
                "level": 36,
                "name": "升龙蹴"
            },
            {
                "level": 40,
                "name": "强力投掷"
            },
            {
                "level": 44,
                "name": "影分身"
            },
            {
                "level": 48,
                "name": "淬毒一击"
            },
            {
                "level": 52,
                "name": "直觉闪避"
            },
            {
                "level": 56,
                "name": "极道波动拳"
            },
            {
                "level": 60,
                "name": "平行位面"
            },
            {
                "level": 64,
                "name": "极乐寂灭爪"
            }
        ]
    },
    "沙顿": {
        "name": "沙顿",
        "id": 278,
        "type": "暗影",
        "baseStats": {
            "total": 335,
            "hp": 59,
            "atk": 57,
            "def": 49,
            "spa": 61,
            "spd": 51,
            "spe": 58
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 19,
            "to": "沙比克"
        },
        "minLevel": 1,
        "maxLevel": 18,
        "moves": "沙罗希瓦"
    },
    "沙比克": {
        "name": "沙比克",
        "id": 279,
        "type": "暗影",
        "baseStats": {
            "total": 440,
            "hp": 79,
            "atk": 72,
            "def": 64,
            "spa": 81,
            "spd": 71,
            "spe": 73
        },
        "evolveFrom": {
            "level": 19,
            "from": "沙顿"
        },
        "evolveTo": {
            "level": 39,
            "to": "沙罗希瓦"
        },
        "minLevel": 19,
        "maxLevel": 38,
        "moves": "沙罗希瓦"
    },
    "沙罗希瓦": {
        "name": "沙罗希瓦",
        "id": 280,
        "type": "暗影",
        "baseStats": {
            "total": 575,
            "hp": 99,
            "atk": 97,
            "def": 84,
            "spa": 106,
            "spd": 91,
            "spe": 98
        },
        "evolveFrom": {
            "level": 39,
            "from": "沙比克"
        },
        "evolveTo": null,
        "minLevel": 39,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "影击"
            },
            {
                "level": 6,
                "name": "黑光"
            },
            {
                "level": 11,
                "name": "黒之环"
            },
            {
                "level": 16,
                "name": "影遁"
            },
            {
                "level": 20,
                "name": "邪恶攻击"
            },
            {
                "level": 24,
                "name": "暗影箭"
            },
            {
                "level": 28,
                "name": "恐吓"
            },
            {
                "level": 32,
                "name": "暗影寒冰"
            },
            {
                "level": 36,
                "name": "魑魅魍魉"
            },
            {
                "level": 40,
                "name": "暗影烈焰"
            },
            {
                "level": 44,
                "name": "黑暗之核"
            },
            {
                "level": 48,
                "name": "无影追击"
            },
            {
                "level": 52,
                "name": "虚幻魔音"
            },
            {
                "level": 56,
                "name": "暗影跳跃"
            },
            {
                "level": 60,
                "name": "千影聚合斩"
            },
            {
                "level": 64,
                "name": "魂之挽歌"
            }
        ]
    },
    "伶俐鸟": {
        "name": "伶俐鸟",
        "id": 281,
        "type": "光",
        "baseStats": {
            "total": 326,
            "hp": 65,
            "atk": 50,
            "def": 42,
            "spa": 58,
            "spd": 50,
            "spe": 61
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 21,
            "to": "伶俐雀"
        },
        "minLevel": 1,
        "maxLevel": 20,
        "moves": "伶俐雕"
    },
    "伶俐雀": {
        "name": "伶俐雀",
        "id": 282,
        "type": "光",
        "baseStats": {
            "total": 436,
            "hp": 81,
            "atk": 76,
            "def": 57,
            "spa": 76,
            "spd": 65,
            "spe": 81
        },
        "evolveFrom": {
            "level": 21,
            "from": "伶俐鸟"
        },
        "evolveTo": {
            "level": 41,
            "to": "伶俐雕"
        },
        "minLevel": 21,
        "maxLevel": 40,
        "moves": "伶俐雕"
    },
    "伶俐雕": {
        "name": "伶俐雕",
        "id": 283,
        "type": "光",
        "baseStats": {
            "total": 576,
            "hp": 106,
            "atk": 101,
            "def": 77,
            "spa": 101,
            "spd": 85,
            "spe": 106
        },
        "evolveFrom": {
            "level": 41,
            "from": "伶俐雀"
        },
        "evolveTo": null,
        "minLevel": 41,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "抽打"
            },
            {
                "level": 6,
                "name": "鸣叫"
            },
            {
                "level": 11,
                "name": "迅喙击"
            },
            {
                "level": 16,
                "name": "光弹"
            },
            {
                "level": 20,
                "name": "提神"
            },
            {
                "level": 24,
                "name": "圣炎"
            },
            {
                "level": 28,
                "name": "四散光波"
            },
            {
                "level": 32,
                "name": "神速"
            },
            {
                "level": 36,
                "name": "居合返"
            },
            {
                "level": 40,
                "name": "弹射光柱"
            },
            {
                "level": 44,
                "name": "模仿术"
            },
            {
                "level": 48,
                "name": "逆转喙击"
            },
            {
                "level": 52,
                "name": "大晴天"
            },
            {
                "level": 56,
                "name": "净焰圆舞"
            },
            {
                "level": 60,
                "name": "回光返照"
            },
            {
                "level": 64,
                "name": "聚光贯冲波"
            }
        ]
    },
    "闪光利利": {
        "name": "闪光利利",
        "id": 284,
        "type": "电",
        "baseStats": {
            "total": 350,
            "hp": 80,
            "atk": 50,
            "def": 50,
            "spa": 70,
            "spd": 55,
            "spe": 45
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 21,
            "to": "闪光绵绵"
        },
        "minLevel": 1,
        "maxLevel": 20,
        "moves": "闪光电击兔"
    },
    "闪光绵绵": {
        "name": "闪光绵绵",
        "id": 285,
        "type": "电",
        "baseStats": {
            "total": 440,
            "hp": 95,
            "atk": 65,
            "def": 65,
            "spa": 85,
            "spd": 75,
            "spe": 55
        },
        "evolveFrom": {
            "level": 21,
            "from": "闪光利利"
        },
        "evolveTo": {
            "level": 41,
            "to": "闪光电击兔"
        },
        "minLevel": 21,
        "maxLevel": 40,
        "moves": "闪光电击兔"
    },
    "闪光电击兔": {
        "name": "闪光电击兔",
        "id": 286,
        "type": "电",
        "baseStats": {
            "total": 540,
            "hp": 105,
            "atk": 80,
            "def": 80,
            "spa": 120,
            "spd": 95,
            "spe": 60
        },
        "evolveFrom": {
            "level": 41,
            "from": "闪光绵绵"
        },
        "evolveTo": null,
        "minLevel": 41,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 7,
                "name": "电磁波"
            },
            {
                "level": 13,
                "name": "电气震"
            },
            {
                "level": 19,
                "name": "光之壁"
            },
            {
                "level": 23,
                "name": "火焰拳"
            },
            {
                "level": 27,
                "name": "放电"
            },
            {
                "level": 31,
                "name": "鸣叫"
            },
            {
                "level": 35,
                "name": "电光波"
            },
            {
                "level": 39,
                "name": "充电"
            },
            {
                "level": 42,
                "name": "能量冲击"
            },
            {
                "level": 45,
                "name": "雷电拳"
            },
            {
                "level": 48,
                "name": "鬼脸"
            },
            {
                "level": 51,
                "name": "轰天雷"
            },
            {
                "level": 54,
                "name": "闪电环"
            },
            {
                "level": 57,
                "name": "电流摔绊"
            },
            {
                "level": 60,
                "name": "遍地开花"
            },
            {
                "level": 63,
                "name": "电能狂暴"
            },
            {
                "level": 66,
                "name": "百万吨冲顶"
            },
            {
                "level": 69,
                "name": "高压电脉冲"
            }
        ]
    },
    "厄斯": {
        "name": "厄斯",
        "id": 287,
        "type": "机械",
        "baseStats": {
            "total": 328,
            "hp": 55,
            "atk": 75,
            "def": 45,
            "spa": 50,
            "spd": 45,
            "spe": 58
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 30,
            "to": "厄斯沃姆"
        },
        "minLevel": 1,
        "maxLevel": 29,
        "moves": "厄斯沃姆"
    },
    "厄斯沃姆": {
        "name": "厄斯沃姆",
        "id": 288,
        "type": "机械",
        "baseStats": {
            "total": 553,
            "hp": 95,
            "atk": 115,
            "def": 80,
            "spa": 85,
            "spd": 80,
            "spe": 98
        },
        "evolveFrom": {
            "level": 30,
            "from": "厄斯"
        },
        "evolveTo": null,
        "minLevel": 30,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 5,
                "name": "挑拨"
            },
            {
                "level": 9,
                "name": "铁臂撞击"
            },
            {
                "level": 13,
                "name": "磁力波"
            },
            {
                "level": 27,
                "name": "惊诧"
            },
            {
                "level": 21,
                "name": "伸缩扳手"
            },
            {
                "level": 25,
                "name": "能量光波"
            },
            {
                "level": 29,
                "name": "探知"
            },
            {
                "level": 33,
                "name": "推进冲击"
            },
            {
                "level": 37,
                "name": "原子光波"
            },
            {
                "level": 41,
                "name": "能量推进"
            },
            {
                "level": 45,
                "name": "千斤扳手"
            },
            {
                "level": 49,
                "name": "蛇形模式"
            },
            {
                "level": 53,
                "name": "微核中子束"
            },
            {
                "level": 57,
                "name": "无尽纠缠"
            },
            {
                "level": 61,
                "name": "索命绞刑台"
            }
        ]
    },
    "约西": {
        "name": "约西",
        "id": 289,
        "type": "水",
        "baseStats": {
            "total": 360,
            "hp": 65,
            "atk": 56,
            "def": 48,
            "spa": 68,
            "spd": 68,
            "spe": 55
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 31,
            "to": "约凡撒"
        },
        "minLevel": 1,
        "maxLevel": 30,
        "moves": "约凡撒"
    },
    "约凡撒": {
        "name": "约凡撒",
        "id": 290,
        "type": "水",
        "baseStats": {
            "total": 560,
            "hp": 100,
            "atk": 86,
            "def": 78,
            "spa": 108,
            "spd": 98,
            "spe": 90
        },
        "evolveFrom": {
            "level": 31,
            "from": "约西"
        },
        "evolveTo": null,
        "minLevel": 31,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 5,
                "name": "洒水"
            },
            {
                "level": 9,
                "name": "水枪"
            },
            {
                "level": 13,
                "name": "摆尾"
            },
            {
                "level": 27,
                "name": "双鳍连打"
            },
            {
                "level": 21,
                "name": "水射线"
            },
            {
                "level": 25,
                "name": "伪装"
            },
            {
                "level": 29,
                "name": "律动水泡"
            },
            {
                "level": 33,
                "name": "逆流"
            },
            {
                "level": 37,
                "name": "海浪"
            },
            {
                "level": 41,
                "name": "蔚蓝背甲"
            },
            {
                "level": 45,
                "name": "水流冲撞"
            },
            {
                "level": 49,
                "name": "暴风雨"
            },
            {
                "level": 53,
                "name": "狙击战术"
            },
            {
                "level": 57,
                "name": "逆流勇进"
            },
            {
                "level": 61,
                "name": "冷凝波纹枪"
            }
        ]
    },
    "弗曼": {
        "name": "弗曼",
        "id": 291,
        "type": "地面",
        "baseStats": {
            "total": 368,
            "hp": 90,
            "atk": 61,
            "def": 52,
            "spa": 58,
            "spd": 52,
            "spe": 55
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 28,
            "to": "弗里昂"
        },
        "minLevel": 1,
        "maxLevel": 27,
        "moves": "弗里昂"
    },
    "弗里昂": {
        "name": "弗里昂",
        "id": 292,
        "type": "地面",
        "baseStats": {
            "total": 578,
            "hp": 130,
            "atk": 101,
            "def": 82,
            "spa": 98,
            "spd": 82,
            "spe": 85
        },
        "evolveFrom": {
            "level": 28,
            "from": "弗曼"
        },
        "evolveTo": null,
        "minLevel": 28,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "冲顶"
            },
            {
                "level": 4,
                "name": "威慑"
            },
            {
                "level": 7,
                "name": "滚石"
            },
            {
                "level": 11,
                "name": "碎裂"
            },
            {
                "level": 15,
                "name": "卷土"
            },
            {
                "level": 19,
                "name": "巨石破"
            },
            {
                "level": 23,
                "name": "塌陷"
            },
            {
                "level": 27,
                "name": "抓狂"
            },
            {
                "level": 31,
                "name": "山洪"
            },
            {
                "level": 35,
                "name": "尘泥飞溅"
            },
            {
                "level": 39,
                "name": "反击风暴"
            },
            {
                "level": 43,
                "name": "舍身撞击"
            },
            {
                "level": 47,
                "name": "力量"
            },
            {
                "level": 51,
                "name": "完美抛投"
            },
            {
                "level": 55,
                "name": "崎岖"
            },
            {
                "level": 59,
                "name": "地脉崩坏"
            }
        ]
    },
    "迷你芽": {
        "name": "迷你芽",
        "id": 293,
        "type": "草",
        "baseStats": {
            "total": 334,
            "hp": 75,
            "atk": 55,
            "def": 50,
            "spa": 58,
            "spd": 56,
            "spe": 40
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 18,
            "to": "迷你草"
        },
        "minLevel": 1,
        "maxLevel": 17,
        "moves": "迷你果"
    },
    "迷你草": {
        "name": "迷你草",
        "id": 294,
        "type": "草",
        "baseStats": {
            "total": 439,
            "hp": 90,
            "atk": 75,
            "def": 65,
            "spa": 78,
            "spd": 76,
            "spe": 55
        },
        "evolveFrom": {
            "level": 18,
            "from": "迷你芽"
        },
        "evolveTo": {
            "level": 38,
            "to": "迷你果"
        },
        "minLevel": 18,
        "maxLevel": 37,
        "moves": "迷你果"
    },
    "迷你果": {
        "name": "迷你果",
        "id": 295,
        "type": "草",
        "baseStats": {
            "total": 574,
            "hp": 110,
            "atk": 100,
            "def": 85,
            "spa": 103,
            "spd": 101,
            "spe": 75
        },
        "evolveFrom": {
            "level": 38,
            "from": "迷你草"
        },
        "evolveTo": null,
        "minLevel": 38,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "撞击"
            },
            {
                "level": 6,
                "name": "花粉"
            },
            {
                "level": 11,
                "name": "甜甜粉"
            },
            {
                "level": 16,
                "name": "诅咒"
            },
            {
                "level": 20,
                "name": "快攻"
            },
            {
                "level": 25,
                "name": "叶片"
            },
            {
                "level": 30,
                "name": "娇气"
            },
            {
                "level": 35,
                "name": "酸酸粉"
            },
            {
                "level": 40,
                "name": "催眠粉"
            },
            {
                "level": 42,
                "name": "苦苦粉"
            },
            {
                "level": 46,
                "name": "净化"
            },
            {
                "level": 50,
                "name": "荆棘"
            },
            {
                "level": 54,
                "name": "辣辣粉"
            },
            {
                "level": 58,
                "name": "自然的掩护"
            },
            {
                "level": 62,
                "name": "种子机关炮"
            },
            {
                "level": 66,
                "name": "迷你花园"
            }
        ]
    },
    "伊卢卡": {
        "name": "伊卢卡",
        "id": 296,
        "type": "超能",
        "baseStats": {
            "total": 339,
            "hp": 66,
            "atk": 63,
            "def": 51,
            "spa": 59,
            "spd": 45,
            "spe": 55
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 31,
            "to": "艾尔伊洛"
        },
        "minLevel": 1,
        "maxLevel": 30,
        "moves": "艾尔伊洛"
    },
    "艾尔伊洛": {
        "name": "艾尔伊洛",
        "id": 297,
        "type": "超能",
        "baseStats": {
            "total": 588,
            "hp": 106,
            "atk": 110,
            "def": 86,
            "spa": 106,
            "spd": 80,
            "spe": 100
        },
        "evolveFrom": {
            "level": 31,
            "from": "伊卢卡"
        },
        "evolveTo": null,
        "minLevel": 31,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "拍打"
            },
            {
                "level": 5,
                "name": "感应"
            },
            {
                "level": 9,
                "name": "猛击"
            },
            {
                "level": 13,
                "name": "念力波"
            },
            {
                "level": 17,
                "name": "精神控制"
            },
            {
                "level": 21,
                "name": "炎之花"
            },
            {
                "level": 25,
                "name": "四散光线"
            },
            {
                "level": 29,
                "name": "诡计"
            },
            {
                "level": 33,
                "name": "迅捷奔袭"
            },
            {
                "level": 37,
                "name": "海之岚"
            },
            {
                "level": 41,
                "name": "脑电波"
            },
            {
                "level": 45,
                "name": "幻化利刃"
            },
            {
                "level": 49,
                "name": "炼狱活力"
            },
            {
                "level": 53,
                "name": "极限光波"
            },
            {
                "level": 57,
                "name": "超能力"
            },
            {
                "level": 61,
                "name": "真空刃"
            },
            {
                "level": 65,
                "name": "流星陨落"
            },
            {
                "level": 69,
                "name": "能量沉淀"
            },
            {
                "level": 73,
                "name": "星体解离术"
            }
        ]
    },
    "迅牙虎": {
        "name": "迅牙虎",
        "id": 298,
        "type": "地面",
        "baseStats": {
            "total": 370,
            "hp": 90,
            "atk": 80,
            "def": 60,
            "spa": 40,
            "spd": 50,
            "spe": 50
        },
        "evolveFrom": null,
        "evolveTo": {
            "level": 35,
            "to": "猛虎王"
        },
        "minLevel": 1,
        "maxLevel": 34,
        "moves": "猛虎王"
    },
    "猛虎王": {
        "name": "猛虎王",
        "id": 299,
        "type": "地面",
        "baseStats": {
            "total": 600,
            "hp": 130,
            "atk": 120,
            "def": 100,
            "spa": 70,
            "spd": 90,
            "spe": 90
        },
        "evolveFrom": {
            "level": 35,
            "from": "迅牙虎"
        },
        "evolveTo": null,
        "minLevel": 35,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "速爪"
            },
            {
                "level": 8,
                "name": "进攻"
            },
            {
                "level": 15,
                "name": "锋利之牙"
            },
            {
                "level": 20,
                "name": "抵挡"
            },
            {
                "level": 25,
                "name": "断裂之击"
            },
            {
                "level": 30,
                "name": "吼声"
            },
            {
                "level": 40,
                "name": "无限连爪"
            },
            {
                "level": 50,
                "name": "果断"
            },
            {
                "level": 60,
                "name": "利爪岩铁碎"
            },
            {
                "level": 70,
                "name": "勇猛"
            },
            {
                "level": 80,
                "name": "虎牙瞬迅击"
            }
        ]
    },
    "谱尼": {
        "name": "谱尼",
        "id": 300,
        "type": "圣灵",
        "baseStats": {
            "total": 660,
            "hp": 120,
            "atk": 110,
            "def": 100,
            "spa": 120,
            "spd": 100,
            "spe": 110
        },
        "evolveFrom": null,
        "evolveTo": null,
        "minLevel": 1,
        "maxLevel": 100,
        "moves": [
            {
                "level": 1,
                "name": "极光"
            },
            {
                "level": 5,
                "name": "虚无"
            },
            {
                "level": 10,
                "name": "神圣之光"
            },
            {
                "level": 15,
                "name": "元素"
            },
            {
                "level": 20,
                "name": "能量"
            },
            {
                "level": 25,
                "name": "灵光之怒"
            },
            {
                "level": 30,
                "name": "生命"
            },
            {
                "level": 35,
                "name": "断空破"
            },
            {
                "level": 40,
                "name": "轮回"
            },
            {
                "level": 45,
                "name": "灵魂干涉"
            },
            {
                "level": 50,
                "name": "圣堂之门"
            },
            {
                "level": 55,
                "name": "永恒"
            },
            {
                "level": 60,
                "name": "圣洁"
            },
            {
                "level": 70,
                "name": "旋灭裂空阵"
            },
            {
                "level": 80,
                "name": "千烈虚光闪"
            },
            {
                "level": 90,
                "name": "圣光气"
            },
            {
                "level": 100,
                "name": "圣灵魔闪光"
            },
        ]
    }
};
export default SEERS;