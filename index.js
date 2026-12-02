var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e2) {
    throw mod = 0, e2;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// node_modules/ua-parser-js/src/ua-parser.js
var require_ua_parser = __commonJS({
  "node_modules/ua-parser-js/src/ua-parser.js"(exports, module) {
    (function(window2, undefined2) {
      "use strict";
      var LIBVERSION = "1.0.41", EMPTY = "", UNKNOWN = "?", FUNC_TYPE = "function", UNDEF_TYPE = "undefined", OBJ_TYPE = "object", STR_TYPE = "string", MAJOR = "major", MODEL = "model", NAME = "name", TYPE = "type", VENDOR = "vendor", VERSION2 = "version", ARCHITECTURE = "architecture", CONSOLE = "console", MOBILE = "mobile", TABLET = "tablet", SMARTTV = "smarttv", WEARABLE = "wearable", EMBEDDED = "embedded", UA_MAX_LENGTH = 500;
      var AMAZON = "Amazon", APPLE = "Apple", ASUS = "ASUS", BLACKBERRY = "BlackBerry", BROWSER = "Browser", CHROME = "Chrome", EDGE = "Edge", FIREFOX = "Firefox", GOOGLE = "Google", HONOR = "Honor", HUAWEI = "Huawei", LENOVO = "Lenovo", LG = "LG", MICROSOFT = "Microsoft", MOTOROLA = "Motorola", NVIDIA = "Nvidia", ONEPLUS = "OnePlus", OPERA = "Opera", OPPO = "OPPO", SAMSUNG = "Samsung", SHARP = "Sharp", SONY = "Sony", XIAOMI = "Xiaomi", ZEBRA = "Zebra", FACEBOOK = "Facebook", CHROMIUM_OS = "Chromium OS", MAC_OS = "Mac OS", SUFFIX_BROWSER = " Browser";
      var extend = function(regexes2, extensions) {
        var mergedRegexes = {};
        for (var i2 in regexes2) {
          if (extensions[i2] && extensions[i2].length % 2 === 0) {
            mergedRegexes[i2] = extensions[i2].concat(regexes2[i2]);
          } else {
            mergedRegexes[i2] = regexes2[i2];
          }
        }
        return mergedRegexes;
      }, enumerize = function(arr) {
        var enums = {};
        for (var i2 = 0; i2 < arr.length; i2++) {
          enums[arr[i2].toUpperCase()] = arr[i2];
        }
        return enums;
      }, has = function(str1, str2) {
        return typeof str1 === STR_TYPE ? lowerize(str2).indexOf(lowerize(str1)) !== -1 : false;
      }, lowerize = function(str) {
        return str.toLowerCase();
      }, majorize = function(version) {
        return typeof version === STR_TYPE ? version.replace(/[^\d\.]/g, EMPTY).split(".")[0] : undefined2;
      }, trim = function(str, len2) {
        if (typeof str === STR_TYPE) {
          str = str.replace(/^\s\s*/, EMPTY);
          return typeof len2 === UNDEF_TYPE ? str : str.substring(0, UA_MAX_LENGTH);
        }
      };
      var rgxMapper = function(ua, arrays) {
        var i2 = 0, j2, k2, p2, q2, matches, match;
        while (i2 < arrays.length && !matches) {
          var regex = arrays[i2], props = arrays[i2 + 1];
          j2 = k2 = 0;
          while (j2 < regex.length && !matches) {
            if (!regex[j2]) {
              break;
            }
            matches = regex[j2++].exec(ua);
            if (!!matches) {
              for (p2 = 0; p2 < props.length; p2++) {
                match = matches[++k2];
                q2 = props[p2];
                if (typeof q2 === OBJ_TYPE && q2.length > 0) {
                  if (q2.length === 2) {
                    if (typeof q2[1] == FUNC_TYPE) {
                      this[q2[0]] = q2[1].call(this, match);
                    } else {
                      this[q2[0]] = q2[1];
                    }
                  } else if (q2.length === 3) {
                    if (typeof q2[1] === FUNC_TYPE && !(q2[1].exec && q2[1].test)) {
                      this[q2[0]] = match ? q2[1].call(this, match, q2[2]) : undefined2;
                    } else {
                      this[q2[0]] = match ? match.replace(q2[1], q2[2]) : undefined2;
                    }
                  } else if (q2.length === 4) {
                    this[q2[0]] = match ? q2[3].call(this, match.replace(q2[1], q2[2])) : undefined2;
                  }
                } else {
                  this[q2] = match ? match : undefined2;
                }
              }
            }
          }
          i2 += 2;
        }
      }, strMapper = function(str, map) {
        for (var i2 in map) {
          if (typeof map[i2] === OBJ_TYPE && map[i2].length > 0) {
            for (var j2 = 0; j2 < map[i2].length; j2++) {
              if (has(map[i2][j2], str)) {
                return i2 === UNKNOWN ? undefined2 : i2;
              }
            }
          } else if (has(map[i2], str)) {
            return i2 === UNKNOWN ? undefined2 : i2;
          }
        }
        return map.hasOwnProperty("*") ? map["*"] : str;
      };
      var oldSafariMap = {
        "1.0": "/8",
        "1.2": "/1",
        "1.3": "/3",
        "2.0": "/412",
        "2.0.2": "/416",
        "2.0.3": "/417",
        "2.0.4": "/419",
        "?": "/"
      }, windowsVersionMap = {
        "ME": "4.90",
        "NT 3.11": "NT3.51",
        "NT 4.0": "NT4.0",
        "2000": "NT 5.0",
        "XP": ["NT 5.1", "NT 5.2"],
        "Vista": "NT 6.0",
        "7": "NT 6.1",
        "8": "NT 6.2",
        "8.1": "NT 6.3",
        "10": ["NT 6.4", "NT 10.0"],
        "RT": "ARM"
      };
      var regexes = {
        browser: [
          [
            /\b(?:crmo|crios)\/([\w\.]+)/i
            // Chrome for Android/iOS
          ],
          [VERSION2, [NAME, "Chrome"]],
          [
            /edg(?:e|ios|a)?\/([\w\.]+)/i
            // Microsoft Edge
          ],
          [VERSION2, [NAME, "Edge"]],
          [
            // Presto based
            /(opera mini)\/([-\w\.]+)/i,
            // Opera Mini
            /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,
            // Opera Mobi/Tablet
            /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i
            // Opera
          ],
          [NAME, VERSION2],
          [
            /opios[\/ ]+([\w\.]+)/i
            // Opera mini on iphone >= 8.0
          ],
          [VERSION2, [NAME, OPERA + " Mini"]],
          [
            /\bop(?:rg)?x\/([\w\.]+)/i
            // Opera GX
          ],
          [VERSION2, [NAME, OPERA + " GX"]],
          [
            /\bopr\/([\w\.]+)/i
            // Opera Webkit
          ],
          [VERSION2, [NAME, OPERA]],
          [
            // Mixed
            /\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i
            // Baidu
          ],
          [VERSION2, [NAME, "Baidu"]],
          [
            /\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i
            // Maxthon
          ],
          [VERSION2, [NAME, "Maxthon"]],
          [
            /(kindle)\/([\w\.]+)/i,
            // Kindle
            /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i,
            // Lunascape/Maxthon/Netfront/Jasmine/Blazer/Sleipnir
            // Trident based
            /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i,
            // Avant/IEMobile/SlimBrowser/SlimBoat/Slimjet
            /(?:ms|\()(ie) ([\w\.]+)/i,
            // Internet Explorer
            // Blink/Webkit/KHTML based                                         // Flock/RockMelt/Midori/Epiphany/Silk/Skyfire/Bolt/Iron/Iridium/PhantomJS/Bowser/QupZilla/Falkon
            /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i,
            // Rekonq/Puffin/Brave/Whale/QQBrowserLite/QQ//Vivaldi/DuckDuckGo/Klar/Helio/Dragon
            /(heytap|ovi|115)browser\/([\d\.]+)/i,
            // HeyTap/Ovi/115
            /(weibo)__([\d\.]+)/i
            // Weibo
          ],
          [NAME, VERSION2],
          [
            /quark(?:pc)?\/([-\w\.]+)/i
            // Quark
          ],
          [VERSION2, [NAME, "Quark"]],
          [
            /\bddg\/([\w\.]+)/i
            // DuckDuckGo
          ],
          [VERSION2, [NAME, "DuckDuckGo"]],
          [
            /(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i
            // UCBrowser
          ],
          [VERSION2, [NAME, "UC" + BROWSER]],
          [
            /microm.+\bqbcore\/([\w\.]+)/i,
            // WeChat Desktop for Windows Built-in Browser
            /\bqbcore\/([\w\.]+).+microm/i,
            /micromessenger\/([\w\.]+)/i
            // WeChat
          ],
          [VERSION2, [NAME, "WeChat"]],
          [
            /konqueror\/([\w\.]+)/i
            // Konqueror
          ],
          [VERSION2, [NAME, "Konqueror"]],
          [
            /trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i
            // IE11
          ],
          [VERSION2, [NAME, "IE"]],
          [
            /ya(?:search)?browser\/([\w\.]+)/i
            // Yandex
          ],
          [VERSION2, [NAME, "Yandex"]],
          [
            /slbrowser\/([\w\.]+)/i
            // Smart Lenovo Browser
          ],
          [VERSION2, [NAME, "Smart Lenovo " + BROWSER]],
          [
            /(avast|avg)\/([\w\.]+)/i
            // Avast/AVG Secure Browser
          ],
          [[NAME, /(.+)/, "$1 Secure " + BROWSER], VERSION2],
          [
            /\bfocus\/([\w\.]+)/i
            // Firefox Focus
          ],
          [VERSION2, [NAME, FIREFOX + " Focus"]],
          [
            /\bopt\/([\w\.]+)/i
            // Opera Touch
          ],
          [VERSION2, [NAME, OPERA + " Touch"]],
          [
            /coc_coc\w+\/([\w\.]+)/i
            // Coc Coc Browser
          ],
          [VERSION2, [NAME, "Coc Coc"]],
          [
            /dolfin\/([\w\.]+)/i
            // Dolphin
          ],
          [VERSION2, [NAME, "Dolphin"]],
          [
            /coast\/([\w\.]+)/i
            // Opera Coast
          ],
          [VERSION2, [NAME, OPERA + " Coast"]],
          [
            /miuibrowser\/([\w\.]+)/i
            // MIUI Browser
          ],
          [VERSION2, [NAME, "MIUI" + SUFFIX_BROWSER]],
          [
            /fxios\/([\w\.-]+)/i
            // Firefox for iOS
          ],
          [VERSION2, [NAME, FIREFOX]],
          [
            /\bqihoobrowser\/?([\w\.]*)/i
            // 360
          ],
          [VERSION2, [NAME, "360"]],
          [
            /\b(qq)\/([\w\.]+)/i
            // QQ
          ],
          [[NAME, /(.+)/, "$1Browser"], VERSION2],
          [
            /(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i
          ],
          [[NAME, /(.+)/, "$1" + SUFFIX_BROWSER], VERSION2],
          [
            // Oculus/Sailfish/HuaweiBrowser/VivoBrowser/PicoBrowser
            /samsungbrowser\/([\w\.]+)/i
            // Samsung Internet
          ],
          [VERSION2, [NAME, SAMSUNG + " Internet"]],
          [
            /metasr[\/ ]?([\d\.]+)/i
            // Sogou Explorer
          ],
          [VERSION2, [NAME, "Sogou Explorer"]],
          [
            /(sogou)mo\w+\/([\d\.]+)/i
            // Sogou Mobile
          ],
          [[NAME, "Sogou Mobile"], VERSION2],
          [
            /(electron)\/([\w\.]+) safari/i,
            // Electron-based App
            /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,
            // Tesla
            /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i
            // QQ/2345
          ],
          [NAME, VERSION2],
          [
            /(lbbrowser|rekonq)/i,
            // LieBao Browser/Rekonq
            /\[(linkedin)app\]/i
            // LinkedIn App for iOS & Android
          ],
          [NAME],
          [
            /ome\/([\w\.]+) \w* ?(iron) saf/i,
            // Iron
            /ome\/([\w\.]+).+qihu (360)[es]e/i
            // 360
          ],
          [VERSION2, NAME],
          [
            // WebView
            /((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i
            // Facebook App for iOS & Android
          ],
          [[NAME, FACEBOOK], VERSION2],
          [
            /(Klarna)\/([\w\.]+)/i,
            // Klarna Shopping Browser for iOS & Android
            /(kakao(?:talk|story))[\/ ]([\w\.]+)/i,
            // Kakao App
            /(naver)\(.*?(\d+\.[\w\.]+).*\)/i,
            // Naver InApp
            /(daum)apps[\/ ]([\w\.]+)/i,
            // Daum App
            /safari (line)\/([\w\.]+)/i,
            // Line App for iOS
            /\b(line)\/([\w\.]+)\/iab/i,
            // Line App for Android
            /(alipay)client\/([\w\.]+)/i,
            // Alipay
            /(twitter)(?:and| f.+e\/([\w\.]+))/i,
            // Twitter
            /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i
            // Chromium/Instagram/Snapchat
          ],
          [NAME, VERSION2],
          [
            /\bgsa\/([\w\.]+) .*safari\//i
            // Google Search Appliance on iOS
          ],
          [VERSION2, [NAME, "GSA"]],
          [
            /musical_ly(?:.+app_?version\/|_)([\w\.]+)/i
            // TikTok
          ],
          [VERSION2, [NAME, "TikTok"]],
          [
            /headlesschrome(?:\/([\w\.]+)| )/i
            // Chrome Headless
          ],
          [VERSION2, [NAME, CHROME + " Headless"]],
          [
            / wv\).+(chrome)\/([\w\.]+)/i
            // Chrome WebView
          ],
          [[NAME, CHROME + " WebView"], VERSION2],
          [
            /droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i
            // Android Browser
          ],
          [VERSION2, [NAME, "Android " + BROWSER]],
          [
            /(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i
            // Chrome/OmniWeb/Arora/Tizen/Nokia
          ],
          [NAME, VERSION2],
          [
            /version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i
            // Mobile Safari
          ],
          [VERSION2, [NAME, "Mobile Safari"]],
          [
            /version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i
            // Safari & Safari Mobile
          ],
          [VERSION2, NAME],
          [
            /webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i
            // Safari < 3.0
          ],
          [NAME, [VERSION2, strMapper, oldSafariMap]],
          [
            /(webkit|khtml)\/([\w\.]+)/i
          ],
          [NAME, VERSION2],
          [
            // Gecko based
            /(navigator|netscape\d?)\/([-\w\.]+)/i
            // Netscape
          ],
          [[NAME, "Netscape"], VERSION2],
          [
            /(wolvic|librewolf)\/([\w\.]+)/i
            // Wolvic/LibreWolf
          ],
          [NAME, VERSION2],
          [
            /mobile vr; rv:([\w\.]+)\).+firefox/i
            // Firefox Reality
          ],
          [VERSION2, [NAME, FIREFOX + " Reality"]],
          [
            /ekiohf.+(flow)\/([\w\.]+)/i,
            // Flow
            /(swiftfox)/i,
            // Swiftfox
            /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i,
            // IceDragon/Iceweasel/Camino/Chimera/Fennec/Maemo/Minimo/Conkeror
            /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i,
            // Firefox/SeaMonkey/K-Meleon/IceCat/IceApe/Firebird/Phoenix
            /(firefox)\/([\w\.]+)/i,
            // Other Firefox-based
            /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i,
            // Mozilla
            // Other
            /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i,
            // Polaris/Lynx/Dillo/iCab/Doris/Amaya/w3m/NetSurf/Obigo/Mosaic/Go/ICE/UP.Browser/Ladybird
            /\b(links) \(([\w\.]+)/i
            // Links
          ],
          [NAME, [VERSION2, /_/g, "."]],
          [
            /(cobalt)\/([\w\.]+)/i
            // Cobalt
          ],
          [NAME, [VERSION2, /master.|lts./, ""]]
        ],
        cpu: [
          [
            /\b((amd|x|x86[-_]?|wow|win)64)\b/i
            // AMD64 (x64)
          ],
          [[ARCHITECTURE, "amd64"]],
          [
            /(ia32(?=;))/i,
            // IA32 (quicktime)
            /\b((i[346]|x)86)(pc)?\b/i
            // IA32 (x86)
          ],
          [[ARCHITECTURE, "ia32"]],
          [
            /\b(aarch64|arm(v?[89]e?l?|_?64))\b/i
            // ARM64
          ],
          [[ARCHITECTURE, "arm64"]],
          [
            /\b(arm(v[67])?ht?n?[fl]p?)\b/i
            // ARMHF
          ],
          [[ARCHITECTURE, "armhf"]],
          [
            // PocketPC mistakenly identified as PowerPC
            /( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i
          ],
          [[ARCHITECTURE, "arm"]],
          [
            /((ppc|powerpc)(64)?)( mac|;|\))/i
            // PowerPC
          ],
          [[ARCHITECTURE, /ower/, EMPTY, lowerize]],
          [
            / sun4\w[;\)]/i
            // SPARC
          ],
          [[ARCHITECTURE, "sparc"]],
          [
            /\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i
            // IA64, 68K, ARM/64, AVR/32, IRIX/64, MIPS/64, SPARC/64, PA-RISC
          ],
          [[ARCHITECTURE, lowerize]]
        ],
        device: [
          [
            //////////////////////////
            // MOBILES & TABLETS
            /////////////////////////
            // Samsung
            /\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i
          ],
          [MODEL, [VENDOR, SAMSUNG], [TYPE, TABLET]],
          [
            /\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,
            /samsung[- ]((?!sm-[lr])[-\w]+)/i,
            /sec-(sgh\w+)/i
          ],
          [MODEL, [VENDOR, SAMSUNG], [TYPE, MOBILE]],
          [
            // Apple
            /(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i
            // iPod/iPhone
          ],
          [MODEL, [VENDOR, APPLE], [TYPE, MOBILE]],
          [
            /\((ipad);[-\w\),; ]+apple/i,
            // iPad
            /applecoremedia\/[\w\.]+ \((ipad)/i,
            /\b(ipad)\d\d?,\d\d?[;\]].+ios/i
          ],
          [MODEL, [VENDOR, APPLE], [TYPE, TABLET]],
          [
            /(macintosh);/i
          ],
          [MODEL, [VENDOR, APPLE]],
          [
            // Sharp
            /\b(sh-?[altvz]?\d\d[a-ekm]?)/i
          ],
          [MODEL, [VENDOR, SHARP], [TYPE, MOBILE]],
          [
            // Honor
            /\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i
          ],
          [MODEL, [VENDOR, HONOR], [TYPE, TABLET]],
          [
            /honor([-\w ]+)[;\)]/i
          ],
          [MODEL, [VENDOR, HONOR], [TYPE, MOBILE]],
          [
            // Huawei
            /\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i
          ],
          [MODEL, [VENDOR, HUAWEI], [TYPE, TABLET]],
          [
            /(?:huawei)([-\w ]+)[;\)]/i,
            /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i
          ],
          [MODEL, [VENDOR, HUAWEI], [TYPE, MOBILE]],
          [
            // Xiaomi
            /oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i,
            /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i
            // Mi Pad tablets
          ],
          [[MODEL, /_/g, " "], [VENDOR, XIAOMI], [TYPE, TABLET]],
          [
            /\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i,
            // Xiaomi POCO
            /\b; (\w+) build\/hm\1/i,
            // Xiaomi Hongmi 'numeric' models
            /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i,
            // Xiaomi Hongmi
            /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i,
            // Xiaomi Redmi
            /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i,
            // Xiaomi Redmi 'numeric' models
            /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i,
            // Xiaomi Mi
            / ([\w ]+) miui\/v?\d/i
          ],
          [[MODEL, /_/g, " "], [VENDOR, XIAOMI], [TYPE, MOBILE]],
          [
            // OPPO
            /; (\w+) bui.+ oppo/i,
            /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i
          ],
          [MODEL, [VENDOR, OPPO], [TYPE, MOBILE]],
          [
            /\b(opd2(\d{3}a?))(?: bui|\))/i
          ],
          [MODEL, [VENDOR, strMapper, { "OnePlus": ["304", "403", "203"], "*": OPPO }], [TYPE, TABLET]],
          [
            // Vivo
            /vivo (\w+)(?: bui|\))/i,
            /\b(v[12]\d{3}\w?[at])(?: bui|;)/i
          ],
          [MODEL, [VENDOR, "Vivo"], [TYPE, MOBILE]],
          [
            // Realme
            /\b(rmx[1-3]\d{3})(?: bui|;|\))/i
          ],
          [MODEL, [VENDOR, "Realme"], [TYPE, MOBILE]],
          [
            // Motorola
            /\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,
            /\bmot(?:orola)?[- ](\w*)/i,
            /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i
          ],
          [MODEL, [VENDOR, MOTOROLA], [TYPE, MOBILE]],
          [
            /\b(mz60\d|xoom[2 ]{0,2}) build\//i
          ],
          [MODEL, [VENDOR, MOTOROLA], [TYPE, TABLET]],
          [
            // LG
            /((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i
          ],
          [MODEL, [VENDOR, LG], [TYPE, TABLET]],
          [
            /(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,
            /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i,
            /\blg-?([\d\w]+) bui/i
          ],
          [MODEL, [VENDOR, LG], [TYPE, MOBILE]],
          [
            // Lenovo
            /(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i,
            /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i
          ],
          [MODEL, [VENDOR, LENOVO], [TYPE, TABLET]],
          [
            // Nokia
            /(nokia) (t[12][01])/i
          ],
          [VENDOR, MODEL, [TYPE, TABLET]],
          [
            /(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i,
            /nokia[-_ ]?(([-\w\. ]*))/i
          ],
          [[MODEL, /_/g, " "], [TYPE, MOBILE], [VENDOR, "Nokia"]],
          [
            // Google
            /(pixel (c|tablet))\b/i
            // Google Pixel C/Tablet
          ],
          [MODEL, [VENDOR, GOOGLE], [TYPE, TABLET]],
          [
            /droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i
            // Google Pixel
          ],
          [MODEL, [VENDOR, GOOGLE], [TYPE, MOBILE]],
          [
            // Sony
            /droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i
          ],
          [MODEL, [VENDOR, SONY], [TYPE, MOBILE]],
          [
            /sony tablet [ps]/i,
            /\b(?:sony)?sgp\w+(?: bui|\))/i
          ],
          [[MODEL, "Xperia Tablet"], [VENDOR, SONY], [TYPE, TABLET]],
          [
            // OnePlus
            / (kb2005|in20[12]5|be20[12][59])\b/i,
            /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i
          ],
          [MODEL, [VENDOR, ONEPLUS], [TYPE, MOBILE]],
          [
            // Amazon
            /(alexa)webm/i,
            /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,
            // Kindle Fire without Silk / Echo Show
            /(kf[a-z]+)( bui|\)).+silk\//i
            // Kindle Fire HD
          ],
          [MODEL, [VENDOR, AMAZON], [TYPE, TABLET]],
          [
            /((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i
            // Fire Phone
          ],
          [[MODEL, /(.+)/g, "Fire Phone $1"], [VENDOR, AMAZON], [TYPE, MOBILE]],
          [
            // BlackBerry
            /(playbook);[-\w\),; ]+(rim)/i
            // BlackBerry PlayBook
          ],
          [MODEL, VENDOR, [TYPE, TABLET]],
          [
            /\b((?:bb[a-f]|st[hv])100-\d)/i,
            /\(bb10; (\w+)/i
            // BlackBerry 10
          ],
          [MODEL, [VENDOR, BLACKBERRY], [TYPE, MOBILE]],
          [
            // Asus
            /(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i
          ],
          [MODEL, [VENDOR, ASUS], [TYPE, TABLET]],
          [
            / (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i
          ],
          [MODEL, [VENDOR, ASUS], [TYPE, MOBILE]],
          [
            // HTC
            /(nexus 9)/i
            // HTC Nexus 9
          ],
          [MODEL, [VENDOR, "HTC"], [TYPE, TABLET]],
          [
            /(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i,
            // HTC
            // ZTE
            /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i,
            /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i
            // Alcatel/GeeksPhone/Nexian/Panasonic/Sony
          ],
          [VENDOR, [MODEL, /_/g, " "], [TYPE, MOBILE]],
          [
            // TCL
            /droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i
          ],
          [MODEL, [VENDOR, "TCL"], [TYPE, TABLET]],
          [
            // itel
            /(itel) ((\w+))/i
          ],
          [[VENDOR, lowerize], MODEL, [TYPE, strMapper, { "tablet": ["p10001l", "w7001"], "*": "mobile" }]],
          [
            // Acer
            /droid.+; ([ab][1-7]-?[0178a]\d\d?)/i
          ],
          [MODEL, [VENDOR, "Acer"], [TYPE, TABLET]],
          [
            // Meizu
            /droid.+; (m[1-5] note) bui/i,
            /\bmz-([-\w]{2,})/i
          ],
          [MODEL, [VENDOR, "Meizu"], [TYPE, MOBILE]],
          [
            // Ulefone
            /; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i
          ],
          [MODEL, [VENDOR, "Ulefone"], [TYPE, MOBILE]],
          [
            // Energizer
            /; (energy ?\w+)(?: bui|\))/i,
            /; energizer ([\w ]+)(?: bui|\))/i
          ],
          [MODEL, [VENDOR, "Energizer"], [TYPE, MOBILE]],
          [
            // Cat
            /; cat (b35);/i,
            /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i
          ],
          [MODEL, [VENDOR, "Cat"], [TYPE, MOBILE]],
          [
            // Smartfren
            /((?:new )?andromax[\w- ]+)(?: bui|\))/i
          ],
          [MODEL, [VENDOR, "Smartfren"], [TYPE, MOBILE]],
          [
            // Nothing
            /droid.+; (a(?:015|06[35]|142p?))/i
          ],
          [MODEL, [VENDOR, "Nothing"], [TYPE, MOBILE]],
          [
            // Archos
            /; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i,
            /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i
          ],
          [MODEL, [VENDOR, "Archos"], [TYPE, TABLET]],
          [
            /archos ([\w ]+)( b|\))/i,
            /; (ac[3-6]\d\w{2,8})( b|\))/i
          ],
          [MODEL, [VENDOR, "Archos"], [TYPE, MOBILE]],
          [
            // MIXED
            /(imo) (tab \w+)/i,
            // IMO
            /(infinix) (x1101b?)/i
            // Infinix XPad
          ],
          [VENDOR, MODEL, [TYPE, TABLET]],
          [
            /(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i,
            // BlackBerry/BenQ/Palm/Sony-Ericsson/Acer/Asus/Dell/Meizu/Motorola/Polytron/Infinix/Tecno/Micromax/Advan
            /; (hmd|imo) ([\w ]+?)(?: bui|\))/i,
            // HMD/IMO
            /(hp) ([\w ]+\w)/i,
            // HP iPAQ
            /(microsoft); (lumia[\w ]+)/i,
            // Microsoft Lumia
            /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i,
            // Lenovo
            /(oppo) ?([\w ]+) bui/i
            // OPPO
          ],
          [VENDOR, MODEL, [TYPE, MOBILE]],
          [
            /(kobo)\s(ereader|touch)/i,
            // Kobo
            /(hp).+(touchpad(?!.+tablet)|tablet)/i,
            // HP TouchPad
            /(kindle)\/([\w\.]+)/i,
            // Kindle
            /(nook)[\w ]+build\/(\w+)/i,
            // Nook
            /(dell) (strea[kpr\d ]*[\dko])/i,
            // Dell Streak
            /(le[- ]+pan)[- ]+(\w{1,9}) bui/i,
            // Le Pan Tablets
            /(trinity)[- ]*(t\d{3}) bui/i,
            // Trinity Tablets
            /(gigaset)[- ]+(q\w{1,9}) bui/i,
            // Gigaset Tablets
            /(vodafone) ([\w ]+)(?:\)| bui)/i
            // Vodafone
          ],
          [VENDOR, MODEL, [TYPE, TABLET]],
          [
            /(surface duo)/i
            // Surface Duo
          ],
          [MODEL, [VENDOR, MICROSOFT], [TYPE, TABLET]],
          [
            /droid [\d\.]+; (fp\du?)(?: b|\))/i
            // Fairphone
          ],
          [MODEL, [VENDOR, "Fairphone"], [TYPE, MOBILE]],
          [
            /(u304aa)/i
            // AT&T
          ],
          [MODEL, [VENDOR, "AT&T"], [TYPE, MOBILE]],
          [
            /\bsie-(\w*)/i
            // Siemens
          ],
          [MODEL, [VENDOR, "Siemens"], [TYPE, MOBILE]],
          [
            /\b(rct\w+) b/i
            // RCA Tablets
          ],
          [MODEL, [VENDOR, "RCA"], [TYPE, TABLET]],
          [
            /\b(venue[\d ]{2,7}) b/i
            // Dell Venue Tablets
          ],
          [MODEL, [VENDOR, "Dell"], [TYPE, TABLET]],
          [
            /\b(q(?:mv|ta)\w+) b/i
            // Verizon Tablet
          ],
          [MODEL, [VENDOR, "Verizon"], [TYPE, TABLET]],
          [
            /\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i
            // Barnes & Noble Tablet
          ],
          [MODEL, [VENDOR, "Barnes & Noble"], [TYPE, TABLET]],
          [
            /\b(tm\d{3}\w+) b/i
          ],
          [MODEL, [VENDOR, "NuVision"], [TYPE, TABLET]],
          [
            /\b(k88) b/i
            // ZTE K Series Tablet
          ],
          [MODEL, [VENDOR, "ZTE"], [TYPE, TABLET]],
          [
            /\b(nx\d{3}j) b/i
            // ZTE Nubia
          ],
          [MODEL, [VENDOR, "ZTE"], [TYPE, MOBILE]],
          [
            /\b(gen\d{3}) b.+49h/i
            // Swiss GEN Mobile
          ],
          [MODEL, [VENDOR, "Swiss"], [TYPE, MOBILE]],
          [
            /\b(zur\d{3}) b/i
            // Swiss ZUR Tablet
          ],
          [MODEL, [VENDOR, "Swiss"], [TYPE, TABLET]],
          [
            /\b((zeki)?tb.*\b) b/i
            // Zeki Tablets
          ],
          [MODEL, [VENDOR, "Zeki"], [TYPE, TABLET]],
          [
            /\b([yr]\d{2}) b/i,
            /\b(dragon[- ]+touch |dt)(\w{5}) b/i
            // Dragon Touch Tablet
          ],
          [[VENDOR, "Dragon Touch"], MODEL, [TYPE, TABLET]],
          [
            /\b(ns-?\w{0,9}) b/i
            // Insignia Tablets
          ],
          [MODEL, [VENDOR, "Insignia"], [TYPE, TABLET]],
          [
            /\b((nxa|next)-?\w{0,9}) b/i
            // NextBook Tablets
          ],
          [MODEL, [VENDOR, "NextBook"], [TYPE, TABLET]],
          [
            /\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i
            // Voice Xtreme Phones
          ],
          [[VENDOR, "Voice"], MODEL, [TYPE, MOBILE]],
          [
            /\b(lvtel\-)?(v1[12]) b/i
            // LvTel Phones
          ],
          [[VENDOR, "LvTel"], MODEL, [TYPE, MOBILE]],
          [
            /\b(ph-1) /i
            // Essential PH-1
          ],
          [MODEL, [VENDOR, "Essential"], [TYPE, MOBILE]],
          [
            /\b(v(100md|700na|7011|917g).*\b) b/i
            // Envizen Tablets
          ],
          [MODEL, [VENDOR, "Envizen"], [TYPE, TABLET]],
          [
            /\b(trio[-\w\. ]+) b/i
            // MachSpeed Tablets
          ],
          [MODEL, [VENDOR, "MachSpeed"], [TYPE, TABLET]],
          [
            /\btu_(1491) b/i
            // Rotor Tablets
          ],
          [MODEL, [VENDOR, "Rotor"], [TYPE, TABLET]],
          [
            /((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i
            // Nvidia Tablets
          ],
          [MODEL, [VENDOR, NVIDIA], [TYPE, TABLET]],
          [
            /(sprint) (\w+)/i
            // Sprint Phones
          ],
          [VENDOR, MODEL, [TYPE, MOBILE]],
          [
            /(kin\.[onetw]{3})/i
            // Microsoft Kin
          ],
          [[MODEL, /\./g, " "], [VENDOR, MICROSOFT], [TYPE, MOBILE]],
          [
            /droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i
            // Zebra
          ],
          [MODEL, [VENDOR, ZEBRA], [TYPE, TABLET]],
          [
            /droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i
          ],
          [MODEL, [VENDOR, ZEBRA], [TYPE, MOBILE]],
          [
            ///////////////////
            // SMARTTVS
            ///////////////////
            /smart-tv.+(samsung)/i
            // Samsung
          ],
          [VENDOR, [TYPE, SMARTTV]],
          [
            /hbbtv.+maple;(\d+)/i
          ],
          [[MODEL, /^/, "SmartTV"], [VENDOR, SAMSUNG], [TYPE, SMARTTV]],
          [
            /(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i
            // LG SmartTV
          ],
          [[VENDOR, LG], [TYPE, SMARTTV]],
          [
            /(apple) ?tv/i
            // Apple TV
          ],
          [VENDOR, [MODEL, APPLE + " TV"], [TYPE, SMARTTV]],
          [
            /crkey/i
            // Google Chromecast
          ],
          [[MODEL, CHROME + "cast"], [VENDOR, GOOGLE], [TYPE, SMARTTV]],
          [
            /droid.+aft(\w+)( bui|\))/i
            // Fire TV
          ],
          [MODEL, [VENDOR, AMAZON], [TYPE, SMARTTV]],
          [
            /(shield \w+ tv)/i
            // Nvidia Shield TV
          ],
          [MODEL, [VENDOR, NVIDIA], [TYPE, SMARTTV]],
          [
            /\(dtv[\);].+(aquos)/i,
            /(aquos-tv[\w ]+)\)/i
            // Sharp
          ],
          [MODEL, [VENDOR, SHARP], [TYPE, SMARTTV]],
          [
            /(bravia[\w ]+)( bui|\))/i
            // Sony
          ],
          [MODEL, [VENDOR, SONY], [TYPE, SMARTTV]],
          [
            /(mi(tv|box)-?\w+) bui/i
            // Xiaomi
          ],
          [MODEL, [VENDOR, XIAOMI], [TYPE, SMARTTV]],
          [
            /Hbbtv.*(technisat) (.*);/i
            // TechniSAT
          ],
          [VENDOR, MODEL, [TYPE, SMARTTV]],
          [
            /\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i,
            // Roku
            /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i
            // HbbTV devices
          ],
          [[VENDOR, trim], [MODEL, trim], [TYPE, SMARTTV]],
          [
            // SmartTV from Unidentified Vendors
            /droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i
          ],
          [MODEL, [TYPE, SMARTTV]],
          [
            /\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i
          ],
          [[TYPE, SMARTTV]],
          [
            ///////////////////
            // CONSOLES
            ///////////////////
            /(ouya)/i,
            // Ouya
            /(nintendo) ([wids3utch]+)/i
            // Nintendo
          ],
          [VENDOR, MODEL, [TYPE, CONSOLE]],
          [
            /droid.+; (shield)( bui|\))/i
            // Nvidia Portable
          ],
          [MODEL, [VENDOR, NVIDIA], [TYPE, CONSOLE]],
          [
            /(playstation \w+)/i
            // Playstation
          ],
          [MODEL, [VENDOR, SONY], [TYPE, CONSOLE]],
          [
            /\b(xbox(?: one)?(?!; xbox))[\); ]/i
            // Microsoft Xbox
          ],
          [MODEL, [VENDOR, MICROSOFT], [TYPE, CONSOLE]],
          [
            ///////////////////
            // WEARABLES
            ///////////////////
            /\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i
            // Samsung Galaxy Watch
          ],
          [MODEL, [VENDOR, SAMSUNG], [TYPE, WEARABLE]],
          [
            /((pebble))app/i,
            // Pebble
            /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i
            // Asus ZenWatch / LG Watch / Pixel Watch
          ],
          [VENDOR, MODEL, [TYPE, WEARABLE]],
          [
            /(ow(?:19|20)?we?[1-3]{1,3})/i
            // Oppo Watch
          ],
          [MODEL, [VENDOR, OPPO], [TYPE, WEARABLE]],
          [
            /(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i
            // Apple Watch
          ],
          [MODEL, [VENDOR, APPLE], [TYPE, WEARABLE]],
          [
            /(opwwe\d{3})/i
            // OnePlus Watch
          ],
          [MODEL, [VENDOR, ONEPLUS], [TYPE, WEARABLE]],
          [
            /(moto 360)/i
            // Motorola 360
          ],
          [MODEL, [VENDOR, MOTOROLA], [TYPE, WEARABLE]],
          [
            /(smartwatch 3)/i
            // Sony SmartWatch
          ],
          [MODEL, [VENDOR, SONY], [TYPE, WEARABLE]],
          [
            /(g watch r)/i
            // LG G Watch R
          ],
          [MODEL, [VENDOR, LG], [TYPE, WEARABLE]],
          [
            /droid.+; (wt63?0{2,3})\)/i
          ],
          [MODEL, [VENDOR, ZEBRA], [TYPE, WEARABLE]],
          [
            ///////////////////
            // XR
            ///////////////////
            /droid.+; (glass) \d/i
            // Google Glass
          ],
          [MODEL, [VENDOR, GOOGLE], [TYPE, WEARABLE]],
          [
            /(pico) (4|neo3(?: link|pro)?)/i
            // Pico
          ],
          [VENDOR, MODEL, [TYPE, WEARABLE]],
          [
            /; (quest( \d| pro)?)/i
            // Oculus Quest
          ],
          [MODEL, [VENDOR, FACEBOOK], [TYPE, WEARABLE]],
          [
            ///////////////////
            // EMBEDDED
            ///////////////////
            /(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i
            // Tesla
          ],
          [VENDOR, [TYPE, EMBEDDED]],
          [
            /(aeobc)\b/i
            // Echo Dot
          ],
          [MODEL, [VENDOR, AMAZON], [TYPE, EMBEDDED]],
          [
            /(homepod).+mac os/i
            // Apple HomePod
          ],
          [MODEL, [VENDOR, APPLE], [TYPE, EMBEDDED]],
          [
            /windows iot/i
          ],
          [[TYPE, EMBEDDED]],
          [
            ////////////////////
            // MIXED (GENERIC)
            ///////////////////
            /droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i
            // Android Phones from Unidentified Vendors
          ],
          [MODEL, [TYPE, MOBILE]],
          [
            /droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i
            // Android Tablets from Unidentified Vendors
          ],
          [MODEL, [TYPE, TABLET]],
          [
            /\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i
            // Unidentifiable Tablet
          ],
          [[TYPE, TABLET]],
          [
            /(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i
            // Unidentifiable Mobile
          ],
          [[TYPE, MOBILE]],
          [
            /droid .+?; ([\w\. -]+)( bui|\))/i
            // Generic Android Device
          ],
          [MODEL, [VENDOR, "Generic"]]
        ],
        engine: [
          [
            /windows.+ edge\/([\w\.]+)/i
            // EdgeHTML
          ],
          [VERSION2, [NAME, EDGE + "HTML"]],
          [
            /(arkweb)\/([\w\.]+)/i
            // ArkWeb
          ],
          [NAME, VERSION2],
          [
            /webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i
            // Blink
          ],
          [VERSION2, [NAME, "Blink"]],
          [
            /(presto)\/([\w\.]+)/i,
            // Presto
            /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i,
            // WebKit/Trident/NetFront/NetSurf/Amaya/Lynx/w3m/Goanna/Servo
            /ekioh(flow)\/([\w\.]+)/i,
            // Flow
            /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i,
            // KHTML/Tasman/Links
            /(icab)[\/ ]([23]\.[\d\.]+)/i,
            // iCab
            /\b(libweb)/i
            // LibWeb
          ],
          [NAME, VERSION2],
          [
            /ladybird\//i
          ],
          [[NAME, "LibWeb"]],
          [
            /rv\:([\w\.]{1,9})\b.+(gecko)/i
            // Gecko
          ],
          [VERSION2, NAME]
        ],
        os: [
          [
            // Windows
            /microsoft (windows) (vista|xp)/i
            // Windows (iTunes)
          ],
          [NAME, VERSION2],
          [
            /(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i
            // Windows Phone
          ],
          [NAME, [VERSION2, strMapper, windowsVersionMap]],
          [
            /windows nt 6\.2; (arm)/i,
            // Windows RT
            /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i,
            /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i
          ],
          [[VERSION2, strMapper, windowsVersionMap], [NAME, "Windows"]],
          [
            // iOS/macOS
            /[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i,
            // iOS
            /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i,
            /cfnetwork\/.+darwin/i
          ],
          [[VERSION2, /_/g, "."], [NAME, "iOS"]],
          [
            /(mac os x) ?([\w\. ]*)/i,
            /(macintosh|mac_powerpc\b)(?!.+haiku)/i
            // Mac OS
          ],
          [[NAME, MAC_OS], [VERSION2, /_/g, "."]],
          [
            // Mobile OSes
            /droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i
            // Android-x86/HarmonyOS
          ],
          [VERSION2, NAME],
          [
            /(ubuntu) ([\w\.]+) like android/i
            // Ubuntu Touch
          ],
          [[NAME, /(.+)/, "$1 Touch"], VERSION2],
          [
            // Android/Blackberry/WebOS/QNX/Bada/RIM/KaiOS/Maemo/MeeGo/S40/Sailfish OS/OpenHarmony/Tizen
            /(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i
          ],
          [NAME, VERSION2],
          [
            /\(bb(10);/i
            // BlackBerry 10
          ],
          [VERSION2, [NAME, BLACKBERRY]],
          [
            /(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i
            // Symbian
          ],
          [VERSION2, [NAME, "Symbian"]],
          [
            /mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i
            // Firefox OS
          ],
          [VERSION2, [NAME, FIREFOX + " OS"]],
          [
            /web0s;.+rt(tv)/i,
            /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i
            // WebOS
          ],
          [VERSION2, [NAME, "webOS"]],
          [
            /watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i
            // watchOS
          ],
          [VERSION2, [NAME, "watchOS"]],
          [
            // Google Chromecast
            /crkey\/([\d\.]+)/i
            // Google Chromecast
          ],
          [VERSION2, [NAME, CHROME + "cast"]],
          [
            /(cros) [\w]+(?:\)| ([\w\.]+)\b)/i
            // Chromium OS
          ],
          [[NAME, CHROMIUM_OS], VERSION2],
          [
            // Smart TVs
            /panasonic;(viera)/i,
            // Panasonic Viera
            /(netrange)mmh/i,
            // Netrange
            /(nettv)\/(\d+\.[\w\.]+)/i,
            // NetTV
            // Console
            /(nintendo|playstation) ([wids345portablevuch]+)/i,
            // Nintendo/Playstation
            /(xbox); +xbox ([^\);]+)/i,
            // Microsoft Xbox (360, One, X, S, Series X, Series S)
            // Other
            /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i,
            // Joli/Palm
            /(mint)[\/\(\) ]?(\w*)/i,
            // Mint
            /(mageia|vectorlinux)[; ]/i,
            // Mageia/VectorLinux
            /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i,
            // Ubuntu/Debian/SUSE/Gentoo/Arch/Slackware/Fedora/Mandriva/CentOS/PCLinuxOS/RedHat/Zenwalk/Linpus/Raspbian/Plan9/Minix/RISCOS/Contiki/Deepin/Manjaro/elementary/Sabayon/Linspire
            /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i,
            // Hurd/Linux
            /(gnu) ?([\w\.]*)/i,
            // GNU
            /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i,
            // FreeBSD/NetBSD/OpenBSD/PC-BSD/GhostBSD/DragonFly
            /(haiku) (\w+)/i
            // Haiku
          ],
          [NAME, VERSION2],
          [
            /(sunos) ?([\w\.\d]*)/i
            // Solaris
          ],
          [[NAME, "Solaris"], VERSION2],
          [
            /((?:open)?solaris)[-\/ ]?([\w\.]*)/i,
            // Solaris
            /(aix) ((\d)(?=\.|\)| )[\w\.])*/i,
            // AIX
            /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i,
            // BeOS/OS2/AmigaOS/MorphOS/OpenVMS/Fuchsia/HP-UX/SerenityOS
            /(unix) ?([\w\.]*)/i
            // UNIX
          ],
          [NAME, VERSION2]
        ]
      };
      var UAParser2 = function(ua, extensions) {
        if (typeof ua === OBJ_TYPE) {
          extensions = ua;
          ua = undefined2;
        }
        if (!(this instanceof UAParser2)) {
          return new UAParser2(ua, extensions).getResult();
        }
        var _navigator = typeof window2 !== UNDEF_TYPE && window2.navigator ? window2.navigator : undefined2;
        var _ua = ua || (_navigator && _navigator.userAgent ? _navigator.userAgent : EMPTY);
        var _uach = _navigator && _navigator.userAgentData ? _navigator.userAgentData : undefined2;
        var _rgxmap = extensions ? extend(regexes, extensions) : regexes;
        var _isSelfNav = _navigator && _navigator.userAgent == _ua;
        this.getBrowser = function() {
          var _browser = {};
          _browser[NAME] = undefined2;
          _browser[VERSION2] = undefined2;
          rgxMapper.call(_browser, _ua, _rgxmap.browser);
          _browser[MAJOR] = majorize(_browser[VERSION2]);
          if (_isSelfNav && _navigator && _navigator.brave && typeof _navigator.brave.isBrave == FUNC_TYPE) {
            _browser[NAME] = "Brave";
          }
          return _browser;
        };
        this.getCPU = function() {
          var _cpu = {};
          _cpu[ARCHITECTURE] = undefined2;
          rgxMapper.call(_cpu, _ua, _rgxmap.cpu);
          return _cpu;
        };
        this.getDevice = function() {
          var _device = {};
          _device[VENDOR] = undefined2;
          _device[MODEL] = undefined2;
          _device[TYPE] = undefined2;
          rgxMapper.call(_device, _ua, _rgxmap.device);
          if (_isSelfNav && !_device[TYPE] && _uach && _uach.mobile) {
            _device[TYPE] = MOBILE;
          }
          if (_isSelfNav && _device[MODEL] == "Macintosh" && _navigator && typeof _navigator.standalone !== UNDEF_TYPE && _navigator.maxTouchPoints && _navigator.maxTouchPoints > 2) {
            _device[MODEL] = "iPad";
            _device[TYPE] = TABLET;
          }
          return _device;
        };
        this.getEngine = function() {
          var _engine = {};
          _engine[NAME] = undefined2;
          _engine[VERSION2] = undefined2;
          rgxMapper.call(_engine, _ua, _rgxmap.engine);
          return _engine;
        };
        this.getOS = function() {
          var _os = {};
          _os[NAME] = undefined2;
          _os[VERSION2] = undefined2;
          rgxMapper.call(_os, _ua, _rgxmap.os);
          if (_isSelfNav && !_os[NAME] && _uach && _uach.platform && _uach.platform != "Unknown") {
            _os[NAME] = _uach.platform.replace(/chrome os/i, CHROMIUM_OS).replace(/macos/i, MAC_OS);
          }
          return _os;
        };
        this.getResult = function() {
          return {
            ua: this.getUA(),
            browser: this.getBrowser(),
            engine: this.getEngine(),
            os: this.getOS(),
            device: this.getDevice(),
            cpu: this.getCPU()
          };
        };
        this.getUA = function() {
          return _ua;
        };
        this.setUA = function(ua2) {
          _ua = typeof ua2 === STR_TYPE && ua2.length > UA_MAX_LENGTH ? trim(ua2, UA_MAX_LENGTH) : ua2;
          return this;
        };
        this.setUA(_ua);
        return this;
      };
      UAParser2.VERSION = LIBVERSION;
      UAParser2.BROWSER = enumerize([NAME, VERSION2, MAJOR]);
      UAParser2.CPU = enumerize([ARCHITECTURE]);
      UAParser2.DEVICE = enumerize([MODEL, VENDOR, TYPE, CONSOLE, MOBILE, SMARTTV, TABLET, WEARABLE, EMBEDDED]);
      UAParser2.ENGINE = UAParser2.OS = enumerize([NAME, VERSION2]);
      if (typeof exports !== UNDEF_TYPE) {
        if (typeof module !== UNDEF_TYPE && module.exports) {
          exports = module.exports = UAParser2;
        }
        exports.UAParser = UAParser2;
      } else {
        if (typeof define === FUNC_TYPE && define.amd) {
          define(function() {
            return UAParser2;
          });
        } else if (typeof window2 !== UNDEF_TYPE) {
          window2.UAParser = UAParser2;
        }
      }
      var $4 = typeof window2 !== UNDEF_TYPE && (window2.jQuery || window2.Zepto);
      if ($4 && !$4.ua) {
        var parser = new UAParser2();
        $4.ua = parser.getResult();
        $4.ua.get = function() {
          return parser.getUA();
        };
        $4.ua.set = function(ua) {
          parser.setUA(ua);
          var result = parser.getResult();
          for (var prop in result) {
            $4.ua[prop] = result[prop];
          }
        };
      }
    })(typeof window === "object" ? window : exports);
  }
});

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/_internal/monitors/const.js
var MESSAGE_TYPE_RESOURCE_ENTRY = "resource-entry";
var MESSAGE_TYPE_HTTP_REQUEST_START = "http-request-start";
var MESSAGE_TYPE_HTTP_REQUEST_END = "http-request-end";
var MESSAGE_TYPE_DOM_MUTATION = "dom-mutation";
var MESSAGE_TYPE_CONSOLE = "console";

// node_modules/@grafana/faro-core/dist/esm/utils/is.js
function isTypeof(value, type) {
  return typeof value === type;
}
function isToString(value, type) {
  return Object.prototype.toString.call(value) === `[object ${type}]`;
}
function isInstanceOf(value, reference) {
  try {
    return value instanceof reference;
  } catch (_err) {
    return false;
  }
}
var isNull = ((value) => isTypeof(value, "null"));
var isString = ((value) => isTypeof(value, "string"));
var isNumber = ((value) => isTypeof(value, "number") && !isNaN(value) || isTypeof(value, "bigint"));
var isBoolean = ((value) => isTypeof(value, "boolean"));
var isObject = ((value) => !isNull(value) && isTypeof(value, "object"));
var isFunction = ((value) => isTypeof(value, "function"));
var isArray = ((value) => isToString(value, "Array"));
var isPrimitive = ((value) => !isObject(value) && !isFunction(value));
var isEventDefined = typeof Event !== "undefined";
var isEvent = ((value) => isEventDefined && isInstanceOf(value, Event));
var isErrorDefined = typeof Error !== "undefined";
var isError = ((value) => isErrorDefined && isInstanceOf(value, Error));
var isErrorEvent = ((value) => isToString(value, "ErrorEvent"));
var isDomError = ((value) => isToString(value, "DOMError"));
var isDomException = ((value) => isToString(value, "DOMException"));
function isEmpty(value) {
  if (value == null) return true;
  if (isArray(value) || isString(value)) return value.length === 0;
  if (isObject(value)) return Object.keys(value).length === 0;
  return false;
}

// node_modules/@grafana/faro-core/dist/esm/utils/json.js
function getCircularDependencyReplacer() {
  const valueSeen = /* @__PURE__ */ new WeakSet();
  return function(_key, value) {
    if (isObject(value) && value !== null) {
      if (valueSeen.has(value)) return null;
      valueSeen.add(value);
    }
    return value;
  };
}
function stringifyExternalJson(json = {}) {
  return JSON.stringify(json !== null && json !== void 0 ? json : {}, getCircularDependencyReplacer());
}
function stringifyObjectValues(obj = {}) {
  const o2 = {};
  for (const [key, value] of Object.entries(obj)) o2[key] = isObject(value) && value !== null ? stringifyExternalJson(value) : String(value);
  return o2;
}

// node_modules/@grafana/faro-core/dist/esm/api/exceptions/const.js
var defaultExceptionType = "Error";
var defaultErrorArgsSerializer = (args) => {
  return args.map((arg) => {
    if (isObject(arg)) return stringifyExternalJson(arg);
    return String(arg);
  }).join(" ");
};

// node_modules/@grafana/faro-core/dist/esm/api/logs/const.js
var defaultLogArgsSerializer = (args) => args.map((arg) => {
  try {
    return String(arg);
  } catch (_err) {
    return "";
  }
}).join(" ");

// node_modules/@grafana/faro-core/dist/esm/api/userActions/const.js
var userActionStart = "user_action_start";
var UserActionImportance = {
  Normal: "normal",
  Critical: "critical"
};
var userActionEventName = "faro.user.action";

// node_modules/@grafana/faro-core/dist/esm/api/userActions/types.js
var UserActionState = /* @__PURE__ */ (function(UserActionState2) {
  UserActionState2[UserActionState2["Started"] = 0] = "Started";
  UserActionState2[UserActionState2["Halted"] = 1] = "Halted";
  UserActionState2[UserActionState2["Cancelled"] = 2] = "Cancelled";
  UserActionState2[UserActionState2["Ended"] = 3] = "Ended";
  return UserActionState2;
})({});

// node_modules/@grafana/faro-core/dist/esm/utils/reactive.js
var Observable = class Observable2 {
  constructor() {
    this.subscribers = [];
  }
  subscribe(subscriber) {
    this.subscribers.push(subscriber);
    return { unsubscribe: () => this.unsubscribe(subscriber) };
  }
  unsubscribe(subscriber) {
    this.subscribers = this.subscribers.filter((sub) => sub !== subscriber);
  }
  notify(value) {
    this.subscribers.forEach((subscriber) => subscriber(value));
  }
  first() {
    const result = new Observable2();
    const internalSubscriber = (data) => {
      result.notify(data);
      subscription2.unsubscribe();
    };
    const subscription2 = this.subscribe(internalSubscriber);
    const resultUnsubscribeFn = result.unsubscribe.bind(result);
    return this.withUnsubscribeOverride(result, resultUnsubscribeFn, internalSubscriber);
  }
  takeWhile(predicate) {
    const result = new Observable2();
    const internalSubscriber = (value) => {
      if (predicate(value)) result.notify(value);
      else result.unsubscribe(internalSubscriber);
    };
    this.subscribe(internalSubscriber);
    const resultUnsubscribeFn = result.unsubscribe.bind(result);
    return this.withUnsubscribeOverride(result, resultUnsubscribeFn, internalSubscriber);
  }
  filter(predicate) {
    const result = new Observable2();
    const internalSubscriber = (value) => {
      if (predicate(value)) result.notify(value);
    };
    this.subscribe(internalSubscriber);
    const resultUnsubscribeFn = result.unsubscribe.bind(result);
    return this.withUnsubscribeOverride(result, resultUnsubscribeFn, internalSubscriber);
  }
  merge(...observables) {
    const mergerObservable = new Observable2();
    const subscriptions = [];
    observables.forEach((observable) => {
      const subscription2 = observable.subscribe((value) => {
        mergerObservable.notify(value);
      });
      subscriptions.push(subscription2);
    });
    const originalUnsubscribeAll = mergerObservable.unsubscribeAll.bind(mergerObservable);
    mergerObservable.unsubscribe = () => {
      subscriptions.forEach((subscription2) => subscription2.unsubscribe());
      originalUnsubscribeAll();
    };
    return mergerObservable;
  }
  withUnsubscribeOverride(observable, resultUnsubscribeFn, internalSubscriber) {
    observable.unsubscribe = (subscriber) => {
      resultUnsubscribeFn(subscriber);
      this.unsubscribe(internalSubscriber);
    };
    return observable;
  }
  unsubscribeAll() {
    this.subscribers = [];
  }
};

// node_modules/@grafana/faro-core/dist/esm/transports/const.js
var transportItemTypeToBodyKey = {
  ["exception"]: "exceptions",
  ["log"]: "logs",
  ["measurement"]: "measurements",
  ["trace"]: "traces",
  ["event"]: "events"
};

// node_modules/@grafana/faro-core/dist/esm/utils/date.js
function dateNow() {
  return Date.now();
}
function monoNow() {
  if (typeof performance !== "undefined" && typeof performance.now === "function") return performance.now();
  return Date.now();
}
function getCurrentTimestamp() {
  return (/* @__PURE__ */ new Date()).toISOString();
}
function timestampToIsoString(value) {
  return new Date(value).toISOString();
}

// node_modules/@grafana/faro-core/dist/esm/utils/shortId.js
var alphabet = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";
function genShortID(length = 10) {
  const values = new Uint32Array(length);
  const cryptoObj = typeof globalThis !== "undefined" ? globalThis.crypto : void 0;
  if (cryptoObj === null || cryptoObj === void 0 ? void 0 : cryptoObj.getRandomValues) cryptoObj.getRandomValues(values);
  else for (let i2 = 0; i2 < length; i2++) values[i2] = Math.floor(Math.random() * 4294967296);
  let result = "";
  for (let i2 = 0; i2 < length; i2++) result += alphabet[values[i2] % 59];
  return result;
}

// node_modules/@grafana/faro-core/dist/esm/api/ItemBuffer.js
var ItemBuffer = class {
  constructor() {
    this.buffer = [];
  }
  addItem(item) {
    this.buffer.push(item);
  }
  flushBuffer(cb) {
    if (isFunction(cb)) for (const item of this.buffer) cb(item);
    this.buffer.length = 0;
  }
  size() {
    return this.buffer.length;
  }
};

// node_modules/@grafana/faro-core/dist/esm/_virtual/_@oxc-project_runtime@0.156.0/helpers/esm/typeof.js
function _typeof(o2) {
  "@babel/helpers - typeof";
  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o3) {
    return typeof o3;
  } : function(o3) {
    return o3 && "function" == typeof Symbol && o3.constructor === Symbol && o3 !== Symbol.prototype ? "symbol" : typeof o3;
  }, _typeof(o2);
}

// node_modules/@grafana/faro-core/dist/esm/_virtual/_@oxc-project_runtime@0.156.0/helpers/esm/toPrimitive.js
function toPrimitive(t2, r2) {
  if ("object" != _typeof(t2) || !t2) return t2;
  var e2 = t2[Symbol.toPrimitive];
  if (void 0 !== e2) {
    var i2 = e2.call(t2, r2 || "default");
    if ("object" != _typeof(i2)) return i2;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r2 ? String : Number)(t2);
}

// node_modules/@grafana/faro-core/dist/esm/_virtual/_@oxc-project_runtime@0.156.0/helpers/esm/toPropertyKey.js
function toPropertyKey(t2) {
  var i2 = toPrimitive(t2, "string");
  return "symbol" == _typeof(i2) ? i2 : i2 + "";
}

// node_modules/@grafana/faro-core/dist/esm/_virtual/_@oxc-project_runtime@0.156.0/helpers/esm/defineProperty.js
function _defineProperty(e2, r2, t2) {
  return (r2 = toPropertyKey(r2)) in e2 ? Object.defineProperty(e2, r2, {
    value: t2,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e2[r2] = t2, e2;
}

// node_modules/@grafana/faro-core/dist/esm/_virtual/_@oxc-project_runtime@0.156.0/helpers/esm/objectSpread2.js
function ownKeys(e2, r2) {
  var t2 = Object.keys(e2);
  if (Object.getOwnPropertySymbols) {
    var o2 = Object.getOwnPropertySymbols(e2);
    r2 && (o2 = o2.filter(function(r3) {
      return Object.getOwnPropertyDescriptor(e2, r3).enumerable;
    })), t2.push.apply(t2, o2);
  }
  return t2;
}
function _objectSpread2(e2) {
  for (var r2 = 1; r2 < arguments.length; r2++) {
    var t2 = null != arguments[r2] ? arguments[r2] : {};
    r2 % 2 ? ownKeys(Object(t2), true).forEach(function(r3) {
      _defineProperty(e2, r3, t2[r3]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e2, Object.getOwnPropertyDescriptors(t2)) : ownKeys(Object(t2)).forEach(function(r3) {
      Object.defineProperty(e2, r3, Object.getOwnPropertyDescriptor(t2, r3));
    });
  }
  return e2;
}

// node_modules/@grafana/faro-core/dist/esm/api/userActions/userAction.js
var UserAction = class extends Observable {
  constructor({ name, parentId, trigger, transports, attributes, trackUserActionsExcludeItem, importance = UserActionImportance.Normal, pushEvent }) {
    super();
    this.name = name;
    this.attributes = attributes;
    this.id = genShortID();
    this.trigger = trigger;
    this.parentId = parentId !== null && parentId !== void 0 ? parentId : this.id;
    this.trackUserActionsExcludeItem = trackUserActionsExcludeItem;
    this.importance = importance;
    this._pushEvent = pushEvent;
    this._itemBuffer = new ItemBuffer();
    this._transports = transports;
    this._state = 0;
    this._start();
  }
  addItem(item) {
    if (this._state === 0) {
      this._itemBuffer.addItem(item);
      return true;
    }
    return false;
  }
  _start() {
    this._state = 0;
    if (this._state === 0) {
      this.startTime = dateNow();
      this._startTimeMono = monoNow();
    }
  }
  halt() {
    if (this._state !== 0) return;
    this._state = 1;
    this.notify(this._state);
  }
  cancel() {
    if (this._state === 0) this._itemBuffer.flushBuffer((item) => {
      this._transports.execute(item);
    });
    this._state = 2;
    this.notify(this._state);
  }
  end() {
    if (this._state === 2) return;
    const endTime = dateNow();
    const duration = monoNow() - this._startTimeMono;
    this._state = 3;
    this._itemBuffer.flushBuffer((item) => {
      if (isExcludeFromUserAction(item, this.trackUserActionsExcludeItem)) {
        this._transports.execute(item);
        return;
      }
      const userActionItem = _objectSpread2(_objectSpread2({}, item), {}, { payload: _objectSpread2(_objectSpread2({}, item.payload), {}, { action: {
        parentId: this.id,
        name: this.name
      } }) });
      this._transports.execute(userActionItem);
    });
    this._state = 3;
    this.notify(this._state);
    this._pushEvent(userActionEventName, _objectSpread2({
      userActionName: this.name,
      userActionStartTime: this.startTime.toString(),
      userActionEndTime: endTime.toString(),
      userActionDuration: duration.toString(),
      userActionTrigger: this.trigger,
      userActionImportance: this.importance
    }, stringifyObjectValues(this.attributes)), void 0, {
      timestampOverwriteMs: this.startTime,
      customPayloadTransformer: (payload) => {
        payload.action = {
          id: this.id,
          name: this.name
        };
        return payload;
      }
    });
  }
  getState() {
    return this._state;
  }
};
function isExcludeFromUserAction(item, trackUserActionsExcludeItem) {
  return (trackUserActionsExcludeItem === null || trackUserActionsExcludeItem === void 0 ? void 0 : trackUserActionsExcludeItem(item)) || item.type === "measurement" && item.payload.type === "web-vitals";
}

// node_modules/@grafana/faro-core/dist/esm/api/userActions/initialize.js
var userActionsMessageBus = new Observable();
function initializeUserActionsAPI({ transports, internalLogger: internalLogger2, config, pushEvent }) {
  var _config$userActionsIn;
  const trackUserActionsExcludeItem = (_config$userActionsIn = config.userActionsInstrumentation) === null || _config$userActionsIn === void 0 ? void 0 : _config$userActionsIn.excludeItem;
  let activeUserAction;
  const startUserAction = (name, attributes, options) => {
    if (getActiveUserAction() === void 0) {
      const userAction = new UserAction({
        name,
        transports,
        attributes,
        trigger: (options === null || options === void 0 ? void 0 : options.triggerName) || "faroApiCall",
        importance: (options === null || options === void 0 ? void 0 : options.importance) || UserActionImportance.Normal,
        trackUserActionsExcludeItem,
        pushEvent
      });
      userAction.filter((v2) => [3, 2].includes(v2)).first().subscribe(() => {
        activeUserAction = void 0;
      });
      userActionsMessageBus.notify({
        type: userActionStart,
        userAction,
        initialActivityTimeout: options === null || options === void 0 ? void 0 : options.initialActivityTimeout
      });
      activeUserAction = userAction;
      return activeUserAction;
    } else {
      internalLogger2.error("Attempted to create a new user action while one is already running. This is not possible.");
      return;
    }
  };
  const getActiveUserAction = () => {
    return activeUserAction;
  };
  return {
    startUserAction,
    getActiveUserAction
  };
}
function addItemToUserActionBuffer(userAction, item) {
  if (!userAction) return false;
  if ((userAction === null || userAction === void 0 ? void 0 : userAction.getState()) !== 0) return false;
  userAction.addItem(item);
  return true;
}

// node_modules/@grafana/faro-core/dist/esm/api/utils.js
function shouldIgnoreEvent(patterns, msg) {
  return patterns.some((pattern) => {
    return isString(pattern) ? msg.includes(pattern) : !!msg.match(pattern);
  });
}

// node_modules/@grafana/faro-core/dist/esm/utils/noop.js
function noop() {
}

// node_modules/@grafana/faro-core/dist/esm/internalLogger/const.js
var defaultInternalLoggerPrefix = "Faro";
var defaultInternalLogger = {
  debug: noop,
  error: noop,
  info: noop,
  prefix: defaultInternalLoggerPrefix,
  warn: noop
};
var defaultInternalLoggerLevel = 1;

// node_modules/@grafana/faro-core/dist/esm/unpatchedConsole/const.js
var defaultUnpatchedConsole = _objectSpread2({}, console);

// node_modules/@grafana/faro-core/dist/esm/extensions/baseExtension.js
var BaseExtension = class {
  constructor() {
    this.unpatchedConsole = defaultUnpatchedConsole;
    this.internalLogger = defaultInternalLogger;
    this.config = {};
    this.metas = {};
  }
  logDebug(...args) {
    this.internalLogger.debug(`${this.name}
`, ...args);
  }
  logInfo(...args) {
    this.internalLogger.info(`${this.name}
`, ...args);
  }
  logWarn(...args) {
    this.internalLogger.warn(`${this.name}
`, ...args);
  }
  logError(...args) {
    this.internalLogger.error(`${this.name}
`, ...args);
  }
};

// node_modules/@grafana/faro-core/dist/esm/globalObject/globalObject.js
var globalObject = typeof globalThis !== "undefined" ? globalThis : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : void 0;

// node_modules/@grafana/faro-core/dist/esm/internal/metas.js
var instances = /* @__PURE__ */ new WeakMap();
function getInternalMetas(metas) {
  let internal = instances.get(metas);
  if (!internal) {
    let sessionUpdateListeners = [];
    let captureFilters = [];
    internal = {
      addSessionUpdateListener: (listener) => {
        sessionUpdateListeners.push(listener);
      },
      removeSessionUpdateListener: (listener) => {
        sessionUpdateListeners = sessionUpdateListeners.filter((current) => current !== listener);
      },
      notifySessionUpdate: (update) => {
        sessionUpdateListeners.forEach((listener) => listener(update));
      },
      shouldCapture: () => captureFilters.every((filter) => filter()),
      addCaptureFilter: (filter) => {
        captureFilters.push(filter);
      },
      removeCaptureFilter: (filter) => {
        captureFilters = captureFilters.filter((current) => current !== filter);
      }
    };
    instances.set(metas, internal);
  }
  return internal;
}

// node_modules/@grafana/faro-core/dist/esm/metas/capture.js
var capturedMetas = /* @__PURE__ */ new WeakSet();
function markMetaCaptured(meta) {
  capturedMetas.add(meta);
  return meta;
}
function isMetaCaptured(meta) {
  return capturedMetas.has(meta);
}
function captureMetas(metas, callback) {
  if (metas.capture) return markMetaCaptured(metas.capture(callback));
  const meta = markMetaCaptured(metas.value);
  callback === null || callback === void 0 || callback();
  return meta;
}

// node_modules/@grafana/faro-core/dist/esm/utils/deepEqual.js
function deepEqual(a2, b2) {
  if (a2 === b2) return true;
  if (isTypeof(a2, "number") && isNaN(a2)) return isTypeof(b2, "number") && isNaN(b2);
  const aIsArray = isArray(a2);
  const bIsArray = isArray(b2);
  if (aIsArray !== bIsArray) return false;
  if (aIsArray && bIsArray) {
    const length = a2.length;
    if (length !== b2.length) return false;
    for (let idx = length; idx-- !== 0; ) if (!deepEqual(a2[idx], b2[idx])) return false;
    return true;
  }
  const aIsObject = isObject(a2);
  const bIsObject = isObject(b2);
  if (aIsObject !== bIsObject) return false;
  if (a2 && b2 && aIsObject && bIsObject) {
    const aKeys = Object.keys(a2);
    const bKeys = Object.keys(b2);
    if (aKeys.length !== bKeys.length) return false;
    for (let aKey of aKeys) if (!bKeys.includes(aKey)) return false;
    for (let aKey of aKeys) if (!deepEqual(a2[aKey], b2[aKey])) return false;
    return true;
  }
  return false;
}

// node_modules/@grafana/faro-core/dist/esm/api/events/initialize.js
function initializeEventsAPI({ internalLogger: internalLogger2, config, metas, transports, tracesApi, userActionsApi }) {
  let lastPayload = null;
  const pushEvent = (name, attributes, domain, { skipDedupe, spanContext, timestampOverwriteMs, customPayloadTransformer = (payload) => payload } = {}) => {
    try {
      if (!getInternalMetas(metas).shouldCapture()) return;
      const attrs = stringifyObjectValues(attributes);
      const payload = customPayloadTransformer({
        name,
        domain: domain !== null && domain !== void 0 ? domain : config.eventDomain,
        attributes: isEmpty(attrs) ? void 0 : attrs,
        timestamp: timestampOverwriteMs ? timestampToIsoString(timestampOverwriteMs) : getCurrentTimestamp(),
        trace: spanContext ? {
          trace_id: spanContext.traceId,
          span_id: spanContext.spanId
        } : tracesApi.getTraceContext()
      });
      const testingPayload = {
        name: payload.name,
        attributes: payload.attributes,
        domain: payload.domain
      };
      if (!skipDedupe && config.dedupe && !isNull(lastPayload) && deepEqual(testingPayload, lastPayload)) {
        internalLogger2.debug("Skipping event push because it is the same as the last one\n", payload);
        return;
      }
      const previousPayload = lastPayload;
      const meta = captureMetas(metas);
      if (lastPayload !== previousPayload && !skipDedupe && config.dedupe && deepEqual(testingPayload, lastPayload)) return;
      lastPayload = testingPayload;
      const item = {
        meta,
        payload,
        type: "event"
      };
      internalLogger2.debug("Pushing event\n", item);
      if (!addItemToUserActionBuffer(userActionsApi.getActiveUserAction(), item)) transports.execute(item);
    } catch (err) {
      internalLogger2.error("Error pushing event", err);
    }
  };
  return { pushEvent };
}

// node_modules/@grafana/faro-core/dist/esm/api/exceptions/initialize.js
var stacktraceParser;
function initializeExceptionsAPI({ internalLogger: internalLogger2, config, metas, transports, tracesApi, userActionsApi }) {
  var _config$parseStacktra;
  internalLogger2.debug("Initializing exceptions API");
  let lastPayload = null;
  stacktraceParser = (_config$parseStacktra = config.parseStacktrace) !== null && _config$parseStacktra !== void 0 ? _config$parseStacktra : stacktraceParser;
  const changeStacktraceParser = (newStacktraceParser) => {
    internalLogger2.debug("Changing stacktrace parser");
    stacktraceParser = newStacktraceParser !== null && newStacktraceParser !== void 0 ? newStacktraceParser : stacktraceParser;
  };
  const getStacktraceParser = () => stacktraceParser;
  const { ignoreErrors = [], preserveOriginalError } = config;
  const pushError = (error, { skipDedupe, stackFrames, type, context, spanContext, timestampOverwriteMs, originalError, fingerprint, fatal } = {}) => {
    if (isErrorIgnored(ignoreErrors, originalError !== null && originalError !== void 0 ? originalError : error)) return;
    try {
      var _stackFrames, _payload$fatal;
      if (!getInternalMetas(metas).shouldCapture()) return;
      const ctx2 = stringifyObjectValues(_objectSpread2(_objectSpread2({}, parseCause(originalError !== null && originalError !== void 0 ? originalError : error)), context !== null && context !== void 0 ? context : {}));
      const payload = _objectSpread2(_objectSpread2(_objectSpread2(_objectSpread2({
        type: type || error.name || "Error",
        value: error.message,
        timestamp: timestampOverwriteMs ? timestampToIsoString(timestampOverwriteMs) : getCurrentTimestamp(),
        trace: spanContext ? {
          trace_id: spanContext.traceId,
          span_id: spanContext.spanId
        } : tracesApi.getTraceContext()
      }, isEmpty(ctx2) ? {} : { context: ctx2 }), preserveOriginalError ? { originalError } : {}), fingerprint ? { fingerprint } : {}), fatal !== void 0 ? { fatal } : {});
      stackFrames = (_stackFrames = stackFrames) !== null && _stackFrames !== void 0 ? _stackFrames : error.stack ? stacktraceParser === null || stacktraceParser === void 0 ? void 0 : stacktraceParser(error).frames : void 0;
      if (stackFrames === null || stackFrames === void 0 ? void 0 : stackFrames.length) payload.stacktrace = { frames: stackFrames };
      const testingPayload = {
        type: payload.type,
        value: payload.value,
        stacktrace: payload.stacktrace,
        context: payload.context,
        fingerprint: payload.fingerprint,
        fatal: (_payload$fatal = payload.fatal) !== null && _payload$fatal !== void 0 ? _payload$fatal : false
      };
      if (!skipDedupe && config.dedupe && !isNull(lastPayload) && deepEqual(testingPayload, lastPayload)) {
        internalLogger2.debug("Skipping error push because it is the same as the last one\n", payload);
        return;
      }
      const previousPayload = lastPayload;
      const meta = captureMetas(metas);
      if (lastPayload !== previousPayload && !skipDedupe && config.dedupe && deepEqual(testingPayload, lastPayload)) return;
      lastPayload = testingPayload;
      const item = {
        meta,
        payload,
        type: "exception"
      };
      internalLogger2.debug("Pushing exception\n", item);
      if (!addItemToUserActionBuffer(userActionsApi.getActiveUserAction(), item)) transports.execute(item);
    } catch (err) {
      internalLogger2.error("Error pushing event", err);
    }
  };
  changeStacktraceParser(config.parseStacktrace);
  return {
    changeStacktraceParser,
    getStacktraceParser,
    pushError
  };
}
function parseCause(error) {
  let cause = error.cause;
  if (isError(cause)) cause = error.cause.toString();
  else if (cause !== null && (isObject(error.cause) || isArray(error.cause))) cause = stringifyExternalJson(error.cause);
  else if (cause != null) cause = error.cause.toString();
  return cause == null ? {} : { cause };
}
function isErrorIgnored(ignoreErrors, error) {
  const { message, name, stack } = error;
  return shouldIgnoreEvent(ignoreErrors, message + " " + name + " " + stack);
}

// node_modules/@grafana/faro-core/dist/esm/utils/logLevels.js
var LogLevel = /* @__PURE__ */ (function(LogLevel2) {
  LogLevel2["TRACE"] = "trace";
  LogLevel2["DEBUG"] = "debug";
  LogLevel2["INFO"] = "info";
  LogLevel2["LOG"] = "log";
  LogLevel2["WARN"] = "warn";
  LogLevel2["ERROR"] = "error";
  return LogLevel2;
})({});
var allLogLevels = [
  "trace",
  "debug",
  "info",
  "log",
  "warn",
  "error"
];

// node_modules/@grafana/faro-core/dist/esm/api/logs/initialize.js
function initializeLogsAPI({ internalLogger: internalLogger2, config, metas, transports, tracesApi, userActionsApi }) {
  var _config$logArgsSerial;
  internalLogger2.debug("Initializing logs API");
  let lastPayload = null;
  const logArgsSerializer = (_config$logArgsSerial = config.logArgsSerializer) !== null && _config$logArgsSerial !== void 0 ? _config$logArgsSerial : defaultLogArgsSerializer;
  const pushLog = (args, { context, level, skipDedupe, spanContext, timestampOverwriteMs } = {}) => {
    try {
      if (!getInternalMetas(metas).shouldCapture()) return;
      const ctx2 = stringifyObjectValues(context);
      const payload = {
        message: logArgsSerializer(args),
        level: level !== null && level !== void 0 ? level : "log",
        context: isEmpty(ctx2) ? void 0 : ctx2,
        timestamp: timestampOverwriteMs ? timestampToIsoString(timestampOverwriteMs) : getCurrentTimestamp(),
        trace: spanContext ? {
          trace_id: spanContext.traceId,
          span_id: spanContext.spanId
        } : tracesApi.getTraceContext()
      };
      const testingPayload = {
        message: payload.message,
        level: payload.level,
        context: payload.context
      };
      if (!skipDedupe && config.dedupe && !isNull(lastPayload) && deepEqual(testingPayload, lastPayload)) {
        internalLogger2.debug("Skipping log push because it is the same as the last one\n", payload);
        return;
      }
      const previousPayload = lastPayload;
      const meta = captureMetas(metas);
      if (lastPayload !== previousPayload && !skipDedupe && config.dedupe && deepEqual(testingPayload, lastPayload)) return;
      lastPayload = testingPayload;
      const item = {
        type: "log",
        payload,
        meta
      };
      internalLogger2.debug("Pushing log\n", item);
      if (!addItemToUserActionBuffer(userActionsApi.getActiveUserAction(), item)) transports.execute(item);
    } catch (err) {
      internalLogger2.error("Error pushing log\n", err);
    }
  };
  return { pushLog };
}

// node_modules/@grafana/faro-core/dist/esm/api/measurements/initialize.js
function initializeMeasurementsAPI({ internalLogger: internalLogger2, config, metas, transports, tracesApi, userActionsApi }) {
  internalLogger2.debug("Initializing measurements API");
  let lastPayload = null;
  const pushMeasurement = (payload, { skipDedupe, context, spanContext, timestampOverwriteMs } = {}) => {
    try {
      if (!getInternalMetas(metas).shouldCapture()) return;
      const ctx2 = stringifyObjectValues(context);
      const measurement = _objectSpread2(_objectSpread2({}, payload), {}, {
        trace: spanContext ? {
          trace_id: spanContext.traceId,
          span_id: spanContext.spanId
        } : tracesApi.getTraceContext(),
        timestamp: timestampOverwriteMs ? timestampToIsoString(timestampOverwriteMs) : getCurrentTimestamp(),
        context: isEmpty(ctx2) ? void 0 : ctx2
      });
      const testingPayload = {
        type: measurement.type,
        values: measurement.values,
        context: measurement.context
      };
      if (!skipDedupe && config.dedupe && !isNull(lastPayload) && deepEqual(testingPayload, lastPayload)) {
        internalLogger2.debug("Skipping measurement push because it is the same as the last one\n", measurement);
        return;
      }
      const previousPayload = lastPayload;
      const meta = captureMetas(metas);
      if (lastPayload !== previousPayload && !skipDedupe && config.dedupe && deepEqual(testingPayload, lastPayload)) return;
      lastPayload = testingPayload;
      const item = {
        type: "measurement",
        payload: measurement,
        meta
      };
      internalLogger2.debug("Pushing measurement\n", item);
      if (!addItemToUserActionBuffer(userActionsApi.getActiveUserAction(), item)) transports.execute(item);
    } catch (err) {
      internalLogger2.error("Error pushing measurement\n", err);
    }
  };
  return { pushMeasurement };
}

// node_modules/@grafana/faro-core/dist/esm/api/meta/initialize.js
function initializeMetaAPI({ internalLogger: internalLogger2, metas }) {
  internalLogger2.debug("Initializing meta API");
  let metaSession = void 0;
  let metaUser = void 0;
  let metaView = void 0;
  let metaPage = void 0;
  const setUser = (user2) => {
    if (metaUser) metas.remove(metaUser);
    metaUser = { user: user2 };
    metas.add(metaUser);
  };
  const updateSession = (session, options) => {
    var _metaSession$session;
    const newOverrides = options === null || options === void 0 ? void 0 : options.overrides;
    const overrides = newOverrides ? { overrides: _objectSpread2(_objectSpread2({}, metaSession === null || metaSession === void 0 || (_metaSession$session = metaSession.session) === null || _metaSession$session === void 0 ? void 0 : _metaSession$session.overrides), newOverrides) } : {};
    if (metaSession) metas.remove(metaSession);
    metaSession = { session: _objectSpread2(_objectSpread2({}, isEmpty(session) ? void 0 : session), overrides) };
    metas.add(metaSession);
  };
  const setSession = (session, options) => {
    getInternalMetas(metas).notifySessionUpdate({
      type: "replace",
      session,
      overrides: options === null || options === void 0 ? void 0 : options.overrides
    });
    updateSession(session, options);
  };
  const getSession = () => metas.value.session;
  const setView = (view, options) => {
    var _metaView$view;
    if (options === null || options === void 0 ? void 0 : options.overrides) {
      getInternalMetas(metas).notifySessionUpdate({
        type: "overrides",
        overrides: options.overrides
      });
      updateSession(getSession(), { overrides: options.overrides });
    }
    if ((metaView === null || metaView === void 0 || (_metaView$view = metaView.view) === null || _metaView$view === void 0 ? void 0 : _metaView$view.name) === (view === null || view === void 0 ? void 0 : view.name)) return;
    const previousView = metaView;
    metaView = { view };
    metas.add(metaView);
    if (previousView) metas.remove(previousView);
  };
  const getView = () => metas.value.view;
  const setPage = (page) => {
    var _metaPage$page;
    const pageMeta = isString(page) ? _objectSpread2(_objectSpread2({}, (_metaPage$page = metaPage === null || metaPage === void 0 ? void 0 : metaPage.page) !== null && _metaPage$page !== void 0 ? _metaPage$page : getPage()), {}, { id: page }) : page;
    if (metaPage) metas.remove(metaPage);
    metaPage = { page: pageMeta };
    metas.add(metaPage);
  };
  const getPage = () => metas.value.page;
  return {
    setUser,
    resetUser: setUser,
    setSession,
    resetSession: setSession,
    getSession,
    setView,
    getView,
    setPage,
    getPage
  };
}

// node_modules/@grafana/faro-core/dist/esm/api/traces/initialize.js
function initializeTracesAPI(_unpatchedConsole, internalLogger2, _config, metas, transports) {
  internalLogger2.debug("Initializing traces API");
  let otel = void 0;
  const initOTEL = (trace, context) => {
    internalLogger2.debug("Initializing OpenTelemetry");
    otel = {
      trace,
      context
    };
  };
  const getTraceContext = () => {
    const ctx2 = otel === null || otel === void 0 ? void 0 : otel.trace.getSpanContext(otel.context.active());
    return !ctx2 ? void 0 : {
      trace_id: ctx2.traceId,
      span_id: ctx2.spanId
    };
  };
  const pushTraces = (payload) => {
    try {
      if (!getInternalMetas(metas).shouldCapture()) return;
      const item = {
        type: "trace",
        payload,
        meta: captureMetas(metas)
      };
      internalLogger2.debug("Pushing trace\n", item);
      transports.execute(item);
    } catch (err) {
      internalLogger2.error("Error pushing trace\n", err);
    }
  };
  const getOTEL = () => otel;
  const isOTELInitialized = () => !!otel;
  return {
    getOTEL,
    getTraceContext,
    initOTEL,
    isOTELInitialized,
    pushTraces
  };
}

// node_modules/@grafana/faro-core/dist/esm/api/initialize.js
function initializeAPI(unpatchedConsole2, internalLogger2, config, metas, transports) {
  internalLogger2.debug("Initializing API");
  let pushEventImpl = null;
  const pushEventWrapper = (name, attributes, domain, options) => {
    if (pushEventImpl) pushEventImpl(name, attributes, domain, options);
    else internalLogger2.warn("pushEventImpl is not initialized. Event dropped:", {
      name,
      attributes,
      domain,
      options
    });
  };
  const userActionsApi = initializeUserActionsAPI({
    transports,
    config,
    internalLogger: internalLogger2,
    pushEvent: pushEventWrapper
  });
  const tracesApi = initializeTracesAPI(unpatchedConsole2, internalLogger2, config, metas, transports);
  const props = {
    unpatchedConsole: unpatchedConsole2,
    internalLogger: internalLogger2,
    userActionsApi,
    config,
    metas,
    transports,
    tracesApi
  };
  const eventsApi = initializeEventsAPI(props);
  pushEventImpl = eventsApi.pushEvent;
  return _objectSpread2(_objectSpread2(_objectSpread2(_objectSpread2(_objectSpread2(_objectSpread2(_objectSpread2({}, tracesApi), initializeExceptionsAPI(props)), initializeMetaAPI(props)), initializeLogsAPI(props)), initializeMeasurementsAPI(props)), eventsApi), userActionsApi);
}

// node_modules/@grafana/faro-core/dist/esm/instrumentations/initialize.js
function initializeInstrumentations(unpatchedConsole2, internalLogger2, config, metas, transports, api) {
  internalLogger2.debug("Initializing instrumentations");
  const instrumentations = [];
  const add = (...newInstrumentations) => {
    internalLogger2.debug("Adding instrumentations");
    newInstrumentations.forEach((newInstrumentation) => {
      internalLogger2.debug(`Adding "${newInstrumentation.name}" instrumentation`);
      if (instrumentations.some((existingInstrumentation) => existingInstrumentation.name === newInstrumentation.name)) {
        internalLogger2.warn(`Instrumentation ${newInstrumentation.name} is already added`);
        return;
      }
      newInstrumentation.unpatchedConsole = unpatchedConsole2;
      newInstrumentation.internalLogger = internalLogger2;
      newInstrumentation.config = config;
      newInstrumentation.metas = metas;
      newInstrumentation.transports = transports;
      newInstrumentation.api = api;
      instrumentations.push(newInstrumentation);
      newInstrumentation.initialize();
    });
  };
  const remove = (...instrumentationsToRemove) => {
    internalLogger2.debug("Removing instrumentations");
    instrumentationsToRemove.forEach((instrumentationToRemove) => {
      var _destroy, _ref;
      internalLogger2.debug(`Removing "${instrumentationToRemove.name}" instrumentation`);
      const existingInstrumentationIndex = instrumentations.findIndex((existingInstrumentation) => existingInstrumentation.name === instrumentationToRemove.name);
      if (existingInstrumentationIndex === -1) {
        internalLogger2.warn(`Instrumentation "${instrumentationToRemove.name}" is not added`);
        return;
      }
      (_destroy = (_ref = instrumentations[existingInstrumentationIndex]).destroy) === null || _destroy === void 0 || _destroy.call(_ref);
      instrumentations.splice(existingInstrumentationIndex, 1);
    });
  };
  return {
    add,
    get instrumentations() {
      return [...instrumentations];
    },
    remove
  };
}

// node_modules/@grafana/faro-core/dist/esm/instrumentations/registerInitial.js
function registerInitialInstrumentations(faro3) {
  faro3.instrumentations.add(...faro3.config.instrumentations);
}

// node_modules/@grafana/faro-core/dist/esm/internalLogger/createInternalLogger.js
function createInternalLogger(unpatchedConsole2 = defaultUnpatchedConsole, internalLoggerLevel = 1) {
  const internalLogger2 = defaultInternalLogger;
  if (internalLoggerLevel > 0) {
    internalLogger2.error = internalLoggerLevel >= 1 ? function(...args) {
      unpatchedConsole2.error(`${internalLogger2.prefix}
`, ...args);
    } : noop;
    internalLogger2.warn = internalLoggerLevel >= 2 ? function(...args) {
      unpatchedConsole2.warn(`${internalLogger2.prefix}
`, ...args);
    } : noop;
    internalLogger2.info = internalLoggerLevel >= 3 ? function(...args) {
      unpatchedConsole2.info(`${internalLogger2.prefix}
`, ...args);
    } : noop;
    internalLogger2.debug = internalLoggerLevel >= 4 ? function(...args) {
      unpatchedConsole2.debug(`${internalLogger2.prefix}
`, ...args);
    } : noop;
  }
  return internalLogger2;
}

// node_modules/@grafana/faro-core/dist/esm/internalLogger/initialize.js
var internalLogger = defaultInternalLogger;
function initializeInternalLogger(unpatchedConsole2, config) {
  internalLogger = createInternalLogger(unpatchedConsole2, config.internalLoggerLevel);
  return internalLogger;
}

// node_modules/@grafana/faro-core/dist/esm/metas/initialize.js
function initializeMetas(_unpatchedConsole, internalLogger2, _config) {
  let items = [];
  let listeners2 = [];
  let captureListeners = [];
  let pendingCaptureListeners;
  let nextCaptureListener = 0;
  let captureListenerCount = 0;
  const getValue = () => items.reduce((acc, item) => Object.assign(acc, isFunction(item) ? item() : item), {});
  const notifyListeners = () => {
    if (listeners2.length) {
      const value = getValue();
      listeners2.forEach((listener) => listener(value));
    }
  };
  const add = (...newItems) => {
    internalLogger2.debug("Adding metas\n", newItems);
    items.push(...newItems);
    notifyListeners();
  };
  const remove = (...itemsToRemove) => {
    internalLogger2.debug("Removing metas\n", itemsToRemove);
    items = items.filter((currentItem) => !itemsToRemove.includes(currentItem));
    notifyListeners();
  };
  const addListener = (listener) => {
    internalLogger2.debug("Adding metas listener\n", listener);
    listeners2.push(listener);
  };
  const removeListener = (listener) => {
    internalLogger2.debug("Removing metas listener\n", listener);
    listeners2 = listeners2.filter((currentListener) => currentListener !== listener);
  };
  const capture = (callback) => {
    var _pendingCaptureListen;
    const nested = pendingCaptureListeners !== void 0;
    const cycleListeners = (_pendingCaptureListen = pendingCaptureListeners) !== null && _pendingCaptureListen !== void 0 ? _pendingCaptureListen : captureListeners;
    if (!nested) {
      pendingCaptureListeners = cycleListeners;
      nextCaptureListener = 0;
      captureListenerCount = cycleListeners.length;
    }
    try {
      while (nextCaptureListener < captureListenerCount) {
        const listener = cycleListeners[nextCaptureListener++];
        listener === null || listener === void 0 || listener();
      }
      const value = markMetaCaptured(getValue());
      callback === null || callback === void 0 || callback();
      return value;
    } finally {
      if (!nested) pendingCaptureListeners = void 0;
    }
  };
  return {
    add,
    remove,
    addListener,
    removeListener,
    capture,
    addCaptureListener: (listener) => {
      captureListeners.push(listener);
    },
    removeCaptureListener: (listener) => {
      captureListeners = captureListeners.filter((current) => current !== listener);
    },
    get value() {
      return getValue();
    }
  };
}

// node_modules/@grafana/faro-core/dist/esm/utils/sourceMaps.js
function getBundleId(appName) {
  const key = `__faroBundleId_${appName}`;
  const fromGlobal = globalObject === null || globalObject === void 0 ? void 0 : globalObject[key];
  if (typeof fromGlobal === "string" && fromGlobal !== "") return fromGlobal;
  const fromWindow = typeof window !== "undefined" ? window[key] : void 0;
  if (typeof fromWindow === "string" && fromWindow !== "") return fromWindow;
}
function getGitHash(appName) {
  return globalObject === null || globalObject === void 0 ? void 0 : globalObject[`__faroGitHash_${appName}`];
}

// node_modules/@grafana/faro-core/dist/esm/version.js
var VERSION = "2.16.0";

// node_modules/@grafana/faro-core/dist/esm/metas/registerInitial.js
function registerInitialMetas(faro3) {
  var _faro$config$sessionT, _faro$config$metas;
  const appName = faro3.config.app.name;
  const gitHash = appName ? getGitHash(appName) : void 0;
  const initial = {
    sdk: {
      version: VERSION,
      name: "faro"
    },
    app: _objectSpread2({ bundleId: appName && getBundleId(appName) }, gitHash !== void 0 ? { gitHash } : {})
  };
  const session = (_faro$config$sessionT = faro3.config.sessionTracking) === null || _faro$config$sessionT === void 0 ? void 0 : _faro$config$sessionT.session;
  if (session) faro3.api.setSession(session);
  if (faro3.config.app) initial.app = _objectSpread2(_objectSpread2({}, faro3.config.app), initial.app);
  if (faro3.config.user) initial.user = faro3.config.user;
  if (faro3.config.view) initial.view = faro3.config.view;
  faro3.metas.add(initial, ...(_faro$config$metas = faro3.config.metas) !== null && _faro$config$metas !== void 0 ? _faro$config$metas : []);
}

// node_modules/@grafana/faro-core/dist/esm/sdk/const.js
var internalGlobalObjectKey = "_faroInternal";

// node_modules/@grafana/faro-core/dist/esm/sdk/internalFaroGlobalObject.js
function setInternalFaroOnGlobalObject(faro3) {
  if (!faro3.config.isolate) {
    faro3.internalLogger.debug("Registering internal Faro instance on global object");
    Object.defineProperty(globalObject, internalGlobalObjectKey, {
      configurable: false,
      enumerable: false,
      writable: false,
      value: faro3
    });
  } else faro3.internalLogger.debug("Skipping registering internal Faro instance on global object");
}
function isInternalFaroOnGlobalObject() {
  return internalGlobalObjectKey in globalObject;
}

// node_modules/@grafana/faro-core/dist/esm/api/noop.js
function getNoopAPI() {
  return {
    pushLog: () => {
    },
    pushError: () => {
    },
    changeStacktraceParser: () => {
    },
    getStacktraceParser: () => void 0,
    pushMeasurement: () => {
    },
    pushTraces: () => {
    },
    getOTEL: () => void 0,
    getTraceContext: () => void 0,
    initOTEL: () => {
    },
    isOTELInitialized: () => false,
    setUser: () => {
    },
    resetUser: () => {
    },
    setSession: () => {
    },
    resetSession: () => {
    },
    getSession: () => void 0,
    setView: () => {
    },
    getView: () => void 0,
    setPage: () => {
    },
    getPage: () => void 0,
    pushEvent: () => {
    },
    startUserAction: () => void 0,
    getActiveUserAction: () => void 0
  };
}

// node_modules/@grafana/faro-core/dist/esm/sdk/faroGlobalObject.js
function setFaroOnGlobalObject(faro3) {
  if (!faro3.config.preventGlobalExposure) {
    faro3.internalLogger.debug(`Registering public faro reference in the global scope using "${faro3.config.globalObjectKey}" key`);
    if (faro3.config.globalObjectKey in globalObject) {
      faro3.internalLogger.warn(`Skipping global registration due to key "${faro3.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
      return;
    }
    Object.defineProperty(globalObject, faro3.config.globalObjectKey, {
      configurable: false,
      writable: false,
      value: faro3
    });
  } else faro3.internalLogger.debug("Skipping registering public Faro instance in the global scope");
}

// node_modules/@grafana/faro-core/dist/esm/sdk/registerFaro.js
var faro = { api: getNoopAPI() };
var hasNonIsolatedInstance = false;
function registerFaro(unpatchedConsole2, internalLogger2, config, metas, transports, api, instrumentations) {
  internalLogger2.debug("Initializing Faro");
  const instance = {
    api,
    config,
    instrumentations,
    internalLogger: internalLogger2,
    metas,
    pause: transports.pause,
    transports,
    unpatchedConsole: unpatchedConsole2,
    unpause: transports.unpause
  };
  if (!config.isolate) hasNonIsolatedInstance = true;
  if (!config.isolate || !hasNonIsolatedInstance) faro = instance;
  setInternalFaroOnGlobalObject(instance);
  setFaroOnGlobalObject(instance);
  return instance;
}

// node_modules/@grafana/faro-core/dist/esm/transports/batchExecutor.js
var DEFAULT_SEND_TIMEOUT_MS = 250;
var DEFAULT_BATCH_ITEM_LIMIT = 50;
var BatchExecutor = class {
  constructor(sendFn, options) {
    var _options$itemLimit, _options$sendTimeout;
    this.signalBuffer = [];
    this.itemLimit = (_options$itemLimit = options === null || options === void 0 ? void 0 : options.itemLimit) !== null && _options$itemLimit !== void 0 ? _options$itemLimit : DEFAULT_BATCH_ITEM_LIMIT;
    this.sendTimeout = (_options$sendTimeout = options === null || options === void 0 ? void 0 : options.sendTimeout) !== null && _options$sendTimeout !== void 0 ? _options$sendTimeout : DEFAULT_SEND_TIMEOUT_MS;
    this.paused = (options === null || options === void 0 ? void 0 : options.paused) || false;
    this.sendFn = sendFn;
    if (!this.paused) this.start();
    if (typeof document !== "undefined") {
      var _document$defaultView;
      const flushWhenHidden = () => {
        if (document.visibilityState === "hidden") this.flush();
      };
      document.addEventListener("visibilitychange", flushWhenHidden);
      (_document$defaultView = document.defaultView) === null || _document$defaultView === void 0 || _document$defaultView.addEventListener("visibilitychange", flushWhenHidden);
    }
  }
  addItem(item) {
    if (this.paused) return;
    this.signalBuffer.push(item);
    if (this.signalBuffer.length >= this.itemLimit) this.flush();
  }
  start() {
    this.paused = false;
    if (this.sendTimeout > 0) this.flushInterval = setInterval(() => this.flush(), this.sendTimeout);
  }
  pause() {
    this.paused = true;
    clearInterval(this.flushInterval);
  }
  groupItems(items) {
    const itemMap = /* @__PURE__ */ new Map();
    items.forEach((item) => {
      const metaKey = JSON.stringify(item.meta);
      let currentItems = itemMap.get(metaKey);
      if (currentItems === void 0) currentItems = [item];
      else currentItems = [...currentItems, item];
      itemMap.set(metaKey, currentItems);
    });
    return Array.from(itemMap.values());
  }
  flush() {
    if (this.paused || this.signalBuffer.length === 0) return;
    const snapshot = this.signalBuffer;
    this.signalBuffer = [];
    try {
      this.groupItems(snapshot).forEach(this.sendFn);
    } catch (error) {
      this.signalBuffer = [...snapshot, ...this.signalBuffer];
      this.trimBufferToLimit();
      throw error;
    }
  }
  trimBufferToLimit() {
    if (this.signalBuffer.length > this.itemLimit) this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit);
  }
};

// node_modules/@grafana/faro-core/dist/esm/transports/initialize.js
function initializeTransports(unpatchedConsole2, internalLogger2, config, metas) {
  var _config$batching3;
  internalLogger2.debug("Initializing transports");
  const transports = [];
  const changeListeners = /* @__PURE__ */ new Set();
  const onChange = (listener) => {
    changeListeners.add(listener);
    return () => {
      changeListeners.delete(listener);
    };
  };
  const notifyChange = () => {
    for (const listener of changeListeners) try {
      listener();
    } catch (error) {
      internalLogger2.error("Transport change listener failed", error);
    }
  };
  let beforeSendHooks = [];
  const add = (...newTransports) => {
    internalLogger2.debug("Adding transports");
    let changed = false;
    newTransports.forEach((newTransport) => {
      internalLogger2.debug(`Adding "${newTransport.name}" transport`);
      if (transports.some((existingTransport) => existingTransport === newTransport)) {
        internalLogger2.warn(`Transport ${newTransport.name} is already added`);
        return;
      }
      newTransport.unpatchedConsole = unpatchedConsole2;
      newTransport.internalLogger = internalLogger2;
      newTransport.config = config;
      newTransport.metas = metas;
      transports.push(newTransport);
      changed = true;
    });
    if (changed) notifyChange();
  };
  const addBeforeSendHooks = (...newBeforeSendHooks) => {
    internalLogger2.debug("Adding beforeSendHooks\n", beforeSendHooks);
    newBeforeSendHooks.forEach((beforeSendHook) => {
      if (beforeSendHook) beforeSendHooks.push(beforeSendHook);
    });
  };
  const applyBeforeSendHooks = (items) => {
    let filteredItems = items;
    for (const hook of beforeSendHooks) {
      const modified = filteredItems.map(hook).filter(Boolean);
      if (modified.length === 0) return [];
      filteredItems = sanitizeItems(modified, config);
    }
    return filteredItems;
  };
  const batchedSend = (items) => {
    const filteredItems = applyBeforeSendHooks(items);
    if (filteredItems.length === 0) return;
    for (const transport of transports) {
      internalLogger2.debug(`Transporting item using ${transport.name}
`, filteredItems);
      if (transport.isBatched()) transport.send(filteredItems);
    }
  };
  const instantSend = (item) => {
    var _config$batching;
    if (((_config$batching = config.batching) === null || _config$batching === void 0 ? void 0 : _config$batching.enabled) && transports.every((transport) => transport.isBatched())) return;
    const [filteredItem] = applyBeforeSendHooks([item]);
    if (filteredItem === void 0) return;
    for (const transport of transports) {
      var _config$batching2;
      internalLogger2.debug(`Transporting item using ${transport.name}
`, filteredItem);
      if (!transport.isBatched()) transport.send(filteredItem);
      else if (!((_config$batching2 = config.batching) === null || _config$batching2 === void 0 ? void 0 : _config$batching2.enabled)) transport.send([filteredItem]);
    }
  };
  let batchExecutor;
  if ((_config$batching3 = config.batching) === null || _config$batching3 === void 0 ? void 0 : _config$batching3.enabled) batchExecutor = new BatchExecutor(batchedSend, {
    sendTimeout: config.batching.sendTimeout,
    itemLimit: config.batching.itemLimit,
    paused: config.paused
  });
  const execute = (item) => {
    var _config$batching4;
    if (config.paused || !getInternalMetas(metas).shouldCapture()) return;
    if (!isMetaCaptured(item.meta)) {
      var _metas$value$session, _itemMeta$session, _meta$session;
      const previousSessionId = (_metas$value$session = metas.value.session) === null || _metas$value$session === void 0 ? void 0 : _metas$value$session.id;
      const meta = captureMetas(metas);
      if (config.paused) return;
      const itemMeta = _objectSpread2({}, item.meta);
      if (((_itemMeta$session = itemMeta.session) === null || _itemMeta$session === void 0 ? void 0 : _itemMeta$session.id) === previousSessionId && ((_meta$session = meta.session) === null || _meta$session === void 0 ? void 0 : _meta$session.id) !== previousSessionId) {
        if (meta.session === void 0) delete itemMeta.session;
        else itemMeta.session = meta.session;
      }
      item = _objectSpread2(_objectSpread2({}, item), {}, { meta: markMetaCaptured(itemMeta) });
    }
    if ((_config$batching4 = config.batching) === null || _config$batching4 === void 0 ? void 0 : _config$batching4.enabled) batchExecutor === null || batchExecutor === void 0 || batchExecutor.addItem(item);
    instantSend(item);
  };
  const getBeforeSendHooks = () => [...beforeSendHooks];
  const isPaused = () => config.paused;
  const pause = () => {
    internalLogger2.debug("Pausing transports");
    batchExecutor === null || batchExecutor === void 0 || batchExecutor.pause();
    config.paused = true;
  };
  const remove = (...transportsToRemove) => {
    internalLogger2.debug("Removing transports");
    let changed = false;
    transportsToRemove.forEach((transportToRemove) => {
      internalLogger2.debug(`Removing "${transportToRemove.name}" transport`);
      const existingTransportIndex = transports.indexOf(transportToRemove);
      if (existingTransportIndex === -1) {
        internalLogger2.warn(`Transport "${transportToRemove.name}" is not added`);
        return;
      }
      transports.splice(existingTransportIndex, 1);
      changed = true;
    });
    if (changed) notifyChange();
  };
  const removeBeforeSendHooks = (...beforeSendHooksToRemove) => {
    internalLogger2.debug("Removing beforeSendHooks");
    beforeSendHooks = beforeSendHooks.filter((beforeSendHook) => !beforeSendHooksToRemove.includes(beforeSendHook));
  };
  const unpause = () => {
    internalLogger2.debug("Unpausing transports");
    batchExecutor === null || batchExecutor === void 0 || batchExecutor.start();
    config.paused = false;
  };
  return {
    onChange,
    add,
    addBeforeSendHooks,
    getBeforeSendHooks,
    execute,
    isPaused,
    pause,
    remove,
    removeBeforeSendHooks,
    get transports() {
      return [...transports];
    },
    unpause
  };
}
function sanitizeItems(filteredItems, config) {
  if (config.preserveOriginalError) {
    for (const item of filteredItems) if (item.type === "exception") delete item.payload.originalError;
  }
  return filteredItems;
}

// node_modules/@grafana/faro-core/dist/esm/transports/registerInitial.js
function registerInitialTransports(faro3) {
  faro3.transports.add(...faro3.config.transports);
  faro3.transports.addBeforeSendHooks(faro3.config.beforeSend);
}

// node_modules/@grafana/faro-core/dist/esm/unpatchedConsole/initialize.js
var unpatchedConsole = defaultUnpatchedConsole;
function initializeUnpatchedConsole(config) {
  var _config$unpatchedCons;
  unpatchedConsole = (_config$unpatchedCons = config.unpatchedConsole) !== null && _config$unpatchedCons !== void 0 ? _config$unpatchedCons : unpatchedConsole;
  return unpatchedConsole;
}

// node_modules/@grafana/faro-core/dist/esm/initialize.js
function initializeFaro(config) {
  const unpatchedConsole2 = initializeUnpatchedConsole(config);
  const internalLogger2 = initializeInternalLogger(unpatchedConsole2, config);
  if (isInternalFaroOnGlobalObject() && !config.isolate) {
    internalLogger2.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
    return;
  }
  internalLogger2.debug("Initializing");
  const metas = initializeMetas(unpatchedConsole2, internalLogger2, config);
  const transports = initializeTransports(unpatchedConsole2, internalLogger2, config, metas);
  const api = initializeAPI(unpatchedConsole2, internalLogger2, config, metas, transports);
  const instrumentations = initializeInstrumentations(unpatchedConsole2, internalLogger2, config, metas, transports, api);
  const faro3 = registerFaro(unpatchedConsole2, internalLogger2, config, metas, transports, api, instrumentations);
  registerInitialMetas(faro3);
  registerInitialTransports(faro3);
  registerInitialInstrumentations(faro3);
  return faro3;
}

// node_modules/@grafana/faro-core/dist/esm/config/const.js
var defaultGlobalObjectKey = "faro";
var defaultBatchingConfig = {
  enabled: true,
  sendTimeout: 250,
  itemLimit: 50
};

// node_modules/@grafana/faro-core/dist/esm/instrumentations/base.js
var BaseInstrumentation = class extends BaseExtension {
  constructor(..._args) {
    super(..._args);
    this.api = {};
    this.transports = {};
  }
};

// node_modules/@grafana/faro-core/dist/esm/semantic.js
var EVENT_VIEW_CHANGED = "view_changed";
var EVENT_SESSION_START = "session_start";
var EVENT_SESSION_RESUME = "session_resume";
var EVENT_SESSION_EXTEND = "session_extend";
var EVENT_OVERRIDES_SERVICE_NAME = "service_name_override";

// node_modules/@grafana/faro-core/dist/esm/transports/base.js
var BaseTransport = class extends BaseExtension {
  isBatched() {
    return false;
  }
  getIgnoreUrls() {
    return [];
  }
};

// node_modules/@grafana/faro-core/dist/esm/transports/utils.js
function mergeResourceSpans(traces, resourceSpans) {
  var _traces$resourceSpans, _resourceSpans$;
  if (resourceSpans === void 0) return traces;
  if (traces === void 0) return { resourceSpans };
  const currentResource = (_traces$resourceSpans = traces.resourceSpans) === null || _traces$resourceSpans === void 0 ? void 0 : _traces$resourceSpans[0];
  if (currentResource === void 0) return traces;
  const currentSpans = (currentResource === null || currentResource === void 0 ? void 0 : currentResource.scopeSpans) || [];
  const newSpans = (resourceSpans === null || resourceSpans === void 0 || (_resourceSpans$ = resourceSpans[0]) === null || _resourceSpans$ === void 0 ? void 0 : _resourceSpans$.scopeSpans) || [];
  return _objectSpread2(_objectSpread2({}, traces), {}, { resourceSpans: [_objectSpread2(_objectSpread2({}, currentResource), {}, { scopeSpans: [...currentSpans, ...newSpans] })] });
}
function getTransportBody(item) {
  let body = { meta: {} };
  if (item[0] !== void 0) body.meta = item[0].meta;
  item.forEach((currentItem) => {
    switch (currentItem.type) {
      case "log":
      case "event":
      case "exception":
      case "measurement": {
        const bk = transportItemTypeToBodyKey[currentItem.type];
        const signals = body[bk];
        body = _objectSpread2(_objectSpread2({}, body), {}, { [bk]: signals === void 0 ? [currentItem.payload] : [...signals, currentItem.payload] });
        break;
      }
      case "trace":
        body = _objectSpread2(_objectSpread2({}, body), {}, { traces: mergeResourceSpans(body.traces, currentItem.payload.resourceSpans) });
    }
  });
  return body;
}

// node_modules/@grafana/faro-core/dist/esm/utils/sampling.js
function clampSamplingRate(samplingRate) {
  return Math.min(1, Math.max(0, samplingRate));
}

// node_modules/@grafana/faro-core/dist/esm/utils/promiseBuffer.js
function createPromiseBuffer(options) {
  const { size, concurrency } = options;
  const buffer = [];
  let inProgress = 0;
  const work = () => {
    if (inProgress < concurrency && buffer.length) {
      const { producer, resolve, reject } = buffer.shift();
      inProgress++;
      producer().then((result) => {
        inProgress--;
        work();
        resolve(result);
      }, (reason) => {
        inProgress--;
        work();
        reject(reason);
      });
    }
  };
  const add = (promiseProducer) => {
    if (buffer.length + inProgress >= size) throw new Error("Task buffer full");
    return new Promise((resolve, reject) => {
      buffer.push({
        producer: promiseProducer,
        resolve,
        reject
      });
      work();
    });
  };
  return { add };
}

// node_modules/@grafana/faro-core/dist/esm/consts.js
var unknownString = "unknown";

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/_internal/monitors/consoleMonitor.js
var consoleObservable;
var isInstrumented = false;
function monitorConsole(unpatchedConsole2) {
  if (!consoleObservable) consoleObservable = new Observable();
  if (!isInstrumented) {
    const originalConsole = unpatchedConsole2 !== null && unpatchedConsole2 !== void 0 ? unpatchedConsole2 : defaultUnpatchedConsole;
    allLogLevels.forEach((level) => {
      console[level] = (...args) => {
        var _originalConsole$leve;
        consoleObservable.notify({
          type: MESSAGE_TYPE_CONSOLE,
          level,
          args
        });
        (_originalConsole$leve = originalConsole[level]) === null || _originalConsole$leve === void 0 || _originalConsole$leve.apply(console, args);
      };
    });
    isInstrumented = true;
  }
  return consoleObservable;
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/errors/const.js
var primitiveUnhandledValue = "Non-Error promise rejection captured with value:";
var primitiveUnhandledType = "UnhandledRejection";
var domErrorType = "DOMError";
var domExceptionType = "DOMException";
var objectEventValue = "Non-Error exception captured with keys:";
var valueTypeRegex = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/errors/getValueAndTypeFromMessage.js
function getValueAndTypeFromMessage(message) {
  var _groups$, _groups$2;
  const groups = message.match(valueTypeRegex);
  const type = (_groups$ = groups === null || groups === void 0 ? void 0 : groups[1]) !== null && _groups$ !== void 0 ? _groups$ : defaultExceptionType;
  return [(_groups$2 = groups === null || groups === void 0 ? void 0 : groups[2]) !== null && _groups$2 !== void 0 ? _groups$2 : message, type];
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/errors/stackFrames/const.js
var webkitLineRegex = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i;
var webkitEvalRegex = /\((\S*)(?::(\d+))(?::(\d+))\)/;
var firefoxLineRegex = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i;
var firefoxEvalRegex = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i;
var safariExtensionString = "safari-extension";
var safariWebExtensionString = "safari-web-extension";
var reactMinifiedRegex = /Minified React error #\d+;/i;

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/errors/stackFrames/buildStackFrame.js
function buildStackFrame(filename, func, lineno, colno) {
  const stackFrame = {
    filename: filename || document.location.href,
    function: func || "?"
  };
  if (lineno !== void 0) stackFrame.lineno = lineno;
  if (colno !== void 0) stackFrame.colno = colno;
  return stackFrame;
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/errors/stackFrames/getDataFromSafariExtensions.js
function getDataFromSafariExtensions(func, filename) {
  const isSafariExtension = func === null || func === void 0 ? void 0 : func.includes(safariExtensionString);
  const isSafariWebExtension = !isSafariExtension && (func === null || func === void 0 ? void 0 : func.includes("safari-web-extension"));
  if (!isSafariExtension && !isSafariWebExtension) return [func, filename];
  return [(func === null || func === void 0 ? void 0 : func.includes("@")) ? func.split("@")[0] : func, isSafariExtension ? `${safariExtensionString}:${filename}` : `${safariWebExtensionString}:${filename}`];
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/errors/stackFrames/getStackFramesFromError.js
var MAX_STACK_LINE_LENGTH = 1024;
function getStackFramesFromError(error) {
  let lines = [];
  if (error.stacktrace) lines = error.stacktrace.split("\n").filter((_line, idx) => idx % 2 === 0);
  else if (error.stack) lines = error.stack.split("\n");
  const stackFrames = lines.reduce((acc, line2, idx) => {
    if (line2.length > MAX_STACK_LINE_LENGTH) return acc;
    let parts;
    let func;
    let filename;
    let lineno;
    let colno;
    if (parts = webkitLineRegex.exec(line2)) {
      func = parts[1];
      filename = parts[2];
      lineno = parts[3];
      colno = parts[4];
      if (filename === null || filename === void 0 ? void 0 : filename.startsWith("eval")) {
        const submatch = webkitEvalRegex.exec(filename);
        if (submatch) {
          filename = submatch[1];
          lineno = submatch[2];
          colno = submatch[3];
        }
      }
      filename = (filename === null || filename === void 0 ? void 0 : filename.startsWith("address at ")) ? filename.substring(11) : filename;
      [func, filename] = getDataFromSafariExtensions(func, filename);
    } else if (parts = firefoxLineRegex.exec(line2)) {
      func = parts[1];
      filename = parts[3];
      lineno = parts[4];
      colno = parts[5];
      if (!!filename && filename.includes(" > eval")) {
        const submatch = firefoxEvalRegex.exec(filename);
        if (submatch) {
          func = func || "eval";
          filename = submatch[1];
          lineno = submatch[2];
        }
      } else if (idx === 0 && !colno && isNumber(error.columnNumber)) colno = String(error.columnNumber + 1);
      [func, filename] = getDataFromSafariExtensions(func, filename);
    }
    if (filename || func) acc.push(buildStackFrame(filename, func, lineno ? Number(lineno) : void 0, colno ? Number(colno) : void 0));
    return acc;
  }, []);
  if (reactMinifiedRegex.test(error.message)) return stackFrames.slice(1);
  return stackFrames;
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/errors/getErrorDetails.js
function getErrorDetails(evt) {
  let value;
  let type;
  let stackFrames = [];
  let isDomErrorRes;
  let isEventRes;
  if (isErrorEvent(evt) && evt.error) {
    value = evt.error.message;
    type = evt.error.name;
    stackFrames = getStackFramesFromError(evt.error);
  } else if ((isDomErrorRes = isDomError(evt)) || isDomException(evt)) {
    const { name, message } = evt;
    type = name !== null && name !== void 0 ? name : isDomErrorRes ? domErrorType : domExceptionType;
    value = message ? `${type}: ${message}` : type;
  } else if (isError(evt)) {
    type = evt.name;
    value = evt.message;
    stackFrames = getStackFramesFromError(evt);
  } else if (isObject(evt) || (isEventRes = isEvent(evt))) {
    type = isEventRes ? evt.constructor.name : void 0;
    value = `${objectEventValue} ${Object.keys(evt)}`;
  }
  return [
    value,
    type,
    stackFrames
  ];
}
function getDetailsFromErrorArgs(args) {
  const [evt, source, lineno, colno, error] = args;
  let value;
  let type;
  let stackFrames = [];
  const eventIsString = isString(evt);
  const initialStackFrame = buildStackFrame(source, "?", lineno, colno);
  if (error || !eventIsString) {
    [value, type, stackFrames] = getErrorDetails(error !== null && error !== void 0 ? error : evt);
    if (stackFrames.length === 0) stackFrames = [initialStackFrame];
  } else if (eventIsString) {
    [value, type] = getValueAndTypeFromMessage(evt);
    stackFrames = [initialStackFrame];
  }
  return {
    value,
    type,
    stackFrames
  };
}
function getDetailsFromConsoleErrorArgs(args, serializer) {
  if (isError(args[0])) return getDetailsFromErrorArgs(args);
  else return { value: serializer(args) };
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/console/instrumentation.js
var ConsoleInstrumentation = class ConsoleInstrumentation2 extends BaseInstrumentation {
  constructor(..._args) {
    super(..._args);
    this.name = "@grafana/faro-web-sdk:instrumentation-console";
    this.version = VERSION;
    this.errorSerializer = defaultLogArgsSerializer;
  }
  initialize() {
    var _instrumentationOptio, _instrumentationOptio2;
    const instrumentationOptions = this.config.consoleInstrumentation;
    const serializeErrors = (instrumentationOptions === null || instrumentationOptions === void 0 ? void 0 : instrumentationOptions.serializeErrors) || !!(instrumentationOptions === null || instrumentationOptions === void 0 ? void 0 : instrumentationOptions.errorSerializer);
    this.errorSerializer = serializeErrors ? (_instrumentationOptio = instrumentationOptions === null || instrumentationOptions === void 0 ? void 0 : instrumentationOptions.errorSerializer) !== null && _instrumentationOptio !== void 0 ? _instrumentationOptio : defaultErrorArgsSerializer : defaultLogArgsSerializer;
    const disabledLevels = (_instrumentationOptio2 = instrumentationOptions === null || instrumentationOptions === void 0 ? void 0 : instrumentationOptions.disabledLevels) !== null && _instrumentationOptio2 !== void 0 ? _instrumentationOptio2 : ConsoleInstrumentation2.defaultDisabledLevels;
    const consoleMonitor = monitorConsole(this.unpatchedConsole);
    this.subscription = consoleMonitor.subscribe(({ level, args }) => {
      if (disabledLevels.includes(level)) return;
      try {
        if (level === LogLevel.ERROR && !(instrumentationOptions === null || instrumentationOptions === void 0 ? void 0 : instrumentationOptions.consoleErrorAsLog)) {
          const { value, type, stackFrames } = getDetailsFromConsoleErrorArgs(args, this.errorSerializer);
          if (value && !type && !stackFrames) {
            this.api.pushError(new Error(ConsoleInstrumentation2.consoleErrorPrefix + value));
            return;
          }
          this.api.pushError(new Error(ConsoleInstrumentation2.consoleErrorPrefix + value), {
            type,
            stackFrames
          });
        } else if (level === LogLevel.ERROR && (instrumentationOptions === null || instrumentationOptions === void 0 ? void 0 : instrumentationOptions.consoleErrorAsLog)) {
          const { value, type, stackFrames } = getDetailsFromConsoleErrorArgs(args, this.errorSerializer);
          this.api.pushLog(value ? [ConsoleInstrumentation2.consoleErrorPrefix + value] : args, {
            level,
            context: {
              value: value !== null && value !== void 0 ? value : "",
              type: type !== null && type !== void 0 ? type : "",
              stackFrames: (stackFrames === null || stackFrames === void 0 ? void 0 : stackFrames.length) ? defaultErrorArgsSerializer(stackFrames) : ""
            }
          });
        } else this.api.pushLog(args, { level });
      } catch (err) {
        this.logError(err);
      }
    });
  }
  destroy() {
    var _this$subscription;
    (_this$subscription = this.subscription) === null || _this$subscription === void 0 || _this$subscription.unsubscribe();
    this.subscription = void 0;
  }
};
ConsoleInstrumentation.defaultDisabledLevels = [
  LogLevel.DEBUG,
  LogLevel.TRACE,
  LogLevel.LOG
];
ConsoleInstrumentation.consoleErrorPrefix = "console.error: ";

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/csp/instrumentation.js
var CSPInstrumentation = class extends BaseInstrumentation {
  constructor() {
    super();
    this.name = "@grafana/faro-web-sdk:instrumentation-csp";
    this.version = VERSION;
    this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this);
  }
  initialize() {
    document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler);
  }
  destroy() {
    document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler);
  }
  securitypolicyviolationHandler(ev) {
    const attributes = {
      blockedURI: ev.blockedURI,
      columnNumber: ev.columnNumber,
      disposition: ev.disposition,
      documentURI: ev.documentURI,
      effectiveDirective: ev.effectiveDirective,
      lineNumber: ev.lineNumber,
      originalPolicy: ev.originalPolicy,
      referrer: ev.referrer,
      sample: ev.sample,
      sourceFile: ev.sourceFile,
      statusCode: ev.statusCode,
      violatedDirective: ev.violatedDirective
    };
    this.api.pushEvent("securitypolicyviolation", stringifyObjectValues(attributes));
  }
};

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/errors/registerOnerror.js
function registerOnerror(api) {
  const oldOnerror = window.onerror;
  window.onerror = (...args) => {
    try {
      const { value, type, stackFrames } = getDetailsFromErrorArgs(args);
      const originalError = args[4];
      if (value) {
        const options = {
          type,
          stackFrames
        };
        if (originalError != null) options.originalError = originalError;
        api.pushError(new Error(value), options);
      }
    } finally {
      oldOnerror === null || oldOnerror === void 0 || oldOnerror.apply(window, args);
    }
  };
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/errors/registerOnunhandledrejection.js
var registeredHandlers = [];
function registerOnunhandledrejection(api) {
  const handler = (evt) => {
    var _evt$detail;
    let error = evt;
    if (error.reason) error = evt.reason;
    else if ((_evt$detail = evt.detail) === null || _evt$detail === void 0 ? void 0 : _evt$detail.reason) {
      var _evt$detail2;
      error = (_evt$detail2 = evt.detail) === null || _evt$detail2 === void 0 ? void 0 : _evt$detail2.reason;
    }
    let value;
    let type;
    let stackFrames = [];
    if (isPrimitive(error)) {
      value = `${primitiveUnhandledValue} ${String(error)}`;
      type = primitiveUnhandledType;
    } else [value, type, stackFrames] = getErrorDetails(error);
    if (value) api.pushError(new Error(value), {
      type,
      stackFrames
    });
  };
  window.addEventListener("unhandledrejection", handler);
  registeredHandlers.push(handler);
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/errors/instrumentation.js
var ErrorsInstrumentation = class extends BaseInstrumentation {
  constructor(..._args) {
    super(..._args);
    this.name = "@grafana/faro-web-sdk:instrumentation-errors";
    this.version = VERSION;
  }
  initialize() {
    this.logDebug("Initializing");
    registerOnerror(this.api);
    registerOnunhandledrejection(this.api);
  }
};

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/_internal/monitors/domMutationMonitor.js
var domMutationObservable;
var domMutationObserver;
function monitorDomMutations() {
  if (!domMutationObservable) domMutationObservable = new Observable();
  if (!domMutationObserver) {
    domMutationObserver = new MutationObserver((_mutationsList, _observer) => {
      domMutationObservable.notify({ type: MESSAGE_TYPE_DOM_MUTATION });
    });
    domMutationObserver.observe(document, {
      attributes: true,
      childList: true,
      subtree: true,
      characterData: true
    });
  }
  return domMutationObservable;
}

// node_modules/@grafana/faro-web-sdk/dist/esm/utils/url.js
function getIgnoreUrls() {
  return faro.transports.transports.flatMap((transport) => transport.getIgnoreUrls());
}
function isUrlIgnored(url = "") {
  return getIgnoreUrls().some((ignoredUrl) => url && url.match(ignoredUrl) != null);
}
function getUrlFromResource(resource) {
  if (isString(resource)) return resource;
  if (resource instanceof URL) return resource.href;
  if (!isEmpty(resource) && isFunction(resource === null || resource === void 0 ? void 0 : resource.toString)) return resource.toString();
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/_internal/monitors/httpRequestMonitor.js
var apiTypeFetch = "fetch";
var apiTypeXhr = "xhr";
var httpRequestObservable;
var isInstrumented2 = false;
var originalXhrOpen;
var originalFetchFn;
function monitorHttpRequests() {
  if (httpRequestObservable) return httpRequestObservable;
  httpRequestObservable = new Observable();
  function emitStartMessage(requestProps) {
    httpRequestObservable.notify({
      type: MESSAGE_TYPE_HTTP_REQUEST_START,
      request: requestProps
    });
  }
  function emitEndMessage(requestProps) {
    httpRequestObservable.notify({
      type: MESSAGE_TYPE_HTTP_REQUEST_END,
      request: requestProps
    });
  }
  if (!isInstrumented2) {
    monitorFetch({
      onRequestStart: emitStartMessage,
      onRequestEnd: emitEndMessage
    });
    monitorXhr({
      onRequestStart: emitStartMessage,
      onRequestEnd: emitEndMessage
    });
    isInstrumented2 = true;
  }
  return httpRequestObservable;
}
function monitorXhr({ onRequestStart, onRequestEnd }) {
  if (!originalXhrOpen) originalXhrOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function() {
    const url = arguments[1];
    const isIgnoredUrl = isUrlIgnored(url);
    const method = arguments[0];
    const requestId = genShortID();
    this.addEventListener("loadstart", function() {
      if (!isIgnoredUrl) onRequestStart({
        url,
        method,
        requestId,
        apiType: apiTypeXhr
      });
    });
    this.addEventListener("load", function() {
      if (!isIgnoredUrl) onRequestEnd({
        url,
        method,
        requestId,
        apiType: apiTypeXhr
      });
    });
    this.addEventListener("error", function() {
      if (!isIgnoredUrl) onRequestEnd({
        url,
        method,
        requestId,
        apiType: apiTypeXhr
      });
    });
    this.addEventListener("abort", function() {
      if (!isIgnoredUrl) onRequestEnd({
        url,
        method,
        requestId,
        apiType: apiTypeXhr
      });
    });
    originalXhrOpen.apply(this, arguments);
  };
}
function monitorFetch({ onRequestEnd, onRequestStart }) {
  if (!originalFetchFn) originalFetchFn = window.fetch;
  window.fetch = function() {
    var _getUrlFromResource, _arguments$;
    const url = (_getUrlFromResource = getUrlFromResource(arguments[0])) !== null && _getUrlFromResource !== void 0 ? _getUrlFromResource : "";
    const isIgnoredUrl = isUrlIgnored(url);
    const method = ((_arguments$ = arguments[1]) !== null && _arguments$ !== void 0 ? _arguments$ : {}).method;
    const requestId = genShortID();
    if (!isIgnoredUrl) onRequestStart({
      url,
      method,
      requestId,
      apiType: apiTypeFetch
    });
    return originalFetchFn.apply(this, arguments).then((response) => {
      if (!isIgnoredUrl) onRequestEnd({
        url,
        method,
        requestId,
        apiType: apiTypeFetch
      });
      return response;
    }).catch((error) => {
      if (!isIgnoredUrl) onRequestEnd({
        url,
        method,
        requestId,
        apiType: apiTypeFetch
      });
      throw error;
    });
  };
}

// node_modules/@grafana/faro-web-sdk/dist/esm/utils/webStorage.js
var webStorageType = {
  session: "sessionStorage",
  local: "localStorage"
};
function isWebStorageAvailable(type) {
  try {
    let storage;
    storage = window[type];
    const testItem = "__faro_storage_test__";
    storage.setItem(testItem, testItem);
    storage.removeItem(testItem);
    return true;
  } catch (error) {
    var _faro$internalLogger;
    (_faro$internalLogger = faro.internalLogger) === null || _faro$internalLogger === void 0 || _faro$internalLogger.info(`Web storage of type ${type} is not available. Reason: ${error}`);
    return false;
  }
}
function getItem(key, webStorageMechanism) {
  if (isWebStorageTypeAvailable(webStorageMechanism)) return window[webStorageMechanism].getItem(key);
  return null;
}
function setItem(key, value, webStorageMechanism) {
  if (isWebStorageTypeAvailable(webStorageMechanism)) try {
    window[webStorageMechanism].setItem(key, value);
  } catch (_error) {
  }
}
function removeItem(key, webStorageMechanism) {
  if (isWebStorageTypeAvailable(webStorageMechanism)) window[webStorageMechanism].removeItem(key);
}
var isLocalStorageAvailable = isWebStorageAvailable(webStorageType.local);
var isSessionStorageAvailable = isWebStorageAvailable(webStorageType.session);
function isWebStorageTypeAvailable(webStorageMechanism) {
  if (webStorageMechanism === webStorageType.local) return isLocalStorageAvailable;
  if (webStorageMechanism === webStorageType.session) return isSessionStorageAvailable;
  return false;
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/instrumentationConstants.js
var NAVIGATION_ID_STORAGE_KEY = "com.grafana.faro.lastNavigationId";

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/performance/performanceConstants.js
var NAVIGATION_ENTRY = "navigation";
var RESOURCE_ENTRY = "resource";

// node_modules/@grafana/faro-web-sdk/dist/esm/_virtual/_@oxc-project_runtime@0.156.0/helpers/esm/typeof.js
function _typeof2(o2) {
  "@babel/helpers - typeof";
  return _typeof2 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o3) {
    return typeof o3;
  } : function(o3) {
    return o3 && "function" == typeof Symbol && o3.constructor === Symbol && o3 !== Symbol.prototype ? "symbol" : typeof o3;
  }, _typeof2(o2);
}

// node_modules/@grafana/faro-web-sdk/dist/esm/_virtual/_@oxc-project_runtime@0.156.0/helpers/esm/toPrimitive.js
function toPrimitive2(t2, r2) {
  if ("object" != _typeof2(t2) || !t2) return t2;
  var e2 = t2[Symbol.toPrimitive];
  if (void 0 !== e2) {
    var i2 = e2.call(t2, r2 || "default");
    if ("object" != _typeof2(i2)) return i2;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r2 ? String : Number)(t2);
}

// node_modules/@grafana/faro-web-sdk/dist/esm/_virtual/_@oxc-project_runtime@0.156.0/helpers/esm/toPropertyKey.js
function toPropertyKey2(t2) {
  var i2 = toPrimitive2(t2, "string");
  return "symbol" == _typeof2(i2) ? i2 : i2 + "";
}

// node_modules/@grafana/faro-web-sdk/dist/esm/_virtual/_@oxc-project_runtime@0.156.0/helpers/esm/defineProperty.js
function _defineProperty2(e2, r2, t2) {
  return (r2 = toPropertyKey2(r2)) in e2 ? Object.defineProperty(e2, r2, {
    value: t2,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e2[r2] = t2, e2;
}

// node_modules/@grafana/faro-web-sdk/dist/esm/_virtual/_@oxc-project_runtime@0.156.0/helpers/esm/objectSpread2.js
function ownKeys2(e2, r2) {
  var t2 = Object.keys(e2);
  if (Object.getOwnPropertySymbols) {
    var o2 = Object.getOwnPropertySymbols(e2);
    r2 && (o2 = o2.filter(function(r3) {
      return Object.getOwnPropertyDescriptor(e2, r3).enumerable;
    })), t2.push.apply(t2, o2);
  }
  return t2;
}
function _objectSpread22(e2) {
  for (var r2 = 1; r2 < arguments.length; r2++) {
    var t2 = null != arguments[r2] ? arguments[r2] : {};
    r2 % 2 ? ownKeys2(Object(t2), true).forEach(function(r3) {
      _defineProperty2(e2, r3, t2[r3]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e2, Object.getOwnPropertyDescriptors(t2)) : ownKeys2(Object(t2)).forEach(function(r3) {
      Object.defineProperty(e2, r3, Object.getOwnPropertyDescriptor(t2, r3));
    });
  }
  return e2;
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/performance/performanceUtils.js
var w3cTraceparentFormat = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;
function getSpanContextFromServerTiming(serverTimings = []) {
  for (const serverEntry of serverTimings) if (serverEntry.name === "traceparent") {
    if (!w3cTraceparentFormat.test(serverEntry.description)) continue;
    const [, traceId, spanId] = serverEntry.description.split("-");
    if (traceId != null && spanId != null) return {
      traceId,
      spanId
    };
    break;
  }
}
function performanceEntryTimestampMs(startTimeMs, clock = {
  wallNow: Date.now(),
  monoNow: performance.now()
}) {
  const { wallNow, monoNow: monoNow2 } = clock;
  return Math.min(wallNow, wallNow - (monoNow2 - startTimeMs));
}
function performanceObserverSupported() {
  return "PerformanceObserver" in window;
}
function onDocumentReady(handleReady) {
  if (document.readyState === "complete") handleReady();
  else {
    const readyStateCompleteHandler = () => {
      if (document.readyState === "complete") {
        handleReady();
        document.removeEventListener("readystatechange", readyStateCompleteHandler);
      }
    };
    document.addEventListener("readystatechange", readyStateCompleteHandler);
  }
}
function includePerformanceEntry(performanceEntryJSON, allowProps = {}) {
  for (const [allowPropKey, allowPropValue] of Object.entries(allowProps)) {
    const perfEntryPropVal = performanceEntryJSON[allowPropKey];
    if (perfEntryPropVal == null) return false;
    if (isArray(allowPropValue)) return allowPropValue.includes(perfEntryPropVal);
    return perfEntryPropVal === allowPropValue;
  }
  return true;
}
function createFaroResourceTiming(resourceEntryRaw) {
  const { connectEnd, connectStart, decodedBodySize, domainLookupEnd, domainLookupStart, duration, encodedBodySize, fetchStart, initiatorType, name, nextHopProtocol, redirectEnd, redirectStart, renderBlockingStatus: rbs, requestStart, responseEnd, responseStart, responseStatus, secureConnectionStart, transferSize, workerStart } = resourceEntryRaw;
  return {
    name,
    httpHost: getHostFromUrl(name),
    duration: toFaroPerformanceTimingString(duration),
    tcpHandshakeTime: toFaroPerformanceTimingString(connectEnd - connectStart),
    dnsLookupTime: toFaroPerformanceTimingString(domainLookupEnd - domainLookupStart),
    tlsNegotiationTime: toFaroPerformanceTimingString(secureConnectionStart > 0 ? connectEnd - secureConnectionStart : 0),
    responseStatus: toFaroPerformanceTimingString(responseStatus),
    redirectTime: toFaroPerformanceTimingString(redirectEnd - redirectStart),
    requestTime: toFaroPerformanceTimingString(responseStart - requestStart),
    responseTime: toFaroPerformanceTimingString(responseEnd - responseStart),
    fetchTime: toFaroPerformanceTimingString(responseEnd - fetchStart),
    serviceWorkerTime: toFaroPerformanceTimingString(workerStart > 0 ? fetchStart - workerStart : 0),
    decodedBodySize: toFaroPerformanceTimingString(decodedBodySize),
    encodedBodySize: toFaroPerformanceTimingString(encodedBodySize),
    cacheHitStatus: getCacheType(),
    renderBlockingStatus: toFaroPerformanceTimingString(rbs),
    protocol: nextHopProtocol,
    initiatorType,
    visibilityState: document.visibilityState,
    ttfb: toFaroPerformanceTimingString(responseStart - requestStart),
    transferSize: toFaroPerformanceTimingString(transferSize)
  };
  function getCacheType() {
    let cacheType = "fullLoad";
    if (transferSize === 0) {
      if (decodedBodySize > 0) cacheType = "cache";
    } else if (responseStatus != null) {
      if (responseStatus === 304) cacheType = "conditionalFetch";
    } else if (encodedBodySize > 0 && transferSize < encodedBodySize) cacheType = "conditionalFetch";
    return cacheType;
  }
}
function createFaroNavigationTiming(navigationEntryRaw) {
  const { activationStart, domComplete, domContentLoadedEventEnd, domContentLoadedEventStart, domInteractive, fetchStart, loadEventEnd, loadEventStart, responseStart, type } = navigationEntryRaw;
  const parserStart = getDocumentParsingTime();
  return _objectSpread22(_objectSpread22({}, createFaroResourceTiming(navigationEntryRaw)), {}, {
    pageLoadTime: toFaroPerformanceTimingString(domComplete - fetchStart),
    documentParsingTime: toFaroPerformanceTimingString(parserStart ? domInteractive - parserStart : null),
    domProcessingTime: toFaroPerformanceTimingString(domComplete - domInteractive),
    domContentLoadHandlerTime: toFaroPerformanceTimingString(domContentLoadedEventEnd - domContentLoadedEventStart),
    onLoadTime: toFaroPerformanceTimingString(loadEventEnd - loadEventStart),
    ttfb: toFaroPerformanceTimingString(Math.max(responseStart - (activationStart !== null && activationStart !== void 0 ? activationStart : 0), 0)),
    type
  });
}
function getDocumentParsingTime() {
  var _performance$timing;
  if (((_performance$timing = performance.timing) === null || _performance$timing === void 0 ? void 0 : _performance$timing.domLoading) != null) return performance.timing.domLoading - performance.timeOrigin;
  return null;
}
function getHostFromUrl(url) {
  try {
    return new URL(url).host || unknownString;
  } catch (_unused) {
    return unknownString;
  }
}
function toFaroPerformanceTimingString(v2) {
  if (v2 == null) return unknownString;
  if (typeof v2 === "number") return Math.round(v2 > 0 ? v2 : 0).toString();
  return v2.toString();
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/performance/navigation.js
function getNavigationTimings(pushEvent) {
  let faroNavigationEntryResolve;
  const faroNavigationEntryPromise = new Promise((resolve) => {
    faroNavigationEntryResolve = resolve;
  });
  new PerformanceObserver((observedEntries) => {
    var _getItem;
    const [navigationEntryRaw] = observedEntries.getEntries();
    if (navigationEntryRaw == null || isUrlIgnored(navigationEntryRaw.name)) return;
    const navEntryJson = navigationEntryRaw.toJSON();
    let spanContext = getSpanContextFromServerTiming(navEntryJson === null || navEntryJson === void 0 ? void 0 : navEntryJson.serverTiming);
    const faroPreviousNavigationId = (_getItem = getItem("com.grafana.faro.lastNavigationId", webStorageType.session)) !== null && _getItem !== void 0 ? _getItem : unknownString;
    const faroNavigationEntry = _objectSpread22(_objectSpread22({}, createFaroNavigationTiming(navEntryJson)), {}, {
      faroNavigationId: genShortID(),
      faroPreviousNavigationId
    });
    setItem(NAVIGATION_ID_STORAGE_KEY, faroNavigationEntry.faroNavigationId, webStorageType.session);
    pushEvent("faro.performance.navigation", faroNavigationEntry, void 0, {
      spanContext,
      timestampOverwriteMs: performanceEntryTimestampMs(navEntryJson.startTime)
    });
    faroNavigationEntryResolve(faroNavigationEntry);
  }).observe({
    type: NAVIGATION_ENTRY,
    buffered: true
  });
  return faroNavigationEntryPromise;
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/performance/resource.js
var DEFAULT_TRACK_RESOURCES = { initiatorType: ["xmlhttprequest", "fetch"] };
function observeResourceTimings(faroNavigationId, pushEvent, observable, config) {
  const trackResources = config.trackResources;
  new PerformanceObserver((observedEntries) => {
    const entries = observedEntries.getEntries();
    const clock = {
      wallNow: Date.now(),
      monoNow: performance.now()
    };
    for (const resourceEntryRaw of entries) {
      if (isUrlIgnored(resourceEntryRaw.name)) continue;
      observable === null || observable === void 0 || observable.notify({ type: "resource" });
      const resourceEntryJson = resourceEntryRaw.toJSON();
      let spanContext = getSpanContextFromServerTiming(resourceEntryJson === null || resourceEntryJson === void 0 ? void 0 : resourceEntryJson.serverTiming);
      if (trackResources == null && includePerformanceEntry(resourceEntryJson, DEFAULT_TRACK_RESOURCES) || trackResources) pushEvent("faro.performance.resource", _objectSpread22(_objectSpread22({}, createFaroResourceTiming(resourceEntryJson)), {}, {
        faroNavigationId,
        faroResourceId: genShortID()
      }), void 0, {
        spanContext,
        timestampOverwriteMs: performanceEntryTimestampMs(resourceEntryJson.startTime, clock)
      });
    }
  }).observe({
    type: RESOURCE_ENTRY,
    buffered: true
  });
}

// node_modules/@grafana/faro-web-sdk/dist/esm/_virtual/_@oxc-project_runtime@0.156.0/helpers/esm/asyncToGenerator.js
function asyncGeneratorStep(n2, t2, e2, r2, o2, a2, c2) {
  try {
    var i2 = n2[a2](c2), u2 = i2.value;
  } catch (n3) {
    e2(n3);
    return;
  }
  i2.done ? t2(u2) : Promise.resolve(u2).then(r2, o2);
}
function _asyncToGenerator(n2) {
  return function() {
    var t2 = this, e2 = arguments;
    return new Promise(function(r2, o2) {
      var a2 = n2.apply(t2, e2);
      function _next(n3) {
        asyncGeneratorStep(a2, r2, o2, _next, _throw, "next", n3);
      }
      function _throw(n3) {
        asyncGeneratorStep(a2, r2, o2, _next, _throw, "throw", n3);
      }
      _next(void 0);
    });
  };
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/performance/instrumentation.js
var performanceEntriesSubscription = new Observable();
var PerformanceInstrumentation = class extends BaseInstrumentation {
  constructor(..._args) {
    super(..._args);
    this.name = "@grafana/faro-web-sdk:instrumentation-performance";
    this.version = VERSION;
  }
  initialize() {
    var _this = this;
    if (!performanceObserverSupported()) {
      this.logDebug("performance observer not supported. Disable performance instrumentation.");
      return;
    }
    let cancelled = false;
    const startObserving = () => {
      onDocumentReady(_asyncToGenerator(function* () {
        if (cancelled) return;
        const pushEvent = _this.api.pushEvent;
        const { faroNavigationId } = yield getNavigationTimings(pushEvent);
        if (!cancelled && faroNavigationId != null) observeResourceTimings(faroNavigationId, pushEvent, performanceEntriesSubscription, _this.config);
      }));
    };
    this.cancelInitialization = () => {
      cancelled = true;
      document.removeEventListener("prerenderingchange", startObserving);
    };
    if (document.prerendering) document.addEventListener("prerenderingchange", startObserving, { once: true });
    else startObserving();
  }
  destroy() {
    var _this$cancelInitializ;
    (_this$cancelInitializ = this.cancelInitialization) === null || _this$cancelInitializ === void 0 || _this$cancelInitializ.call(this);
    this.cancelInitialization = void 0;
  }
};

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/_internal/monitors/performanceEntriesMonitor.js
var performanceObservable;
var isSubscribed = false;
var subscription;
function monitorPerformanceEntries() {
  if (!performanceObservable) performanceObservable = new Observable();
  if (!isSubscribed) {
    subscription = performanceEntriesSubscription.subscribe((data) => {
      if (data.type === "resource") performanceObservable.notify({ type: MESSAGE_TYPE_RESOURCE_ENTRY });
    });
    isSubscribed = true;
  }
  return performanceObservable;
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/userActions/const.js
var userActionDataAttribute = "data-faro-user-action-name";
var userActionTimeoutDataAttribute = userActionDataAttribute.replace(/-name$/, "-timeout");
var maxInitialActivityTimeout = 1e3;

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/userActions/util.js
function normalizeDataAttributeName(dataAttributeName) {
  return `data-${(dataAttributeName.startsWith("data-") ? dataAttributeName.slice(5) : dataAttributeName).replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()}`;
}
function deriveUserActionTimeoutDataAttribute(dataAttributeName) {
  const normalizedName = normalizeDataAttributeName(dataAttributeName);
  return normalizedName.endsWith("-name") ? `${normalizedName.slice(0, -5)}-timeout` : `${normalizedName}-timeout`;
}
function normalizeInitialActivityTimeout(value, fallback = 100, warn = noop) {
  if (value === void 0) return fallback;
  let timeout = NaN;
  try {
    timeout = typeof value === "string" && value.trim() === "" ? NaN : Number(value);
  } catch (_unused) {
  }
  if (!Number.isFinite(timeout) || timeout <= 0) {
    warn(`initialActivityTimeout must be a finite number greater than zero; using ${fallback} ms`);
    return fallback;
  }
  if (timeout > 1e3) {
    warn(`initialActivityTimeout cannot exceed ${maxInitialActivityTimeout} ms; clamping to the maximum`);
    return maxInitialActivityTimeout;
  }
  return timeout;
}
function convertDataAttributeName(userActionDataAttribute2) {
  return normalizeDataAttributeName(userActionDataAttribute2).slice(5).replace(/-(.)/g, (_2, char) => char.toUpperCase());
}
function startTimeout(timeoutId, cb, delay) {
  if (timeoutId !== void 0) window.clearTimeout(timeoutId);
  return window.setTimeout(() => {
    cb();
  }, delay);
}
function isRequestStartMessage(msg) {
  return msg.type === MESSAGE_TYPE_HTTP_REQUEST_START;
}
function isRequestEndMessage(msg) {
  return msg.type === MESSAGE_TYPE_HTTP_REQUEST_END;
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/frustration/clickBurst.js
var defaultFrustrationThresholds = {
  burstMaxGapMs: 1e3,
  burstMaxRadiusPx: 100,
  rageClickThreshold: 3,
  responseWindowMs: 100
};
var RESPONSIVE_INPUT_TYPES = [
  "button",
  "checkbox",
  "radio",
  "range",
  "reset",
  "submit"
];
function resolveFrustrationThresholds(options = {}, warn) {
  const thresholds = _objectSpread22({}, defaultFrustrationThresholds);
  Object.keys(thresholds).forEach((key) => {
    const value = options[key];
    if (value === void 0) return;
    if (isValidThreshold(key, value)) thresholds[key] = value;
    else warn(`frustrationInstrumentation.${key} is invalid; using ${thresholds[key]}`);
  });
  return thresholds;
}
function isValidThreshold(key, value) {
  if (key === "rageClickThreshold") return Number.isInteger(value) && value >= 2;
  return Number.isFinite(value) && value > 0;
}
function belongsToBurst(last, next, thresholds) {
  const distance = Math.hypot(next.clientX - last.clientX, next.clientY - last.clientY);
  return last.target === next.target && distance <= thresholds.burstMaxRadiusPx && next.time - last.time <= thresholds.burstMaxGapMs;
}
function detectFrustrationSignals(burst, thresholds) {
  const first = burst[0];
  const last = burst[burst.length - 1];
  if (!first || !last) return [];
  if (isRageBurst(burst, thresholds)) return [{
    type: "rage_click",
    click: first,
    clickCount: burst.length,
    durationMs: last.time - first.time
  }];
  const selectsText = burst.some((click) => click.changedSelection);
  return burst.flatMap((click) => {
    const signals = [];
    if (click.threwError) signals.push({
      type: "error_click",
      click,
      clickCount: 1,
      durationMs: 0
    });
    if (!selectsText && isUnresponsive(click)) signals.push({
      type: "dead_click",
      click,
      clickCount: 1,
      durationMs: 0
    });
    return signals;
  });
}
function isRageBurst(burst, thresholds) {
  if (burst.some((click) => click.changedSelection || click.scrolled)) return false;
  return burst.some((click, index) => {
    const windowStart = burst[index - (thresholds.rageClickThreshold - 1)];
    return windowStart !== void 0 && click.time - windowStart.time <= thresholds.burstMaxGapMs;
  });
}
function isUnresponsive(click) {
  var _click$target$closest, _click$target$closest2;
  if (click.gotResponse) return false;
  return !reactsWithoutPageChange((_click$target$closest = (_click$target$closest2 = click.target.closest("label")) === null || _click$target$closest2 === void 0 ? void 0 : _click$target$closest2.control) !== null && _click$target$closest !== void 0 ? _click$target$closest : click.target);
}
function reactsWithoutPageChange(element) {
  if (element.closest("a[href], [contenteditable]")) return true;
  if (element instanceof HTMLInputElement) return !RESPONSIVE_INPUT_TYPES.includes(element.type);
  return element instanceof HTMLTextAreaElement || element instanceof HTMLSelectElement || element instanceof HTMLCanvasElement;
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/frustration/instrumentation.js
var listenerOptions = {
  capture: true,
  passive: true
};
var FrustrationInstrumentation = class extends BaseInstrumentation {
  constructor(..._args) {
    super(..._args);
    this.name = "@grafana/faro-web-sdk:instrumentation-frustration";
    this.version = VERSION;
    this.thresholds = defaultFrustrationThresholds;
    this.clicksAwaitingResponse = [];
    this.burst = [];
    this.flushTids = /* @__PURE__ */ new Set();
    this.onPointerDown = () => {
      this.pointerDown = {
        time: monoNow(),
        selection: getSelectionText()
      };
    };
    this.onClick = (event) => {
      var _this$pointerDown$tim, _this$pointerDown;
      const target = resolveClickTarget(event);
      if (!target) return;
      const now = monoNow();
      const start = (_this$pointerDown$tim = (_this$pointerDown = this.pointerDown) === null || _this$pointerDown === void 0 ? void 0 : _this$pointerDown.time) !== null && _this$pointerDown$tim !== void 0 ? _this$pointerDown$tim : now;
      const click = {
        target,
        clientX: event.clientX,
        clientY: event.clientY,
        time: now,
        timestamp: dateNow(),
        gotResponse: this.lastResponseTime !== void 0 && this.lastResponseTime >= start,
        threwError: false,
        changedSelection: this.pointerDown !== void 0 && getSelectionText() !== this.pointerDown.selection,
        scrolled: false
      };
      this.pointerDown = void 0;
      const previous = this.burst[this.burst.length - 1];
      if (previous && !belongsToBurst(previous, click, this.thresholds)) this.flushBurst(this.thresholds.responseWindowMs);
      else if (previous && this.lastScrollTime !== void 0 && this.lastScrollTime >= previous.time) click.scrolled = true;
      this.burst.push(click);
      this.pruneClicksAwaitingResponse(now);
      this.clicksAwaitingResponse.push(click);
      const { burstMaxGapMs, responseWindowMs } = this.thresholds;
      window.clearTimeout(this.burstTid);
      this.burstTid = window.setTimeout(() => this.flushBurst(Math.max(0, responseWindowMs - burstMaxGapMs)), burstMaxGapMs);
    };
    this.onPageResponse = () => {
      this.markResponse((click) => {
        click.gotResponse = true;
      });
    };
    this.onScroll = () => {
      this.lastScrollTime = monoNow();
      this.markResponse((click) => {
        click.gotResponse = true;
        click.scrolled = true;
      });
    };
    this.onError = (event) => {
      const error = event.error instanceof Error ? event.error : void 0;
      this.markError(error ? `${error.message} ${error.name} ${error.stack}` : event.message);
    };
    this.onUnhandledRejection = (event) => {
      const reason = event.reason;
      this.markError(reason instanceof Error ? `${reason.message} ${reason.name} ${reason.stack}` : String(reason));
    };
  }
  initialize() {
    this.thresholds = resolveFrustrationThresholds(this.config.frustrationInstrumentation, (message) => this.logWarn(message));
    this.responseSub = new Observable().merge(monitorDomMutations(), monitorHttpRequests(), monitorPerformanceEntries()).filter((msg) => !isRequestEndMessage(msg)).subscribe(this.onPageResponse);
    window.addEventListener("pointerdown", this.onPointerDown, listenerOptions);
    window.addEventListener("click", this.onClick, listenerOptions);
    window.addEventListener("input", this.onPageResponse, listenerOptions);
    window.addEventListener("scroll", this.onScroll, listenerOptions);
    window.addEventListener("error", this.onError);
    window.addEventListener("unhandledrejection", this.onUnhandledRejection);
  }
  destroy() {
    var _this$responseSub;
    (_this$responseSub = this.responseSub) === null || _this$responseSub === void 0 || _this$responseSub.unsubscribe();
    window.removeEventListener("pointerdown", this.onPointerDown, listenerOptions);
    window.removeEventListener("click", this.onClick, listenerOptions);
    window.removeEventListener("input", this.onPageResponse, listenerOptions);
    window.removeEventListener("scroll", this.onScroll, listenerOptions);
    window.removeEventListener("error", this.onError);
    window.removeEventListener("unhandledrejection", this.onUnhandledRejection);
    window.clearTimeout(this.burstTid);
    this.flushTids.forEach((tid) => window.clearTimeout(tid));
    this.flushTids.clear();
    this.burst = [];
    this.clicksAwaitingResponse = [];
    this.pointerDown = void 0;
  }
  markResponse(mark) {
    const now = monoNow();
    this.lastResponseTime = now;
    this.pruneClicksAwaitingResponse(now);
    this.clicksAwaitingResponse.forEach(mark);
  }
  pruneClicksAwaitingResponse(now) {
    const { responseWindowMs } = this.thresholds;
    this.clicksAwaitingResponse = this.clicksAwaitingResponse.filter((click) => now - click.time <= responseWindowMs);
  }
  markError(message) {
    var _this$config$ignoreEr;
    const click = this.burst[this.burst.length - 1];
    if (click && !shouldIgnoreEvent((_this$config$ignoreEr = this.config.ignoreErrors) !== null && _this$config$ignoreEr !== void 0 ? _this$config$ignoreEr : [], message)) click.threwError = true;
  }
  flushBurst(delay) {
    const clicks = this.burst;
    this.burst = [];
    window.clearTimeout(this.burstTid);
    const tid = window.setTimeout(() => {
      this.flushTids.delete(tid);
      detectFrustrationSignals(clicks, this.thresholds).forEach((signal) => this.report(signal));
    }, delay);
    this.flushTids.add(tid);
  }
  getUserActionName(element) {
    var _this$config$userActi, _this$config$userActi2, _element$closest;
    const attributeName = normalizeDataAttributeName((_this$config$userActi = (_this$config$userActi2 = this.config.userActionsInstrumentation) === null || _this$config$userActi2 === void 0 ? void 0 : _this$config$userActi2.dataAttributeName) !== null && _this$config$userActi !== void 0 ? _this$config$userActi : userActionDataAttribute);
    const userActionName = (_element$closest = element.closest(`[${attributeName}]`)) === null || _element$closest === void 0 ? void 0 : _element$closest.getAttribute(attributeName);
    return userActionName ? { userActionName } : {};
  }
  report({ type, click, clickCount, durationMs }) {
    this.api.pushEvent(`faro.frustration.${type}`, _objectSpread22(_objectSpread22({ target: click.target.tagName.toLowerCase() }, this.getUserActionName(click.target)), {}, {
      clickCount: String(clickCount),
      clientX: String(click.clientX),
      clientY: String(click.clientY)
    }, type === "rage_click" ? { durationMs: String(Math.round(durationMs)) } : {}), void 0, {
      timestampOverwriteMs: click.timestamp,
      skipDedupe: true
    });
  }
};
function resolveClickTarget(event) {
  var _event$composedPath$, _event$composedPath;
  const target = (_event$composedPath$ = (_event$composedPath = event.composedPath) === null || _event$composedPath === void 0 ? void 0 : _event$composedPath.call(event)[0]) !== null && _event$composedPath$ !== void 0 ? _event$composedPath$ : event.target;
  return target instanceof Element ? target : void 0;
}
function getSelectionText() {
  var _window$getSelection$, _window$getSelection, _window;
  return (_window$getSelection$ = (_window$getSelection = (_window = window).getSelection) === null || _window$getSelection === void 0 || (_window$getSelection = _window$getSelection.call(_window)) === null || _window$getSelection === void 0 ? void 0 : _window$getSelection.toString()) !== null && _window$getSelection$ !== void 0 ? _window$getSelection$ : "";
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/_internal/monitors/urlChangeMonitor.js
var MESSAGE_TYPE_URL_CHANGE = "url-change";
var urlChangeObservable;
var isInstrumented3 = false;
var lastHref;
var originalPushState;
var originalReplaceState;
var onPopStateHandler;
var onHashChangeHandler;
var onCurrentEntryChangeHandler;
function getNavigationTrigger(navigationType) {
  switch (navigationType) {
    case "push":
      return "pushState";
    case "replace":
      return "replaceState";
    case "traverse":
    case void 0:
      return "popstate";
    default:
      return;
  }
}
function monitorUrlChanges() {
  if (!urlChangeObservable) {
    urlChangeObservable = new Observable();
    lastHref = location.href;
  }
  function emit(trigger, toOverride) {
    const next = toOverride !== null && toOverride !== void 0 ? toOverride : location.href;
    if (next !== lastHref) {
      urlChangeObservable.notify({
        type: MESSAGE_TYPE_URL_CHANGE,
        from: lastHref,
        to: next,
        trigger
      });
      lastHref = next;
    }
  }
  if (!isInstrumented3) {
    const navigationApi = window.navigation;
    if (typeof (navigationApi === null || navigationApi === void 0 ? void 0 : navigationApi.addEventListener) === "function" && typeof (navigationApi === null || navigationApi === void 0 ? void 0 : navigationApi.removeEventListener) === "function" && navigationApi.currentEntry != null) {
      onCurrentEntryChangeHandler = (event) => {
        try {
          var _navigationApi$curren;
          const currentUrl = (_navigationApi$curren = navigationApi.currentEntry) === null || _navigationApi$curren === void 0 ? void 0 : _navigationApi$curren.url;
          const trigger = getNavigationTrigger(event === null || event === void 0 ? void 0 : event.navigationType);
          if (typeof currentUrl === "string" && trigger) emit(trigger, currentUrl);
        } catch (_err) {
        }
      };
      navigationApi.addEventListener("currententrychange", onCurrentEntryChangeHandler);
      isInstrumented3 = true;
    } else {
      if (!originalPushState) originalPushState = window.history.pushState;
      window.history.pushState = function(...args) {
        const result = originalPushState.apply(window.history, args);
        emit("pushState");
        return result;
      };
      if (!originalReplaceState) originalReplaceState = window.history.replaceState;
      window.history.replaceState = function(...args) {
        const result = originalReplaceState.apply(window.history, args);
        emit("replaceState");
        return result;
      };
      onPopStateHandler = () => emit("popstate");
      onHashChangeHandler = () => emit("hashchange");
      window.addEventListener("popstate", onPopStateHandler);
      window.addEventListener("hashchange", onHashChangeHandler);
      isInstrumented3 = true;
    }
  }
  return urlChangeObservable;
}
var MESSAGE_TYPE_NAVIGATION_TRANSITION_START = "navigation-transition-start";
var MESSAGE_TYPE_NAVIGATION_TRANSITION_END = "navigation-transition-end";
var navigationTransitionObservable;
var transitionNavigation;
var onNavigateHandler;
var trackedTransitions = /* @__PURE__ */ new WeakSet();
function monitorNavigationTransitions() {
  if (navigationTransitionObservable) return navigationTransitionObservable;
  const observable = new Observable();
  navigationTransitionObservable = observable;
  const navigationApi = window.navigation;
  if (typeof (navigationApi === null || navigationApi === void 0 ? void 0 : navigationApi.addEventListener) !== "function") return observable;
  onNavigateHandler = () => {
    setTimeout(() => {
      try {
        const transition = navigationApi.transition;
        const committed = transition === null || transition === void 0 ? void 0 : transition.committed;
        if (typeof (committed === null || committed === void 0 ? void 0 : committed.then) !== "function" || trackedTransitions.has(transition)) return;
        trackedTransitions.add(transition);
        const transitionId = genShortID();
        observable.notify({
          type: MESSAGE_TYPE_NAVIGATION_TRANSITION_START,
          transitionId
        });
        const onSettled = () => {
          observable.notify({
            type: MESSAGE_TYPE_NAVIGATION_TRANSITION_END,
            transitionId
          });
        };
        committed.then(onSettled, onSettled);
      } catch (_err) {
      }
    }, 0);
  };
  navigationApi.addEventListener("navigate", onNavigateHandler);
  transitionNavigation = navigationApi;
  return observable;
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/_internal/activityWindowTracker.js
function isRequestStartMessage2(msg) {
  return msg.type === MESSAGE_TYPE_HTTP_REQUEST_START;
}
function isRequestEndMessage2(msg) {
  return msg.type === MESSAGE_TYPE_HTTP_REQUEST_END;
}
function isNavigationTransitionStartMessage(msg) {
  return msg.type === MESSAGE_TYPE_NAVIGATION_TRANSITION_START;
}
function isNavigationTransitionEndMessage(msg) {
  return msg.type === MESSAGE_TYPE_NAVIGATION_TRANSITION_END;
}
var ActivityWindowTracker = class extends Observable {
  constructor(eventsObservable, options) {
    var _options$inactivityMs, _options$drainTimeout, _options$isOperationS, _options$isOperationE;
    super();
    this._tracking = false;
    this.eventsObservable = eventsObservable;
    this._options = {
      inactivityMs: (_options$inactivityMs = options === null || options === void 0 ? void 0 : options.inactivityMs) !== null && _options$inactivityMs !== void 0 ? _options$inactivityMs : 100,
      drainTimeoutMs: (_options$drainTimeout = options === null || options === void 0 ? void 0 : options.drainTimeoutMs) !== null && _options$drainTimeout !== void 0 ? _options$drainTimeout : 1e4,
      isOperationStart: (_options$isOperationS = options === null || options === void 0 ? void 0 : options.isOperationStart) !== null && _options$isOperationS !== void 0 ? _options$isOperationS : (() => void 0),
      isOperationEnd: (_options$isOperationE = options === null || options === void 0 ? void 0 : options.isOperationEnd) !== null && _options$isOperationE !== void 0 ? _options$isOperationE : (() => void 0)
    };
    this._initialize();
  }
  _initialize() {
    this.eventsObservable.filter(() => {
      return this._tracking;
    }).subscribe((event) => {
      var _this$_currentEvents;
      this._lastEventTime = monoNow();
      (_this$_currentEvents = this._currentEvents) === null || _this$_currentEvents === void 0 || _this$_currentEvents.push(event);
      const startKey = this._options.isOperationStart(event);
      if (startKey) {
        var _this$_activeOperatio;
        (_this$_activeOperatio = this._activeOperations) === null || _this$_activeOperatio === void 0 || _this$_activeOperatio.set(startKey, true);
      }
      const endKey = this._options.isOperationEnd(event);
      if (endKey) {
        var _this$_activeOperatio2;
        (_this$_activeOperatio2 = this._activeOperations) === null || _this$_activeOperatio2 === void 0 || _this$_activeOperatio2.delete(endKey);
      }
      this._scheduleInactivityCheck();
    });
  }
  startTracking() {
    if (this._tracking) return;
    this._tracking = true;
    this._startTime = monoNow();
    this._lastEventTime = this._startTime;
    this.notify({ message: "tracking-started" });
    this._currentEvents = [];
    this._activeOperations = /* @__PURE__ */ new Map();
    this._scheduleInactivityCheck();
  }
  stopTracking() {
    this._tracking = false;
    this._clearTimer(this._inactivityTid);
    this._clearTimer(this._drainTid);
    let duration;
    if (this.hasActiveOperations()) duration = monoNow() - this._startTime;
    else duration = this._lastEventTime ? this._lastEventTime - this._startTime : 0;
    this.notify({
      message: "tracking-ended",
      events: this._currentEvents,
      duration
    });
  }
  _scheduleInactivityCheck() {
    this._inactivityTid = startTimeout2(this._inactivityTid, () => {
      if (this.hasActiveOperations()) this._startDrainTimeout();
      else this.stopTracking();
    }, this._options.inactivityMs);
  }
  _startDrainTimeout() {
    this._drainTid = startTimeout2(this._drainTid, () => {
      this.stopTracking();
    }, this._options.drainTimeoutMs);
  }
  hasActiveOperations() {
    return !!this._activeOperations && this._activeOperations.size > 0;
  }
  _clearTimer(id) {
    if (id) clearTimeout(id);
  }
};
function startTimeout2(timeoutId, cb, delay) {
  if (timeoutId) clearTimeout(timeoutId);
  timeoutId = setTimeout(() => {
    cb();
  }, delay);
  return timeoutId;
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/_internal/monitors/interactionMonitor.js
var MESSAGE_TYPE_INTERACTION = "interaction";
var interactionObservable;
var registeredEventNames = /* @__PURE__ */ new Set();
var eventNameToHandler = /* @__PURE__ */ new Map();
function monitorInteractions(eventNames) {
  if (!interactionObservable) interactionObservable = new Observable();
  eventNames.forEach((eventName) => {
    if (!registeredEventNames.has(eventName)) {
      const handler = () => {
        interactionObservable.notify({
          type: MESSAGE_TYPE_INTERACTION,
          name: eventName
        });
      };
      window.addEventListener(eventName, handler);
      registeredEventNames.add(eventName);
      eventNameToHandler.set(eventName, handler);
    }
  });
  return interactionObservable;
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/navigation/instrumentation.js
var NavigationInstrumentation = class extends BaseInstrumentation {
  constructor(..._args) {
    super(..._args);
    this.name = "@grafana/faro-web-sdk:instrumentation-navigation";
    this.version = VERSION;
  }
  initialize() {
    const httpMonitor = monitorHttpRequests();
    const domMutationsMonitor = monitorDomMutations();
    const urlMonitor = monitorUrlChanges();
    const navigationTransitionMonitor = monitorNavigationTransitions();
    const interactionMonitor = monitorInteractions(["pointerdown", "keydown"]);
    const activityWindowTracker = new ActivityWindowTracker(new Observable().merge(httpMonitor, domMutationsMonitor, urlMonitor, navigationTransitionMonitor), {
      inactivityMs: 100,
      drainTimeoutMs: 1e4,
      isOperationStart: (msg) => {
        if (isRequestStartMessage2(msg)) return msg.request.requestId;
        return isNavigationTransitionStartMessage(msg) ? msg.transitionId : void 0;
      },
      isOperationEnd: (msg) => {
        if (isRequestEndMessage2(msg)) return msg.request.requestId;
        return isNavigationTransitionEndMessage(msg) ? msg.transitionId : void 0;
      }
    });
    activityWindowTracker.filter((msg) => {
      return msg.message === "tracking-ended";
    }).subscribe((msg) => {
      var _msg$events, _msg$events2;
      if (((_msg$events = msg.events) === null || _msg$events === void 0 ? void 0 : _msg$events.some((e2) => e2.type === "url-change")) && ((_msg$events2 = msg.events) === null || _msg$events2 === void 0 ? void 0 : _msg$events2.some((e2) => e2.type === "dom-mutation"))) {
        var _msg$events3;
        const urlChange = (_msg$events3 = msg.events) === null || _msg$events3 === void 0 ? void 0 : _msg$events3.find((e2) => e2.type === "url-change");
        this.api.pushEvent("faro.navigation", {
          fromUrl: urlChange === null || urlChange === void 0 ? void 0 : urlChange.from,
          toUrl: urlChange === null || urlChange === void 0 ? void 0 : urlChange.to,
          sameDocument: String(true),
          duration: msg.duration
        });
      }
    });
    interactionMonitor.subscribe(() => {
      activityWindowTracker.startTracking();
    });
  }
};

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/session/prerenderSession.js
var PrerenderSession = class {
  constructor(metas, transports, onActivate) {
    this.metas = metas;
    this.transports = transports;
    this.onActivate = onActivate;
    this.waiting = false;
    this.shouldCapture = () => !document.prerendering;
    this.discard = () => null;
    this.recordUpdate = (update) => {
      var _session$overrides, _previous$reset2, _previous$inheritOver2;
      const previous = this.pending;
      if (update.type === "overrides") {
        var _previous$reset, _previous$inheritOver;
        this.pending = {
          reset: (_previous$reset = previous === null || previous === void 0 ? void 0 : previous.reset) !== null && _previous$reset !== void 0 ? _previous$reset : false,
          inheritOverrides: (_previous$inheritOver = previous === null || previous === void 0 ? void 0 : previous.inheritOverrides) !== null && _previous$inheritOver !== void 0 ? _previous$inheritOver : true,
          session: _objectSpread22(_objectSpread22({}, previous === null || previous === void 0 ? void 0 : previous.session), {}, { overrides: _objectSpread22(_objectSpread22({}, previous === null || previous === void 0 ? void 0 : previous.session.overrides), update.overrides) })
        };
        return;
      }
      const session = update.session;
      const reset = isEmpty(session) || session != null && "id" in session && !session.id;
      const overrides = (_session$overrides = session === null || session === void 0 ? void 0 : session.overrides) !== null && _session$overrides !== void 0 ? _session$overrides : previous === null || previous === void 0 ? void 0 : previous.session.overrides;
      this.pending = {
        reset: reset || !(session === null || session === void 0 ? void 0 : session.id) && ((_previous$reset2 = previous === null || previous === void 0 ? void 0 : previous.reset) !== null && _previous$reset2 !== void 0 ? _previous$reset2 : false),
        inheritOverrides: !update.overrides && (session === null || session === void 0 ? void 0 : session.overrides) !== void 0 ? false : (_previous$inheritOver2 = previous === null || previous === void 0 ? void 0 : previous.inheritOverrides) !== null && _previous$inheritOver2 !== void 0 ? _previous$inheritOver2 : true,
        session: {
          id: session === null || session === void 0 ? void 0 : session.id,
          attributes: (session === null || session === void 0 ? void 0 : session.attributes) && _objectSpread22({}, session.attributes),
          overrides: update.overrides ? _objectSpread22(_objectSpread22({}, previous === null || previous === void 0 ? void 0 : previous.session.overrides), update.overrides) : overrides && _objectSpread22({}, overrides)
        }
      };
    };
    this.activate = () => {
      if (!this.waiting || !this.shouldCapture()) return;
      this.destroy();
      this.onActivate(this.pending);
    };
  }
  initialize() {
    var _this$metas$addCaptur, _this$metas;
    this.waiting = true;
    getInternalMetas(this.metas).addSessionUpdateListener(this.recordUpdate);
    getInternalMetas(this.metas).addCaptureFilter(this.shouldCapture);
    this.transports.addBeforeSendHooks(this.discard);
    document.addEventListener("prerenderingchange", this.activate);
    (_this$metas$addCaptur = (_this$metas = this.metas).addCaptureListener) === null || _this$metas$addCaptur === void 0 || _this$metas$addCaptur.call(_this$metas, this.activate);
    this.activate();
  }
  destroy() {
    var _this$metas$removeCap, _this$metas2;
    this.waiting = false;
    document.removeEventListener("prerenderingchange", this.activate);
    getInternalMetas(this.metas).removeSessionUpdateListener(this.recordUpdate);
    (_this$metas$removeCap = (_this$metas2 = this.metas).removeCaptureListener) === null || _this$metas$removeCap === void 0 || _this$metas$removeCap.call(_this$metas2, this.activate);
    getInternalMetas(this.metas).removeCaptureFilter(this.shouldCapture);
    this.transports.removeBeforeSendHooks(this.discard);
  }
};

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/session/sessionManager/sessionConstants.js
var STORAGE_KEY = "com.grafana.faro.session";
var SESSION_EXPIRATION_TIME = 144e5;
var SESSION_INACTIVITY_TIME = 9e5;
var STORAGE_UPDATE_DELAY = 1e3;
var MAX_SESSION_PERSISTENCE_TIME = SESSION_INACTIVITY_TIME;
var defaultSessionTrackingConfig = {
  enabled: true,
  persistent: false,
  maxSessionPersistenceTime: MAX_SESSION_PERSISTENCE_TIME
};

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/session/sessionManager/sampling.js
function isSampled(context = faro) {
  var _ref, _sessionTracking$samp, _sessionTracking$samp2;
  const sendAllSignals = 1;
  const sessionTracking = context.config.sessionTracking;
  const rawSamplingRate = (_ref = (_sessionTracking$samp = sessionTracking === null || sessionTracking === void 0 || (_sessionTracking$samp2 = sessionTracking.sampler) === null || _sessionTracking$samp2 === void 0 ? void 0 : _sessionTracking$samp2.call(sessionTracking, { metas: context.metas.value })) !== null && _sessionTracking$samp !== void 0 ? _sessionTracking$samp : sessionTracking === null || sessionTracking === void 0 ? void 0 : sessionTracking.samplingRate) !== null && _ref !== void 0 ? _ref : sendAllSignals;
  const samplingRate = typeof rawSamplingRate === "number" ? clampSamplingRate(rawSamplingRate) : 0;
  if (!(samplingRate > 0)) return false;
  if (samplingRate === 1) return true;
  try {
    const crypto = typeof window !== "undefined" ? window.crypto : void 0;
    if (typeof (crypto === null || crypto === void 0 ? void 0 : crypto.getRandomValues) === "function") {
      const random = /* @__PURE__ */ new Uint32Array(1);
      crypto.getRandomValues(random);
      return random[0] / Math.pow(2, 32) < samplingRate;
    }
  } catch (_unused) {
  }
  return Math.random() < samplingRate;
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/session/sessionManager/sessionManagerUtils.js
function createUserSessionObject({ sessionId, started, lastActivity, isSampled: isSampled2 = true } = {}, context = faro) {
  var _context$config;
  const now = dateNow();
  const generateSessionId = (_context$config = context.config) === null || _context$config === void 0 || (_context$config = _context$config.sessionTracking) === null || _context$config === void 0 ? void 0 : _context$config.generateSessionId;
  if (sessionId == null) sessionId = typeof generateSessionId === "function" ? generateSessionId() : genShortID();
  return {
    sessionId,
    lastActivity: lastActivity !== null && lastActivity !== void 0 ? lastActivity : now,
    started: started !== null && started !== void 0 ? started : now,
    isSampled: isSampled2
  };
}
function isUserSessionValid(session) {
  if (session == null) return false;
  const now = dateNow();
  if (!(now - session.started < 144e5)) return false;
  return now - session.lastActivity < SESSION_INACTIVITY_TIME;
}
function getUserSessionUpdater({ fetchUserSession, storeUserSession, adoptSession, updateInterval = 0 }, context = faro) {
  let nextUpdate = 0;
  return function updateSession({ forceSessionExtend = false, refreshActivity = true } = {}) {
    var _sessionFromStorage$s, _sessionFromStorage$l;
    if (!fetchUserSession || !storeUserSession) return;
    const now = dateNow();
    if (!forceSessionExtend && now < nextUpdate && nextUpdate - now <= updateInterval) return;
    const sessionTrackingConfig = context.config.sessionTracking;
    const isPersistentSessions = sessionTrackingConfig === null || sessionTrackingConfig === void 0 ? void 0 : sessionTrackingConfig.persistent;
    if (isPersistentSessions && !isLocalStorageAvailable || !isPersistentSessions && !isSessionStorageAvailable) return;
    const sessionFromStorage = fetchUserSession();
    nextUpdate = Math.min(now + updateInterval, ((_sessionFromStorage$s = sessionFromStorage === null || sessionFromStorage === void 0 ? void 0 : sessionFromStorage.started) !== null && _sessionFromStorage$s !== void 0 ? _sessionFromStorage$s : now) + SESSION_EXPIRATION_TIME, ((_sessionFromStorage$l = sessionFromStorage === null || sessionFromStorage === void 0 ? void 0 : sessionFromStorage.lastActivity) !== null && _sessionFromStorage$l !== void 0 ? _sessionFromStorage$l : now) + SESSION_INACTIVITY_TIME);
    if (forceSessionExtend === false && isUserSessionValid(sessionFromStorage)) {
      var _context$metas$value$;
      if (refreshActivity) storeUserSession(_objectSpread22(_objectSpread22({}, sessionFromStorage), {}, { lastActivity: now }));
      const inMemorySessionId = (_context$metas$value$ = context.metas.value.session) === null || _context$metas$value$ === void 0 ? void 0 : _context$metas$value$.id;
      if (adoptSession != null && sessionFromStorage.sessionMeta != null && sessionFromStorage.sessionId !== inMemorySessionId) adoptSession(sessionFromStorage.sessionMeta);
    } else {
      var _context$api, _sessionTrackingConfi, _sessionFromStorage$s2;
      let newSession = addSessionMetadataToNextSession(createUserSessionObject({ isSampled: isSampled(context) }, context), sessionFromStorage, context);
      nextUpdate = now + updateInterval;
      storeUserSession(newSession);
      (_context$api = context.api) === null || _context$api === void 0 || _context$api.setSession(newSession.sessionMeta);
      sessionTrackingConfig === null || sessionTrackingConfig === void 0 || (_sessionTrackingConfi = sessionTrackingConfig.onSessionChange) === null || _sessionTrackingConfi === void 0 || _sessionTrackingConfi.call(sessionTrackingConfig, (_sessionFromStorage$s2 = sessionFromStorage === null || sessionFromStorage === void 0 ? void 0 : sessionFromStorage.sessionMeta) !== null && _sessionFromStorage$s2 !== void 0 ? _sessionFromStorage$s2 : null, newSession.sessionMeta);
    }
  };
}
function getUserSessionActivityRecorder({ fetchUserSession, storeUserSession, updateInterval = 0 }) {
  let lastSessionId;
  let nextUpdate = 0;
  return (sessionId) => {
    const now = dateNow();
    if (sessionId === lastSessionId && now < nextUpdate && nextUpdate - now <= updateInterval) return;
    lastSessionId = sessionId;
    nextUpdate = now + updateInterval;
    const session = fetchUserSession();
    if ((session === null || session === void 0 ? void 0 : session.sessionId) !== sessionId || !isUserSessionValid(session)) return;
    storeUserSession(_objectSpread22(_objectSpread22({}, session), {}, { lastActivity: now }));
  };
}
function addSessionMetadataToNextSession(newSession, previousSession, context = faro) {
  var _context$config$sessi, _context$metas$value$2, _context$metas$value$3, _context$metas$value$4, _context$metas$value$5, _previousSession$sess;
  const sessionWithMeta = _objectSpread22(_objectSpread22({}, newSession), {}, { sessionMeta: {
    id: newSession.sessionId,
    attributes: removeUndefinedValues(_objectSpread22(_objectSpread22(_objectSpread22({}, (_context$config$sessi = context.config.sessionTracking) === null || _context$config$sessi === void 0 || (_context$config$sessi = _context$config$sessi.session) === null || _context$config$sessi === void 0 ? void 0 : _context$config$sessi.attributes), (_context$metas$value$2 = (_context$metas$value$3 = context.metas.value.session) === null || _context$metas$value$3 === void 0 ? void 0 : _context$metas$value$3.attributes) !== null && _context$metas$value$2 !== void 0 ? _context$metas$value$2 : {}), {}, { isSampled: newSession.isSampled.toString() }))
  } });
  const overrides = (_context$metas$value$4 = (_context$metas$value$5 = context.metas.value.session) === null || _context$metas$value$5 === void 0 ? void 0 : _context$metas$value$5.overrides) !== null && _context$metas$value$4 !== void 0 ? _context$metas$value$4 : previousSession === null || previousSession === void 0 || (_previousSession$sess = previousSession.sessionMeta) === null || _previousSession$sess === void 0 ? void 0 : _previousSession$sess.overrides;
  if (!isEmpty(overrides)) sessionWithMeta.sessionMeta.overrides = overrides;
  const previousSessionId = previousSession === null || previousSession === void 0 ? void 0 : previousSession.sessionId;
  if (previousSessionId != null) sessionWithMeta.sessionMeta.attributes["previousSession"] = previousSessionId;
  return sessionWithMeta;
}
function getSessionMetaUpdateHandler({ fetchUserSession, storeUserSession }, context = faro) {
  let isSyncing = false;
  return function syncSessionIfChangedExternally(meta) {
    if (isSyncing) return;
    const session = meta.session;
    const sessionFromSessionStorage = fetchUserSession();
    let sessionId = session === null || session === void 0 ? void 0 : session.id;
    const sessionAttributes = session === null || session === void 0 ? void 0 : session.attributes;
    const sessionOverrides = session === null || session === void 0 ? void 0 : session.overrides;
    const storedSessionMeta = sessionFromSessionStorage === null || sessionFromSessionStorage === void 0 ? void 0 : sessionFromSessionStorage.sessionMeta;
    const storedSessionMetaOverrides = storedSessionMeta === null || storedSessionMeta === void 0 ? void 0 : storedSessionMeta.overrides;
    const hasSessionOverridesChanged = !!sessionOverrides && !deepEqual(sessionOverrides, storedSessionMetaOverrides);
    const hasAttributesChanged = !!sessionAttributes && !deepEqual(sessionAttributes, storedSessionMeta === null || storedSessionMeta === void 0 ? void 0 : storedSessionMeta.attributes);
    if (!!session && sessionId !== (sessionFromSessionStorage === null || sessionFromSessionStorage === void 0 ? void 0 : sessionFromSessionStorage.sessionId) || hasAttributesChanged || hasSessionOverridesChanged) {
      var _sessionFromSessionSt, _userSession$sessionM;
      const isCurrentSession = sessionFromSessionStorage != null && sessionId === sessionFromSessionStorage.sessionId;
      const userSession = isCurrentSession ? addSessionMetadataToNextSession(sessionFromSessionStorage, sessionFromSessionStorage, context) : addSessionMetadataToNextSession(createUserSessionObject({
        sessionId,
        isSampled: isSampled(context)
      }, context), sessionFromSessionStorage, context);
      const storedPreviousSession = sessionFromSessionStorage === null || sessionFromSessionStorage === void 0 || (_sessionFromSessionSt = sessionFromSessionStorage.sessionMeta) === null || _sessionFromSessionSt === void 0 || (_sessionFromSessionSt = _sessionFromSessionSt.attributes) === null || _sessionFromSessionSt === void 0 ? void 0 : _sessionFromSessionSt["previousSession"];
      if (isCurrentSession && storedPreviousSession != null && storedPreviousSession !== userSession.sessionId) userSession.sessionMeta.attributes["previousSession"] = storedPreviousSession;
      if (((_userSession$sessionM = userSession.sessionMeta.attributes) === null || _userSession$sessionM === void 0 ? void 0 : _userSession$sessionM["previousSession"]) === userSession.sessionId) delete userSession.sessionMeta.attributes["previousSession"];
      storeUserSession(userSession);
      sendOverrideEvent(context, hasSessionOverridesChanged, sessionOverrides, storedSessionMetaOverrides);
      isSyncing = true;
      try {
        context.api.setSession(userSession.sessionMeta);
      } finally {
        isSyncing = false;
      }
    }
  };
}
function removeUndefinedValues(obj) {
  const result = {};
  for (const key of Object.keys(obj)) {
    const value = obj[key];
    if (value !== void 0) result[key] = value;
  }
  return result;
}
function sendOverrideEvent(context, hasSessionOverridesChanged, sessionOverrides = {}, storedSessionOverrides = {}) {
  var _ref, _storedSessionOverrid, _context$metas$value$6;
  if (!hasSessionOverridesChanged) return;
  const serviceName = sessionOverrides.serviceName;
  const previousServiceName = (_ref = (_storedSessionOverrid = storedSessionOverrides.serviceName) !== null && _storedSessionOverrid !== void 0 ? _storedSessionOverrid : (_context$metas$value$6 = context.metas.value.app) === null || _context$metas$value$6 === void 0 ? void 0 : _context$metas$value$6.name) !== null && _ref !== void 0 ? _ref : "";
  if (serviceName && serviceName !== previousServiceName) context.api.pushEvent(EVENT_OVERRIDES_SERVICE_NAME, {
    serviceName,
    previousServiceName
  });
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/session/sessionManager/PersistentSessionsManager.js
var PersistentSessionsManager = class PersistentSessionsManager2 {
  constructor(context = faro) {
    this.context = context;
    this.adopting = false;
    this.isAdopting = () => this.adopting;
    this.adoptSession = (sessionMeta) => {
      this.adopting = true;
      try {
        var _this$context$api;
        (_this$context$api = this.context.api) === null || _this$context$api === void 0 || _this$context$api.setSession(sessionMeta);
      } finally {
        this.adopting = false;
      }
    };
    this.updateSession = ({ refreshActivity = true } = {}) => this.updateUserSession({ refreshActivity });
    this.recordActivity = getUserSessionActivityRecorder({
      fetchUserSession: PersistentSessionsManager2.fetchUserSession,
      storeUserSession: PersistentSessionsManager2.storeUserSession,
      updateInterval: STORAGE_UPDATE_DELAY
    });
    this.updateUserSession = getUserSessionUpdater({
      fetchUserSession: PersistentSessionsManager2.fetchUserSession,
      storeUserSession: PersistentSessionsManager2.storeUserSession,
      adoptSession: this.adoptSession,
      updateInterval: STORAGE_UPDATE_DELAY
    }, context);
    this.init();
  }
  static removeUserSession() {
    removeItem(STORAGE_KEY, PersistentSessionsManager2.storageTypeLocal);
  }
  static storeUserSession(session) {
    setItem(STORAGE_KEY, stringifyExternalJson(session), PersistentSessionsManager2.storageTypeLocal);
  }
  static fetchUserSession() {
    const storedSession = getItem(STORAGE_KEY, PersistentSessionsManager2.storageTypeLocal);
    if (storedSession) return JSON.parse(storedSession);
    return null;
  }
  init() {
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") {
        var _this$context$api2;
        this.updateSession({ refreshActivity: false });
        const sessionId = (_this$context$api2 = this.context.api) === null || _this$context$api2 === void 0 || (_this$context$api2 = _this$context$api2.getSession()) === null || _this$context$api2 === void 0 ? void 0 : _this$context$api2.id;
        if (sessionId) this.recordActivity(sessionId);
      }
    });
    this.context.metas.addListener(getSessionMetaUpdateHandler({
      fetchUserSession: PersistentSessionsManager2.fetchUserSession,
      storeUserSession: PersistentSessionsManager2.storeUserSession
    }, this.context));
  }
};
PersistentSessionsManager.storageTypeLocal = webStorageType.local;

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/session/sessionManager/VolatileSessionManager.js
var VolatileSessionsManager = class VolatileSessionsManager2 {
  constructor(context = faro) {
    this.context = context;
    this.adopting = false;
    this.isAdopting = () => this.adopting;
    this.adoptSession = (sessionMeta) => {
      this.adopting = true;
      try {
        var _this$context$api;
        (_this$context$api = this.context.api) === null || _this$context$api === void 0 || _this$context$api.setSession(sessionMeta);
      } finally {
        this.adopting = false;
      }
    };
    this.updateSession = ({ refreshActivity = true } = {}) => this.updateUserSession({ refreshActivity });
    this.recordActivity = getUserSessionActivityRecorder({
      fetchUserSession: VolatileSessionsManager2.fetchUserSession,
      storeUserSession: VolatileSessionsManager2.storeUserSession,
      updateInterval: STORAGE_UPDATE_DELAY
    });
    this.updateUserSession = getUserSessionUpdater({
      fetchUserSession: VolatileSessionsManager2.fetchUserSession,
      storeUserSession: VolatileSessionsManager2.storeUserSession,
      updateInterval: STORAGE_UPDATE_DELAY,
      adoptSession: this.adoptSession
    }, context);
    this.init();
  }
  static removeUserSession() {
    removeItem(STORAGE_KEY, VolatileSessionsManager2.storageTypeSession);
  }
  static storeUserSession(session) {
    setItem(STORAGE_KEY, stringifyExternalJson(session), VolatileSessionsManager2.storageTypeSession);
  }
  static fetchUserSession() {
    const storedSession = getItem(STORAGE_KEY, VolatileSessionsManager2.storageTypeSession);
    if (storedSession) return JSON.parse(storedSession);
    return null;
  }
  init() {
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") {
        var _this$context$api2;
        this.updateSession({ refreshActivity: false });
        const sessionId = (_this$context$api2 = this.context.api) === null || _this$context$api2 === void 0 || (_this$context$api2 = _this$context$api2.getSession()) === null || _this$context$api2 === void 0 ? void 0 : _this$context$api2.id;
        if (sessionId) this.recordActivity(sessionId);
      }
    });
    this.context.metas.addListener(getSessionMetaUpdateHandler({
      fetchUserSession: VolatileSessionsManager2.fetchUserSession,
      storeUserSession: VolatileSessionsManager2.storeUserSession
    }, this.context));
  }
};
VolatileSessionsManager.storageTypeSession = webStorageType.session;

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/session/sessionManager/getSessionManagerByConfig.js
function getSessionManagerByConfig(sessionTrackingConfig) {
  return (sessionTrackingConfig === null || sessionTrackingConfig === void 0 ? void 0 : sessionTrackingConfig.persistent) ? PersistentSessionsManager : VolatileSessionsManager;
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/session/instrumentation.js
var SessionInstrumentation = class extends BaseInstrumentation {
  constructor(..._args) {
    super(..._args);
    this.name = "@grafana/faro-web-sdk:instrumentation-session";
    this.version = VERSION;
    this.isAdoptingSession = () => false;
  }
  sendSessionStartEvent(meta) {
    var _this$notifiedSession;
    const session = meta.session;
    if (session && session.id !== ((_this$notifiedSession = this.notifiedSession) === null || _this$notifiedSession === void 0 ? void 0 : _this$notifiedSession.id)) {
      var _session$attributes;
      if (this.isAdoptingSession()) {
        this.notifiedSession = session;
        return;
      }
      if (this.notifiedSession && this.notifiedSession.id === ((_session$attributes = session.attributes) === null || _session$attributes === void 0 ? void 0 : _session$attributes["previousSession"])) {
        this.api.pushEvent(EVENT_SESSION_EXTEND, {}, void 0, { skipDedupe: true });
        this.notifiedSession = session;
        return;
      }
      this.notifiedSession = session;
      this.api.pushEvent(EVENT_SESSION_START, {}, void 0, { skipDedupe: true });
    }
  }
  createInitialSession(SessionManager, sessionsConfig, pendingChanges) {
    const pendingSession = pendingChanges === null || pendingChanges === void 0 ? void 0 : pendingChanges.session;
    let storedUserSession = SessionManager.fetchUserSession();
    if (sessionsConfig.persistent && sessionsConfig.maxSessionPersistenceTime && storedUserSession) {
      const now = dateNow();
      if (storedUserSession.lastActivity < now - sessionsConfig.maxSessionPersistenceTime) {
        PersistentSessionsManager.removeUserSession();
        storedUserSession = null;
      }
    }
    let lifecycleType;
    let initialSession;
    const hasValidStoredSession = isUserSessionValid(storedUserSession);
    if (!(pendingChanges === null || pendingChanges === void 0 ? void 0 : pendingChanges.reset) && hasValidStoredSession && (!(pendingSession === null || pendingSession === void 0 ? void 0 : pendingSession.id) || pendingSession.id === (storedUserSession === null || storedUserSession === void 0 ? void 0 : storedUserSession.sessionId))) {
      var _sessionsConfig$sessi, _sessionsConfig$sessi2;
      const sessionId = storedUserSession === null || storedUserSession === void 0 ? void 0 : storedUserSession.sessionId;
      initialSession = createUserSessionObject({
        sessionId,
        isSampled: storedUserSession.isSampled || false,
        started: storedUserSession === null || storedUserSession === void 0 ? void 0 : storedUserSession.started
      }, this);
      const storedUserSessionMeta = storedUserSession === null || storedUserSession === void 0 ? void 0 : storedUserSession.sessionMeta;
      const overrides = _objectSpread22(_objectSpread22({}, (_sessionsConfig$sessi = sessionsConfig.session) === null || _sessionsConfig$sessi === void 0 ? void 0 : _sessionsConfig$sessi.overrides), storedUserSessionMeta === null || storedUserSessionMeta === void 0 ? void 0 : storedUserSessionMeta.overrides);
      initialSession.sessionMeta = _objectSpread22(_objectSpread22({}, sessionsConfig.session), {}, {
        id: sessionId,
        attributes: _objectSpread22(_objectSpread22(_objectSpread22({}, (_sessionsConfig$sessi2 = sessionsConfig.session) === null || _sessionsConfig$sessi2 === void 0 ? void 0 : _sessionsConfig$sessi2.attributes), storedUserSessionMeta === null || storedUserSessionMeta === void 0 ? void 0 : storedUserSessionMeta.attributes), {}, { isSampled: initialSession.isSampled.toString() }),
        overrides
      });
      lifecycleType = EVENT_SESSION_RESUME;
    } else {
      var _pendingSession$id, _sessionsConfig$sessi3, _storedUserSession$se, _sessionsConfig$sessi4, _sessionsConfig$sessi5, _sessionsConfig$sessi6;
      initialSession = createUserSessionObject({
        sessionId: (pendingChanges === null || pendingChanges === void 0 ? void 0 : pendingChanges.reset) ? void 0 : (_pendingSession$id = pendingSession === null || pendingSession === void 0 ? void 0 : pendingSession.id) !== null && _pendingSession$id !== void 0 ? _pendingSession$id : (_sessionsConfig$sessi3 = sessionsConfig.session) === null || _sessionsConfig$sessi3 === void 0 ? void 0 : _sessionsConfig$sessi3.id,
        isSampled: isSampled(this)
      }, this);
      const sessionId = initialSession.sessionId;
      const storedOverrides = pendingChanges && hasValidStoredSession ? storedUserSession === null || storedUserSession === void 0 || (_storedUserSession$se = storedUserSession.sessionMeta) === null || _storedUserSession$se === void 0 ? void 0 : _storedUserSession$se.overrides : void 0;
      const overrides = storedOverrides ? _objectSpread22(_objectSpread22({}, (_sessionsConfig$sessi4 = sessionsConfig.session) === null || _sessionsConfig$sessi4 === void 0 ? void 0 : _sessionsConfig$sessi4.overrides), storedOverrides) : (_sessionsConfig$sessi5 = sessionsConfig.session) === null || _sessionsConfig$sessi5 === void 0 ? void 0 : _sessionsConfig$sessi5.overrides;
      initialSession.sessionMeta = _objectSpread22({
        id: sessionId,
        attributes: _objectSpread22({ isSampled: initialSession.isSampled.toString() }, (_sessionsConfig$sessi6 = sessionsConfig.session) === null || _sessionsConfig$sessi6 === void 0 ? void 0 : _sessionsConfig$sessi6.attributes)
      }, overrides ? { overrides } : {});
      lifecycleType = EVENT_SESSION_START;
    }
    if (pendingSession) {
      var _initialSession$sessi;
      initialSession.sessionMeta = _objectSpread22(_objectSpread22({}, initialSession.sessionMeta), {}, { attributes: _objectSpread22(_objectSpread22(_objectSpread22({}, (_initialSession$sessi = initialSession.sessionMeta) === null || _initialSession$sessi === void 0 ? void 0 : _initialSession$sessi.attributes), pendingSession.attributes), {}, { isSampled: initialSession.isSampled.toString() }) });
      if (pendingSession.overrides) {
        const overrides = (pendingChanges === null || pendingChanges === void 0 ? void 0 : pendingChanges.inheritOverrides) ? _objectSpread22(_objectSpread22({}, initialSession.sessionMeta.overrides), pendingSession.overrides) : pendingSession.overrides;
        if (Object.keys(overrides).length > 0) initialSession.sessionMeta.overrides = overrides;
        else delete initialSession.sessionMeta.overrides;
      }
    }
    return {
      initialSession,
      lifecycleType
    };
  }
  registerBeforeSendHook(recordActivity) {
    var _this$transports;
    this.beforeSendHook = (item) => {
      var _item$meta$session, _item$meta$session2;
      const sessionId = (_item$meta$session = item.meta.session) === null || _item$meta$session === void 0 ? void 0 : _item$meta$session.id;
      if (sessionId && !this.transports.isPaused()) recordActivity(sessionId);
      const attributes = (_item$meta$session2 = item.meta.session) === null || _item$meta$session2 === void 0 ? void 0 : _item$meta$session2.attributes;
      if (attributes && (attributes === null || attributes === void 0 ? void 0 : attributes["isSampled"]) === "true") {
        var _newItem$meta$session;
        let newItem = JSON.parse(JSON.stringify(item));
        const newAttributes = (_newItem$meta$session = newItem.meta.session) === null || _newItem$meta$session === void 0 ? void 0 : _newItem$meta$session.attributes;
        newAttributes === null || newAttributes === void 0 || delete newAttributes["isSampled"];
        if (Object.keys(newAttributes !== null && newAttributes !== void 0 ? newAttributes : {}).length === 0) {
          var _newItem$meta$session2;
          (_newItem$meta$session2 = newItem.meta.session) === null || _newItem$meta$session2 === void 0 || delete _newItem$meta$session2.attributes;
        }
        return newItem;
      }
      return null;
    };
    (_this$transports = this.transports) === null || _this$transports === void 0 || _this$transports.addBeforeSendHooks(this.beforeSendHook);
  }
  initialize() {
    var _this$config$sessionT;
    this.logDebug("init session instrumentation");
    const prerendering = document.prerendering;
    if (((_this$config$sessionT = this.config.sessionTracking) === null || _this$config$sessionT === void 0 ? void 0 : _this$config$sessionT.enabled) && (prerendering || this.prerenderSession)) {
      var _this$prerenderSessio;
      (_this$prerenderSessio = this.prerenderSession) !== null && _this$prerenderSessio !== void 0 || (this.prerenderSession = new PrerenderSession(this.metas, this.transports, (changes) => {
        this.prerenderSession = void 0;
        this.initializeSession(changes);
      }));
      this.prerenderSession.initialize();
      return;
    }
    this.initializeSession();
  }
  initializeSession(pendingChanges) {
    const sessionTrackingConfig = this.config.sessionTracking;
    if (sessionTrackingConfig === null || sessionTrackingConfig === void 0 ? void 0 : sessionTrackingConfig.enabled) {
      var _this$metas$addCaptur, _this$metas;
      const SessionManager = getSessionManagerByConfig(sessionTrackingConfig);
      const sessionManager = new SessionManager(this);
      this.isAdoptingSession = sessionManager.isAdopting;
      this.registerBeforeSendHook(sessionManager.recordActivity);
      const { initialSession, lifecycleType } = this.createInitialSession(SessionManager, sessionTrackingConfig, pendingChanges);
      SessionManager.storeUserSession(initialSession);
      const initialSessionMeta = initialSession.sessionMeta;
      this.notifiedSession = initialSessionMeta;
      this.api.setSession(initialSessionMeta);
      this.captureListener = () => {
        if (!this.transports.isPaused()) sessionManager.updateSession({ refreshActivity: false });
      };
      (_this$metas$addCaptur = (_this$metas = this.metas).addCaptureListener) === null || _this$metas$addCaptur === void 0 || _this$metas$addCaptur.call(_this$metas, this.captureListener);
      if (lifecycleType === EVENT_SESSION_START) this.api.pushEvent(EVENT_SESSION_START, {}, void 0, { skipDedupe: true });
      if (lifecycleType === EVENT_SESSION_RESUME) this.api.pushEvent(EVENT_SESSION_RESUME, {}, void 0, { skipDedupe: true });
    }
    this.sessionStartListener = this.sendSessionStartEvent.bind(this);
    this.metas.addListener(this.sessionStartListener);
  }
  destroy() {
    var _this$prerenderSessio2;
    (_this$prerenderSessio2 = this.prerenderSession) === null || _this$prerenderSessio2 === void 0 || _this$prerenderSessio2.destroy();
    if (this.captureListener) {
      var _this$metas$removeCap, _this$metas2;
      (_this$metas$removeCap = (_this$metas2 = this.metas).removeCaptureListener) === null || _this$metas$removeCap === void 0 || _this$metas$removeCap.call(_this$metas2, this.captureListener);
      this.captureListener = void 0;
    }
    if (this.beforeSendHook) {
      this.transports.removeBeforeSendHooks(this.beforeSendHook);
      this.beforeSendHook = void 0;
    }
    if (this.sessionStartListener) {
      this.metas.removeListener(this.sessionStartListener);
      this.sessionStartListener = void 0;
    }
  }
};

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/userActions/userActionController.js
var defaultFollowUpActionTimeRange = 100;
var defaultHaltTimeout = 1e4;
var UserActionController = class {
  constructor(userAction, logDebug, initialActivityTimeout = 100) {
    this.userAction = userAction;
    this.logDebug = logDebug;
    this.initialActivityTimeout = initialActivityTimeout;
    this.http = monitorHttpRequests();
    this.dom = monitorDomMutations();
    this.perf = monitorPerformanceEntries();
    this.isValid = false;
    this.runningRequests = /* @__PURE__ */ new Map();
  }
  attach() {
    this.allMonitorsSub = new Observable().merge(this.http, this.dom, this.perf).takeWhile(() => [UserActionState.Started, UserActionState.Halted].includes(this.userAction.getState())).filter((msg) => {
      if (this.userAction.getState() === UserActionState.Halted && !(isRequestEndMessage(msg) && this.runningRequests.has(msg.request.requestId))) return false;
      return true;
    }).subscribe((msg) => {
      if (isRequestStartMessage(msg)) this.runningRequests.set(msg.request.requestId, msg.request);
      if (isRequestEndMessage(msg)) this.runningRequests.delete(msg.request.requestId);
      if (!isRequestEndMessage(msg)) {
        if (!this.isValid) {
          this.isValid = true;
          this.clearTimer(this.startupTid);
        }
        this.scheduleFollowUp();
      } else if (this.userAction.getState() === UserActionState.Halted && this.runningRequests.size === 0) this.endAction();
    });
    this.stateSub = this.userAction.filter((s2) => [UserActionState.Ended, UserActionState.Cancelled].includes(s2)).first().subscribe(() => this.cleanup());
    this.startupTid = startTimeout(this.startupTid, () => {
      this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name);
      this.cancelAction();
    }, this.initialActivityTimeout);
  }
  scheduleFollowUp() {
    this.clearTimer(this.followUpTid);
    this.followUpTid = window.setTimeout(() => {
      if (this.userAction.getState() === UserActionState.Started && this.runningRequests.size > 0) {
        this.haltAction();
        return;
      }
      if (this.isValid) {
        this.endAction();
        return;
      }
      this.cancelAction();
    }, defaultFollowUpActionTimeRange);
  }
  haltAction() {
    if (this.userAction.getState() !== UserActionState.Started) return;
    this.userAction.halt();
    this.startHaltTimeout();
  }
  startHaltTimeout() {
    this.clearTimer(this.haltTid);
    this.haltTid = startTimeout(this.haltTid, () => {
      if (this.userAction.getState() === UserActionState.Halted) this.endAction();
    }, defaultHaltTimeout);
  }
  endAction() {
    this.userAction.end();
    this.cleanup();
  }
  cancelAction() {
    this.userAction.cancel();
    this.cleanup();
  }
  cleanup() {
    var _this$allMonitorsSub, _this$stateSub;
    this.clearTimer(this.startupTid);
    this.clearTimer(this.followUpTid);
    this.clearTimer(this.haltTid);
    (_this$allMonitorsSub = this.allMonitorsSub) === null || _this$allMonitorsSub === void 0 || _this$allMonitorsSub.unsubscribe();
    (_this$stateSub = this.stateSub) === null || _this$stateSub === void 0 || _this$stateSub.unsubscribe();
    this.allMonitorsSub = void 0;
    this.stateSub = void 0;
    this.runningRequests.clear();
  }
  clearTimer(id) {
    if (id !== void 0) window.clearTimeout(id);
  }
};

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/userActions/processUserActionEventHandler.js
function getUserEventHandler(faro3, onTimeoutWarning = noop) {
  var _config$userActionsIn;
  const { api, config, internalLogger: internalLogger2 } = faro3;
  const globalInitialActivityTimeout = normalizeInitialActivityTimeout((_config$userActionsIn = config.userActionsInstrumentation) === null || _config$userActionsIn === void 0 ? void 0 : _config$userActionsIn.initialActivityTimeout, 100, onTimeoutWarning);
  function processUserEvent(event) {
    var _config$userActionsIn2, _config$userActionsIn3;
    const dataAttributeName = (_config$userActionsIn2 = (_config$userActionsIn3 = config.userActionsInstrumentation) === null || _config$userActionsIn3 === void 0 ? void 0 : _config$userActionsIn3.dataAttributeName) !== null && _config$userActionsIn2 !== void 0 ? _config$userActionsIn2 : userActionDataAttribute;
    const target = event.target;
    if (!(target instanceof Element)) return;
    const element = findClosestElementWithAttribute(target, normalizeDataAttributeName(dataAttributeName));
    const userActionName = getUserActionNameFromElement(element, dataAttributeName);
    if (!element || !userActionName) return;
    const initialActivityTimeout = getUserActionTimeoutFromElement(element, dataAttributeName);
    api.startUserAction(userActionName, {}, {
      triggerName: event.type,
      initialActivityTimeout
    });
  }
  function processUserActionStarted(userAction, initialActivityTimeout) {
    const internalUserAction = userAction;
    const effectiveInitialActivityTimeout = normalizeInitialActivityTimeout(initialActivityTimeout, globalInitialActivityTimeout, onTimeoutWarning);
    new UserActionController(internalUserAction, internalLogger2.debug, effectiveInitialActivityTimeout).attach();
  }
  return {
    processUserEvent,
    processUserActionStarted
  };
}
function findClosestElementWithAttribute(element, attributeName) {
  let current = element;
  while (current) {
    if (current.hasAttribute(attributeName)) return current;
    current = current.parentElement;
  }
  return null;
}
function getUserActionTimeoutFromElement(element, dataAttributeName) {
  const value = element.getAttribute(deriveUserActionTimeoutDataAttribute(dataAttributeName));
  return value === null ? void 0 : Number(value);
}
function getUserActionNameFromElement(element, dataAttributeName) {
  if (!element) return;
  const parsedDataAttributeName = convertDataAttributeName(dataAttributeName);
  const dataset = element.dataset;
  for (const key in dataset) if (key === parsedDataAttributeName) return dataset[key];
}

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/userActions/instrumentation.js
var UserActionInstrumentation = class extends BaseInstrumentation {
  constructor(..._args) {
    super(..._args);
    this.name = "@grafana/faro-web-sdk:instrumentation-user-action";
    this.version = VERSION;
  }
  initialize() {
    const context = this.api.startUserAction ? this : faro;
    const { processUserEvent, processUserActionStarted } = getUserEventHandler(context, (message) => this.logWarn(message));
    this._processUserEvent = processUserEvent;
    this._processKeydown = (event) => {
      if ([" ", "Enter"].includes(event.key)) processUserEvent(event);
    };
    window.addEventListener("pointerdown", this._processUserEvent);
    window.addEventListener("keydown", this._processKeydown);
    this._userActionSub = userActionsMessageBus.subscribe(({ type, userAction, initialActivityTimeout }) => {
      if (type === "user_action_start") processUserActionStarted(userAction, initialActivityTimeout);
    });
  }
  destroy() {
    var _this$_userActionSub;
    if (this._processUserEvent) window.removeEventListener("pointerdown", this._processUserEvent);
    if (this._processKeydown) window.removeEventListener("keydown", this._processKeydown);
    (_this$_userActionSub = this._userActionSub) === null || _this$_userActionSub === void 0 || _this$_userActionSub.unsubscribe();
  }
};

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/view/instrumentation.js
var ViewInstrumentation = class extends BaseInstrumentation {
  constructor(..._args) {
    super(..._args);
    this.name = "@grafana/faro-web-sdk:instrumentation-view";
    this.version = VERSION;
    this.waitingForActivation = false;
    this.sendViewChangedEvent = (meta) => {
      var _this$notifiedView;
      if (this.waitingForActivation || document.prerendering) return;
      const view = meta.view;
      if (view && view.name !== ((_this$notifiedView = this.notifiedView) === null || _this$notifiedView === void 0 ? void 0 : _this$notifiedView.name)) {
        var _this$notifiedView$na, _this$notifiedView2, _view$name;
        const fromView = (_this$notifiedView$na = (_this$notifiedView2 = this.notifiedView) === null || _this$notifiedView2 === void 0 ? void 0 : _this$notifiedView2.name) !== null && _this$notifiedView$na !== void 0 ? _this$notifiedView$na : unknownString;
        this.notifiedView = view;
        this.api.pushEvent(EVENT_VIEW_CHANGED, {
          fromView,
          toView: (_view$name = view.name) !== null && _view$name !== void 0 ? _view$name : unknownString
        }, void 0, { skipDedupe: true });
      }
    };
    this.prerenderListener = () => {
      window.queueMicrotask(() => {
        if (this.waitingForActivation) {
          this.waitingForActivation = false;
          this.sendViewChangedEvent(this.metas.value);
        }
      });
    };
  }
  initialize() {
    this.metas.addListener(this.sendViewChangedEvent);
    if (document.prerendering) {
      this.waitingForActivation = true;
      document.addEventListener("prerenderingchange", this.prerenderListener, { once: true });
    }
  }
  destroy() {
    this.waitingForActivation = false;
    this.metas.removeListener(this.sendViewChangedEvent);
    document.removeEventListener("prerenderingchange", this.prerenderListener);
  }
};

// node_modules/web-vitals/dist/web-vitals.attribution.js
var t = class {
  constructor() {
    __publicField(this, "t");
    __publicField(this, "o", 0);
    __publicField(this, "i", []);
  }
  l(t2) {
    if (t2.hadRecentInput) return;
    const n2 = this.i[0], e2 = this.i.at(-1);
    this.o && n2 && e2 && t2.startTime - e2.startTime < 1e3 && t2.startTime - n2.startTime < 5e3 ? (this.o += t2.value, this.i.push(t2)) : (this.o = t2.value, this.i = [t2]), this.t?.(t2);
  }
};
var n = () => {
  const t2 = performance.getEntriesByType("navigation")[0];
  if (t2 && t2.responseStart > 0 && t2.responseStart < performance.now()) return t2;
};
var e = (t2) => {
  if ("loading" === document.readyState) return "loading";
  const e2 = n();
  if (e2) {
    if (t2 < e2.domInteractive) return "loading";
    if (0 === e2.domContentLoadedEventStart || t2 < e2.domContentLoadedEventStart) return "dom-interactive";
    if (0 === e2.domComplete || t2 < e2.domComplete) return "dom-content-loaded";
  }
  return "complete";
};
var o = (t2) => {
  const n2 = t2.nodeName;
  return 1 === t2.nodeType ? n2.toLowerCase() : n2.toUpperCase().replace(/^#/, "");
};
var i = (t2) => {
  let n2 = "";
  try {
    for (; 9 !== t2?.nodeType; ) {
      const e2 = t2, i2 = e2.id ? "#" + e2.id : [o(e2), ...Array.from(e2.classList ?? []).sort()].join(".");
      if (n2.length + i2.length > 99) return n2 || i2;
      if (n2 = n2 ? i2 + ">" + n2 : i2, e2.id) break;
      t2 = e2.parentNode;
    }
  } catch {
  }
  return n2;
};
var a = /* @__PURE__ */ new WeakMap();
function r(t2, n2) {
  let e2 = a.get(n2);
  return e2 || (e2 = /* @__PURE__ */ new WeakMap(), a.set(n2, e2)), e2.get(t2) || e2.set(t2, new n2()), e2.get(t2);
}
var s = -1;
var c = () => s;
var f = (t2) => {
  addEventListener("pageshow", (n2) => {
    n2.persisted && (s = n2.timeStamp, t2(n2));
  }, true);
};
var l = (t2, n2, e2, o2) => {
  let i2, a2;
  return (r2) => {
    n2.value >= 0 && (r2 || o2) && (a2 = n2.value - (i2 ?? 0), (a2 || void 0 === i2) && (i2 = n2.value, n2.delta = a2, n2.rating = ((t3, n3) => t3 > n3[1] ? "poor" : t3 > n3[0] ? "needs-improvement" : "good")(n2.value, e2), t2(n2)));
  };
};
var u = (t2) => {
  requestAnimationFrame(() => requestAnimationFrame(() => t2()));
};
var d = () => n()?.activationStart ?? 0;
var h = -1;
var g = /* @__PURE__ */ new Set();
var v = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0;
var p = (t2) => {
  if ("hidden" === document.visibilityState) {
    if ("visibilitychange" === t2.type) for (const t3 of g) t3();
    isFinite(h) || (h = "visibilitychange" === t2.type ? t2.timeStamp : 0, removeEventListener("prerenderingchange", p, true));
  }
};
var m = (t2 = false) => {
  if (t2 && (h = 1 / 0), h < 0) {
    const t3 = d(), n2 = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((n3) => "hidden" === n3.name && n3.startTime >= t3)?.startTime;
    h = n2 ?? v(), addEventListener("visibilitychange", p, true), addEventListener("prerenderingchange", p, true), f(() => {
      setTimeout(() => {
        h = v();
      });
    });
  }
  return { get firstHiddenTime() {
    return h;
  }, onHidden(t3) {
    g.add(t3);
  } };
};
var y = (t2, e2 = -1, o2, i2 = 0, a2, r2, s2) => {
  const f2 = n(), l2 = f2?.navigationId || 0;
  let u2 = "navigate";
  o2 ? u2 = o2 : c() >= 0 ? u2 = "back-forward-cache" : f2 && (document.prerendering || d() > 0 ? u2 = "prerender" : document.wasDiscarded ? u2 = "restore" : f2.type && (u2 = f2.type.replace(/_/g, "-")));
  return { name: t2, value: e2, rating: "good", delta: 0, entries: [], id: `v6-${Date.now()}-${Math.floor(8999999999999 * Math.random()) + 1e12}`, navigationType: u2, navigationId: i2 || l2, navigationInteractionId: a2, navigationURL: r2 || f2?.name, navigationStartTime: s2 || 0 };
};
var b = (t2, n2, e2 = {}) => {
  try {
    const o2 = t2.filter((t3) => PerformanceObserver.supportedEntryTypes.includes(t3));
    if (o2.length > 0) {
      const t3 = new PerformanceObserver((t4) => {
        queueMicrotask(() => {
          const e3 = t4.getEntries();
          o2.length > 1 && e3.sort((t5, n3) => t5.startTime + t5.duration - (n3.startTime + n3.duration)), n2(e3);
        });
      });
      for (const n3 of o2) t3.observe({ type: n3, buffered: true, ...e2 });
      return t3;
    }
  } catch {
  }
};
var M = (t2) => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && t2 && t2.reportSoftNavs;
var T = (t2, n2) => {
  if (t2.set(n2.navigationId, n2), t2.size > 2) {
    const n3 = t2.keys().next().value;
    void 0 !== n3 && t2.delete(n3);
  }
};
var E = (t2) => {
  let n2 = false;
  return () => {
    n2 || (t2(), n2 = true);
  };
};
var D = class {
  constructor() {
    __publicField(this, "u");
  }
};
var w = (t2) => {
  document.prerendering ? addEventListener("prerenderingchange", t2, true) : t2();
};
var S = [1800, 3e3];
var k = (t2, n2 = {}) => {
  const e2 = M(n2);
  w(() => {
    const o2 = r(n2, D), i2 = m();
    let a2, s2 = y("FCP");
    const h2 = b(["paint"], (t3) => {
      for (const n3 of t3) "first-contentful-paint" === n3.name && (h2.disconnect(), n3.startTime < i2.firstHiddenTime && (s2.value = Math.max(n3.startTime - d(), 0), s2.entries.push(n3), s2.navigationId = n3.navigationId || s2.navigationId, a2(true)));
    });
    if (h2 && (a2 = l(t2, s2, S, n2.reportAllChanges), f((e3) => {
      s2 = y("FCP", -1, "back-forward-cache", s2.navigationId, s2.navigationInteractionId, s2.navigationURL, c()), a2 = l(t2, s2, S, n2.reportAllChanges), u(() => {
        s2.value = performance.now() - e3.timeStamp, a2(true);
      });
    })), e2) {
      b(["soft-navigation"], (e3) => {
        e3.forEach((e4) => {
          o2.u && e4.navigationId && T(o2.u, e4);
          const i3 = Math.max((e4.presentationTime || e4.paintTime || 0) - e4.startTime, 0);
          s2 = y("FCP", i3, "soft-navigation", e4.navigationId, e4.interactionId, e4.name, e4.startTime), a2 = l(t2, s2, S, n2.reportAllChanges), a2(true);
        });
      }, n2);
    }
  });
};
var L = [0.1, 0.25];
var P = (t2) => t2.find((t3) => 1 === t3.node?.nodeType) || t2[0];
var F = (n2, o2 = {}) => {
  const a2 = r(o2 = Object.assign({}, o2), t), s2 = /* @__PURE__ */ new WeakMap();
  a2.t = (t2) => {
    if (t2?.sources?.length) {
      const n3 = P(t2.sources), e2 = n3?.node;
      if (e2) {
        const t3 = o2.generateTarget?.(e2) ?? i(e2);
        s2.set(n3, t3);
      }
    }
  };
  ((n3, e2 = {}) => {
    const o3 = m();
    k(E(() => {
      let i2, a3 = y("CLS", 0);
      const s4 = r(e2, t), d2 = (t2, o4, r2, c2, f2) => {
        a3 = y("CLS", 0, t2, o4, r2, c2, f2), s4.o = 0, i2 = l(n3, a3, L, e2.reportAllChanges);
      }, h2 = (t2 = false) => {
        s4.o > a3.value && (a3.value = s4.o, a3.entries = s4.i), i2(t2);
      }, g2 = (t2) => {
        h2(true), d2("soft-navigation", t2.navigationId, t2.interactionId, t2.name, t2.startTime);
      }, v2 = (t2) => {
        for (const n4 of t2) "soft-navigation" !== n4.entryType ? s4.l(n4) : g2(n4);
        h2();
      }, p2 = ["layout-shift"];
      M(e2) && p2.push("soft-navigation");
      const m2 = b(p2, v2);
      m2 && (i2 = l(n3, a3, L, e2.reportAllChanges), o3.onHidden(() => {
        v2(m2.takeRecords()), i2(true);
      }), f(() => {
        d2("back-forward-cache", a3.navigationId, a3.navigationInteractionId, a3.navigationURL, c()), u(i2);
      }), setTimeout(i2));
    }));
  })((t2) => {
    n2(((t3) => {
      let n3 = {};
      if (t3.entries.length) {
        const o3 = t3.entries.reduce((t4, n4) => t4.value > n4.value ? t4 : n4);
        if (o3?.sources?.length) {
          const t4 = P(o3.sources);
          t4 && (n3 = { largestShiftTarget: s2.get(t4), largestShiftTime: o3.startTime, largestShiftValue: o3.value, largestShiftSource: t4, largestShiftEntry: o3, loadState: e(o3.startTime) });
        }
      }
      return Object.assign(t3, { attribution: n3 });
    })(t2));
  }, o2);
};
var _ = (t2, o2 = {}) => {
  const i2 = r(o2 = Object.assign({}, o2), D);
  M(o2) && (i2.u = /* @__PURE__ */ new Map());
  k((o3) => {
    t2(((t3) => {
      let o4 = { timeToFirstByte: 0, firstByteToFCP: t3.value, loadState: e(c()) };
      if ("soft-navigation" !== t3.navigationType) {
        if (t3.entries.length) {
          const i3 = n(), a2 = t3.entries.at(-1);
          if (i3) {
            const n2 = i3.responseStart, r2 = i3.activationStart || 0, s2 = Math.max(0, n2 - r2);
            o4 = { timeToFirstByte: s2, firstByteToFCP: t3.value - s2, loadState: e(t3.entries[0].startTime), navigationEntry: i3, fcpEntry: a2 };
          }
        }
      } else {
        const n2 = i2.u?.get(t3.navigationId);
        n2 && (o4 = { timeToFirstByte: 0, firstByteToFCP: t3.value, loadState: "complete", navigationEntry: n2 });
      }
      return Object.assign(t3, { attribution: o4 });
    })(o3));
  }, o2);
};
var C = 0;
var I = 1 / 0;
var B = 0;
var O = (t2) => {
  for (const n2 of t2) n2.interactionId && (I = Math.min(I, n2.interactionId), B = Math.max(B, n2.interactionId), C = B ? (B - I) / 7 + 1 : 0);
};
var j;
var A = () => j ? C : performance.interactionCount ?? 0;
var N = () => {
  "interactionCount" in performance || j || (j = b(["event"], O, { durationThreshold: 0 }));
};
var q = class {
  constructor() {
    __publicField(this, "h", 0);
    __publicField(this, "v", []);
    __publicField(this, "p", /* @__PURE__ */ new Map());
    __publicField(this, "m");
    __publicField(this, "M");
  }
  T() {
    return A() - this.h;
  }
  D() {
    this.h = A(), this.v.length = 0, this.p.clear();
  }
  S(t2) {
    const n2 = this.T(), e2 = Math.min(this.v.length - 1, Math.floor(n2 / 50));
    return !n2 || -1 !== e2 || "soft-navigation" !== t2 && "back-forward-cache" !== t2 ? this.v[e2] : { k: 8, id: -1, entries: [] };
  }
  l(t2) {
    if (this.m?.(t2), !t2.interactionId) return;
    const n2 = this.v.at(-1);
    let e2 = this.p.get(t2.interactionId);
    if (e2 || this.v.length < 10 || t2.duration > n2.k) {
      if (e2 ? t2.duration > e2.k ? (e2.entries = [t2], e2.k = t2.duration) : t2.duration === e2.k && t2.startTime === e2.entries[0].startTime && e2.entries.push(t2) : (e2 = { id: t2.interactionId, entries: [t2], k: t2.duration }, this.p.set(e2.id, e2), this.v.push(e2)), this.v.sort((t3, n3) => n3.k - t3.k), this.v.length > 10) {
        const t3 = this.v.splice(10);
        for (const n3 of t3) this.p.delete(n3.id);
      }
      this.M?.(e2);
    }
  }
};
var W = (t2) => {
  const n2 = "requestIdleCallback" in globalThis ? 1e3 : 0, e2 = globalThis.requestIdleCallback || setTimeout, o2 = globalThis.cancelIdleCallback || clearTimeout;
  if ("hidden" === document.visibilityState) t2();
  else {
    const i2 = E(t2);
    let a2 = -1;
    const r2 = () => {
      o2(a2), i2();
    };
    addEventListener("visibilitychange", r2, { once: true, capture: true }), a2 = e2(() => {
      removeEventListener("visibilitychange", r2, { capture: true }), i2();
    }, { timeout: n2 });
  }
};
var x = [200, 500];
var R = (t2, n2 = {}) => {
  const o2 = r(n2 = Object.assign({}, n2), q);
  let a2 = [], s2 = [], u2 = 0;
  const d2 = /* @__PURE__ */ new WeakMap(), h2 = /* @__PURE__ */ new WeakMap();
  let g2 = false;
  const v2 = () => {
    g2 || (g2 = true, W(p2));
  }, p2 = () => {
    const t3 = new Set(o2.v.map((t4) => d2.get(t4.entries[0]))), n3 = s2.length - 10;
    s2 = s2.filter((e3, o3) => o3 >= n3 || t3.has(e3));
    const e2 = /* @__PURE__ */ new Set();
    for (const t4 of s2) {
      const n4 = T2(t4.startTime, t4.processingEnd);
      for (const t5 of n4) e2.add(t5);
    }
    const i2 = a2.length - 10;
    a2 = a2.filter((t4, n4) => e2.has(t4) || n4 >= i2 && t4.startTime > u2), g2 = false;
  };
  o2.m = (t3) => {
    const e2 = t3.startTime + t3.duration;
    let o3;
    u2 = Math.max(u2, t3.processingEnd);
    for (let i2 = s2.length - 1; i2 >= 0; i2--) {
      const a3 = s2[i2];
      if (Math.abs(e2 - a3.renderTime) <= 8) {
        o3 = a3, o3.startTime = Math.min(t3.startTime, o3.startTime), o3.processingStart = Math.min(t3.processingStart, o3.processingStart), o3.processingEnd = Math.max(t3.processingEnd, o3.processingEnd), n2.includeProcessedEventEntries && o3.entries.push(t3);
        break;
      }
    }
    o3 || (o3 = { startTime: t3.startTime, processingStart: t3.processingStart, processingEnd: t3.processingEnd, renderTime: e2, entries: n2.includeProcessedEventEntries ? [t3] : [] }, s2.push(o3)), t3.interactionId && d2.set(t3, o3), v2();
  }, o2.M = (t3) => {
    if (!h2.get(t3)) {
      const e2 = t3.entries.find((t4) => t4.target)?.target;
      if (e2) {
        const o3 = n2.generateTarget?.(e2) ?? i(e2);
        h2.set(t3, o3);
      } else {
        const n3 = t3.entries.find((t4) => t4.targetSelector)?.targetSelector;
        n3 && h2.set(t3, n3);
      }
    }
  };
  const T2 = (t3, n3) => {
    const e2 = [];
    for (const o3 of a2) if (!(o3.startTime + o3.duration < t3)) {
      if (o3.startTime > n3) break;
      e2.push(o3);
    }
    return e2;
  }, E2 = (t3) => {
    if (0 === t3.entries.length) {
      const n4 = t3.navigationStartTime || 0, o3 = { processedEventEntries: [], longAnimationFrameEntries: [], inputDelay: 0, processingDuration: 0, presentationDelay: t3.value, loadState: e(n4) };
      return Object.assign(t3, { attribution: o3 });
    }
    const n3 = t3.entries[0], i2 = d2.get(n3), a3 = Math.max(i2.processingStart, n3.startTime), r2 = Math.max(n3.startTime + n3.duration, a3), s4 = Math.min(i2.processingEnd, r2), c2 = i2.entries.sort((t4, n4) => t4.processingStart - n4.processingStart), f2 = T2(n3.startTime, s4), l2 = o2.p.get(n3.interactionId), u3 = { interactionTarget: h2.get(l2), interactionType: n3.name.startsWith("key") ? "keyboard" : "pointer", interactionTime: n3.startTime, nextPaintTime: r2, processedEventEntries: c2, longAnimationFrameEntries: f2, inputDelay: a3 - n3.startTime, processingDuration: s4 - a3, presentationDelay: r2 - s4, loadState: e(n3.startTime), longestScript: void 0, totalScriptDuration: void 0, totalStyleAndLayoutDuration: void 0, totalPaintDuration: void 0, totalUnattributedDuration: void 0 };
    return ((t4) => {
      const n4 = t4.interactionTime, e2 = t4.nextPaintTime;
      if (!t4.longAnimationFrameEntries?.length || !n4 || !e2) return;
      const o3 = t4.inputDelay, i3 = t4.processingDuration;
      let a4, r3, s5 = 0, c3 = 0, f3 = 0, l3 = 0;
      for (const e3 of t4.longAnimationFrameEntries) {
        c3 = c3 + e3.startTime + e3.duration - e3.styleAndLayoutStart;
        for (const t5 of e3.scripts) {
          const e4 = t5.startTime + t5.duration;
          if (e4 < n4) continue;
          const f4 = e4 - Math.max(n4, t5.startTime), u5 = t5.duration ? f4 / t5.duration * t5.forcedStyleAndLayoutDuration : 0;
          s5 += f4 - u5, c3 += u5, f4 > l3 && (r3 = t5.startTime < n4 + o3 ? "input-delay" : t5.startTime >= n4 + o3 + i3 ? "presentation-delay" : "processing-duration", a4 = t5, l3 = f4);
        }
      }
      const u4 = t4.longAnimationFrameEntries.at(-1), d3 = u4 ? u4.startTime + u4.duration : 0;
      d3 >= n4 + o3 + i3 && (f3 = e2 - d3), a4 && r3 && (t4.longestScript = { entry: a4, subpart: r3, intersectingDuration: l3 }), t4.totalScriptDuration = s5, t4.totalStyleAndLayoutDuration = c3, t4.totalPaintDuration = f3, t4.totalUnattributedDuration = e2 - n4 - s5 - c3 - f3;
    })(u3), Object.assign(t3, { attribution: u3 });
  };
  b(["long-animation-frame"], (t3) => {
    a2 = a2.concat(t3), v2();
  }, n2), ((t3, n3 = {}) => {
    if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
    const e2 = m();
    w(() => {
      N();
      let o3, i2 = y("INP");
      const a3 = r(n3, q), s4 = (e3, r2, s5, c2, f2) => {
        a3.D(), i2 = y("INP", -1, e3, r2, s5, c2, f2), o3 = l(t3, i2, x, n3.reportAllChanges);
      }, u3 = () => {
        const t4 = a3.S(i2.navigationType);
        t4 && t4.k !== i2.value && (i2.value = t4.k, i2.entries = t4.entries, o3());
      }, d3 = (t4) => {
        u3(), o3(true), s4("soft-navigation", t4.navigationId, t4.interactionId, t4.name, t4.startTime);
      }, h3 = (t4, n4 = false) => {
        W(() => {
          for (const n6 of t4) "soft-navigation" !== n6.entryType ? a3.l(n6) : d3(n6);
          u3(), n4 && o3(true);
        });
      }, g3 = ["event", "first-input"];
      M(n3) && g3.push("soft-navigation");
      const v3 = b(g3, h3, { ...n3, durationThreshold: n3.durationThreshold ?? 40 });
      o3 = l(t3, i2, x, n3.reportAllChanges), v3 && (e2.onHidden(() => {
        h3(v3.takeRecords(), true);
      }), f(() => {
        s4("back-forward-cache", i2.navigationId, i2.navigationInteractionId, i2.navigationURL, c());
      }));
    });
  })((n3) => {
    t2(E2(n3));
  }, n2);
};
var U = class {
  constructor() {
    __publicField(this, "m");
    __publicField(this, "u");
  }
  l(t2) {
    this.m?.(t2);
  }
};
var $ = [2500, 4e3];
var H = 50;
var V = [];
b(["resource"], (t2) => {
  for (const n2 of t2) V.push(n2), V.length > H && V.shift();
});
var z = (t2, e2 = {}) => {
  null != (e2 = Object.assign({}, e2)).resourceBufferSize && (H = e2.resourceBufferSize);
  const o2 = r(e2, U), a2 = /* @__PURE__ */ new WeakMap();
  M(e2) && (o2.u = /* @__PURE__ */ new Map()), o2.m = (t3) => {
    const n2 = t3.element;
    if (n2) {
      const o3 = e2.generateTarget?.(n2) ?? i(n2);
      a2.set(t3, o3);
    } else t3.id && a2.set(t3, `#${t3.id}`);
  };
  ((t3, n2 = {}) => {
    let e3 = false;
    const o3 = M(n2);
    w(() => {
      let i2, a3 = m(), s2 = y("LCP");
      const h2 = r(n2, U), g2 = (o4, r2, c2, f2, u2) => {
        s2 = y("LCP", -1, o4, r2, c2, f2, u2), i2 = l(t3, s2, $, n2.reportAllChanges), e3 = false, "soft-navigation" === o4 && (a3 = m(true));
      }, v2 = (t4) => {
        h2.u && t4.navigationId && T(h2.u, t4), e3 || i2(true), g2("soft-navigation", t4.navigationId, t4.interactionId, t4.name, t4.startTime);
        const n3 = t4.getLargestInteractionContentfulPaint?.();
        n3 && p2([n3]);
      }, p2 = (t4) => {
        n2.reportAllChanges || o3 || (t4 = t4.slice(-1));
        for (const n3 of t4) {
          if (!n3) continue;
          if ("soft-navigation" === n3.entryType) {
            v2(n3);
            continue;
          }
          let t5 = 0, e4 = [], o4 = n3.startTime;
          if ("largest-contentful-paint" === n3.entryType) t5 = Math.max(n3.startTime - d(), 0), h2.l(n3), e4 = [n3];
          else if ("interaction-contentful-paint" === n3.entryType) {
            const i3 = n3;
            if (!s2.navigationId) continue;
            if ("interactionId" in i3 && i3.interactionId != s2.navigationInteractionId) continue;
            o4 = i3.largestContentfulPaint?.renderTime || 0, t5 = Math.max(o4 - n3.startTime, 0), i3.largestContentfulPaint && (h2.l(i3.largestContentfulPaint), e4 = [i3.largestContentfulPaint]);
          }
          o4 < a3.firstHiddenTime && (s2.value = t5, s2.entries = e4, i2());
        }
      }, M2 = ["largest-contentful-paint"];
      o3 && M2.push("interaction-contentful-paint", "soft-navigation");
      const E2 = b(M2, p2);
      if (E2) {
        i2 = l(t3, s2, $, n2.reportAllChanges);
        const a4 = ["keydown", "click", "visibilitychange"], r2 = (t4) => {
          if (t4.isTrusted && !e3) {
            const t5 = s2.id;
            W(() => {
              if (!e3) {
                if (!o3) {
                  E2.disconnect();
                  for (const t6 of a4) removeEventListener(t6, r2, { capture: true });
                }
                t5 === s2.id && (e3 = true, i2(true));
              }
            });
          }
        };
        for (const t4 of a4) addEventListener(t4, r2, { capture: true });
        f((o4) => {
          g2("back-forward-cache", s2.navigationId, s2.navigationInteractionId, s2.navigationURL, c()), i2 = l(t3, s2, $, n2.reportAllChanges), u(() => {
            s2.value = performance.now() - o4.timeStamp, e3 = true, i2(true);
          });
        });
      }
    });
  })((e3) => {
    t2(((t3) => {
      let e4 = { timeToFirstByte: 0, resourceLoadDelay: 0, resourceLoadDuration: 0, elementRenderDelay: t3.value };
      if (t3.entries.length) {
        const i2 = t3.entries.at(-1), r2 = (t4) => t4.name === i2.url && (t4.requestStart || t4.startTime) <= i2.startTime, s2 = i2.url && (V.findLast(r2) || performance.getEntriesByType("resource").findLast(r2));
        let c2;
        e4.target = a2.get(i2), e4.lcpEntry = i2, i2.url && (e4.url = i2.url), s2 && (e4.lcpResourceEntry = s2);
        let f2 = 0, l2 = 0;
        if ("soft-navigation" !== t3.navigationType ? (c2 = n(), f2 = c2?.activationStart ?? 0, l2 = c2?.responseStart ?? 0) : (f2 = t3.navigationStartTime || 0, c2 = o2.u?.get(t3.navigationId)), c2) {
          const n2 = Math.max(0, l2 - f2), o3 = Math.max(n2, s2 ? (s2.requestStart || s2.startTime) - f2 : 0), i3 = Math.min(t3.value, Math.max(o3, s2 ? s2.responseEnd - f2 : 0));
          e4 = { ...e4, timeToFirstByte: n2, resourceLoadDelay: o3 - n2, resourceLoadDuration: i3 - o3, elementRenderDelay: t3.value - i3, navigationEntry: c2 };
        }
      }
      return Object.assign(t3, { attribution: e4 });
    })(e3));
  }, e2);
};
var G = [800, 1800];
var J = (t2) => {
  document.prerendering ? w(() => J(t2)) : "complete" !== document.readyState ? addEventListener("load", () => J(t2), true) : setTimeout(t2);
};
var K = (t2, e2 = {}) => {
  ((t3, e3 = {}) => {
    const o2 = M(e3);
    let i2 = y("TTFB"), a2 = l(t3, i2, G, e3.reportAllChanges);
    J(() => {
      const r2 = n();
      if (r2) {
        const n2 = r2.responseStart;
        i2.value = Math.max(n2 - d(), 0), i2.entries = [r2], a2(true), f(() => {
          i2 = y("TTFB", 0, "back-forward-cache", i2.navigationId, i2.navigationInteractionId, i2.navigationURL, c()), a2 = l(t3, i2, G, e3.reportAllChanges), a2(true);
        }), o2 && b(["soft-navigation"], (n3) => {
          n3.forEach((n4) => {
            n4.navigationId && (i2 = y("TTFB", 0, "soft-navigation", n4.navigationId, n4.interactionId, n4.name, n4.startTime), i2.entries = [n4], a2 = l(t3, i2, G, e3.reportAllChanges), a2(true));
          });
        }, e3);
      }
    });
  })((n2) => {
    t2(((t3) => {
      const n3 = t3.entries[0];
      let e3 = { waitingDuration: 0, cacheDuration: 0, dnsDuration: 0, connectionDuration: 0, requestDuration: 0, navigationEntry: n3 };
      if (t3.entries.length && n3 instanceof PerformanceNavigationTiming) {
        const o2 = n3.activationStart || 0, i2 = Math.max((n3.workerStart || n3.fetchStart || 0) - o2, 0), a2 = Math.max(n3.domainLookupStart - o2, 0), r2 = Math.max(n3.connectStart - o2, 0), s2 = Math.max(n3.connectEnd - o2, 0);
        e3 = { waitingDuration: i2, cacheDuration: a2 - i2, dnsDuration: r2 - a2, connectionDuration: s2 - r2, requestDuration: t3.value - s2, navigationEntry: n3 };
      }
      return Object.assign(t3, { attribution: e3 });
    })(n2));
  }, e2);
};

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/webVitals/webVitalsWithAttribution.js
var loadStateKey = "load_state";
var timeToFirstByteKey = "time_to_first_byte";
var WebVitalsWithAttribution = class {
  constructor(corePushMeasurement, webVitalConfig) {
    this.corePushMeasurement = corePushMeasurement;
    this.webVitalConfig = webVitalConfig;
  }
  initialize() {
    this.measureCLS();
    this.measureFCP();
    this.measureINP();
    this.measureLCP();
    this.measureTTFB();
  }
  measureCLS() {
    var _this$webVitalConfig;
    F((metric) => {
      const { loadState, largestShiftValue, largestShiftTime, largestShiftTarget } = metric.attribution;
      const values = this.buildInitialValues(metric);
      this.addIfPresent(values, "largest_shift_value", largestShiftValue);
      this.addIfPresent(values, "largest_shift_time", largestShiftTime);
      const context = this.buildInitialContext(metric);
      this.addIfPresent(context, loadStateKey, loadState);
      this.addIfPresent(context, "largest_shift_target", largestShiftTarget);
      this.pushMeasurement(values, context);
    }, { reportAllChanges: (_this$webVitalConfig = this.webVitalConfig) === null || _this$webVitalConfig === void 0 ? void 0 : _this$webVitalConfig.reportAllChanges });
  }
  measureFCP() {
    var _this$webVitalConfig2;
    _((metric) => {
      const { firstByteToFCP, timeToFirstByte, loadState } = metric.attribution;
      const values = this.buildInitialValues(metric);
      this.addIfPresent(values, "first_byte_to_fcp", firstByteToFCP);
      this.addIfPresent(values, timeToFirstByteKey, timeToFirstByte);
      const context = this.buildInitialContext(metric);
      this.addIfPresent(context, loadStateKey, loadState);
      this.pushMeasurement(values, context);
    }, { reportAllChanges: (_this$webVitalConfig2 = this.webVitalConfig) === null || _this$webVitalConfig2 === void 0 ? void 0 : _this$webVitalConfig2.reportAllChanges });
  }
  measureINP() {
    var _this$webVitalConfig4;
    R((metric) => {
      var _this$webVitalConfig3;
      const { interactionTime, presentationDelay, inputDelay, processingDuration, nextPaintTime, loadState, interactionTarget, interactionType, totalScriptDuration, totalStyleAndLayoutDuration, totalPaintDuration, totalUnattributedDuration, longestScript } = metric.attribution;
      const values = this.buildInitialValues(metric);
      this.addIfPresent(values, "interaction_time", interactionTime);
      this.addIfPresent(values, "presentation_delay", presentationDelay);
      this.addIfPresent(values, "input_delay", inputDelay);
      this.addIfPresent(values, "processing_duration", processingDuration);
      this.addIfPresent(values, "next_paint_time", nextPaintTime);
      this.addNumberIfDefined(values, "total_script_duration", totalScriptDuration);
      this.addNumberIfDefined(values, "total_style_and_layout_duration", totalStyleAndLayoutDuration);
      this.addNumberIfDefined(values, "total_paint_duration", totalPaintDuration);
      this.addNumberIfDefined(values, "total_unattributed_duration", totalUnattributedDuration);
      this.addNumberIfDefined(values, "longest_script_intersecting_duration", longestScript === null || longestScript === void 0 ? void 0 : longestScript.intersectingDuration);
      const context = this.buildInitialContext(metric);
      this.addIfPresent(context, loadStateKey, loadState);
      this.addIfPresent(context, "interaction_target", interactionTarget);
      this.addIfPresent(context, "interaction_type", interactionType);
      this.addIfPresent(context, "longest_script_subpart", longestScript === null || longestScript === void 0 ? void 0 : longestScript.subpart);
      this.addIfPresent(context, "longest_script_invoker_type", longestScript === null || longestScript === void 0 ? void 0 : longestScript.entry.invokerType);
      if ((_this$webVitalConfig3 = this.webVitalConfig) === null || _this$webVitalConfig3 === void 0 ? void 0 : _this$webVitalConfig3.trackAttributionSources) {
        this.addIfPresent(context, "longest_script_invoker", longestScript === null || longestScript === void 0 ? void 0 : longestScript.entry.invoker);
        this.addIfPresent(context, "longest_script_source_url", longestScript === null || longestScript === void 0 ? void 0 : longestScript.entry.sourceURL);
        this.addIfPresent(context, "longest_script_source_function_name", longestScript === null || longestScript === void 0 ? void 0 : longestScript.entry.sourceFunctionName);
        this.addIfPresent(context, "longest_script_source_char_position", (longestScript === null || longestScript === void 0 ? void 0 : longestScript.entry.sourceCharPosition) !== void 0 ? String(longestScript.entry.sourceCharPosition) : void 0);
      }
      this.pushMeasurement(values, context);
    }, { reportAllChanges: (_this$webVitalConfig4 = this.webVitalConfig) === null || _this$webVitalConfig4 === void 0 ? void 0 : _this$webVitalConfig4.reportAllChanges });
  }
  measureLCP() {
    var _this$webVitalConfig6;
    z((metric) => {
      var _this$webVitalConfig5;
      const { elementRenderDelay, resourceLoadDelay, resourceLoadDuration, timeToFirstByte, target, url, lcpResourceEntry } = metric.attribution;
      const values = this.buildInitialValues(metric);
      this.addIfPresent(values, "element_render_delay", elementRenderDelay);
      this.addIfPresent(values, "resource_load_delay", resourceLoadDelay);
      this.addIfPresent(values, "resource_load_duration", resourceLoadDuration);
      this.addIfPresent(values, timeToFirstByteKey, timeToFirstByte);
      const context = this.buildInitialContext(metric);
      this.addIfPresent(context, "element", target);
      if ((_this$webVitalConfig5 = this.webVitalConfig) === null || _this$webVitalConfig5 === void 0 ? void 0 : _this$webVitalConfig5.trackAttributionSources) {
        this.addIfPresent(context, "resource_url", url);
        this.addIfPresent(context, "resource_delivery_type", lcpResourceEntry === null || lcpResourceEntry === void 0 ? void 0 : lcpResourceEntry.deliveryType);
        this.addIfPresent(context, "resource_initiator_type", lcpResourceEntry === null || lcpResourceEntry === void 0 ? void 0 : lcpResourceEntry.initiatorType);
      }
      this.pushMeasurement(values, context);
    }, { reportAllChanges: (_this$webVitalConfig6 = this.webVitalConfig) === null || _this$webVitalConfig6 === void 0 ? void 0 : _this$webVitalConfig6.reportAllChanges });
  }
  measureTTFB() {
    var _this$webVitalConfig7;
    K((metric) => {
      const { dnsDuration, connectionDuration, requestDuration, waitingDuration, cacheDuration } = metric.attribution;
      const values = this.buildInitialValues(metric);
      this.addIfPresent(values, "dns_duration", dnsDuration);
      this.addIfPresent(values, "connection_duration", connectionDuration);
      this.addIfPresent(values, "request_duration", requestDuration);
      this.addIfPresent(values, "waiting_duration", waitingDuration);
      this.addIfPresent(values, "cache_duration", cacheDuration);
      const context = this.buildInitialContext(metric);
      this.pushMeasurement(values, context);
    }, { reportAllChanges: (_this$webVitalConfig7 = this.webVitalConfig) === null || _this$webVitalConfig7 === void 0 ? void 0 : _this$webVitalConfig7.reportAllChanges });
  }
  buildInitialValues(metric) {
    return {
      [metric.name.toLowerCase()]: metric.value,
      delta: metric.delta
    };
  }
  buildInitialContext(metric) {
    var _getItem;
    const navigationEntryId = (_getItem = getItem("com.grafana.faro.lastNavigationId", webStorageType.session)) !== null && _getItem !== void 0 ? _getItem : unknownString;
    return {
      id: metric.id,
      rating: metric.rating,
      navigation_type: metric.navigationType,
      navigation_entry_id: navigationEntryId
    };
  }
  pushMeasurement(values, context) {
    this.corePushMeasurement({
      type: "web-vitals",
      values
    }, { context });
  }
  addIfPresent(source, key, metric) {
    if (metric) source[key] = metric;
  }
  addNumberIfDefined(values, key, metric) {
    if (metric !== void 0) values[key] = metric;
  }
};

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/webVitals/instrumentation.js
var WebVitalsInstrumentation = class extends BaseInstrumentation {
  constructor(..._args) {
    super(..._args);
    this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals";
    this.version = VERSION;
  }
  initialize() {
    this.logDebug("Initializing");
    new WebVitalsWithAttribution(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize();
  }
};

// node_modules/@grafana/faro-web-sdk/dist/esm/config/getWebInstrumentations.js
function getWebInstrumentations(options = {}) {
  const instrumentations = [
    new UserActionInstrumentation(),
    new ErrorsInstrumentation(),
    new WebVitalsInstrumentation(),
    new SessionInstrumentation(),
    new ViewInstrumentation(),
    ...options.trackNavigation === false ? [] : [new NavigationInstrumentation()],
    new FrustrationInstrumentation()
  ];
  if (options.enablePerformanceInstrumentation !== false) instrumentations.unshift(new PerformanceInstrumentation());
  if (options.enableContentSecurityPolicyInstrumentation !== false) instrumentations.push(new CSPInstrumentation());
  if (options.captureConsole !== false) instrumentations.push(new ConsoleInstrumentation());
  return instrumentations;
}

// node_modules/@grafana/faro-web-sdk/dist/esm/consts.js
var defaultEventDomain = "browser";

// node_modules/@grafana/faro-web-sdk/dist/esm/instrumentations/errors/stackFrames/parseStacktrace.js
function parseStacktrace(error) {
  return { frames: getStackFramesFromError(error) };
}

// node_modules/@grafana/faro-web-sdk/dist/esm/metas/shared/uaParser.js
var import_ua_parser_js = __toESM(require_ua_parser());
var cachedUA;
var cachedResult;
function getUAResult() {
  const currentUA = typeof navigator !== "undefined" ? navigator.userAgent : "";
  if (cachedUA !== currentUA || !cachedResult) {
    cachedResult = new import_ua_parser_js.UAParser(currentUA).getResult();
    cachedUA = currentUA;
  }
  return cachedResult;
}

// node_modules/@grafana/faro-web-sdk/dist/esm/metas/browser/meta.js
var browserMeta = () => {
  const { browser, os, ua: userAgent } = getUAResult();
  const { name, version } = browser;
  const { name: osName, version: osVersion } = os;
  const language = navigator.language;
  const mobile = userAgent.includes("Mobi");
  const brands = getBrands();
  return { browser: {
    name: name !== null && name !== void 0 ? name : unknownString,
    version: version !== null && version !== void 0 ? version : unknownString,
    os: `${osName !== null && osName !== void 0 ? osName : unknownString} ${osVersion !== null && osVersion !== void 0 ? osVersion : unknownString}`,
    userAgent: userAgent !== null && userAgent !== void 0 ? userAgent : unknownString,
    language: language !== null && language !== void 0 ? language : unknownString,
    mobile,
    brands: brands !== null && brands !== void 0 ? brands : unknownString,
    viewportWidth: `${window.innerWidth}`,
    viewportHeight: `${window.innerHeight}`
  } };
  function getBrands() {
    if (!name || !version) return;
    if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands;
  }
};

// node_modules/@grafana/faro-web-sdk/dist/esm/metas/os/meta.js
var osMeta = () => {
  const { name, version } = getUAResult().os;
  if (!name && !version) return {};
  const os = {};
  if (name) os.name = name;
  if (version) os.version = version;
  return { os };
};

// node_modules/@grafana/faro-web-sdk/dist/esm/metas/sdk/meta.js
var sdkMeta = () => ({ sdk: {
  name: "faro-web",
  version: VERSION
} });

// node_modules/@grafana/faro-web-sdk/dist/esm/metas/k6/meta.js
var k6Meta = () => {
  const k6Properties = window.k6;
  return { k6: _objectSpread22({ isK6Browser: true }, (k6Properties === null || k6Properties === void 0 ? void 0 : k6Properties.testRunId) && { testRunId: k6Properties === null || k6Properties === void 0 ? void 0 : k6Properties.testRunId }) };
};

// node_modules/@grafana/faro-web-sdk/dist/esm/metas/page/meta.js
var currentHref;
var pageId;
function createPageMeta({ generatePageId, initialPageMeta } = {}) {
  const pageMeta = () => {
    const locationHref = location.href;
    if (isFunction(generatePageId) && currentHref !== locationHref) {
      currentHref = locationHref;
      pageId = generatePageId(location);
    }
    return { page: _objectSpread22(_objectSpread22({ url: locationHref }, pageId ? { id: pageId } : {}), initialPageMeta) };
  };
  return pageMeta;
}

// node_modules/@grafana/faro-web-sdk/dist/esm/utils/httpDate.js
var IMF_FIXDATE_PATTERN = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/;
var RFC850_DATE_PATTERN = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/;
var ASCTIME_DATE_PATTERN = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/;
var SHORT_WEEKDAYS = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat"
];
var LONG_WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];
var MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];
function getTimestamp({ weekday, day, month, year, hour, minute, second }) {
  if (year < 1900 || day < 1 || hour > 23 || minute > 59 || second > 60) return;
  const leapSecond = second === 60;
  const date = /* @__PURE__ */ new Date(0);
  date.setUTCFullYear(year, month, day);
  date.setUTCHours(hour, minute, leapSecond ? 59 : second, 0);
  if (date.getUTCDay() !== weekday || date.getUTCDate() !== day || date.getUTCMonth() !== month || date.getUTCFullYear() !== year || date.getUTCHours() !== hour || date.getUTCMinutes() !== minute || date.getUTCSeconds() !== (leapSecond ? 59 : second)) return;
  return date.getTime() + (leapSecond ? 1e3 : 0);
}
function compareDateParts(left, right) {
  return left.month - right.month || left.day - right.day || left.hour - right.hour || left.minute - right.minute || left.second - right.second || left.millisecond - right.millisecond;
}
function parseHttpDate(value, referenceTime) {
  const match = IMF_FIXDATE_PATTERN.exec(value);
  if (match) {
    const [, weekday2, day, month2, year2, hour2, minute2, second2] = match;
    return getTimestamp({
      weekday: SHORT_WEEKDAYS.indexOf(weekday2),
      day: Number(day),
      month: MONTHS.indexOf(month2),
      year: Number(year2),
      hour: Number(hour2),
      minute: Number(minute2),
      second: Number(second2)
    });
  }
  const obsoleteMatch = RFC850_DATE_PATTERN.exec(value);
  if (obsoleteMatch) {
    const [, weekday2, day, month2, shortYear, hour2, minute2, second2] = obsoleteMatch;
    const referenceDate = new Date(referenceTime);
    if (Number.isNaN(referenceDate.getTime())) return;
    const referenceYear = referenceDate.getUTCFullYear();
    let year2 = Math.floor(referenceYear / 100) * 100 + Number(shortYear);
    if (year2 < referenceYear) year2 += 100;
    const monthIndex = MONTHS.indexOf(month2);
    const candidateDateParts = {
      month: monthIndex,
      day: Number(day),
      hour: Number(hour2),
      minute: Number(minute2),
      second: Number(second2),
      millisecond: 0
    };
    const referenceDateParts = {
      month: referenceDate.getUTCMonth(),
      day: referenceDate.getUTCDate(),
      hour: referenceDate.getUTCHours(),
      minute: referenceDate.getUTCMinutes(),
      second: referenceDate.getUTCSeconds(),
      millisecond: referenceDate.getUTCMilliseconds()
    };
    if (year2 > referenceYear + 50 || year2 === referenceYear + 50 && compareDateParts(candidateDateParts, referenceDateParts) > 0) year2 -= 100;
    return getTimestamp({
      weekday: LONG_WEEKDAYS.indexOf(weekday2),
      day: Number(day),
      month: monthIndex,
      year: year2,
      hour: Number(hour2),
      minute: Number(minute2),
      second: Number(second2)
    });
  }
  const asctimeMatch = ASCTIME_DATE_PATTERN.exec(value);
  if (!asctimeMatch) return;
  const [, weekday, month, twoDigitDay, oneDigitDay, hour, minute, second, year] = asctimeMatch;
  return getTimestamp({
    weekday: SHORT_WEEKDAYS.indexOf(weekday),
    day: Number(twoDigitDay !== null && twoDigitDay !== void 0 ? twoDigitDay : oneDigitDay),
    month: MONTHS.indexOf(month),
    year: Number(year),
    hour: Number(hour),
    minute: Number(minute),
    second: Number(second)
  });
}

// node_modules/@grafana/faro-web-sdk/dist/esm/transports/fetch/deliveryQueue.js
var ReliableDeliveryQueue = class {
  constructor(options) {
    this.options = options;
    this.admitted = 0;
    this.inProgress = 0;
    this.sequence = 0;
    this.nextSendAt = 0;
    this.attemptQueue = [];
    this.waiting = [];
    this.unloading = false;
  }
  reserve() {
    var _this = this;
    if (this.admitted >= this.options.bufferSize) return;
    this.admitted++;
    const sequence = this.sequence++;
    let released = false;
    const release = () => {
      if (released) return;
      released = true;
      this.admitted--;
    };
    return {
      deliver: (function() {
        var _ref = _asyncToGenerator(function* (performAttempt) {
          const startedAt2 = _this.options.getNow();
          let attempts = 0;
          let failure;
          for (; ; ) {
            var _outcome$retryAfterMs, _this$options$onRetry, _this$options;
            const attemptsRemaining = _this.options.retry.maxAttempts - attempts;
            const outcome = yield _this.runAttempt(() => performAttempt(attemptsRemaining, _this.unloading), attempts > 0);
            attempts += outcome.attemptsMade;
            if (outcome.kind === "success") return {
              kind: "success",
              attempts,
              elapsedTimeMs: _this.options.getNow() - startedAt2
            };
            failure = outcome.failure;
            if (outcome.kind === "terminal" || _this.unloading) return {
              kind: "terminal",
              attempts,
              elapsedTimeMs: _this.options.getNow() - startedAt2,
              failure
            };
            if (attempts >= _this.options.retry.maxAttempts) return {
              kind: "terminal",
              attempts,
              elapsedTimeMs: _this.options.getNow() - startedAt2,
              failure,
              reason: "retries-exhausted"
            };
            if (outcome.retryAfterMs != null && outcome.retryAfterMs > _this.options.retry.maxBackoffMs) return {
              kind: "terminal",
              attempts,
              elapsedTimeMs: _this.options.getNow() - startedAt2,
              failure,
              reason: "retry-after-too-long"
            };
            const backoff = Math.min((_outcome$retryAfterMs = outcome.retryAfterMs) !== null && _outcome$retryAfterMs !== void 0 ? _outcome$retryAfterMs : _this.options.retry.initialBackoffMs * Math.pow(_this.options.retry.backoffMultiplier, attempts - 1), _this.options.retry.maxBackoffMs);
            (_this$options$onRetry = (_this$options = _this.options).onRetry) === null || _this$options$onRetry === void 0 || _this$options$onRetry.call(_this$options, backoff, attempts + 1);
            if (yield _this.waitForTurn(sequence, backoff)) {
              const attemptsRemaining2 = _this.options.retry.maxAttempts - attempts;
              const flushOutcome = yield _this.runAttempt(() => performAttempt(attemptsRemaining2, true));
              attempts += flushOutcome.attemptsMade;
              return {
                kind: flushOutcome.kind === "success" ? "success" : "terminal",
                attempts,
                elapsedTimeMs: _this.options.getNow() - startedAt2,
                failure: flushOutcome.kind === "success" ? void 0 : flushOutcome.failure
              };
            }
          }
        });
        return function deliver(_x) {
          return _ref.apply(this, arguments);
        };
      })(),
      release
    };
  }
  flush() {
    this.unloading = true;
    this.nextSendAt = 0;
    const waiting = this.waiting.splice(0);
    if (this.redeliveryTimer != null) {
      clearTimeout(this.redeliveryTimer);
      this.redeliveryTimer = void 0;
    }
    if (this.waitingTimer != null) {
      clearTimeout(this.waitingTimer);
      this.waitingTimer = void 0;
    }
    for (const delivery of waiting) delivery.resolve(true);
    this.runNextAttempt();
  }
  resume() {
    this.unloading = false;
  }
  runAttempt(perform, isRedelivery = false) {
    return new Promise((resolve, reject) => {
      const run = () => {
        this.inProgress++;
        const onSettled = () => {
          this.inProgress--;
          this.runNextAttempt();
        };
        perform().then((value) => {
          onSettled();
          resolve(value);
        }, (error) => {
          onSettled();
          reject(error);
        });
      };
      this.attemptQueue.push({
        run,
        isRedelivery
      });
      this.runNextAttempt();
    });
  }
  runNextAttempt() {
    if (this.redeliveryTimer != null) {
      clearTimeout(this.redeliveryTimer);
      this.redeliveryTimer = void 0;
    }
    while (this.inProgress < this.options.concurrency && this.attemptQueue.length > 0) {
      const now = this.options.getNow();
      const runnableIndex = this.attemptQueue.findIndex(({ isRedelivery }) => this.unloading || !isRedelivery || now >= this.nextSendAt);
      if (runnableIndex < 0) {
        this.redeliveryTimer = setTimeout(() => {
          this.redeliveryTimer = void 0;
          this.runNextAttempt();
        }, Math.max(0, this.nextSendAt - now));
        return;
      }
      const [attempt] = this.attemptQueue.splice(runnableIndex, 1);
      if (attempt.isRedelivery && !this.unloading) this.nextSendAt = now + 1;
      attempt.run();
    }
  }
  waitForTurn(sequence, delayMs) {
    const jitteredDelay = Math.min(delayMs * (1 + this.options.getRandom() * 0.2), this.options.retry.maxBackoffMs);
    return new Promise((resolve) => {
      this.waiting.push({
        sequence,
        readyAt: this.options.getNow() + jitteredDelay,
        resolve
      });
      this.waiting.sort((left, right) => left.readyAt === right.readyAt ? left.sequence - right.sequence : left.readyAt - right.readyAt);
      if (this.waitingTimer != null) {
        clearTimeout(this.waitingTimer);
        this.waitingTimer = void 0;
      }
      this.scheduleNext();
    });
  }
  scheduleNext() {
    if (this.waitingTimer != null || this.waiting.length === 0) return;
    const next = this.waiting[0];
    const releaseAt = next.readyAt;
    this.waitingTimer = setTimeout(() => {
      this.waitingTimer = void 0;
      const waitingIndex = this.waiting.indexOf(next);
      if (waitingIndex >= 0) this.waiting.splice(waitingIndex, 1);
      next.resolve(false);
      this.scheduleNext();
    }, Math.max(0, releaseAt - this.options.getNow()));
  }
};

// node_modules/@grafana/faro-web-sdk/dist/esm/_virtual/_@oxc-project_runtime@0.156.0/helpers/esm/objectWithoutPropertiesLoose.js
function _objectWithoutPropertiesLoose(r2, e2) {
  if (null == r2) return {};
  var t2 = {};
  for (var n2 in r2) if ({}.hasOwnProperty.call(r2, n2)) {
    if (e2.includes(n2)) continue;
    t2[n2] = r2[n2];
  }
  return t2;
}

// node_modules/@grafana/faro-web-sdk/dist/esm/_virtual/_@oxc-project_runtime@0.156.0/helpers/esm/objectWithoutProperties.js
function _objectWithoutProperties(e2, t2) {
  if (null == e2) return {};
  var o2, r2, i2 = _objectWithoutPropertiesLoose(e2, t2);
  if (Object.getOwnPropertySymbols) {
    var s2 = Object.getOwnPropertySymbols(e2);
    for (r2 = 0; r2 < s2.length; r2++) o2 = s2[r2], t2.includes(o2) || {}.propertyIsEnumerable.call(e2, o2) && (i2[o2] = e2[o2]);
  }
  return i2;
}

// node_modules/@grafana/faro-web-sdk/dist/esm/transports/fetch/transport.js
var _excluded = ["headers"];
var _excluded2 = ["keepalive", "signal"];
var DEFAULT_BUFFER_SIZE = 30;
var DEFAULT_CONCURRENCY = 5;
var DEFAULT_MAX_ATTEMPTS = 3;
var DEFAULT_INITIAL_BACKOFF_MS = 1e3;
var DEFAULT_MAX_BACKOFF_MS = 3e4;
var DEFAULT_BACKOFF_MULTIPLIER = 2;
var DEFAULT_REQUEST_TIMEOUT_MS = 1e4;
var RETRYABLE_STATUS_CODES = /* @__PURE__ */ new Set([
  408,
  425,
  429,
  500,
  502,
  503,
  504
]);
var WAIT_INTERVAL_STATUS_CODES = /* @__PURE__ */ new Set([429, 503]);
var BEACON_BODY_SIZE_LIMIT = 6e4;
var MAX_KEEPALIVE_REQUESTS = 9;
var ACCEPTED = 202;
var pendingKeepaliveBodySize = 0;
var pendingKeepaliveRequests = 0;
var RequestTimeoutError = class extends Error {
};
function getBodyByteSize(body) {
  return typeof TextEncoder === "undefined" ? body.length : new TextEncoder().encode(body).byteLength;
}
var FetchTransport = class extends BaseTransport {
  constructor(options) {
    var _options$getNow, _options$requestTimeo, _options$requestCompr, _options$bufferSize, _options$concurrency, _options$retry$maxAtt, _options$retry, _ref, _options$retry$initia, _options$retry2, _options$retry$maxBac, _options$retry3, _options$retry$backof, _options$retry4, _options$getRandom, _options$bufferSize2, _options$concurrency2;
    super();
    this.options = options;
    this.name = "@grafana/faro-web-sdk:transport-fetch";
    this.version = VERSION;
    this.pendingCustomSends = 0;
    this.getNow = (_options$getNow = options.getNow) !== null && _options$getNow !== void 0 ? _options$getNow : Date.now;
    this.requestTimeoutMs = (_options$requestTimeo = options.requestTimeoutMs) !== null && _options$requestTimeo !== void 0 ? _options$requestTimeo : DEFAULT_REQUEST_TIMEOUT_MS;
    this.compressionEnabled = ((_options$requestCompr = options.requestCompression) !== null && _options$requestCompr !== void 0 ? _options$requestCompr : false) && typeof CompressionStream !== "undefined";
    if (options.requestCompression && !this.compressionEnabled) this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed.");
    if (this.requestTimeoutMs > 0 && typeof AbortController === "undefined") this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout.");
    this.deliveryQueue = new ReliableDeliveryQueue({
      bufferSize: (_options$bufferSize = options.bufferSize) !== null && _options$bufferSize !== void 0 ? _options$bufferSize : DEFAULT_BUFFER_SIZE,
      concurrency: (_options$concurrency = options.concurrency) !== null && _options$concurrency !== void 0 ? _options$concurrency : DEFAULT_CONCURRENCY,
      retry: {
        maxAttempts: (_options$retry$maxAtt = (_options$retry = options.retry) === null || _options$retry === void 0 ? void 0 : _options$retry.maxAttempts) !== null && _options$retry$maxAtt !== void 0 ? _options$retry$maxAtt : DEFAULT_MAX_ATTEMPTS,
        initialBackoffMs: (_ref = (_options$retry$initia = (_options$retry2 = options.retry) === null || _options$retry2 === void 0 ? void 0 : _options$retry2.initialBackoffMs) !== null && _options$retry$initia !== void 0 ? _options$retry$initia : options.defaultRateLimitBackoffMs) !== null && _ref !== void 0 ? _ref : DEFAULT_INITIAL_BACKOFF_MS,
        maxBackoffMs: (_options$retry$maxBac = (_options$retry3 = options.retry) === null || _options$retry3 === void 0 ? void 0 : _options$retry3.maxBackoffMs) !== null && _options$retry$maxBac !== void 0 ? _options$retry$maxBac : DEFAULT_MAX_BACKOFF_MS,
        backoffMultiplier: (_options$retry$backof = (_options$retry4 = options.retry) === null || _options$retry4 === void 0 ? void 0 : _options$retry4.backoffMultiplier) !== null && _options$retry$backof !== void 0 ? _options$retry$backof : DEFAULT_BACKOFF_MULTIPLIER
      },
      getNow: this.getNow,
      getRandom: (_options$getRandom = options.getRandom) !== null && _options$getRandom !== void 0 ? _options$getRandom : Math.random,
      onRetry: (delayMs, nextAttempt) => {
        this.logDebug(`Retrying failed request after ${delayMs}ms. Attempt ${nextAttempt}.`);
      }
    });
    this.customPromiseBuffer = createPromiseBuffer({
      size: (_options$bufferSize2 = options.bufferSize) !== null && _options$bufferSize2 !== void 0 ? _options$bufferSize2 : DEFAULT_BUFFER_SIZE,
      concurrency: (_options$concurrency2 = options.concurrency) !== null && _options$concurrency2 !== void 0 ? _options$concurrency2 : DEFAULT_CONCURRENCY
    });
    this.defaultPromiseBuffer = { add: (producer) => {
      if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(producer);
      const reservation = this.deliveryQueue.reserve();
      if (!reservation) throw new Error("Task buffer full");
      return this.runBufferedTask(reservation, producer);
    } };
    this.defaultBufferAdd = this.defaultPromiseBuffer.add;
    this.promiseBuffer = this.defaultPromiseBuffer;
    if (typeof window !== "undefined") {
      window.addEventListener("pagehide", () => this.deliveryQueue.flush());
      window.addEventListener("pageshow", (event) => {
        if (event.persisted) this.deliveryQueue.resume();
      });
    }
  }
  send(items) {
    var _this = this;
    return _asyncToGenerator(function* () {
      const buffer = _this.promiseBuffer;
      if (buffer === _this.defaultPromiseBuffer && buffer.add === _this.defaultBufferAdd) {
        yield _this.deliver(items);
        return;
      }
      _this.pendingCustomSends++;
      try {
        yield buffer.add(() => _this.deliver(items));
      } catch (error) {
        _this.logError("Permanent delivery failure", {
          error,
          attempts: 0,
          elapsedTimeMs: 0
        });
      } finally {
        _this.pendingCustomSends--;
      }
    })();
  }
  runBufferedTask(reservation, producer) {
    return _asyncToGenerator(function* () {
      let result = void 0;
      try {
        yield reservation.deliver(_asyncToGenerator(function* () {
          result = yield producer();
          return {
            kind: "success",
            attemptsMade: 1
          };
        }));
        return result;
      } finally {
        reservation.release();
      }
    })();
  }
  deliver(items) {
    var _this2 = this;
    return _asyncToGenerator(function* () {
      const reservation = _this2.deliveryQueue.reserve();
      if (!reservation) {
        _this2.logError("Permanent delivery failure", {
          error: "Reliable delivery queue is full",
          attempts: 0,
          elapsedTimeMs: 0
        });
        return;
      }
      try {
        const prepared = yield _this2.prepareRequest(items);
        const outcome = yield reservation.deliver((attemptsRemaining, unloading) => _this2.performAttempt(prepared, attemptsRemaining, unloading));
        if (outcome.kind === "terminal") _this2.logError(outcome.reason === "retries-exhausted" ? "Delivery retries exhausted" : "Permanent delivery failure", _objectSpread22(_objectSpread22({}, outcome.failure), {}, {
          reason: outcome.reason,
          attempts: outcome.attempts,
          elapsedTimeMs: outcome.elapsedTimeMs
        }));
      } catch (error) {
        _this2.logError("Permanent delivery failure", {
          error,
          attempts: 0,
          elapsedTimeMs: 0
        });
      } finally {
        reservation.release();
      }
    })();
  }
  getIgnoreUrls() {
    var _this$config$ignoreUr;
    return [this.options.url].concat((_this$config$ignoreUr = this.config.ignoreUrls) !== null && _this$config$ignoreUr !== void 0 ? _this$config$ignoreUr : []);
  }
  isBatched() {
    return true;
  }
  prepareRequest(items) {
    var _this3 = this;
    return _asyncToGenerator(function* () {
      var _transportBody$meta$s, _this$options$request;
      const transportBody = getTransportBody(items);
      const sessionId = (_transportBody$meta$s = transportBody.meta.session) === null || _transportBody$meta$s === void 0 ? void 0 : _transportBody$meta$s.id;
      const jsonBody = JSON.stringify(transportBody);
      const _ref2 = (_this$options$request = _this3.options.requestOptions) !== null && _this$options$request !== void 0 ? _this$options$request : {}, { headers = {} } = _ref2, requestOptions = _objectWithoutProperties(_ref2, _excluded);
      const { keepalive: _keepalive, signal: _signal } = requestOptions, requestOptionsWithoutManagedFields = _objectWithoutProperties(requestOptions, _excluded2);
      const resolvedHeaders = {};
      for (const [key, value] of Object.entries(headers)) resolvedHeaders[key] = typeof value === "function" ? yield value() : value;
      let body = jsonBody;
      let bodySize = getBodyByteSize(jsonBody);
      const compressionHeaders = {};
      if (_this3.compressionEnabled) {
        body = yield _this3.compress(jsonBody);
        bodySize = body.size;
        compressionHeaders["Content-Encoding"] = "gzip";
      }
      return {
        bodySize,
        sessionId,
        requestInit: _objectSpread22({
          method: "POST",
          headers: _objectSpread22(_objectSpread22(_objectSpread22(_objectSpread22(_objectSpread22({ "Content-Type": "application/json" }, compressionHeaders), resolvedHeaders), _this3.options.apiKey ? { "x-api-key": _this3.options.apiKey } : {}), sessionId ? { "x-faro-session-id": sessionId } : {}), {}, { "Idempotency-Key": genShortID(20) }),
          body
        }, requestOptionsWithoutManagedFields)
      };
    })();
  }
  performAttempt(prepared, attemptsRemaining, unloading) {
    var _this4 = this;
    return _asyncToGenerator(function* () {
      var _this$options$request2;
      const callerSignal = (_this$options$request2 = _this4.options.requestOptions) === null || _this$options$request2 === void 0 ? void 0 : _this$options$request2.signal;
      if (callerSignal === null || callerSignal === void 0 ? void 0 : callerSignal.aborted) return {
        kind: "terminal",
        failure: { error: callerSignal.reason },
        attemptsMade: 0
      };
      let attemptsMade = 0;
      try {
        var _this$options$request3;
        const response = yield _this4.fetchWithKeepaliveFallback(prepared.requestInit, prepared.bodySize, unloading ? true : (_this$options$request3 = _this4.options.requestOptions) === null || _this$options$request3 === void 0 ? void 0 : _this$options$request3.keepalive, attemptsRemaining, () => attemptsMade++);
        _this4.handleResponse(response, prepared.sessionId);
        if (response.status >= 200 && response.status < 300) return {
          kind: "success",
          attemptsMade
        };
        const failure = { status: response.status };
        if (!RETRYABLE_STATUS_CODES.has(response.status) || unloading) return {
          kind: "terminal",
          failure,
          attemptsMade
        };
        return {
          kind: "retry",
          failure,
          attemptsMade,
          retryAfterMs: WAIT_INTERVAL_STATUS_CODES.has(response.status) ? _this4.getRetryAfterDelayMs(response) : void 0
        };
      } catch (error) {
        const failure = { error };
        if ((callerSignal === null || callerSignal === void 0 ? void 0 : callerSignal.aborted) || !_this4.isFetchNetworkError(error) || unloading) return {
          kind: "terminal",
          failure,
          attemptsMade
        };
        return {
          kind: "retry",
          failure,
          attemptsMade
        };
      }
    })();
  }
  fetchWithKeepaliveFallback(requestInit, bodySize, configuredKeepalive, attemptsRemaining, onFetch) {
    var _this5 = this;
    return _asyncToGenerator(function* () {
      const startedAt2 = _this5.getNow();
      const reservation = _this5.reserveKeepalive(bodySize, configuredKeepalive);
      try {
        return yield _this5.fetchWithTimeout(_objectSpread22(_objectSpread22({}, requestInit), {}, { keepalive: reservation.keepalive }), _this5.requestTimeoutMs, onFetch);
      } catch (error) {
        var _this$options$request4;
        if (reservation.keepalive && attemptsRemaining > 1 && _this5.isFetchNetworkError(error) && !(error instanceof RequestTimeoutError) && !((_this$options$request4 = _this5.options.requestOptions) === null || _this$options$request4 === void 0 || (_this$options$request4 = _this$options$request4.signal) === null || _this$options$request4 === void 0 ? void 0 : _this$options$request4.aborted)) {
          _this5.logDebug("Retrying failed keepalive request with keepalive disabled.");
          const remainingTimeoutMs = _this5.requestTimeoutMs - (_this5.getNow() - startedAt2);
          return _this5.fetchWithTimeout(_objectSpread22(_objectSpread22({}, requestInit), {}, { keepalive: false }), remainingTimeoutMs, onFetch);
        }
        throw error;
      } finally {
        reservation.release();
      }
    })();
  }
  fetchWithTimeout(requestInit, timeoutMs, onFetch) {
    var _this6 = this;
    return _asyncToGenerator(function* () {
      var _this$options$request5;
      const callerSignal = (_this$options$request5 = _this6.options.requestOptions) === null || _this$options$request5 === void 0 ? void 0 : _this$options$request5.signal;
      if (_this6.requestTimeoutMs <= 0 || typeof AbortController === "undefined") {
        onFetch();
        return fetch(_this6.options.url, _objectSpread22(_objectSpread22({}, requestInit), {}, { signal: callerSignal }));
      }
      if (timeoutMs <= 0) throw new RequestTimeoutError("Request timed out");
      const controller = new AbortController();
      const abortFromCaller = () => controller.abort(callerSignal === null || callerSignal === void 0 ? void 0 : callerSignal.reason);
      callerSignal === null || callerSignal === void 0 || callerSignal.addEventListener("abort", abortFromCaller, { once: true });
      let timedOut = false;
      const timeout = setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, timeoutMs);
      try {
        onFetch();
        return yield fetch(_this6.options.url, _objectSpread22(_objectSpread22({}, requestInit), {}, { signal: controller.signal }));
      } catch (error) {
        if (timedOut && !(callerSignal === null || callerSignal === void 0 ? void 0 : callerSignal.aborted)) throw new RequestTimeoutError("Request timed out");
        throw error;
      } finally {
        clearTimeout(timeout);
        callerSignal === null || callerSignal === void 0 || callerSignal.removeEventListener("abort", abortFromCaller);
      }
    })();
  }
  getRetryAfterDelayMs(response) {
    const value = response.headers.get("Retry-After");
    if (!value) return;
    if (/^\d+$/.test(value)) {
      const delay = Number(value) * 1e3;
      return Number.isFinite(delay) ? delay : Number.POSITIVE_INFINITY;
    }
    const now = this.getNow();
    const retryAt = parseHttpDate(value, now);
    return retryAt == null ? void 0 : Math.max(0, retryAt - now);
  }
  reserveKeepalive(bodySize, configuredKeepalive) {
    if (configuredKeepalive === false || bodySize > BEACON_BODY_SIZE_LIMIT || pendingKeepaliveBodySize + bodySize > BEACON_BODY_SIZE_LIMIT || pendingKeepaliveRequests >= MAX_KEEPALIVE_REQUESTS) return {
      keepalive: false,
      release: noop
    };
    pendingKeepaliveBodySize += bodySize;
    pendingKeepaliveRequests++;
    let released = false;
    return {
      keepalive: true,
      release: () => {
        if (!released) {
          released = true;
          pendingKeepaliveBodySize -= bodySize;
          pendingKeepaliveRequests--;
        }
      }
    };
  }
  handleResponse(response, requestSessionId) {
    if (response.status === ACCEPTED && response.headers.get("X-Faro-Session-Status") === "invalid") this.extendFaroSession(this.config, this.logDebug.bind(this), requestSessionId);
    response.text().catch(noop);
  }
  isFetchNetworkError(error) {
    return error instanceof TypeError || error instanceof RequestTimeoutError || error instanceof DOMException && error.name === "AbortError";
  }
  compress(body) {
    return _asyncToGenerator(function* () {
      const stream = new ReadableStream({ start(controller) {
        controller.enqueue(new TextEncoder().encode(body));
        controller.close();
      } }).pipeThrough(new CompressionStream("gzip"));
      const chunks = [];
      const reader = stream.getReader();
      for (; ; ) {
        const { done, value } = yield reader.read();
        if (done) return new Blob(chunks);
        chunks.push(value);
      }
    })();
  }
  extendFaroSession(config, logDebug, requestSessionId) {
    var _this$metas$value$ses, _fetchUserSession;
    const sessionTrackingConfig = config.sessionTracking;
    if (!(sessionTrackingConfig === null || sessionTrackingConfig === void 0 ? void 0 : sessionTrackingConfig.enabled)) {
      logDebug("Session expired.");
      return;
    }
    const { fetchUserSession, storeUserSession } = getSessionManagerByConfig(sessionTrackingConfig);
    const currentSessionId = (_this$metas$value$ses = this.metas.value.session) === null || _this$metas$value$ses === void 0 ? void 0 : _this$metas$value$ses.id;
    const storedSessionId = (_fetchUserSession = fetchUserSession()) === null || _fetchUserSession === void 0 ? void 0 : _fetchUserSession.sessionId;
    if (!requestSessionId || requestSessionId !== currentSessionId || requestSessionId !== storedSessionId) {
      logDebug("Ignoring stale or cross-tab session-invalid response; request session no longer current.");
      return;
    }
    getUserSessionUpdater({
      fetchUserSession,
      storeUserSession
    })({ forceSessionExtend: true });
    logDebug("Session expired; created new session.");
  }
};

// node_modules/@grafana/faro-web-sdk/dist/esm/config/makeCoreConfig.js
var _excluded3 = [
  "dedupe",
  "eventDomain",
  "globalObjectKey",
  "instrumentations",
  "internalLoggerLevel",
  "isolate",
  "logArgsSerializer",
  "metas",
  "paused",
  "preventGlobalExposure",
  "unpatchedConsole",
  "url",
  "experimental"
];
function makeCoreConfig(browserConfig) {
  var _browserConfig$userAc, _browserConfig$userAc2, _browserConfig$userAc3, _browserConfig$userAc4, _browserConfig$ignore, _experimental$trackNa;
  const transports = [];
  const internalLogger2 = createInternalLogger(browserConfig.unpatchedConsole, browserConfig.internalLoggerLevel);
  if (browserConfig.transports) {
    if (browserConfig.url || browserConfig.apiKey) internalLogger2.error('if "transports" is defined, "url" and "apiKey" should not be defined');
    transports.push(...browserConfig.transports);
  } else if (browserConfig.url) transports.push(new FetchTransport({
    url: browserConfig.url,
    apiKey: browserConfig.apiKey,
    requestCompression: browserConfig.requestCompression
  }));
  else internalLogger2.error('either "url" or "transports" must be defined');
  const { dedupe = true, eventDomain = defaultEventDomain, globalObjectKey = defaultGlobalObjectKey, instrumentations, internalLoggerLevel = defaultInternalLoggerLevel, isolate = false, logArgsSerializer = defaultLogArgsSerializer, metas = createDefaultMetas(browserConfig), paused = false, preventGlobalExposure = false, unpatchedConsole: unpatchedConsole2 = defaultUnpatchedConsole, url: browserConfigUrl, experimental } = browserConfig, restProperties = _objectWithoutProperties(browserConfig, _excluded3);
  const resolvedInstrumentations = instrumentations !== null && instrumentations !== void 0 ? instrumentations : getWebInstrumentations({ trackNavigation: experimental === null || experimental === void 0 ? void 0 : experimental.trackNavigation });
  const instrumentationsWithLegacyOptOut = (experimental === null || experimental === void 0 ? void 0 : experimental.trackNavigation) === false ? resolvedInstrumentations.filter(({ name }) => name !== "@grafana/faro-web-sdk:instrumentation-navigation") : resolvedInstrumentations;
  const userActionsInstrumentation = {
    dataAttributeName: normalizeDataAttributeName((_browserConfig$userAc = (_browserConfig$userAc2 = browserConfig.userActionsInstrumentation) === null || _browserConfig$userAc2 === void 0 ? void 0 : _browserConfig$userAc2.dataAttributeName) !== null && _browserConfig$userAc !== void 0 ? _browserConfig$userAc : userActionDataAttribute),
    excludeItem: (_browserConfig$userAc3 = browserConfig.userActionsInstrumentation) === null || _browserConfig$userAc3 === void 0 ? void 0 : _browserConfig$userAc3.excludeItem,
    initialActivityTimeout: normalizeInitialActivityTimeout((_browserConfig$userAc4 = browserConfig.userActionsInstrumentation) === null || _browserConfig$userAc4 === void 0 ? void 0 : _browserConfig$userAc4.initialActivityTimeout, 100, (message) => internalLogger2.warn(message))
  };
  return _objectSpread22(_objectSpread22({}, restProperties), {}, {
    batching: _objectSpread22(_objectSpread22({}, defaultBatchingConfig), browserConfig.batching),
    dedupe,
    globalObjectKey,
    instrumentations: instrumentationsWithLegacyOptOut,
    internalLoggerLevel,
    isolate,
    logArgsSerializer,
    metas,
    parseStacktrace,
    paused,
    preventGlobalExposure,
    transports,
    unpatchedConsole: unpatchedConsole2,
    eventDomain,
    ignoreUrls: [
      ...(_browserConfig$ignore = browserConfig.ignoreUrls) !== null && _browserConfig$ignore !== void 0 ? _browserConfig$ignore : [],
      ...browserConfigUrl ? [browserConfigUrl] : [],
      /\/collect(?:\/[\w]*)?$/
    ],
    sessionTracking: _objectSpread22(_objectSpread22(_objectSpread22({}, defaultSessionTrackingConfig), browserConfig.sessionTracking), crateSessionMeta({
      trackGeolocation: browserConfig.trackGeolocation,
      sessionTracking: browserConfig.sessionTracking
    })),
    experimental: { trackNavigation: (_experimental$trackNa = experimental === null || experimental === void 0 ? void 0 : experimental.trackNavigation) !== null && _experimental$trackNa !== void 0 ? _experimental$trackNa : true },
    userActionsInstrumentation
  });
}
function createDefaultMetas(browserConfig) {
  var _browserConfig$pageTr, _browserConfig$metas, _window;
  const { page, generatePageId } = (_browserConfig$pageTr = browserConfig === null || browserConfig === void 0 ? void 0 : browserConfig.pageTracking) !== null && _browserConfig$pageTr !== void 0 ? _browserConfig$pageTr : {};
  const initialMetas = [
    browserMeta,
    osMeta,
    createPageMeta({
      generatePageId,
      initialPageMeta: page
    }),
    ...(_browserConfig$metas = browserConfig.metas) !== null && _browserConfig$metas !== void 0 ? _browserConfig$metas : [],
    sdkMeta
  ];
  if (isObject((_window = window) === null || _window === void 0 ? void 0 : _window.k6)) return [...initialMetas, k6Meta];
  return initialMetas;
}
function crateSessionMeta({ trackGeolocation, sessionTracking }) {
  var _sessionTracking$sess;
  const overrides = {};
  if (isBoolean(trackGeolocation)) overrides.geoLocationTrackingEnabled = trackGeolocation;
  if (isEmpty(overrides)) return {};
  return { session: _objectSpread22(_objectSpread22({}, (_sessionTracking$sess = sessionTracking === null || sessionTracking === void 0 ? void 0 : sessionTracking.session) !== null && _sessionTracking$sess !== void 0 ? _sessionTracking$sess : {}), {}, { overrides }) };
}

// node_modules/@grafana/faro-web-sdk/dist/esm/initialize.js
function initializeFaro2(config) {
  const coreConfig = makeCoreConfig(config);
  if (!coreConfig) return;
  return initializeFaro(coreConfig);
}

// faro.ts
var faro2 = initializeFaro2({
  url: "https://faro-collector-prod-us-west-0.grafana.net/collect/62a3f407402f1007cfddb21f5b6a570c",
  app: {
    name: "Untangle",
    version: "1.0.0",
    environment: location.hostname === "localhost" ? "development" : "production"
  },
  instrumentations: [...getWebInstrumentations()]
});

// index.ts
var $2 = (id) => document.getElementById(id);
var cv = $2("c");
var ctx = cv.getContext("2d");
var S2 = {
  mode: "plane",
  level: 1,
  n: 10,
  pos: [],
  edges: [],
  faces: [],
  bad: /* @__PURE__ */ new Set(),
  moves: 0,
  drag: -1,
  moved: false,
  W: 400,
  Rv: [1, 0, 0, 0, 1, 0, 0, 0, 1],
  rot: false,
  lx: 0,
  ly: 0,
  crossCount: 0,
  zoom: 1,
  ox: 0,
  oy: 0,
  pan: false
};
var css = (k2) => getComputedStyle(document.documentElement).getPropertyValue(k2).trim();

// vec.ts
var cr3 = (a2, b2) => ({ x: a2.y * b2.z - a2.z * b2.y, y: a2.z * b2.x - a2.x * b2.z, z: a2.x * b2.y - a2.y * b2.x });
var dot = (a2, b2) => a2.x * b2.x + a2.y * b2.y + a2.z * b2.z;
var len = (a2) => Math.hypot(a2.x, a2.y, a2.z);
var unit = (a2) => {
  const l2 = len(a2) || 1;
  return { x: a2.x / l2, y: a2.y / l2, z: a2.z / l2 };
};
var mul = (M2, N2) => {
  const R3 = [];
  for (let i2 = 0; i2 < 3; i2++) for (let j2 = 0; j2 < 3; j2++) R3.push(M2[3 * i2] * N2[j2] + M2[3 * i2 + 1] * N2[3 + j2] + M2[3 * i2 + 2] * N2[6 + j2]);
  return R3;
};
var rotY = (a2) => [Math.cos(a2), 0, Math.sin(a2), 0, 1, 0, -Math.sin(a2), 0, Math.cos(a2)];
var rotX = (a2) => [1, 0, 0, 0, Math.cos(a2), -Math.sin(a2), 0, Math.sin(a2), Math.cos(a2)];
var proj = (p2) => ({ x: S2.Rv[0] * p2.x + S2.Rv[1] * p2.y + S2.Rv[2] * p2.z, y: S2.Rv[3] * p2.x + S2.Rv[4] * p2.y + S2.Rv[5] * p2.z, z: S2.Rv[6] * p2.x + S2.Rv[7] * p2.y + S2.Rv[8] * p2.z });
var unproj = (v2) => ({ x: S2.Rv[0] * v2.x + S2.Rv[3] * v2.y + S2.Rv[6] * v2.z, y: S2.Rv[1] * v2.x + S2.Rv[4] * v2.y + S2.Rv[7] * v2.z, z: S2.Rv[2] * v2.x + S2.Rv[5] * v2.y + S2.Rv[8] * v2.z });
function randSphere() {
  let p2;
  do {
    p2 = { x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() * 2 - 1 };
  } while (len(p2) > 1 || len(p2) < 0.1);
  return unit(p2);
}

// polyhedra.ts
function make(corners, faces) {
  const normals = faces.map((f2) => unit(f2.reduce((s2, j2) => ({ x: s2.x + corners[j2].x, y: s2.y + corners[j2].y, z: s2.z + corners[j2].z }), { x: 0, y: 0, z: 0 })));
  const edges = [], seen = /* @__PURE__ */ new Set();
  for (const f2 of faces) for (let k2 = 0; k2 < f2.length; k2++) {
    const a2 = f2[k2], b2 = f2[(k2 + 1) % f2.length], key = a2 < b2 ? `${a2}-${b2}` : `${b2}-${a2}`;
    if (!seen.has(key)) {
      seen.add(key);
      edges.push([a2, b2]);
    }
  }
  return { corners, faces, normals, h: dot(normals[0], corners[faces[0][0]]), edges };
}
var s3 = 1 / Math.sqrt(3);
var tetrahedron = make(
  [{ x: s3, y: s3, z: s3 }, { x: s3, y: -s3, z: -s3 }, { x: -s3, y: s3, z: -s3 }, { x: -s3, y: -s3, z: s3 }],
  [[1, 2, 3], [0, 3, 2], [0, 1, 3], [0, 2, 1]]
);
var octahedron = make(
  [{ x: 1, y: 0, z: 0 }, { x: -1, y: 0, z: 0 }, { x: 0, y: 1, z: 0 }, { x: 0, y: -1, z: 0 }, { x: 0, y: 0, z: 1 }, { x: 0, y: 0, z: -1 }],
  [0, 1].flatMap((x2) => [2, 3].flatMap((y2) => [4, 5].map((z2) => [x2, y2, z2])))
);
var cube = make(
  [0, 1, 2, 3, 4, 5, 6, 7].map((i2) => ({ x: i2 & 1 ? s3 : -s3, y: i2 & 2 ? s3 : -s3, z: i2 & 4 ? s3 : -s3 })),
  [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]]
);
var phi = (1 + Math.sqrt(5)) / 2;
var n5 = Math.hypot(1, phi);
var icoCorners = [];
for (const a2 of [-1, 1]) for (const b2 of [-phi, phi]) {
  icoCorners.push({ x: 0, y: a2 / n5, z: b2 / n5 }, { x: a2 / n5, y: b2 / n5, z: 0 }, { x: b2 / n5, y: 0, z: a2 / n5 });
}
var icoDist = (i2, j2) => Math.hypot(icoCorners[i2].x - icoCorners[j2].x, icoCorners[i2].y - icoCorners[j2].y, icoCorners[i2].z - icoCorners[j2].z);
var icoEdge = 2 / n5;
var icoAdj = (i2, j2) => Math.abs(icoDist(i2, j2) - icoEdge) < 1e-9;
var icoFaces = [];
for (let i2 = 0; i2 < 12; i2++) for (let j2 = i2 + 1; j2 < 12; j2++) for (let k2 = j2 + 1; k2 < 12; k2++)
  if (icoAdj(i2, j2) && icoAdj(j2, k2) && icoAdj(i2, k2)) icoFaces.push([i2, j2, k2]);
var icosahedron = make(icoCorners, icoFaces);
var SOLIDS = { tetrahedron, cube, octahedron, icosahedron };
var MIN_VERTICES = { cube: 8, octahedron: 6, icosahedron: 12 };
var curSolid = () => SOLIDS[S2.mode] ?? null;
function faceOf(P2, p2) {
  let best = 0, bd = -Infinity;
  for (let i2 = 0; i2 < P2.normals.length; i2++) {
    const d2 = dot(P2.normals[i2], p2);
    if (d2 > bd) {
      bd = d2;
      best = i2;
    }
  }
  return best;
}
function isFront(P2, p2) {
  return P2.normals.some((n2) => dot(n2, p2) > P2.h - 1e-9 && proj(n2).z >= 0);
}
function toSurface(P2, u2) {
  const k2 = P2.h / dot(P2.normals[faceOf(P2, u2)], u2);
  return { x: u2.x * k2, y: u2.y * k2, z: u2.z * k2 };
}
function surfaceArc(P2, a2, b2, k2) {
  const ua = unit(a2), ub = unit(b2);
  const w2 = Math.acos(Math.max(-1, Math.min(1, dot(ua, ub)))), sw = Math.sin(w2);
  if (sw < 1e-6) return [a2, b2];
  const at = (t2) => {
    const u2 = Math.sin((1 - t2) * w2) / sw, v2 = Math.sin(t2 * w2) / sw;
    return toSurface(P2, { x: u2 * ua.x + v2 * ub.x, y: u2 * ua.y + v2 * ub.y, z: u2 * ua.z + v2 * ub.z });
  };
  const out = [a2];
  let cur = 0, curFace = faceOf(P2, a2);
  for (let i2 = 1; i2 <= k2; i2++) {
    const t2 = i2 / k2, q2 = at(t2);
    for (let guard = 0; guard < 8 && faceOf(P2, q2) !== curFace; guard++) {
      let lo = cur, hi = t2;
      for (let it = 0; it < 30; it++) {
        const mid = (lo + hi) / 2;
        if (faceOf(P2, at(mid)) === curFace) lo = mid;
        else hi = mid;
      }
      out.push(at((lo + hi) / 2));
      cur = hi;
      curFace = faceOf(P2, at(hi));
    }
    curFace = faceOf(P2, q2);
    out.push(i2 === k2 ? b2 : q2);
    cur = t2;
  }
  return out;
}
function pickSurface(P2, sx, sy) {
  const o2 = unproj({ x: sx, y: sy, z: 0 }), d2 = unproj({ x: 0, y: 0, z: 1 });
  let tIn = -Infinity, tOut = Infinity;
  for (const n2 of P2.normals) {
    const nd = dot(n2, d2), no = dot(n2, o2);
    if (Math.abs(nd) < 1e-12) {
      if (no > P2.h) return null;
      continue;
    }
    const t2 = (P2.h - no) / nd;
    if (nd > 0) tOut = Math.min(tOut, t2);
    else tIn = Math.max(tIn, t2);
  }
  if (tIn > tOut) return null;
  return { x: o2.x + d2.x * tOut, y: o2.y + d2.y * tOut, z: o2.z + d2.z * tOut };
}
function snap(P2, q2, perPx, taken) {
  const dist = (a2, b2) => Math.hypot(a2.x - b2.x, a2.y - b2.y, a2.z - b2.z);
  let best = null, bd = SNAP_CORNER_PX * perPx;
  for (const c2 of P2.corners) if (dist(q2, c2) < bd && !taken.some((t2) => dist(t2, c2) < 1e-6)) {
    bd = dist(q2, c2);
    best = c2;
  }
  if (best) return best;
  bd = SNAP_EDGE_PX * perPx;
  for (const [i2, j2] of P2.edges) {
    const a2 = P2.corners[i2], b2 = P2.corners[j2], ab = { x: b2.x - a2.x, y: b2.y - a2.y, z: b2.z - a2.z };
    const t2 = Math.max(0, Math.min(1, dot({ x: q2.x - a2.x, y: q2.y - a2.y, z: q2.z - a2.z }, ab) / dot(ab, ab)));
    const p2 = { x: a2.x + t2 * ab.x, y: a2.y + t2 * ab.y, z: a2.z + t2 * ab.z };
    if (dist(q2, p2) < bd) {
      bd = dist(q2, p2);
      best = p2;
    }
  }
  return best ?? q2;
}
var SNAP_CORNER_PX = 16;
var SNAP_EDGE_PX = 10;

// draw.ts
function resize() {
  const r2 = cv.getBoundingClientRect(), d2 = window.devicePixelRatio || 1;
  S2.ox *= r2.width / S2.W;
  S2.oy *= r2.width / S2.W;
  S2.W = r2.width;
  cv.width = Math.round(S2.W * d2);
  cv.height = Math.round(S2.W * d2);
  ctx.setTransform(d2, 0, 0, d2, 0, 0);
  draw();
}
function line(x1, y1, x2, y2, col, w2, al) {
  ctx.globalAlpha = al;
  ctx.strokeStyle = col;
  ctx.lineWidth = w2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.globalAlpha = 1;
}
function draw() {
  ctx.clearRect(0, 0, S2.W, S2.W);
  ctx.lineCap = "round";
  if (S2.mode === "plane") drawPlane();
  else if (S2.mode === "sphere") drawSphere();
  else drawSolid(curSolid());
}
function drawPlane() {
  const rad = S2.n > 25 ? 7 : 9;
  if (S2.zoom > 1) {
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 1;
    ctx.strokeStyle = css("--edge");
    ctx.strokeRect(S2.ox, S2.oy, S2.W * S2.zoom, S2.W * S2.zoom);
    ctx.globalAlpha = 1;
  }
  for (const wantBad of [false, true])
    S2.edges.forEach(([a2, b2], i2) => {
      if (S2.bad.has(i2) !== wantBad) return;
      const p2 = planeToScreen(S2.pos[a2]), q2 = planeToScreen(S2.pos[b2]);
      line(p2.x, p2.y, q2.x, q2.y, css(wantBad ? "--bad" : "--edge"), wantBad ? 3 : 2, 1);
    });
  S2.pos.forEach((p2, i2) => {
    const s2 = planeToScreen(p2);
    ctx.beginPath();
    ctx.arc(s2.x, s2.y, i2 === S2.drag ? rad + 3 : rad, 0, 7);
    ctx.fillStyle = S2.crossCount ? css("--vert") : css("--ok");
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = css("--card");
    ctx.stroke();
  });
}
var R2 = () => S2.W * 0.44 * S2.zoom;
var MAX_ZOOM = 5;
var planeToScreen = (p2) => ({ x: p2.x * S2.W * S2.zoom + S2.ox, y: p2.y * S2.W * S2.zoom + S2.oy });
var screenToPlane = (px, py) => ({ x: (px - S2.ox) / (S2.W * S2.zoom), y: (py - S2.oy) / (S2.W * S2.zoom) });
function clampPan() {
  S2.ox = Math.min(0, Math.max(S2.W * (1 - S2.zoom), S2.ox));
  S2.oy = Math.min(0, Math.max(S2.W * (1 - S2.zoom), S2.oy));
}
function zoomAt(px, py, factor) {
  const z2 = Math.min(MAX_ZOOM, Math.max(1, S2.zoom * factor)), k2 = z2 / S2.zoom;
  S2.ox = px - (px - S2.ox) * k2;
  S2.oy = py - (py - S2.oy) * k2;
  S2.zoom = z2;
  clampPan();
  draw();
}
function resetZoom() {
  S2.zoom = 1;
  S2.ox = 0;
  S2.oy = 0;
}
function arcPts(a2, b2, k2) {
  const w2 = Math.acos(Math.max(-1, Math.min(1, dot(a2, b2)))), s2 = Math.sin(w2);
  if (s2 < 1e-6) return [a2, b2];
  const o2 = [];
  for (let i2 = 0; i2 <= k2; i2++) {
    const t2 = i2 / k2, u2 = Math.sin((1 - t2) * w2) / s2, v2 = Math.sin(t2 * w2) / s2;
    o2.push({ x: u2 * a2.x + v2 * b2.x, y: u2 * a2.y + v2 * b2.y, z: u2 * a2.z + v2 * b2.z });
  }
  return o2;
}
function polyline(pts, col, w2, backAl, front = (a2, b2) => proj(a2).z + proj(b2).z >= 0) {
  const c2 = S2.W / 2, r2 = R2(), q2 = pts.map(proj);
  for (let i2 = 0; i2 < q2.length - 1; i2++) {
    line(c2 + r2 * q2[i2].x, c2 - r2 * q2[i2].y, c2 + r2 * q2[i2 + 1].x, c2 - r2 * q2[i2 + 1].y, col, w2, front(pts[i2], pts[i2 + 1]) ? 1 : backAl);
  }
}
function drawSphere() {
  const c2 = S2.W / 2, r2 = R2();
  ctx.beginPath();
  ctx.arc(c2, c2, r2, 0, 7);
  const g2 = ctx.createRadialGradient(c2 - r2 * 0.35, c2 - r2 * 0.35, r2 * 0.1, c2, c2, r2);
  g2.addColorStop(0, "#fffbe6");
  g2.addColorStop(1, "#ffec99");
  ctx.fillStyle = g2;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = css("--edge");
  ctx.stroke();
  for (const wantBad of [false, true])
    S2.edges.forEach(([a2, b2], i2) => {
      if (S2.bad.has(i2) !== wantBad) return;
      polyline(arcPts(S2.pos[a2], S2.pos[b2], 24), css(wantBad ? "--bad" : "--edge"), wantBad ? 3 : 2, 0.22);
    });
  drawVertices3D((p2) => proj(p2).z >= 0);
}
function drawVertices3D(front) {
  const c2 = S2.W / 2, r2 = R2(), rad = S2.n > 25 ? 6 : 8;
  for (const { i: i2, v: v2, p: p2 } of S2.pos.map((p3, i3) => ({ i: i3, p: p3, v: proj(p3) })).sort((a2, b2) => a2.v.z - b2.v.z)) {
    const f2 = front(p2);
    ctx.globalAlpha = f2 ? 1 : 0.3;
    ctx.beginPath();
    ctx.arc(c2 + r2 * v2.x, c2 - r2 * v2.y, (i2 === S2.drag ? rad + 3 : rad) * (f2 ? 1 : 0.75), 0, 7);
    ctx.fillStyle = S2.crossCount ? css("--vert") : css("--ok");
    ctx.fill();
    if (f2) {
      ctx.lineWidth = 2;
      ctx.strokeStyle = css("--card");
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
}
var SOLID_EDGE = "#8a5a00";
function drawSolid(P2) {
  const c2 = S2.W / 2, r2 = R2();
  const faces = P2.faces.map((_2, i2) => i2).sort((i2, j2) => proj(P2.normals[i2]).z - proj(P2.normals[j2]).z);
  for (const i2 of faces) {
    const nz = Math.max(0, proj(P2.normals[i2]).z), q2 = P2.faces[i2].map((j2) => proj(P2.corners[j2]));
    ctx.beginPath();
    q2.forEach((p2, k2) => k2 ? ctx.lineTo(c2 + r2 * p2.x, c2 - r2 * p2.y) : ctx.moveTo(c2 + r2 * p2.x, c2 - r2 * p2.y));
    ctx.closePath();
    ctx.fillStyle = `rgb(255,${Math.round(236 + 15 * nz)},${Math.round(153 + 77 * nz)})`;
    ctx.fill();
    ctx.lineJoin = "round";
    ctx.lineWidth = 2.5 / 3;
    ctx.strokeStyle = SOLID_EDGE;
    ctx.setLineDash([6, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  const frontSeg = (a2, b2) => isFront(P2, { x: (a2.x + b2.x) / 2, y: (a2.y + b2.y) / 2, z: (a2.z + b2.z) / 2 });
  for (const wantBad of [false, true])
    S2.edges.forEach(([a2, b2], i2) => {
      if (S2.bad.has(i2) !== wantBad) return;
      polyline(surfaceArc(P2, S2.pos[a2], S2.pos[b2], 32), css(wantBad ? "--bad" : "--edge"), wantBad ? 3 : 2, 0.22, frontSeg);
    });
  drawVertices3D((p2) => isFront(P2, p2));
}

// auth.ts
var GOOGLE_CLIENT_ID = "280007795579-hvknnkv73c2odk33i69jnsqfqf7pigjq.apps.googleusercontent.com";
var KEY = "game.user";
var user = null;
var listeners = /* @__PURE__ */ new Set();
var getUser = () => user;
var userId = (u2) => u2 ? "google:" + u2.sub : "anonymous";
function onUserChange(fn) {
  listeners.add(fn);
  fn(user);
}
function set(u2) {
  faro2.api.pushLog([u2 ? "login" : "logout"], { context: { user: userId(u2 ?? user) } });
  user = u2;
  if (u2) localStorage.setItem(KEY, JSON.stringify(u2));
  else localStorage.removeItem(KEY);
  listeners.forEach((f2) => f2(u2));
}
function decode(jwt) {
  try {
    const b64 = jwt.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const p2 = JSON.parse(decodeURIComponent(escape(atob(b64))));
    if (p2.aud !== GOOGLE_CLIENT_ID || !p2.sub) return null;
    return { sub: p2.sub, name: p2.name ?? p2.email ?? "", email: p2.email ?? "", picture: p2.picture ?? "", exp: p2.exp * 1e3 };
  } catch {
    return null;
  }
}
function restore() {
  try {
    const u2 = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (u2 && u2.exp > Date.now()) user = u2;
    else localStorage.removeItem(KEY);
  } catch {
    localStorage.removeItem(KEY);
  }
}
function signOut() {
  if (typeof google !== "undefined") google.accounts.id.disableAutoSelect();
  set(null);
}
function initAuth(btnEl) {
  restore();
  const start = () => {
    google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: (r2) => {
        const u2 = decode(r2.credential);
        if (u2) set(u2);
      },
      auto_select: true
    });
    google.accounts.id.renderButton(btnEl, { theme: "outline", size: "medium", type: "icon", shape: "circle" });
  };
  if (typeof google !== "undefined") start();
  else window.addEventListener("load", () => {
    if (typeof google !== "undefined") start();
  });
}

// authui.ts
var $3 = (id) => document.getElementById(id);
function initAuthMenu() {
  initAuth($3("gbtn"));
  $3("signout").onclick = () => {
    $3("dd").hidden = true;
    signOut();
  };
  $3("menu").onclick = (e2) => {
    e2.stopPropagation();
    const d2 = $3("dd");
    d2.hidden = !d2.hidden;
    $3("menu").setAttribute("aria-expanded", String(!d2.hidden));
  };
  document.addEventListener("click", () => {
    $3("dd").hidden = true;
    $3("menu").setAttribute("aria-expanded", "false");
  });
  onUserChange((u2) => {
    $3("gbtn").hidden = !!u2;
    $3("who").hidden = !u2;
    if (u2) {
      const a2 = $3("avatar");
      a2.src = u2.picture;
      a2.title = u2.name;
    }
  });
}

// graph/triangulation.ts
var getKey = (a2, b2) => a2 < b2 ? `${a2}-${b2}` : `${b2}-${a2}`;
var getEdgeByKey = (e2) => {
  const [a2, b2] = e2.split("-").map(Number);
  return [a2, b2];
};
var createTriangle = () => [[0, 1, 2], [0, 2, 1]];
var edgesOf = (faces) => {
  const edges = /* @__PURE__ */ new Set();
  for (const [a2, b2, c2] of faces) edges.add(getKey(a2, b2)).add(getKey(b2, c2)).add(getKey(c2, a2));
  return edges;
};
var createTetrahedron = () => [[0, 1, 2], [0, 3, 1], [0, 2, 3], [1, 3, 2]];
var createOctahedron = () => {
  const faces = [];
  for (let i2 = 1; i2 <= 4; i2++) {
    const j2 = i2 % 4 + 1;
    faces.push([0, i2, j2], [5, j2, i2]);
  }
  return faces;
};
var createCappedAntiprism = (m2) => {
  const faces = [];
  for (let k2 = 0; k2 < m2; k2++) {
    const upper = k2 + 1, nextUpper = (k2 + 1) % m2 + 1;
    const lower = k2 + m2 + 1, nextLower = (k2 + 1) % m2 + m2 + 1;
    faces.push(
      [0, upper, nextUpper],
      [upper, lower, nextUpper],
      [nextUpper, lower, nextLower],
      [2 * m2 + 1, nextLower, lower]
    );
  }
  return faces;
};
var createIcosahedron = () => createCappedAntiprism(5);
var createMinDegree5Triangulation14 = () => createCappedAntiprism(6);
var NEW_DEGREES = { 3: [3, 4, 5], 4: [4, 5], 5: [5] };
var pick = (items) => {
  const i2 = Math.floor(Math.random() * items.length);
  return [items[i2], i2];
};
var degreesOf = (faces, n2) => {
  const degree = Array(n2).fill(0);
  for (const f2 of faces) for (const v2 of f2) degree[v2]++;
  return degree;
};
var addInFace = (faces, w2) => {
  const [[a2, b2, c2], i2] = pick(faces);
  faces[i2] = [a2, b2, w2];
  faces.push([b2, c2, w2], [c2, a2, w2]);
  return true;
};
var addOnEdge = (faces, w2) => {
  const [f2, i2] = pick(faces), [, k2] = pick(f2);
  const u2 = f2[k2], v2 = f2[(k2 + 1) % 3], x2 = f2[(k2 + 2) % 3];
  const j2 = faces.findIndex((g2, m2) => m2 !== i2 && g2.includes(u2) && g2.includes(v2));
  const y2 = faces[j2].find((q2) => q2 !== u2 && q2 !== v2);
  faces[i2] = [u2, w2, x2];
  faces[j2] = [u2, w2, y2];
  faces.push([w2, v2, x2], [w2, v2, y2]);
  return true;
};
var addByPivot = (faces, w2, minDegree) => {
  const degree = degreesOf(faces, w2);
  const pivots = degree.flatMap((d3, v3) => d3 > minDegree ? [v3] : []);
  if (!pivots.length) return false;
  const [v2] = pick(pivots), ring = rotationAround(faces, v2), [, s2] = pick(ring);
  const [a2, b2, c2, d2] = [0, 1, 2, 3].map((k2) => ring[(s2 + k2) % ring.length]);
  const kept = faces.filter((f2) => !(f2.includes(v2) && (f2.includes(b2) || f2.includes(c2)) && f2.every((x2) => [v2, a2, b2, c2, d2].includes(x2))));
  faces.splice(0, faces.length, ...kept, [w2, v2, a2], [w2, a2, b2], [w2, b2, c2], [w2, c2, d2], [w2, d2, v2]);
  return true;
  function rotationAround(faces2, v3) {
    const next = /* @__PURE__ */ new Map();
    for (const f2 of faces2) {
      if (!f2.includes(v3)) continue;
      const [p2, q2] = f2.filter((x2) => x2 !== v3);
      next.set(p2, [...next.get(p2) ?? [], q2]);
      next.set(q2, [...next.get(q2) ?? [], p2]);
    }
    const start = next.keys().next().value, order = [start];
    for (let prev = -1, cur = start; ; ) {
      const nxt = next.get(cur).find((x2) => x2 !== prev);
      if (nxt === start) return order;
      order.push(nxt);
      prev = cur;
      cur = nxt;
    }
  }
};
var Triangulation = class {
  /** Generate a random triangulation on vertexCount vertices whose minimum degree is minDegree; returns its edges and faces. */
  static gen(vertexCount, minDegree = 3) {
    const faces = baseFor(vertexCount, minDegree);
    for (let w2 = degreesOf(faces, vertexCount).filter((d2) => d2 > 0).length; w2 < vertexCount; w2++) {
      const options = [...NEW_DEGREES[minDegree]];
      while (options.length) {
        const [d2, k2] = pick(options);
        options.splice(k2, 1);
        if (d2 === 3 ? addInFace(faces, w2) : d2 === 4 ? addOnEdge(faces, w2) : addByPivot(faces, w2, minDegree)) break;
      }
    }
    return { edges: [...edgesOf(faces)].map(getEdgeByKey), faces };
    function baseFor(n2, min) {
      if (min === 3 && n2 === 3) return createTriangle();
      if (min === 3 && n2 >= 4) return createTetrahedron();
      if (min === 4 && n2 >= 6) return createOctahedron();
      if (min === 5 && n2 === 12) return createIcosahedron();
      if (min === 5 && n2 >= 14) return createMinDegree5Triangulation14();
      throw new Error(`No triangulation with ${n2} vertices and minimum degree ${min}`);
    }
  }
};

// layout.ts
var SWEEPS = 3e3;
var cross = (a2, b2, c2) => (b2.x - a2.x) * (c2.y - a2.y) - (b2.y - a2.y) * (c2.x - a2.x);
var inside = (p2, a2, b2, c2) => {
  const s1 = cross(a2, b2, p2), s2 = cross(b2, c2, p2), s32 = cross(c2, a2, p2);
  return s1 > 0 && s2 > 0 && s32 > 0 || s1 < 0 && s2 < 0 && s32 < 0;
};
function outerFace(edges, pos) {
  const adj = pos.map(() => /* @__PURE__ */ new Set());
  for (const [a2, b2] of edges) {
    adj[a2].add(b2);
    adj[b2].add(a2);
  }
  for (const [a2, b2] of edges) for (const c2 of adj[a2]) {
    if (!adj[b2].has(c2)) continue;
    if (pos.every((p2, v2) => v2 === a2 || v2 === b2 || v2 === c2 || inside(p2, pos[a2], pos[b2], pos[c2]))) return [a2, b2, c2];
  }
  return null;
}
function solve(A2, B2) {
  const m2 = A2.length, M2 = A2.map((row, i2) => [...row, ...B2[i2]]);
  for (let col = 0; col < m2; col++) {
    let piv = col;
    for (let r2 = col + 1; r2 < m2; r2++) if (Math.abs(M2[r2][col]) > Math.abs(M2[piv][col])) piv = r2;
    [M2[col], M2[piv]] = [M2[piv], M2[col]];
    const d2 = M2[col][col];
    for (let r2 = col + 1; r2 < m2; r2++) {
      const f2 = M2[r2][col] / d2;
      if (f2) for (let k2 = col; k2 < M2[r2].length; k2++) M2[r2][k2] -= f2 * M2[col][k2];
    }
  }
  const X = Array.from({ length: m2 }, () => []);
  const rhs = B2[0]?.length ?? 0;
  for (let c2 = 0; c2 < rhs; c2++) for (let r2 = m2 - 1; r2 >= 0; r2--) {
    let s2 = M2[r2][m2 + c2];
    for (let k2 = r2 + 1; k2 < m2; k2++) s2 -= M2[r2][k2] * X[k2][c2];
    X[r2][c2] = s2 / M2[r2][r2];
  }
  return X;
}
function clipLeft(poly, a2, b2) {
  const out = [];
  for (let i2 = 0; i2 < poly.length; i2++) {
    const p2 = poly[i2], q2 = poly[(i2 + 1) % poly.length], sp = cross(a2, b2, p2), sq = cross(a2, b2, q2);
    if (sp >= 0) out.push(p2);
    if (sp > 0 && sq < 0 || sp < 0 && sq > 0) {
      const t2 = sp / (sp - sq);
      out.push({ x: p2.x + t2 * (q2.x - p2.x), y: p2.y + t2 * (q2.y - p2.y) });
    }
  }
  return out;
}
function centroid(poly) {
  let A2 = 0, cx = 0, cy = 0;
  for (let i2 = 0; i2 < poly.length; i2++) {
    const p2 = poly[i2], q2 = poly[(i2 + 1) % poly.length], w2 = p2.x * q2.y - q2.x * p2.y;
    A2 += w2;
    cx += (p2.x + q2.x) * w2;
    cy += (p2.y + q2.y) * w2;
  }
  return Math.abs(A2) < 1e-18 ? null : { x: cx / (3 * A2), y: cy / (3 * A2) };
}
function smooth(adj, pos, free, sweeps) {
  const box = [{ x: -2, y: -2 }, { x: 3, y: -2 }, { x: 3, y: 3 }, { x: -2, y: 3 }];
  for (let it = 0; it < sweeps; it++) {
    let moved = 0;
    for (const v2 of free) {
      const p2 = pos[v2], ring = [...adj[v2]].sort((a2, b2) => Math.atan2(pos[a2].y - p2.y, pos[a2].x - p2.x) - Math.atan2(pos[b2].y - p2.y, pos[b2].x - p2.x));
      let kernel = box;
      for (let k2 = 0; k2 < ring.length && kernel.length > 2; k2++) kernel = clipLeft(kernel, pos[ring[k2]], pos[ring[(k2 + 1) % ring.length]]);
      const c2 = kernel.length > 2 ? centroid(kernel) : null;
      if (!c2) continue;
      moved = Math.max(moved, Math.hypot(c2.x - p2.x, c2.y - p2.y));
      pos[v2] = c2;
    }
    if (moved < 1e-9) break;
  }
}
function distribute(edges, pos) {
  const outer = outerFace(edges, pos);
  return outer ? spreadPlane(edges, pos, outer) : null;
}
function spreadPlane(edges, pos, outer) {
  const { pos: out } = tutteLayout(edges, pos, outer);
  const inner = out.map((_2, v2) => v2).filter((v2) => !outer.includes(v2));
  const adj = pos.map(() => []);
  for (const [a2, b2] of edges) {
    adj[a2].push(b2);
    adj[b2].push(a2);
  }
  smooth(adj, out, inner, SWEEPS);
  return out;
}
var edgeKey = (a2, b2) => a2 < b2 ? `${a2}-${b2}` : `${b2}-${a2}`;
function tutteLayout(edges, pos, outer) {
  const n2 = pos.length, fixed = new Set(outer);
  const out = pos.map((p2) => ({ ...p2 }));
  const inner = [...Array(n2).keys()].filter((v2) => !fixed.has(v2)), index = new Map(inner.map((v2, i2) => [v2, i2]));
  let w2 = /* @__PURE__ */ new Map();
  for (const [a2, b2] of edges) w2.set(edgeKey(a2, b2), 1);
  let used = w2;
  for (let round = 0; round < 12; round++) {
    const A2 = inner.map(() => inner.map(() => 0)), B2 = inner.map(() => [0, 0]);
    for (const [a2, b2] of edges) {
      const wt = w2.get(edgeKey(a2, b2));
      for (const [u2, v2] of [[a2, b2], [b2, a2]]) {
        const i2 = index.get(u2);
        if (i2 === void 0) continue;
        A2[i2][i2] += wt;
        const j2 = index.get(v2);
        if (j2 === void 0) {
          B2[i2][0] += wt * out[v2].x;
          B2[i2][1] += wt * out[v2].y;
        } else A2[i2][j2] -= wt;
      }
    }
    const X = solve(A2, B2);
    inner.forEach((v2, i2) => {
      out[v2] = { x: X[i2][0], y: X[i2][1] };
    });
    used = w2;
    w2 = new Map(w2);
    for (const [a2, b2] of edges) w2.set(edgeKey(a2, b2), Math.max(1e-3, Math.hypot(out[a2].x - out[b2].x, out[a2].y - out[b2].y)));
  }
  return { pos: out, w: used };
}
function sphereRings(edges, pos) {
  const adj = pos.map(() => []);
  for (const [a2, b2] of edges) {
    adj[a2].push(b2);
    adj[b2].push(a2);
  }
  return adj.map((nb, v2) => {
    const p2 = pos[v2], e1 = unit(cr3(p2, Math.abs(p2.x) < 0.9 ? { x: 1, y: 0, z: 0 } : { x: 0, y: 1, z: 0 })), e2 = cr3(p2, e1);
    const ang = (u2) => Math.atan2(dot(pos[u2], e2), dot(pos[u2], e1));
    return [...nb].sort((a2, b2) => ang(a2) - ang(b2));
  });
}
function triArea(p2, a2, b2, grad) {
  const c2 = cr3(a2, b2), N2 = dot(p2, c2), D2 = 1 + dot(p2, a2) + dot(p2, b2) + dot(a2, b2);
  if (N2 <= 1e-14) return -1;
  if (grad) {
    const k2 = 2 / (N2 * N2 + D2 * D2);
    grad.x = k2 * (D2 * c2.x - N2 * (a2.x + b2.x));
    grad.y = k2 * (D2 * c2.y - N2 * (a2.y + b2.y));
    grad.z = k2 * (D2 * c2.z - N2 * (a2.z + b2.z));
  }
  return 2 * Math.atan2(N2, D2);
}
function isEmbedding(rings, P2) {
  let total = 0;
  for (let v2 = 0; v2 < rings.length; v2++) {
    const ring = rings[v2];
    for (let i2 = 0; i2 < ring.length; i2++) {
      const A2 = triArea(P2[v2], P2[ring[i2]], P2[ring[(i2 + 1) % ring.length]]);
      if (A2 < 0) return false;
      total += A2 / 3;
    }
  }
  return Math.abs(total - 4 * Math.PI) < 1e-6;
}
function liftEmbedding(edges, rings, outer) {
  const n2 = rings.length;
  const start = rings.map(() => ({ x: 0, y: 0 }));
  outer.forEach((v2, k2) => {
    const t2 = k2 * 2 * Math.PI / 3;
    start[v2] = { x: Math.cos(t2), y: Math.sin(t2) };
  });
  const { pos: p2, w: w2 } = tutteLayout(edges, start, outer);
  const adj = p2.map(() => []);
  for (const [a2, b2] of edges) {
    adj[a2].push(b2);
    adj[b2].push(a2);
  }
  const left = /* @__PURE__ */ new Map(), faces = [], inOuter = new Set(outer);
  adj.forEach((nb, v2) => {
    nb.sort((a2, b2) => Math.atan2(p2[a2].y - p2[v2].y, p2[a2].x - p2[v2].x) - Math.atan2(p2[b2].y - p2[v2].y, p2[b2].x - p2[v2].x));
    nb.forEach((a2, i2) => {
      const b2 = nb[(i2 + 1) % nb.length];
      if (inOuter.has(v2) && inOuter.has(a2) && inOuter.has(b2)) return;
      if (cross(p2[v2], p2[a2], p2[b2]) <= 0) return;
      const key = `${v2}>${a2}`;
      if (left.has(key)) return;
      const f2 = faces.length;
      faces.push([v2, a2, b2]);
      left.set(`${v2}>${a2}`, f2);
      left.set(`${a2}>${b2}`, f2);
      left.set(`${b2}>${v2}`, f2);
    });
  });
  if (faces.length !== 2 * n2 - 5) return null;
  const wOuter = /* @__PURE__ */ new Map();
  outer.forEach((v2, k2) => {
    const a2 = outer[(k2 + 1) % 3], b2 = outer[(k2 + 2) % 3];
    let fx = 0, fy = 0;
    for (const u2 of adj[v2]) if (!inOuter.has(u2)) {
      const wt = w2.get(edgeKey(v2, u2));
      fx += wt * (p2[u2].x - p2[v2].x);
      fy += wt * (p2[u2].y - p2[v2].y);
    }
    const ax = p2[a2].x - p2[v2].x, ay = p2[a2].y - p2[v2].y, bx = p2[b2].x - p2[v2].x, by = p2[b2].y - p2[v2].y, det = ax * by - ay * bx;
    if (Math.abs(det) < 1e-12) return;
    const wa = (-fx * by + fy * bx) / det, wb = (-ax * fy + ay * fx) / det;
    for (const [u2, wt] of [[a2, wa], [b2, wb]]) {
      const k22 = edgeKey(v2, u2);
      if (!wOuter.has(k22)) wOuter.set(k22, []);
      wOuter.get(k22).push(wt);
    }
  });
  const stress = (i2, j2) => {
    const k2 = edgeKey(i2, j2), o2 = wOuter.get(k2);
    return o2 ? o2.reduce((s2, x2) => s2 + x2, 0) / o2.length : w2.get(k2);
  };
  const grad = faces.map(() => null), queue = [];
  for (let k2 = 0; k2 < 3; k2++) {
    const i2 = outer[k2], j2 = outer[(k2 + 1) % 3], f2 = left.get(`${i2}>${j2}`);
    if (f2 === void 0) return null;
    const ex = p2[j2].x - p2[i2].x, ey = p2[j2].y - p2[i2].y, wt = stress(i2, j2);
    if (!grad[f2]) {
      grad[f2] = { x: -wt * ey, y: wt * ex };
      queue.push(f2);
    }
  }
  for (let qi = 0; qi < queue.length; qi++) {
    const f2 = queue[qi], [x2, y2, z2] = faces[f2], g2 = grad[f2];
    for (const [i2, j2] of [[x2, y2], [y2, z2], [z2, x2]]) {
      const f22 = left.get(`${j2}>${i2}`);
      if (f22 === void 0 || grad[f22]) continue;
      const ex = p2[j2].x - p2[i2].x, ey = p2[j2].y - p2[i2].y, wt = stress(i2, j2);
      grad[f22] = { x: g2.x + wt * ey, y: g2.y - wt * ex };
      queue.push(f22);
    }
  }
  if (grad.some((g2) => !g2)) return null;
  const h2 = p2.map(() => null);
  h2[outer[0]] = 0;
  const walk = [outer[0]];
  for (let wi = 0; wi < walk.length; wi++) {
    const i2 = walk[wi];
    for (const j2 of adj[i2]) {
      if (h2[j2] !== null) continue;
      const f2 = left.get(`${i2}>${j2}`) ?? left.get(`${j2}>${i2}`);
      if (f2 === void 0) {
        continue;
      }
      const g2 = left.has(`${i2}>${j2}`) ? grad[f2] : grad[f2];
      h2[j2] = h2[i2] + g2.x * (p2[j2].x - p2[i2].x) + g2.y * (p2[j2].y - p2[i2].y);
      walk.push(j2);
    }
  }
  if (h2.some((x2) => x2 === null)) return null;
  const hs = h2, zExt = Math.max(...hs) - Math.min(...hs), xyExt = 2;
  if (!(zExt > 1e-12)) return null;
  for (const sgn of [1, -1]) {
    const X = p2.map((q2, v2) => ({ x: q2.x, y: q2.y, z: sgn * hs[v2] * xyExt / zExt }));
    const c2 = X.reduce((s2, q2) => ({ x: s2.x + q2.x / n2, y: s2.y + q2.y / n2, z: s2.z + q2.z / n2 }), { x: 0, y: 0, z: 0 });
    for (const mirror of [1, -1]) {
      const out = X.map((q2) => unit({ x: mirror * (q2.x - c2.x), y: q2.y - c2.y, z: q2.z - c2.z }));
      if (isEmbedding(rings, out)) return out;
    }
  }
  return null;
}
function distributeSphere(edges, pos) {
  const n2 = pos.length;
  if (n2 < 4) return null;
  const rings = sphereRings(edges, pos);
  let start = pos;
  if (!isEmbedding(rings, pos)) {
    const giant = giantFace(rings, pos);
    start = giant && liftEmbedding(edges, rings, giant);
  }
  return start && equalizeAreas(rings, start);
}
function giantFace(rings, P2) {
  for (let v2 = 0; v2 < rings.length; v2++) {
    const ring = rings[v2];
    for (let i2 = 0; i2 < ring.length; i2++) {
      const a2 = ring[i2], b2 = ring[(i2 + 1) % ring.length];
      if (dot(P2[v2], cr3(P2[a2], P2[b2])) < 0) return [v2, a2, b2];
    }
  }
  return null;
}
function equalizeAreas(rings, start) {
  const n2 = start.length, target = 4 * Math.PI / (2 * n2 - 4);
  const out = start.map((p2) => ({ ...p2 }));
  const deadline = performance.now() + SPHERE_BUDGET_MS, all = out.map((_2, v2) => v2);
  const g2 = { x: 0, y: 0, z: 0 };
  const energy = (v2, p2) => {
    const ring = rings[v2];
    let e2 = 0;
    for (let i2 = 0; i2 < ring.length; i2++) {
      const A2 = triArea(p2, out[ring[i2]], out[ring[(i2 + 1) % ring.length]]);
      if (A2 < 0) return Infinity;
      e2 += (A2 - target) ** 2;
    }
    return e2;
  };
  for (let it = 0; it < SPHERE_SWEEPS && performance.now() < deadline; it++) {
    let moved = 0;
    for (const v2 of all) {
      const p2 = out[v2], ring = rings[v2], e1 = unit(cr3(p2, Math.abs(p2.x) < 0.9 ? { x: 1, y: 0, z: 0 } : { x: 0, y: 1, z: 0 })), e2 = cr3(p2, e1);
      let h11 = 0, h12 = 0, h22 = 0, b1 = 0, b2 = 0;
      for (let i2 = 0; i2 < ring.length; i2++) {
        const A2 = triArea(p2, out[ring[i2]], out[ring[(i2 + 1) % ring.length]], g2), r2 = A2 - target, j1 = dot(g2, e1), j2 = dot(g2, e2);
        h11 += j1 * j1;
        h12 += j1 * j2;
        h22 += j2 * j2;
        b1 -= j1 * r2;
        b2 -= j2 * r2;
      }
      const lam = 1e-3 * (h11 + h22) + 1e-12, d11 = h11 + lam, d22 = h22 + lam, det = d11 * d22 - h12 * h12;
      let s1 = (b1 * d22 - b2 * h12) / det, s2 = (b2 * d11 - b1 * h12) / det;
      const e0 = energy(v2, p2);
      for (let tries = 0; tries < 12; tries++) {
        const q2 = unit({ x: p2.x + s1 * e1.x + s2 * e2.x, y: p2.y + s1 * e1.y + s2 * e2.y, z: p2.z + s1 * e1.z + s2 * e2.z });
        if (energy(v2, q2) < e0) {
          moved = Math.max(moved, Math.hypot(q2.x - p2.x, q2.y - p2.y, q2.z - p2.z));
          out[v2] = q2;
          break;
        }
        s1 /= 2;
        s2 /= 2;
      }
    }
    if (moved < 1e-9) break;
  }
  return out;
}
var SPHERE_SWEEPS = 3e3;
var SPHERE_BUDGET_MS = 800;
function rotationSystem(n2, faces) {
  const byEdge = /* @__PURE__ */ new Map();
  faces.forEach((f2, i2) => {
    for (let k2 = 0; k2 < 3; k2++) {
      const key = edgeKey(f2[k2], f2[(k2 + 1) % 3]);
      if (!byEdge.has(key)) byEdge.set(key, []);
      byEdge.get(key).push(i2);
    }
  });
  const oriented = [], queue = [0];
  oriented[0] = [...faces[0]];
  for (let qi = 0; qi < queue.length; qi++) {
    const [a2, b2, c2] = oriented[queue[qi]];
    for (const [i2, j2] of [[a2, b2], [b2, c2], [c2, a2]]) {
      const other = byEdge.get(edgeKey(i2, j2)).find((x2) => x2 !== queue[qi]);
      if (other === void 0 || oriented[other]) continue;
      const k2 = faces[other].find((x2) => x2 !== i2 && x2 !== j2);
      oriented[other] = [j2, i2, k2];
      queue.push(other);
    }
  }
  const next = Array.from({ length: n2 }, () => /* @__PURE__ */ new Map());
  for (const [a2, b2, c2] of oriented) {
    next[a2].set(b2, c2);
    next[b2].set(c2, a2);
    next[c2].set(a2, b2);
  }
  return next.map((m2) => {
    const first = m2.keys().next().value, ring = [first];
    for (let u2 = m2.get(first); u2 !== first && ring.length <= m2.size; u2 = m2.get(u2)) ring.push(u2);
    return ring;
  });
}
function pickOuter(n2, edges, faces) {
  const deg = Array(n2).fill(0);
  for (const [a2, b2] of edges) {
    deg[a2]++;
    deg[b2]++;
  }
  return faces.reduce((best, f2) => deg[f2[0]] + deg[f2[1]] + deg[f2[2]] > deg[best[0]] + deg[best[1]] + deg[best[2]] ? f2 : best);
}
function solvePlane(n2, edges, faces) {
  if (n2 < 4 || !faces.length) return null;
  const outer = pickOuter(n2, edges, faces), start = Array.from({ length: n2 }, () => ({ x: 0.5, y: 0.5 }));
  outer.forEach((v2, k2) => {
    const t2 = -Math.PI / 2 + k2 * 2 * Math.PI / 3;
    start[v2] = { x: 0.5 + 0.44 * Math.cos(t2), y: 0.5 + 0.44 * Math.sin(t2) };
  });
  return spreadPlane(edges, start, outer);
}
function solveSphere(n2, edges, faces) {
  if (n2 < 4 || !faces.length) return null;
  const rings = rotationSystem(n2, faces), start = liftEmbedding(edges, rings, pickOuter(n2, edges, faces));
  return start && equalizeAreas(rings, start);
}

// game.ts
function cross2(a2, b2, c2) {
  return (b2.x - a2.x) * (c2.y - a2.y) - (b2.y - a2.y) * (c2.x - a2.x);
}
function inter2(p1, p2, p3, p4) {
  return cross2(p3, p4, p1) * cross2(p3, p4, p2) < 0 && cross2(p1, p2, p3) * cross2(p1, p2, p4) < 0;
}
function onArc(a2, b2, nrm, q2) {
  const e2 = 1e-9;
  return dot(cr3(a2, q2), nrm) > e2 && dot(cr3(q2, b2), nrm) > e2;
}
function inter3(a2, b2, c2, d2) {
  const n1 = cr3(a2, b2), n2 = cr3(c2, d2);
  if (len(n1) < 1e-6 || len(n2) < 1e-6) return false;
  let p2 = cr3(n1, n2);
  if (len(p2) < 1e-7) return false;
  p2 = unit(p2);
  const m2 = { x: -p2.x, y: -p2.y, z: -p2.z };
  return onArc(a2, b2, n1, p2) && onArc(c2, d2, n2, p2) || onArc(a2, b2, n1, m2) && onArc(c2, d2, n2, m2);
}
function crosses(e1, e2) {
  const [a2, b2] = e1, [c2, d2] = e2;
  if (a2 === c2 || a2 === d2 || b2 === c2 || b2 === d2) return false;
  if (S2.mode === "plane") return inter2(S2.pos[a2], S2.pos[b2], S2.pos[c2], S2.pos[d2]);
  const solid = curSolid(), pt = (i2) => solid ? unit(S2.pos[i2]) : S2.pos[i2];
  return inter3(pt(a2), pt(b2), pt(c2), pt(d2));
}
function calc() {
  S2.bad = /* @__PURE__ */ new Set();
  S2.crossCount = 0;
  for (let i2 = 0; i2 < S2.edges.length; i2++) for (let j2 = i2 + 1; j2 < S2.edges.length; j2++) {
    if (crosses(S2.edges[i2], S2.edges[j2])) {
      S2.bad.add(i2);
      S2.bad.add(j2);
      S2.crossCount++;
    }
  }
  return S2.crossCount;
}
var GAME = document.body.dataset.game ?? "plane";
var GAME_MODES = { plane: ["plane"], sphere: ["sphere"], polyhedron: ["tetrahedron", "cube", "octahedron", "icosahedron"] };
S2.mode = GAME_MODES[GAME][0];
if (GAME !== "polyhedron") $2("mp").parentElement.style.display = "none";
else {
  $2("mp").style.display = "none";
  $2("ms").style.display = "none";
}
var BUTTONS = { plane: "mp", sphere: "ms" };
var DEFAULT_MAX_VERTICES = 25;
document.getElementById("xw")?.toggleAttribute("hidden", new URLSearchParams(location.search).get("crossings") !== "true");
var unlimited = () => new URLSearchParams(location.search).get("unlimited") === "true";
var MINS = { 1: 4, 2: 6, 3: 12 };
function clampN(v2) {
  const allowed = unlimited() ? Infinity : (loadBest(gameId(S2.mode))?.n ?? 0) + 1;
  return Math.min(+$2("n").max, Math.max(MINS[S2.level], Math.min(allowed, v2)));
}
function newGame() {
  const mins = MINS;
  $2("n").min = String(mins[S2.level]);
  const cap = S2.mode === "plane" ? 50 : 200;
  $2("n").max = String(unlimited() ? cap : Math.min(cap, DEFAULT_MAX_VERTICES));
  S2.n = clampN(+$2("n").value);
  if (S2.level === 3 && S2.n === 13) S2.n = 14;
  $2("n").value = String(S2.n);
  $2("nv").textContent = String(S2.n);
  for (const [mode, min] of Object.entries(MIN_VERTICES)) $2("mx").querySelector(`option[value="${mode}"]`).disabled = S2.n < min;
  const need = MIN_VERTICES[S2.mode];
  if (need !== void 0 && S2.n < need) {
    S2.mode = "tetrahedron";
    syncControls();
    newGame();
    return;
  }
  const solid = curSolid();
  const graph = Triangulation.gen(S2.n, S2.level + 2);
  S2.edges = graph.edges;
  S2.faces = graph.faces;
  S2.moves = 0;
  S2.drag = -1;
  S2.rot = false;
  S2.Rv = mul(rotX(-0.35), rotY(0.4));
  resetZoom();
  let tries = 0;
  do {
    S2.pos = S2.mode === "plane" ? Array.from({ length: S2.n }, () => ({ x: 0.06 + Math.random() * 0.88, y: 0.06 + Math.random() * 0.88 })) : solid ? Array.from({ length: S2.n }, () => toSurface(solid, randSphere())) : Array.from({ length: S2.n }, randSphere);
  } while (calc() === 0 && ++tries < 300);
  startCrossings = S2.crossCount;
  $2("hint").innerHTML = (S2.mode === "plane" ? "Drag the blue dots until <b>none of the lines cross</b>. Red lines indicate crossings." : "Drag the dots until <b>none of the lines cross</b>. Drag <b>empty space</b> to rotate; faded parts are on the back.") + " Scroll or pinch to zoom.";
  startTimer();
  renderResults();
  ui();
  draw();
  writeParams();
}
var startedAt = 0;
var timerId = 0;
var startCrossings = 0;
var fmtTime = (ms) => {
  const t2 = Math.round(ms / 1e3);
  return Math.floor(t2 / 60) + ":" + String(t2 % 60).padStart(2, "0");
};
function stopTimer() {
  clearInterval(timerId);
  timerId = 0;
}
var record = 0;
function showTime(ms) {
  const el = $2("t");
  el.textContent = fmtTime(ms);
  el.style.color = !record ? "" : ms >= record ? "var(--bad)" : `hsl(${Math.round(120 - 105 * ms / record)} 75% 45%)`;
}
function startTimer() {
  stopTimer();
  startedAt = Date.now();
  record = loadResults(gameId(S2.mode))[S2.n]?.time ?? 0;
  showTime(0);
  timerId = window.setInterval(() => showTime(Date.now() - startedAt), 250);
}
function ui() {
  const el = $2("x");
  el.textContent = String(S2.crossCount);
  el.className = S2.crossCount ? "bad" : "good";
  $2("m").textContent = String(S2.moves);
}
function distributeVertices() {
  const out = S2.mode === "plane" ? distribute(S2.edges, S2.pos) : S2.mode === "sphere" ? distributeSphere(S2.edges, S2.pos) : null;
  if (out) applyLayout(out);
}
function solveGame() {
  let out;
  if (S2.mode === "plane") out = solvePlane(S2.n, S2.edges, S2.faces);
  else {
    const sphere = solveSphere(S2.n, S2.edges, S2.faces), solid = curSolid();
    out = sphere && (solid ? sphere.map((u2) => toSurface(solid, u2)) : sphere);
  }
  if (out) applyLayout(out);
}
function applyLayout(pos) {
  const before = S2.pos;
  S2.pos = pos;
  calc();
  if (S2.crossCount > 0) {
    S2.pos = before;
    calc();
  }
  resetZoom();
  ui();
  draw();
}
function syncControls() {
  for (const [mode, id] of Object.entries(BUTTONS)) $2(id).setAttribute("aria-pressed", String(mode === S2.mode));
  const mx = $2("mx"), solid = curSolid() !== null;
  mx.value = solid ? S2.mode : "";
  mx.dataset.active = String(solid);
  for (const k2 of [1, 2, 3]) {
    $2("l" + k2).setAttribute("aria-pressed", String(k2 === S2.level));
  }
}
function jumpToNext() {
  const best = loadBest(gameId(S2.mode));
  if (best) $2("n").value = String(best.n + 1);
}
function setMode(m2) {
  S2.mode = m2;
  syncControls();
  jumpToNext();
  newGame();
}
var COMPLEXITIES = ["easy", "medium", "hard"];
function readParams() {
  const q2 = new URLSearchParams(location.search);
  const surface = (q2.get("surface") ?? "").toLowerCase();
  if (GAME_MODES[GAME].includes(surface)) S2.mode = surface;
  const c2 = (q2.get("complexity") ?? "").toLowerCase(), level = COMPLEXITIES.includes(c2) ? COMPLEXITIES.indexOf(c2) + 1 : Number(c2);
  if (level === 1 || level === 2 || level === 3) S2.level = level;
  const vertices = Number(q2.get("vertices"));
  if (Number.isInteger(vertices) && vertices > 0) $2("n").value = String(vertices);
  syncControls();
}
function writeParams() {
  const q2 = new URLSearchParams(location.search);
  q2.set("surface", S2.mode);
  q2.set("complexity", COMPLEXITIES[S2.level - 1]);
  q2.set("vertices", String(S2.n));
  try {
    history.replaceState(null, "", "?" + q2);
  } catch {
  }
}
var locked = (level) => level > 1 && !getUser() && !unlimited();
function setLevel(l2) {
  if (locked(l2)) {
    $2("dlg").showModal();
    return;
  }
  S2.level = l2;
  syncControls();
  jumpToNext();
  newGame();
}
var gameId = (m2) => "untangle-" + (m2 === "plane" || m2 === "sphere" ? m2 : "polyhedron");
var levelKey = (level) => COMPLEXITIES[level - 1];
var storeKey = (sub) => "game.progress." + (sub ?? "anon");
var isResult = (r2) => !!r2 && typeof r2 === "object" && [r2.moves, r2.startCrossings, r2.time].every((v2) => Number.isInteger(v2) && v2 >= 0) && (r2.date === void 0 || Number.isInteger(r2.date) || typeof r2.date === "string" && !isNaN(Date.parse(r2.date)));
function readAll(sub) {
  try {
    const raw = JSON.parse(localStorage.getItem(storeKey(sub)) ?? "null");
    return raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  } catch {
    return {};
  }
}
function loadResults(game, level = S2.level, sub = getUser()?.sub ?? null) {
  const out = {}, raw = readAll(sub)[game]?.[levelKey(level)];
  if (raw && typeof raw === "object") {
    for (const [k2, r2] of Object.entries(raw)) if (/^[1-9]\d*$/.test(k2) && isResult(r2)) out[+k2] = r2;
  }
  return out;
}
function loadBest(game, level = S2.level, sub = getUser()?.sub ?? null) {
  const res = loadResults(game, level, sub), ns = Object.keys(res).map(Number);
  if (!ns.length) return void 0;
  const n2 = Math.max(...ns);
  return { n: n2, ...res[n2] };
}
function adoptAnonProgress(sub) {
  try {
    const anon = localStorage.getItem(storeKey(null));
    if (anon !== null && localStorage.getItem(storeKey(sub)) === null) localStorage.setItem(storeKey(sub), anon);
  } catch {
  }
}
function recordSolved() {
  if (!timerId) return;
  const time = Date.now() - startedAt;
  showTime(time);
  stopTimer();
  const sub = getUser()?.sub ?? null, game = gameId(S2.mode), level = levelKey(S2.level);
  const date = (/* @__PURE__ */ new Date()).toISOString();
  faro2.api.pushLog(["solved"], { context: { user: userId(getUser()), game, complexity: level, date, dots: String(S2.n), moves: String(S2.moves), time: String(time), initialCrossings: String(startCrossings) } });
  const r2 = { moves: S2.moves, startCrossings, time, date }, old = loadResults(game, S2.level, sub)[S2.n];
  if (old && old.time <= r2.time) return;
  const all = readAll(sub), g2 = all[game];
  all[game] = { ...g2 && typeof g2 === "object" ? g2 : {}, [level]: { ...loadResults(game, S2.level, sub), [S2.n]: r2 } };
  try {
    localStorage.setItem(storeKey(sub), JSON.stringify(all));
  } catch {
  }
  renderResults();
}
function renderResults() {
  const res = loadResults(gameId(S2.mode)), ns = Object.keys(res).map(Number).sort((a2, b2) => b2 - a2);
  $2("res").hidden = !ns.length;
  $2("resb").innerHTML = ns.map((n2) => {
    const r2 = res[n2];
    return `<tr><td>${n2}</td><td>${fmtTime(r2.time)}</td><td>${r2.moves}</td><td>${r2.date ? new Date(r2.date).toLocaleDateString() : "\u2013"}</td></tr>`;
  }).join("");
}

// input.ts
function ptr(e2) {
  const r2 = cv.getBoundingClientRect();
  return { px: (e2.clientX - r2.left) * (S2.W / r2.width), py: (e2.clientY - r2.top) * (S2.W / r2.height) };
}
var pointers = /* @__PURE__ */ new Map();
var pinch = null;
function pinchState() {
  const [a2, b2] = [...pointers.values()];
  return { d: Math.hypot(a2.px - b2.px, a2.py - b2.py) || 1, mx: (a2.px + b2.px) / 2, my: (a2.py + b2.py) / 2 };
}
cv.addEventListener("pointerdown", (e2) => {
  const { px, py } = ptr(e2);
  pointers.set(e2.pointerId, { px, py });
  if (pointers.size === 2) {
    S2.drag = -1;
    S2.rot = false;
    S2.pan = false;
    pinch = pinchState();
    cv.setPointerCapture(e2.pointerId);
    e2.preventDefault();
    draw();
    return;
  }
  let best = -1, bd = 26 * 26;
  const solid = curSolid();
  S2.pos.forEach((p2, i2) => {
    let sx, sy;
    if (S2.mode === "plane") {
      const s2 = planeToScreen(p2);
      sx = s2.x;
      sy = s2.y;
    } else {
      const v2 = proj(p2);
      if (solid ? !isFront(solid, p2) : v2.z < 0) return;
      sx = S2.W / 2 + R2() * v2.x;
      sy = S2.W / 2 - R2() * v2.y;
    }
    const d2 = (sx - px) ** 2 + (sy - py) ** 2;
    if (d2 < bd) {
      bd = d2;
      best = i2;
    }
  });
  cv.setPointerCapture(e2.pointerId);
  e2.preventDefault();
  if (best >= 0) {
    S2.drag = best;
    S2.moved = false;
  } else if (S2.mode === "plane") {
    S2.pan = true;
    S2.lx = px;
    S2.ly = py;
  } else {
    S2.rot = true;
    S2.lx = px;
    S2.ly = py;
  }
  draw();
});
cv.addEventListener("pointermove", (e2) => {
  if (e2.pointerType !== "touch" && e2.buttons === 0 && (S2.rot || S2.pan || S2.drag >= 0 || pointers.size)) {
    pointers.clear();
    pinch = null;
    finishGesture();
    return;
  }
  const { px, py } = ptr(e2);
  if (pointers.has(e2.pointerId)) pointers.set(e2.pointerId, { px, py });
  if (pinch && pointers.size === 2) {
    const s2 = pinchState();
    if (S2.mode === "plane") {
      S2.ox += s2.mx - pinch.mx;
      S2.oy += s2.my - pinch.my;
    }
    zoomAt(s2.mx, s2.my, s2.d / pinch.d);
    pinch = s2;
    return;
  }
  if (S2.drag >= 0) {
    if (S2.mode === "plane") {
      const q2 = screenToPlane(px, py);
      S2.pos[S2.drag] = { x: Math.min(0.97, Math.max(0.03, q2.x)), y: Math.min(0.97, Math.max(0.03, q2.y)) };
    } else if (curSolid()) {
      const q2 = pickSurface(curSolid(), (px - S2.W / 2) / R2(), (S2.W / 2 - py) / R2());
      if (q2) S2.pos[S2.drag] = snap(curSolid(), q2, 1 / R2(), S2.pos.filter((_2, i2) => i2 !== S2.drag));
    } else {
      let sx = (px - S2.W / 2) / R2(), sy = (S2.W / 2 - py) / R2();
      const rr = sx * sx + sy * sy;
      if (rr > 1) {
        const s2 = Math.sqrt(rr);
        sx /= s2;
        sy /= s2;
      }
      S2.pos[S2.drag] = unproj({ x: sx, y: sy, z: Math.sqrt(Math.max(0, 1 - sx * sx - sy * sy)) });
    }
    S2.moved = true;
    calc();
    ui();
    draw();
  } else if (S2.pan) {
    S2.ox += px - S2.lx;
    S2.oy += py - S2.ly;
    clampPan();
    S2.lx = px;
    S2.ly = py;
    draw();
  } else if (S2.rot) {
    const k2 = 1 / R2();
    S2.Rv = mul(rotX((py - S2.ly) * k2), mul(rotY((px - S2.lx) * k2), S2.Rv));
    S2.lx = px;
    S2.ly = py;
    draw();
  }
});
function finishGesture() {
  S2.rot = false;
  S2.pan = false;
  if (S2.drag < 0) return;
  S2.drag = -1;
  if (S2.moved) {
    S2.moves++;
    calc();
    ui();
    if (S2.crossCount === 0) recordSolved();
  }
  draw();
}
function up(e2) {
  pointers.delete(e2.pointerId);
  if (pointers.size < 2) pinch = null;
  finishGesture();
}
cv.addEventListener("pointerup", up);
cv.addEventListener("pointercancel", up);
cv.addEventListener("lostpointercapture", up);
cv.addEventListener("contextmenu", (e2) => {
  e2.preventDefault();
  pointers.clear();
  pinch = null;
  finishGesture();
});
window.addEventListener("blur", () => {
  pointers.clear();
  pinch = null;
  finishGesture();
});
cv.addEventListener("wheel", (e2) => {
  e2.preventDefault();
  const { px, py } = ptr(e2), dy = e2.deltaMode === 1 ? e2.deltaY * 16 : e2.deltaY;
  zoomAt(px, py, Math.exp(-dy * (e2.ctrlKey ? 0.01 : 15e-4)));
}, { passive: false });
cv.addEventListener("dblclick", () => {
  resetZoom();
  draw();
});
$2("n").addEventListener("input", () => {
  const n2 = $2("n"), c2 = clampN(+n2.value);
  if (c2 !== +n2.value) n2.value = String(c2);
  if (c2 !== S2.n) newGame();
});
$2("nw").onclick = () => {
  if (S2.crossCount === 0) {
    const n2 = $2("n");
    n2.value = String(S2.n + 1);
  }
  newGame();
};
document.addEventListener("keydown", (e2) => {
  if (!(e2.shiftKey && e2.ctrlKey && e2.altKey)) return;
  if (e2.code === "KeyS") {
    e2.preventDefault();
    solveGame();
  } else if (e2.code === "KeyD") {
    e2.preventDefault();
    if ((S2.mode === "plane" || S2.mode === "sphere") && S2.crossCount === 0) distributeVertices();
  }
});
[1, 2, 3].forEach((k2) => $2("l" + k2).onclick = () => setLevel(k2));
for (const [mode, id] of Object.entries(BUTTONS)) $2(id).onclick = () => setMode(mode);
$2("mx").addEventListener("change", (e2) => setMode(e2.target.value));
window.addEventListener("resize", resize);
initAuthMenu();
resize();
readParams();
newGame();
var signedIn = !!getUser();
onUserChange((u2) => {
  if (u2) {
    adoptAnonProgress(u2.sub);
    if (!signedIn) {
      jumpToNext();
      newGame();
    }
  }
  signedIn = !!u2;
  if (!u2 && S2.level > 1 && !unlimited()) setLevel(1);
  else syncControls();
});
//# sourceMappingURL=index.js.map
