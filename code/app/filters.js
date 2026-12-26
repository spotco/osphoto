// src/filters/chunk-06-flame-and-adjustments.js
import { layoutRect as layoutRect4 } from "./core.js";
import { matrixTransform as matrixTransform4 } from "./core.js";
import { pointVector as pointVector3 } from "./core.js";
import { util as util4 } from "./engine.js";
import { webglState as webglState4 } from "./engine.js";

// src/filters/chunk-09-processor-and-util-part4.js
import { layoutRect as layoutRect3 } from "./core.js";
import { matrixTransform as matrixTransform3 } from "./core.js";
import { util as util3 } from "./engine.js";
import { webglState as webglState3 } from "./engine.js";

// src/filters/chunk-10-util-bitcount-and-regions.js
import { layoutRect as layoutRect2 } from "./core.js";
import { matrixTransform as matrixTransform2 } from "./core.js";
import { pointVector as pointVector2 } from "./core.js";
import { util as util2 } from "./engine.js";
import { webglState as webglState2 } from "./engine.js";
import { decoder, descriptorCodec, patternEntriesReader, transformValue } from "./codecs.js";
import { readUint16 as readUint162 } from "./codecs.js";
import { adjustmentTypeDefinitions as adjustmentTypeDefinitions2 } from "./engine.js";

// src/filters/chunk-21-filter-and-effect-catalogs.js
import { keyCodeHelper } from "./core.js";
import { localizationTable } from "./core.js";
import { encodeOptions } from "./codecs.js";
import { layoutRect } from "./core.js";
import { matrixTransform } from "./core.js";
import { pointVector } from "./core.js";
import { util } from "./engine.js";
import { webglState } from "./engine.js";
import { parseBuffer } from "./codecs.js";
import { readUint16 } from "./codecs.js";
import { TransformTool } from "./codecs.js";
import { adjustmentTypeDefinitions } from "./engine.js";
import { sourceData } from "./engine.js";
import { layerEffectProcessor } from "./engine.js";
var filterCatalog;
var effectCatalog;
function initChunk21() {
  filterCatalog = {};
  filterCatalog.resolveFilterDisplayName = function(alpha) {
    const result = alpha.filterID.v;
    return result > 16777215 ? readUint16.uint32ToFourCharString(result) : alpha.Fltr.v.classID;
  };
  filterCatalog.filterCategoryEntries = [{
    k8: "GEfc"
  }, {
    k8: "LnCr"
  }, {
    k8: "Adobe Camera Raw Filter",
    XS: [keyCodeHelper.fr, keyCodeHelper.eO, keyCodeHelper.m]
  }, {
    k8: "LqFy"
  }, {
    k8: "VaPo",
    _b: true
  }, {
    ql: "3D",
    TJ: ["lightFilterGradient", "Dila"]
  }, {
    ql: [24, 2],
    TJ: "Avrg,Blr ,BlrM,boxblur,GsnB,Bokh,MtnB,RdlB,surfaceBlur".split(",")
  }, {
    ql: [24, 3, 11],
    TJ: ["blurbTransform", "blurbTransform", "blurbTransform", "blurbTransform", "blurbTransform"]
  }, {
    ql: [24, 4],
    TJ: "Dspl,Kale,Pnch,Plr ,Rple,Shr ,Sphr,Twrl,Wave,ZgZg,Dnts".split(",")
  }, {
    ql: [24, 6],
    TJ: ["AdNs", "Dspc", "DstS", "Mdn ", "denoise"]
  }, {
    ql: [24, 8],
    TJ: "ClrH,Crst,Frgm,Mztn,Msc ,Pntl,ShMs".split(",")
  }, {
    ql: [24, 10],
    TJ: ["Flam", "Clds", "DfrC", "Fbrs", "LnsF"]
  }, {
    ql: [24, 12],
    TJ: ["Shrp", "ShrE", "ShrM", "smartSharpen", "UnsM"]
  }, {
    ql: [24, 14],
    TJ: "Dfs ,Embs,FndE,oilPaint,Slrz,TrcC,Wnd ".split(",")
  }, {
    ql: [24, 16],
    TJ: "HghP,HsbP,Mxm ,Mnm ,Ofst,Rept,Ctoa,Dthr,Part".split(",")
  }, {
    ql: "Fourier",
    TJ: ["dDFT", "iDFT"]
  }];
  filterCatalog.Y1 = {
    LqFy: "LqFy",
    LnCr: "LnCr",
    GEfc: "GEfc",
    "Adobe Camera Raw Filter": "Adobe Camera Raw Filter",
    Avrg: "Avrg",
    "Blr ": "blurEvent",
    BlrM: "blurMethod",
    boxblur: "boxblur",
    GsnB: "gaussianBlur",
    Bokh: "Bokh",
    MtnB: "motionBlur",
    RdlB: "radialBlur",
    surfaceBlur: "surfaceBlur",
    lightFilterGradient: "lightFilterGradient",
    adaptCorrect: "adaptCorrect",
    Dspl: "displace",
    Kale: "Kale",
    Pnch: "pinch",
    "Plr ": "polar",
    Rple: "ripple",
    Dnts: "dents",
    "Shr ": "shear",
    Sphr: "spherize",
    Twrl: "twirl",
    Wave: "wave",
    ZgZg: "zigZag",
    AdNs: "addNoise",
    Dspc: "despeckle",
    DstS: "dustAndScratches",
    "Mdn ": "median",
    denoise: "denoise",
    ClrH: "colorHalftone",
    Crst: "crystallize",
    Frgm: "fragment",
    Mztn: "mezzotint",
    "Msc ": "mosaic",
    Pntl: "pointillize",
    Flam: "",
    Clds: "clouds",
    DfrC: "differenceClouds",
    Fbrs: "Fbrs",
    LnsF: "LnsF",
    Shrp: "sharpen",
    ShrE: "sharpenEdges",
    ShrM: "sharpenMore",
    smartSharpen: "smartSharpen",
    UnsM: "unsharpMask",
    "Dfs ": "diffuse",
    Embs: "emboss",
    FndE: "findEdges",
    oilPaint: "oilPaint",
    Slrz: "solarize",
    TrcC: "traceContour",
    "Wnd ": "wind",
    HghP: "highPass",
    HsbP: "HsbP",
    "Mxm ": "maximum",
    "Mnm ": "minimum",
    Ofst: "offset",
    Rept: "Rept",
    Ctoa: "Ctoa",
    Dthr: "Dthr",
    Part: "Part",
    dDFT: "dDFT",
    iDFT: "iDFT"
  };
  filterCatalog.tY = {
    AddNoise: "AdNs",
    Average: "Avrg",
    Blur: "Blr ",
    BlurMore: "BlrM",
    Clouds: "Clds",
    DifferenceClouds: "DfrC",
    DustAndScratches: "DstS",
    GaussianBlur: "GsnB",
    HighPass: "HghP",
    Maximum: "Mxm ",
    Minimum: "Mnm ",
    MotionBlur: "MtnB",
    Offset: "Ofst",
    Pinch: "Pnch",
    PolarCoordinates: "Plr ",
    Ripple: "Rple",
    Dents: "Dnts",
    Sharpen: "Shrp",
    SharpenMore: "ShrM",
    Twirl: "Twrl",
    UnsharpMask: "UnsM",
    Wave: "Wave",
    Displace: "Dspl",
    BrightnessContrast: "brit"
  };
  filterCatalog.X = {
    rigidTransform: TransformTool.Iu,
    perspectiveWarpTransform: TransformTool.KC,
    blurbTransform: TransformTool.GW
  };
  filterCatalog.names = {
    lightFilterGradient: [24, 17, 8],
    rigidTransform: [10, 46],
    perspectiveWarpTransform: "Perspective Warp",
    blurbTransform: [24, 3, 11],
    LnCr: [24, 1, 1, 0],
    LqFy: [24, 1, 0, 0],
    GEfc: [24, 0],
    Avrg: [24, 3, 0],
    "Blr ": [24, 3, 1],
    BlrM: [24, 3, 2],
    boxblur: [24, 3, 3],
    GsnB: [24, 3, 4],
    Bokh: [24, 3, 5],
    MtnB: [24, 3, 6],
    RdlB: [24, 3, 7],
    surfaceBlur: [24, 3, 10],
    Dspl: [24, 5, 0],
    Pnch: [24, 5, 1],
    "Plr ": [24, 5, 2],
    Rple: [24, 5, 3],
    Dnts: "Dents",
    "Shr ": [24, 5, 4],
    Sphr: [24, 5, 5],
    Twrl: [24, 1, 0, 1, 3],
    Wave: [24, 5, 6],
    ZgZg: [24, 5, 7],
    Kale: [24, 5, 8],
    AdNs: [24, 7, 0],
    Dspc: [24, 7, 1],
    DstS: [24, 7, 2],
    "Mdn ": [24, 7, 3],
    denoise: [24, 7, 4],
    ClrH: [24, 9, 0],
    Crst: [24, 9, 1],
    Frgm: [24, 9, 3],
    Mztn: [24, 9, 4],
    "Msc ": [24, 9, 5],
    ShMs: "Shape Mosaic",
    Pntl: [24, 9, 6],
    Clds: [24, 11, 0],
    DfrC: [24, 11, 1],
    LnsF: [24, 11, 2],
    Flam: [24, 11, 3],
    Fbrs: [24, 11, 4],
    Shrp: [24, 13, 0],
    ShrE: [24, 13, 1],
    ShrM: [24, 13, 2],
    smartSharpen: [24, 13, 3],
    UnsM: [24, 13, 4],
    "Dfs ": [24, 15, 0],
    Embs: [24, 15, 1],
    FndE: [24, 15, 3],
    oilPaint: [24, 15, 4],
    Slrz: [24, 15, 5],
    TrcC: [24, 15, 6],
    "Wnd ": [24, 15, 7],
    HghP: [24, 17, 1],
    HsbP: "HSB/HSL",
    "Mxm ": [24, 17, 2],
    "Mnm ": [24, 17, 3],
    Ofst: [24, 17, 4],
    Rept: [24, 17, 5],
    Ctoa: [24, 17, 6],
    Dthr: [12, 23, 3],
    Part: [24, 17, 7],
    dDFT: "Fourier Transform",
    iDFT: "Inverse Fourier Transform",
    defr: [2, 13],
    Dila: "Texture Dilation",
    VaPo: "Vanishing Point",
    adaptCorrect: [
      "VAR0/VAR1",
      [19, 6, 0],
      [19, 6, 2]
    ],
    "Adobe Camera Raw Filter": "Camera Raw"
  };
  filterCatalog.createDefaultConfig = function(filterId) {
    let result = null;
    if (filterId == "GEfc") result = {
      __name: "Filter Gallery",
      classID: "GEfc",
      GEfs: {
        t: "VlLs",
        v: [{
          t: "Objc",
          v: effectCatalog.createDefaultConfig("GlwE")
        }]
      }
    };
    if (filterId == "LqFy") {
      const options = {
        LE: 5,
        Gl: 5,
        map: new Float32Array(5 * 5 * 2)
      };
      const entries = new Uint8Array(parseBuffer.decodeContainerData(options));
      const bytes = [];
      for (let item = 0; item < entries.length; item++) bytes.push(entries[item]);
      result = {
        __name: "Liquify",
        classID: "LqFy",
        LqMe: {
          t: "tdta",
          v: bytes
        }
      };
    }
    if (filterId == "rigidTransform") {
      result = {
        __name: "Puppet Warp",
        classID: "rigidTransform",
        null: {
          t: "obj ",
          v: [{
            t: "Enmr",
            v: {
              classID: "Lyr",
              typeID: "Ordn",
              enum: "Trgt"
            }
          }]
        },
        rigidType: {
          t: "bool",
          v: true
        },
        puppetShapeList: {
          t: "VlLs",
          v: []
        },
        PuX0: {
          t: "doub",
          v: 0
        },
        PuX1: {
          t: "doub",
          v: 1e3
        },
        PuX2: {
          t: "doub",
          v: 1e3
        },
        PuX3: {
          t: "doub",
          v: 0
        },
        PuY0: {
          t: "doub",
          v: 0
        },
        PuY1: {
          t: "doub",
          v: 0
        },
        PuY2: {
          t: "doub",
          v: 1e3
        },
        PuY3: {
          t: "doub",
          v: 1e3
        }
      };
    }
    if (filterId == "perspectiveWarpTransform") {
      result = {
        __name: "Perspective Warp",
        classID: "perspectiveWarpTransform",
        null: {
          t: "obj ",
          v: [{
            t: "Enmr",
            v: {
              classID: "Lyr",
              typeID: "Ordn",
              enum: "Trgt"
            }
          }]
        },
        Md: {
          t: "enum",
          v: {
            perspectiveWarpMode: "layout"
          }
        },
        referenceRect: {
          t: "Objc",
          v: {
            classID: "Rctn",
            Top: {
              t: "UntF",
              v: {
                type: "#Pxl",
                val: -1014
              }
            },
            Left: {
              t: "UntF",
              v: {
                type: "#Pxl",
                val: 0
              }
            },
            Btom: {
              t: "UntF",
              v: {
                type: "#Pxl",
                val: 3098
              }
            },
            Rght: {
              t: "UntF",
              v: {
                type: "#Pxl",
                val: 3320
              }
            }
          }
        },
        vertices: {
          t: "VlLs",
          v: []
        },
        warpedVertices: {
          t: "VlLs",
          v: []
        },
        quads: {
          t: "VlLs",
          v: []
        },
        PuX0: {
          t: "doub",
          v: 0
        },
        PuX1: {
          t: "doub",
          v: 1e3
        },
        PuX2: {
          t: "doub",
          v: 1e3
        },
        PuX3: {
          t: "doub",
          v: 0
        },
        PuY0: {
          t: "doub",
          v: 0
        },
        PuY1: {
          t: "doub",
          v: 0
        },
        PuY2: {
          t: "doub",
          v: 1e3
        },
        PuY3: {
          t: "doub",
          v: 1e3
        }
      };
    }
    if (filterId == "blurbTransform") {
      result = {
        __name: "Blur Gallery",
        classID: "blurbTransform",
        blurbType: {
          t: "bool",
          v: true
        },
        VrsM: {
          t: "long",
          v: 1
        },
        VrsN: {
          t: "long",
          v: 0
        },
        referenceRect: {
          t: "Objc",
          v: {
            classID: "Rctn",
            Top: {
              t: "long",
              v: 0
            },
            Left: {
              t: "long",
              v: 0
            },
            Btom: {
              t: "long",
              v: 1e3
            },
            Rght: {
              t: "long",
              v: 1e3
            }
          }
        },
        blurbOpenPanel: {
          t: "long",
          v: 3
        },
        blurbSaveMaskChannel: {
          t: "bool",
          v: false
        },
        blurbHighQuality: {
          t: "bool",
          v: false
        },
        blurbPathBlurSpeed: {
          t: "UntF",
          v: {
            type: "#Prc",
            val: 50
          }
        },
        blurbPathBlurTaper: {
          t: "UntF",
          v: {
            type: "#Prc",
            val: 0
          }
        },
        blurbCenteredPathBlur: {
          t: "bool",
          v: true
        },
        blurbWidgetList2: {
          t: "VlLs",
          v: []
        },
        PuX0: {
          t: "doub",
          v: 0
        },
        PuX1: {
          t: "doub",
          v: 1e3
        },
        PuX2: {
          t: "doub",
          v: 1e3
        },
        PuX3: {
          t: "doub",
          v: 0
        },
        PuY0: {
          t: "doub",
          v: 0
        },
        PuY1: {
          t: "doub",
          v: 0
        },
        PuY2: {
          t: "doub",
          v: 1e3
        },
        PuY3: {
          t: "doub",
          v: 1e3
        }
      };
    }
    if (filterId == "LnCr") result = {
      __name: "Lens Correction",
      classID: "LnCr",
      LnAg: {
        t: "bool",
        v: true
      },
      LnAc: {
        t: "bool",
        v: false
      },
      LnAv: {
        t: "bool",
        v: false
      },
      LnAs: {
        t: "bool",
        v: false
      },
      LnIp: {
        t: "bool",
        v: false
      },
      LnFo: {
        t: "doub",
        v: 0
      },
      LnPr: {
        t: "TEXT",
        v: ""
      },
      LnIa: {
        t: "doub",
        v: 0
      },
      LnI0: {
        t: "doub",
        v: 0
      },
      LnI1: {
        t: "doub",
        v: 0
      },
      LnI2: {
        t: "doub",
        v: 0
      },
      LnI3: {
        t: "doub",
        v: 1
      },
      LnRa: {
        t: "doub",
        v: 0
      },
      LnVp: {
        t: "doub",
        v: 0
      },
      LnHp: {
        t: "doub",
        v: 0
      },
      LnSi: {
        t: "doub",
        v: 100
      },
      LnFt: {
        t: "long",
        v: 2
      },
      LnSb: {
        t: "doub",
        v: 0
      },
      LnSt: {
        t: "long",
        v: 50
      },
      LnRc: {
        t: "doub",
        v: 0
      },
      LnGm: {
        t: "doub",
        v: 0
      },
      LnBy: {
        t: "doub",
        v: 0
      },
      LnNa: {
        t: "long",
        v: 64
      },
      LnIh: {
        t: "long",
        v: 0
      },
      LnIv: {
        t: "long",
        v: 0
      },
      LnIs: {
        t: "Objc",
        v: {
          classID: "RGBC",
          Rd: {
            t: "doub",
            v: 127
          },
          Grn: {
            t: "doub",
            v: 127
          },
          Bl: {
            t: "doub",
            v: 127
          }
        }
      },
      LnNm: {
        t: "bool",
        v: false
      }
    };
    if (filterId == "adaptCorrect") result = {
      __name: "Shadow/Highlight",
      classID: "adaptCorrect",
      sdwM: {
        t: "Objc",
        v: {
          __name: "Parameters",
          classID: "adaptCorrectTones",
          Amnt: {
            t: "UntF",
            v: {
              type: "#Prc",
              val: 50
            }
          },
          Wdth: {
            t: "UntF",
            v: {
              type: "#Prc",
              val: 25
            }
          },
          Rds: {
            t: "long",
            v: 12
          }
        }
      },
      hglM: {
        t: "Objc",
        v: {
          __name: "Parameters",
          classID: "adaptCorrectTones",
          Amnt: {
            t: "UntF",
            v: {
              type: "#Prc",
              val: 0
            }
          },
          Wdth: {
            t: "UntF",
            v: {
              type: "#Prc",
              val: 0
            }
          },
          Rds: {
            t: "long",
            v: 0
          }
        }
      },
      BlcC: {
        t: "doub",
        v: 0
      },
      WhtC: {
        t: "doub",
        v: 0
      },
      Cntr: {
        t: "long",
        v: 0
      },
      ClrC: {
        t: "long",
        v: 0
      }
    };
    if (filterId == "Dfs ") result = {
      __name: "Diffuse",
      classID: "Dfs",
      Md: {
        t: "enum",
        v: {
          DfsM: "Nrml"
        }
      },
      FlRs: {
        t: "long",
        v: 14061024
      }
    };
    if (filterId == "Fbrs") result = {
      __name: "Fibers",
      classID: "Fbrs",
      Vrnc: {
        t: "long",
        v: 10
      },
      Strg: {
        t: "long",
        v: 1
      },
      RndS: {
        t: "long",
        v: 8438429
      }
    };
    if (filterId == "Embs") result = {
      __name: "Emboss",
      classID: "Embs",
      Angl: {
        t: "long",
        v: 45
      },
      Hght: {
        t: "long",
        v: 5
      },
      Amnt: {
        t: "long",
        v: 100
      }
    };
    if (filterId == "oilPaint") result = {
      __name: "Oil Paint",
      classID: "oilPaint",
      lightingOn: {
        t: "bool",
        v: true
      },
      stylization: {
        t: "doub",
        v: 3
      },
      brushScale: {
        t: "doub",
        v: 1
      },
      microBrush: {
        t: "doub",
        v: 0
      },
      LghD: {
        t: "long",
        v: 45
      },
      specularity: {
        t: "doub",
        v: 1
      },
      cleanliness: {
        t: "doub",
        v: 2
      }
    };
    if (filterId == "TrcC") result = {
      __name: "Trace Contour",
      classID: "TrcC",
      Lvl: {
        t: "long",
        v: 128
      },
      Edg: {
        t: "enum",
        v: {
          CntE: "Lwr"
        }
      }
    };
    if (filterId == "Wnd ") result = {
      __name: "Wind",
      classID: "Wnd",
      WndM: {
        t: "enum",
        v: {
          WndM: "Wnd"
        }
      },
      Drct: {
        t: "enum",
        v: {
          Drct: "Rght"
        }
      }
    };
    if (filterId == "lightFilterGradient") result = {
      __name: "Generate Normals",
      classID: "lightFilterGradient",
      blur: {
        t: "doub",
        v: 0
      },
      textureScale: {
        t: "doub",
        v: 1
      },
      Scl: {
        t: "doub",
        v: 1
      },
      Dtl: {
        t: "VlLs",
        v: [{
          t: "doub",
          v: 1
        }, {
          t: "doub",
          v: 1
        }, {
          t: "doub",
          v: 1
        }]
      }
    };
    if (filterId == "boxblur") result = {
      __name: "Box Blur",
      classID: "boxblur",
      Rds: {
        t: "UntF",
        v: {
          type: "#Pxl",
          val: 15
        }
      }
    };
    if (filterId == "GsnB") result = {
      __name: "Gaussian Blur",
      classID: "GsnB",
      Rds: {
        t: "UntF",
        v: {
          type: "#Pxl",
          val: 7.2
        }
      }
    };
    if (filterId == "Bokh") result = {
      __name: "Lens Blur",
      classID: "Bokh",
      BkDi: {
        t: "enum",
        v: {
          BtDi: "BeIn"
        }
      },
      BkDp: {
        t: "long",
        v: 0
      },
      BkDs: {
        t: "bool",
        v: false
      },
      BkIs: {
        t: "enum",
        v: {
          BtIs: "BeS6"
        }
      },
      BkIb: {
        t: "doub",
        v: 30
      },
      BkIc: {
        t: "long",
        v: 0
      },
      BkIr: {
        t: "long",
        v: 0
      },
      BkSb: {
        t: "doub",
        v: 0
      },
      BkSt: {
        t: "long",
        v: 255
      },
      BkNa: {
        t: "long",
        v: 0
      },
      BkNt: {
        t: "enum",
        v: {
          BtNt: "BeNu"
        }
      },
      BkNm: {
        t: "bool",
        v: false
      }
    };
    if (filterId == "MtnB") result = {
      __name: "Motion Blur",
      classID: "MtnB",
      Angl: {
        t: "long",
        v: 0
      },
      Dstn: {
        t: "UntF",
        v: {
          type: "#Pxl",
          val: 4
        }
      }
    };
    if (filterId == "RdlB") result = {
      __name: "Radial Blur",
      classID: "RdlB",
      Amnt: {
        t: "long",
        v: 10
      },
      BlrM: {
        t: "enum",
        v: {
          BlrM: "Spn"
        }
      },
      BlrQ: {
        t: "enum",
        v: {
          BlrQ: "Gd"
        }
      },
      Cntr: {
        t: "Objc",
        v: {
          classID: "Pnt",
          Hrzn: {
            t: "doub",
            v: 0.5
          },
          Vrtc: {
            t: "doub",
            v: 0.5
          }
        }
      }
    };
    if (filterId == "surfaceBlur") result = {
      __name: "Surface Blur",
      classID: "surfaceBlur",
      Rds: {
        t: "UntF",
        v: {
          type: "#Pxl",
          val: 15
        }
      },
      Thsh: {
        t: "long",
        v: 15
      }
    };
    if (filterId == "denoise") result = {
      __name: "Reduce Noise",
      classID: "denoise",
      ClNs: {
        t: "UntF",
        v: {
          type: "#Prc",
          val: 0
        }
      },
      Shrp: {
        t: "UntF",
        v: {
          type: "#Prc",
          val: 0
        }
      },
      removeJPEGArtifact: {
        t: "bool",
        v: false
      },
      channelDenoise: {
        t: "VlLs",
        v: [{
          t: "Objc",
          v: {
            classID: "channelDenoiseParams",
            Chnl: {
              t: "obj ",
              v: [{
                t: "Enmr",
                v: {
                  classID: "Chnl",
                  typeID: "Chnl",
                  enum: "Cmps"
                }
              }]
            },
            Amnt: {
              t: "long",
              v: 5
            },
            EdgF: {
              t: "long",
              v: 0
            }
          }
        }, {
          t: "Objc",
          v: {
            classID: "channelDenoiseParams",
            Chnl: {
              t: "obj ",
              v: [{
                t: "Enmr",
                v: {
                  classID: "Chnl",
                  typeID: "Chnl",
                  enum: "Rd"
                }
              }]
            },
            Amnt: {
              t: "long",
              v: 0
            }
          }
        }, {
          t: "Objc",
          v: {
            classID: "channelDenoiseParams",
            Chnl: {
              t: "obj ",
              v: [{
                t: "Enmr",
                v: {
                  classID: "Chnl",
                  typeID: "Chnl",
                  enum: "Grn"
                }
              }]
            },
            Amnt: {
              t: "long",
              v: 0
            }
          }
        }, {
          t: "Objc",
          v: {
            classID: "channelDenoiseParams",
            Chnl: {
              t: "obj ",
              v: [{
                t: "Enmr",
                v: {
                  classID: "Chnl",
                  typeID: "Chnl",
                  enum: "Bl"
                }
              }]
            },
            Amnt: {
              t: "long",
              v: 0
            }
          }
        }]
      },
      preset: {
        t: "TEXT",
        v: "Default"
      }
    };
    if (filterId == "Dspl") result = {
      __name: "Displace",
      classID: "Dspl",
      HrzS: {
        t: "long",
        v: 10
      },
      VrtS: {
        t: "long",
        v: 10
      },
      DspM: {
        t: "enum",
        v: {
          DspM: "StrF"
        }
      },
      UndA: {
        t: "enum",
        v: {
          UndA: "RptE"
        }
      },
      DspF: {
        t: "Pth ",
        v: {
          sig: "txtu",
          pth: "file.psd\0"
        }
      }
    };
    if (filterId == "Pnch") result = {
      __name: "Pinch",
      classID: "Pnch",
      Amnt: {
        t: "long",
        v: -100
      }
    };
    if (filterId == "Plr ") result = {
      __name: "Polar Coordinates",
      classID: "Plr",
      Cnvr: {
        t: "enum",
        v: {
          Cnvr: "RctP"
        }
      }
    };
    if (filterId == "Rple") result = {
      __name: "Ripple",
      classID: "Rple",
      Amnt: {
        t: "long",
        v: 999
      },
      RplS: {
        t: "enum",
        v: {
          RplS: "Mdm"
        }
      }
    };
    if (filterId == "Dnts") result = {
      __name: "Dents",
      classID: "Dnts",
      Scl: {
        t: "doub",
        v: 25
      },
      Refr: {
        t: "doub",
        v: 50
      },
      Dtl: {
        t: "doub",
        v: 10
      },
      Trbl: {
        t: "doub",
        v: 10
      },
      RndS: {
        t: "long",
        v: 8438429
      }
    };
    if (filterId == "Shr ") result = {
      __name: "Shear",
      classID: "Shr",
      ShrP: {
        t: "VlLs",
        v: [{
          t: "Objc",
          v: {
            classID: "Pnt",
            Hrzn: {
              t: "doub",
              v: 0
            },
            Vrtc: {
              t: "doub",
              v: 1
            }
          }
        }, {
          t: "Objc",
          v: {
            classID: "Pnt",
            Hrzn: {
              t: "doub",
              v: 0
            },
            Vrtc: {
              t: "doub",
              v: 128
            }
          }
        }]
      },
      UndA: {
        t: "enum",
        v: {
          UndA: "WrpA"
        }
      },
      ShrS: {
        t: "long",
        v: 0
      },
      ShrE: {
        t: "long",
        v: 1
      }
    };
    if (filterId == "Sphr") result = {
      __name: "Spherize",
      classID: "Sphr",
      Amnt: {
        t: "long",
        v: 100
      },
      SphM: {
        t: "enum",
        v: {
          SphM: "Nrml"
        }
      }
    };
    if (filterId == "Twrl") result = {
      __name: "Twirl",
      classID: "Twrl",
      Angl: {
        t: "long",
        v: 90
      }
    };
    if (filterId == "Wave") result = {
      __name: "Wave",
      classID: "Wave",
      Wvtp: {
        t: "enum",
        v: {
          Wvtp: "WvSn"
        }
      },
      NmbG: {
        t: "long",
        v: 1
      },
      WLMn: {
        t: "long",
        v: 101
      },
      WLMx: {
        t: "long",
        v: 102
      },
      AmMn: {
        t: "long",
        v: 36
      },
      AmMx: {
        t: "long",
        v: 37
      },
      SclH: {
        t: "long",
        v: 100
      },
      SclV: {
        t: "long",
        v: 100
      },
      UndA: {
        t: "enum",
        v: {
          UndA: "WrpA"
        }
      },
      RndS: {
        t: "long",
        v: 743887
      }
    };
    if (filterId == "ZgZg") result = {
      __name: "ZigZag",
      classID: "ZgZg",
      Amnt: {
        t: "long",
        v: 50
      },
      NmbR: {
        t: "long",
        v: 10
      },
      ZZTy: {
        t: "enum",
        v: {
          ZZTy: "ArnC"
        }
      }
    };
    if (filterId == "AdNs") result = {
      __name: "Add Noise",
      classID: "AdNs",
      Dstr: {
        t: "enum",
        v: {
          Dstr: "Unfr"
        }
      },
      Nose: {
        t: "UntF",
        v: {
          type: "#Prc",
          val: 20
        }
      },
      Mnch: {
        t: "bool",
        v: false
      },
      FlRs: {
        t: "long",
        v: 100691320
      }
    };
    if (filterId == "DstS") result = {
      __name: "Dust & Scratches",
      classID: "DstS",
      Rds: {
        t: "long",
        v: 2
      },
      Thsh: {
        t: "long",
        v: 26
      }
    };
    if (filterId == "Mdn ") result = {
      __name: "Median",
      classID: "Mdn",
      Rds: {
        t: "UntF",
        v: {
          type: "#Pxl",
          val: 7
        }
      }
    };
    if (filterId == "Clds") result = {
      __name: "Clouds",
      classID: "Clds",
      FlRs: {
        t: "long",
        v: Math.round(Math.random() * 4294967295)
      }
    };
    if (filterId == "ClrH") result = {
      __name: "Color Halftone",
      classID: "ClrH",
      Rds: {
        t: "long",
        v: 8
      },
      Ang1: {
        t: "long",
        v: 10
      },
      Ang2: {
        t: "long",
        v: 40
      },
      Ang3: {
        t: "long",
        v: 70
      },
      Ang4: {
        t: "long",
        v: 80
      }
    };
    if (filterId == "Crst") result = {
      __name: "Crystallize",
      classID: "Crst",
      ClSz: {
        t: "long",
        v: 10
      },
      FlRs: {
        t: "long",
        v: 1554929224
      }
    };
    if (filterId == "Mztn") result = {
      __name: "Mezzotint",
      classID: "Mztn",
      MztT: {
        t: "enum",
        v: {
          MztT: "FnDt"
        }
      },
      FlRs: {
        t: "long",
        v: 204994187
      }
    };
    if (filterId == "Msc ") result = {
      __name: "Mosaic",
      classID: "Msc",
      ClSz: {
        t: "UntF",
        v: {
          type: "#Pxl",
          val: 12
        }
      }
    };
    if (filterId == "Pntl") result = {
      __name: "Pointillize",
      classID: "Pntl",
      ClSz: {
        t: "long",
        v: 10
      },
      FlRs: {
        t: "long",
        v: 1554929236
      }
    };
    if (filterId == "LnsF") result = {
      __name: "Lens Flare",
      classID: "LnsF",
      Brgh: {
        t: "long",
        v: 100
      },
      FlrC: {
        t: "Objc",
        v: {
          classID: "Pnt",
          Hrzn: {
            t: "doub",
            v: 0.19140625
          },
          Vrtc: {
            t: "doub",
            v: 0.185628741979599
          }
        }
      },
      Lns: {
        t: "enum",
        v: {
          Lns: "Zm"
        }
      }
    };
    if (filterId == "Dthr") result = {
      __name: "Dither",
      classID: "Dthr",
      Plte: {
        t: "long",
        v: 0
      },
      Mthd: {
        t: "long",
        v: 1
      }
    };
    if (filterId == "Part") result = {
      __name: "Dither",
      classID: "Part",
      Cont: {
        t: "long",
        v: 10
      },
      Size: {
        t: "long",
        v: 8
      },
      Dpth: {
        t: "long",
        v: 100
      },
      Brgh: {
        t: "long",
        v: 800
      },
      Clr: {
        t: "Objc",
        v: {
          classID: "RGBC",
          Rd: {
            v: 255,
            t: "doub"
          },
          Grn: {
            v: 255,
            t: "doub"
          },
          Bl: {
            v: 255,
            t: "doub"
          }
        }
      },
      Time: {
        t: "doub",
        v: 0
      },
      Turb: {
        t: "long",
        v: 0
      },
      Blnk: {
        t: "bool",
        v: true
      },
      Fall: {
        t: "bool",
        v: false
      },
      RndS: {
        t: "long",
        v: 8438429
      }
    };
    if (filterId == "Adobe Camera Raw Filter") result = {
      __name: "Camera Raw Filter",
      classID: "Adobe Camera Raw Filter",
      CMod: {
        t: "TEXT",
        v: "Filter"
      },
      Sett: {
        t: "enum",
        v: {
          Sett: "Cst"
        }
      },
      WBal: {
        t: "enum",
        v: {
          WBal: "AsSh"
        }
      },
      Temp: {
        t: "long",
        v: 0
      },
      Tint: {
        t: "long",
        v: 0
      },
      CtoG: {
        t: "bool",
        v: false
      },
      Strt: {
        t: "long",
        v: 0
      },
      Shrp: {
        t: "long",
        v: 0
      },
      LNR: {
        t: "long",
        v: 0
      },
      CNR: {
        t: "long",
        v: 0
      },
      VigA: {
        t: "long",
        v: 0
      },
      BlkB: {
        t: "long",
        v: 0
      },
      RHue: {
        t: "long",
        v: 0
      },
      RSat: {
        t: "long",
        v: 0
      },
      GHue: {
        t: "long",
        v: 0
      },
      GSat: {
        t: "long",
        v: 0
      },
      BHue: {
        t: "long",
        v: 0
      },
      BSat: {
        t: "long",
        v: 0
      },
      Vibr: {
        t: "long",
        v: 0
      },
      HA_R: {
        t: "long",
        v: 0
      },
      HA_O: {
        t: "long",
        v: 0
      },
      HA_Y: {
        t: "long",
        v: 0
      },
      HA_G: {
        t: "long",
        v: 0
      },
      HA_A: {
        t: "long",
        v: 0
      },
      HA_B: {
        t: "long",
        v: 0
      },
      HA_P: {
        t: "long",
        v: 0
      },
      HA_M: {
        t: "long",
        v: 0
      },
      SA_R: {
        t: "long",
        v: 0
      },
      SA_O: {
        t: "long",
        v: 0
      },
      SA_Y: {
        t: "long",
        v: 0
      },
      SA_G: {
        t: "long",
        v: 0
      },
      SA_A: {
        t: "long",
        v: 0
      },
      SA_B: {
        t: "long",
        v: 0
      },
      SA_P: {
        t: "long",
        v: 0
      },
      SA_M: {
        t: "long",
        v: 0
      },
      LA_R: {
        t: "long",
        v: 0
      },
      LA_O: {
        t: "long",
        v: 0
      },
      LA_Y: {
        t: "long",
        v: 0
      },
      LA_G: {
        t: "long",
        v: 0
      },
      LA_A: {
        t: "long",
        v: 0
      },
      LA_B: {
        t: "long",
        v: 0
      },
      LA_P: {
        t: "long",
        v: 0
      },
      LA_M: {
        t: "long",
        v: 0
      },
      STSH: {
        t: "long",
        v: 0
      },
      STSS: {
        t: "long",
        v: 0
      },
      STHH: {
        t: "long",
        v: 0
      },
      STHS: {
        t: "long",
        v: 0
      },
      STB: {
        t: "long",
        v: 0
      },
      PC_S: {
        t: "long",
        v: 0
      },
      PC_D: {
        t: "long",
        v: 0
      },
      PC_L: {
        t: "long",
        v: 0
      },
      PC_H: {
        t: "long",
        v: 0
      },
      PC_1: {
        t: "long",
        v: 25
      },
      PC_2: {
        t: "long",
        v: 50
      },
      PC_3: {
        t: "long",
        v: 75
      },
      ShpR: {
        t: "doub",
        v: 1
      },
      ShpD: {
        t: "long",
        v: 25
      },
      ShpM: {
        t: "long",
        v: 0
      },
      PCVA: {
        t: "long",
        v: 0
      },
      GRNA: {
        t: "long",
        v: 0
      },
      LPEn: {
        t: "long",
        v: 0
      },
      MDis: {
        t: "long",
        v: 0
      },
      PerV: {
        t: "long",
        v: 0
      },
      PerH: {
        t: "long",
        v: 0
      },
      PerR: {
        t: "doub",
        v: 0
      },
      PerS: {
        t: "long",
        v: 100
      },
      PerA: {
        t: "long",
        v: 0
      },
      PerU: {
        t: "long",
        v: 0
      },
      PerX: {
        t: "doub",
        v: 0
      },
      PerY: {
        t: "doub",
        v: 0
      },
      AuCA: {
        t: "long",
        v: 0
      },
      Ex12: {
        t: "doub",
        v: 0
      },
      Cr12: {
        t: "long",
        v: 0
      },
      Hi12: {
        t: "long",
        v: 0
      },
      Sh12: {
        t: "long",
        v: 0
      },
      Wh12: {
        t: "long",
        v: 0
      },
      Bk12: {
        t: "long",
        v: 0
      },
      Cl12: {
        t: "long",
        v: 0
      },
      DfPA: {
        t: "long",
        v: 0
      },
      DPHL: {
        t: "long",
        v: 30
      },
      DPHH: {
        t: "long",
        v: 70
      },
      DfGA: {
        t: "long",
        v: 0
      },
      DPGL: {
        t: "long",
        v: 40
      },
      DPGH: {
        t: "long",
        v: 60
      },
      CrTx: {
        t: "long",
        v: 0
      },
      Dhze: {
        t: "long",
        v: 0
      },
      TMMs: {
        t: "long",
        v: 0
      },
      Crv: {
        t: "VlLs",
        v: [{
          t: "long",
          v: 0
        }, {
          t: "long",
          v: 0
        }, {
          t: "long",
          v: 255
        }, {
          t: "long",
          v: 255
        }]
      },
      CrvR: {
        t: "VlLs",
        v: [{
          t: "long",
          v: 0
        }, {
          t: "long",
          v: 0
        }, {
          t: "long",
          v: 255
        }, {
          t: "long",
          v: 255
        }]
      },
      CrvG: {
        t: "VlLs",
        v: [{
          t: "long",
          v: 0
        }, {
          t: "long",
          v: 0
        }, {
          t: "long",
          v: 255
        }, {
          t: "long",
          v: 255
        }]
      },
      CrvB: {
        t: "VlLs",
        v: [{
          t: "long",
          v: 0
        }, {
          t: "long",
          v: 0
        }, {
          t: "long",
          v: 255
        }, {
          t: "long",
          v: 255
        }]
      },
      CamP: {
        t: "TEXT",
        v: "Embedded"
      },
      CP_D: {
        t: "TEXT",
        v: "54650A341B5B5CCAE8442D0B43A92BCE"
      },
      PrVe: {
        t: "long",
        v: 184549376
      },
      Rtch: {
        t: "TEXT",
        v: ""
      },
      REye: {
        t: "TEXT",
        v: ""
      },
      LCs: {
        t: "TEXT",
        v: ""
      },
      Look: {
        t: "TEXT",
        v: ""
      },
      Pset: {
        t: "TEXT",
        v: ""
      }
    };
    if (filterId == "smartSharpen") result = {
      __name: "Smart Sharpen",
      classID: "smartSharpen",
      presetKind: {
        t: "enum",
        v: {
          presetKindType: "presetKindCustom"
        }
      },
      useLegacy: {
        t: "bool",
        v: false
      },
      Amnt: {
        t: "UntF",
        v: {
          type: "#Prc",
          val: 150
        }
      },
      Rds: {
        t: "UntF",
        v: {
          type: "#Pxl",
          val: 1
        }
      },
      noiseReduction: {
        t: "UntF",
        v: {
          type: "#Prc",
          val: 0
        }
      },
      blur: {
        t: "enum",
        v: {
          blurType: "GsnB"
        }
      }
    };
    if (filterId == "UnsM") result = {
      __name: "Unsharp Mask",
      classID: "UnsM",
      Amnt: {
        t: "UntF",
        v: {
          type: "#Prc",
          val: 142
        }
      },
      Rds: {
        t: "UntF",
        v: {
          type: "#Pxl",
          val: 4.5
        }
      },
      Thsh: {
        t: "long",
        v: 0
      }
    };
    if (filterId == "HghP") result = {
      __name: "High Pass",
      classID: "HghP",
      Rds: {
        t: "UntF",
        v: {
          type: "#Pxl",
          val: 3
        }
      }
    };
    if (filterId == "HsbP") result = {
      __name: "HSB/HSL",
      classID: "HsbP",
      Inpt: {
        t: "enum",
        v: {
          ClrS: "RGBC"
        }
      },
      Otpt: {
        t: "enum",
        v: {
          ClrS: "HSBl"
        }
      }
    };
    if (filterId == "Mxm ") result = {
      __name: "Maximum",
      classID: "Mxm",
      Rds: {
        t: "UntF",
        v: {
          type: "#Pxl",
          val: 8
        }
      },
      preserveShape: {
        t: "enum",
        v: {
          preserveShape: "squareness"
        }
      }
    };
    if (filterId == "Mnm ") result = {
      __name: "Minimum",
      classID: "Mnm",
      Rds: {
        t: "UntF",
        v: {
          type: "#Pxl",
          val: 8
        }
      },
      preserveShape: {
        t: "enum",
        v: {
          preserveShape: "squareness"
        }
      }
    };
    if (filterId == "Ofst") result = {
      __name: "Offset",
      classID: "Ofst",
      Hrzn: {
        t: "long",
        v: 144
      },
      Vrtc: {
        t: "long",
        v: 278
      },
      Fl: {
        t: "enum",
        v: {
          FlMd: "Wrp"
        }
      }
    };
    if (filterId == "ShMs") result = {
      __name: "Shape Mosaic",
      classID: "ShMs",
      ClSz: {
        t: "UntF",
        v: {
          type: "#Pxl",
          val: 12
        }
      },
      Shap: {
        t: "long",
        v: 0
      },
      Sprd: {
        t: "long",
        v: 0
      },
      Mono: {
        t: "bool",
        v: false
      },
      Invr: {
        t: "bool",
        v: false
      }
    };
    if (filterId == "Kale") result = {
      __name: "Kaleidoscope",
      classID: "Kale",
      Mirr: {
        t: "long",
        v: 6
      },
      MRot: {
        t: "long",
        v: 0
      }
    };
    if (filterId == "Rept") result = {
      __name: "Repeat",
      classID: "Rept",
      Scl: {
        v: {
          type: "#Prc",
          val: 100
        },
        t: "UntF"
      },
      Rsft: {
        v: {
          type: "#Prc",
          val: 0
        },
        t: "UntF"
      },
      SpcX: {
        v: {
          type: "#Prc",
          val: 0
        },
        t: "UntF"
      },
      SpcY: {
        v: {
          type: "#Prc",
          val: 0
        },
        t: "UntF"
      },
      SpcC: {
        t: "bool",
        v: false
      },
      Angl: {
        t: "long",
        v: 0
      }
    };
    if (filterId == "Flam") result = {
      __name: "Repeat",
      classID: "Flam",
      Type: {
        t: "long",
        v: 0
      },
      Leng: {
        t: "long",
        v: 140
      },
      RndL: {
        t: "bool",
        v: false
      },
      Widt: {
        t: "long",
        v: 100
      },
      Angl: {
        t: "long",
        v: 0
      },
      Intr: {
        t: "long",
        v: 100
      },
      Adpt: {
        t: "bool",
        v: false
      },
      Qual: {
        t: "long",
        v: 1
      },
      Clr: {
        v: {
          classID: "RGBC",
          Rd: {
            v: 255,
            t: "doub"
          },
          Grn: {
            v: 110,
            t: "doub"
          },
          Bl: {
            v: 28,
            t: "doub"
          }
        },
        t: "Objc"
      },
      Turb: {
        t: "long",
        v: 50
      },
      Jag: {
        t: "long",
        v: 0
      },
      Opct: {
        v: {
          type: "#Prc",
          val: 25
        },
        t: "UntF"
      },
      Lins: {
        t: "long",
        v: 10
      },
      Botm: {
        t: "long",
        v: 30
      },
      Styl: {
        t: "long",
        v: 0
      },
      Shap: {
        t: "long",
        v: 0
      },
      RnSh: {
        t: "bool",
        v: false
      },
      Arng: {
        t: "long",
        v: 18
      }
    };
    if (filterId == "Ctoa") result = {
      __name: "Color to Alpha",
      classID: "Ctoa",
      Trsp: {
        v: {
          type: "#Prc",
          val: 0
        },
        t: "UntF"
      },
      Opct: {
        v: {
          type: "#Prc",
          val: 100
        },
        t: "UntF"
      },
      Clr: {
        v: {
          classID: "RGBC",
          Rd: {
            v: 0,
            t: "doub"
          },
          Grn: {
            v: 0,
            t: "doub"
          },
          Bl: {
            v: 0,
            t: "doub"
          }
        },
        t: "Objc"
      }
    };
    if (filterId == "brit") result = {
      __name: "Brightness/Contrast",
      classID: "BrgC",
      Brgh: {
        t: "long",
        v: 0
      },
      Cntr: {
        t: "long",
        v: 0
      },
      useLegacy: {
        t: "bool",
        v: false
      }
    };
    if (filterId == "levl") result = {
      __name: "Levels",
      classID: "Lvls",
      presetKind: {
        t: "enum",
        v: {
          presetKindType: "presetKindCustom"
        }
      },
      Adjs: {
        t: "VlLs",
        v: []
      }
    };
    if (filterId == "curv") result = {
      __name: "Curves",
      classID: "Crvs",
      presetKind: {
        t: "enum",
        v: {
          presetKindType: "presetKindCustom"
        }
      },
      Adjs: {
        t: "VlLs",
        v: []
      }
    };
    if (filterId == "expA") result = {
      __name: "Exposure",
      classID: "Exps",
      presetKind: {
        t: "enum",
        v: {
          presetKindType: "presetKindCustom"
        }
      },
      Exps: {
        t: "doub",
        v: 0
      },
      Ofst: {
        t: "doub",
        v: 0
      },
      gammaCorrection: {
        t: "doub",
        v: 1
      }
    };
    if (filterId == "vibA") result = {
      __name: "Vibrance",
      classID: "vibrance",
      vibrance: {
        t: "long",
        v: 0
      },
      Strt: {
        t: "long",
        v: 0
      }
    };
    if (filterId == "hue2") result = {
      __name: "Hue/Saturation",
      classID: "HStr",
      presetKind: {
        t: "enum",
        v: {
          presetKindType: "presetKindCustom"
        }
      },
      Clrz: {
        t: "bool",
        v: false
      },
      Adjs: {
        t: "VlLs",
        v: []
      }
    };
    if (filterId == "blnc") result = {
      __name: "Color Balance",
      classID: "ClrB",
      ShdL: {
        t: "VlLs",
        v: [{
          t: "long",
          v: 0
        }, {
          t: "long",
          v: 0
        }, {
          t: "long",
          v: 0
        }]
      },
      MdtL: {
        t: "VlLs",
        v: [{
          t: "long",
          v: 0
        }, {
          t: "long",
          v: 0
        }, {
          t: "long",
          v: 0
        }]
      },
      HghL: {
        t: "VlLs",
        v: [{
          t: "long",
          v: 0
        }, {
          t: "long",
          v: 0
        }, {
          t: "long",
          v: 0
        }]
      },
      PrsL: {
        t: "bool",
        v: true
      }
    };
    if (filterId == "blwh") result = {
      __name: "Black & White",
      classID: "BanW",
      presetKind: {
        t: "enum",
        v: {
          presetKindType: "presetKindCustom"
        }
      },
      Rd: {
        t: "long",
        v: 40
      },
      Yllw: {
        t: "long",
        v: 85
      },
      Grn: {
        t: "long",
        v: 204
      },
      Cyn: {
        t: "long",
        v: 60
      },
      Bl: {
        t: "long",
        v: 20
      },
      Mgnt: {
        t: "long",
        v: 80
      },
      useTint: {
        t: "bool",
        v: true
      },
      tintColor: {
        t: "Objc",
        v: {
          classID: "RGBC",
          Rd: {
            t: "doub",
            v: 0
          },
          Grn: {
            t: "doub",
            v: 0
          },
          Bl: {
            t: "doub",
            v: 0
          }
        }
      }
    };
    if (filterId == "phfl") result = {
      __name: "Photo Filter",
      classID: "photoFilter",
      Clr: {
        t: "Objc",
        v: {
          classID: "LbCl",
          Lmnc: {
            t: "doub",
            v: 67.06
          },
          A: {
            t: "doub",
            v: 32
          },
          B: {
            t: "doub",
            v: 120
          }
        }
      },
      Dnst: {
        t: "long",
        v: 80
      },
      PrsL: {
        t: "bool",
        v: true
      }
    };
    if (filterId == "grdm") result = {
      __name: "Gradient Map",
      classID: "GrMp",
      gs99: {
        t: "enum",
        v: {
          gradientInterpolationMethodType: "Gcls"
        }
      },
      Dthr: {
        t: "bool",
        v: false
      },
      Rvrs: {
        t: "bool",
        v: false
      },
      Grad: JSON.parse(sourceData.defaultEffectDescriptors[6]).Grad
    };
    if (filterId == "selc") result = {
      __name: "Selective Color",
      classID: "SlcC",
      presetKind: {
        t: "enum",
        v: {
          presetKindType: "presetKindCustom"
        }
      },
      Mthd: {
        t: "enum",
        v: {
          CrcM: "Rltv"
        }
      },
      ClrC: {
        t: "VlLs",
        v: []
      }
    };
    if (filterId == "thrs") result = {
      __name: "Threshold",
      classID: "Thrs",
      Lvl: {
        t: "long",
        v: 128
      }
    };
    if (filterId == "mixr") result = {
      __name: "Channel Mixer",
      classID: "ChnM",
      presetKind: {
        t: "enum",
        v: {
          presetKindType: "presetKindDefault"
        }
      },
      Mnch: {
        t: "bool",
        v: false
      },
      Rd: {
        t: "Objc",
        v: {
          classID: "ChMx",
          Rd: {
            t: "UntF",
            v: {
              type: "#Prc",
              val: 100
            }
          }
        }
      },
      Grn: {
        t: "Objc",
        v: {
          classID: "ChMx",
          Grn: {
            t: "UntF",
            v: {
              type: "#Prc",
              val: 100
            }
          }
        }
      },
      Bl: {
        t: "Objc",
        v: {
          classID: "ChMx",
          Bl: {
            t: "UntF",
            v: {
              type: "#Prc",
              val: 100
            }
          }
        }
      }
    };
    if (filterId == "clrL") result = {
      __name: "Color Lookup",
      classID: "colorLookup"
    };
    if (filterId == "post") result = {
      __name: "Posterize",
      classID: "Pstr",
      Lvls: {
        t: "long",
        v: 3
      }
    };
    if (filterId == "rplc") result = {
      __name: "Replace Color",
      classID: "RplC",
      Fzns: {
        t: "long",
        v: 55
      },
      Mnm: {
        t: "Objc",
        v: {
          classID: "LbCl",
          Lmnc: {
            t: "doub",
            v: 73.1
          },
          A: {
            t: "doub",
            v: 23.95
          },
          B: {
            t: "doub",
            v: 8.03
          }
        }
      },
      Mxm: {
        t: "Objc",
        v: {
          classID: "LbCl",
          Lmnc: {
            t: "doub",
            v: 73
          },
          A: {
            t: "doub",
            v: 23
          },
          B: {
            t: "doub",
            v: 8
          }
        }
      },
      H: {
        t: "long",
        v: -22
      },
      Strt: {
        t: "long",
        v: 0
      },
      Lght: {
        t: "long",
        v: 0
      }
    };
    if (filterId == "fade") result = {
      __name: "Fade",
      classID: "fade",
      Opct: {
        t: "UntF",
        v: {
          type: "#Prc",
          val: 100
        }
      },
      Md: {
        t: "enum",
        v: {
          BlnM: "Nrml"
        }
      }
    };
    if (filterId == "aply") result = {
      classID: "null",
      With: {
        t: "Objc",
        v: {
          classID: "Clcl",
          T: {
            t: "obj ",
            v: [{
              t: "Enmr",
              v: {
                classID: "Chnl",
                typeID: "Chnl",
                enum: "RGB"
              }
            }, {
              t: "Enmr",
              v: {
                classID: "Lyr",
                typeID: "Ordn",
                enum: "Mrgd"
              }
            }]
          },
          Invr: {
            t: "bool",
            v: false
          },
          Clcl: {
            t: "enum",
            v: {
              Clcn: "Nrml"
            }
          },
          Opct: {
            t: "UntF",
            v: {
              type: "#Prc",
              val: 100
            }
          },
          Ofst: {
            t: "long",
            v: 128
          },
          Scl: {
            t: "doub",
            v: 1
          },
          PrsT: {
            t: "bool",
            v: false
          }
        }
      }
    };
    if (filterId == "matc") {
      result = {
        __name: "Match Color",
        classID: "matchColor",
        Lght: {
          t: "long",
          v: 100
        },
        ClrR: {
          t: "long",
          v: 100
        },
        Fade: {
          t: "long",
          v: 0
        },
        fsel: {
          t: "bool",
          v: true
        },
        "neutralizeColor    ": {
          t: "bool",
          v: false
        },
        selectedSourceAreas: {
          t: "bool",
          v: true
        },
        SlcA: {
          t: "bool",
          v: true
        },
        noReference: {
          t: "bool",
          v: true
        }
      };
    }
    if (filterId == "Dila") result = {
      __name: "Texture Dilation",
      classID: "Dila",
      Crop: {
        t: "UntF",
        v: {
          type: "#Pxl",
          val: 0
        }
      },
      Rds: {
        t: "UntF",
        v: {
          type: "#Pxl",
          val: 10
        }
      }
    };
    if (filterId == "blendOptions") result = {
      classID: "blendOptions",
      Opct: {
        t: "UntF",
        v: {
          type: "#Prc",
          val: 100
        }
      },
      Md: {
        t: "enum",
        v: {
          BlnM: "Nrml"
        }
      }
    };
    return result;
  };
  filterCatalog.U6 = {
    sFlam: function(source, outputFields) {
      outputFields[0] = source.Type.v;
      outputFields[1] = source.Leng.v;
      outputFields[2] = source.RndL.v;
      outputFields[3] = source.Widt.v;
      outputFields[4] = source.Angl.v;
      outputFields[5] = source.Intr.v;
      outputFields[6] = source.Adpt.v;
      outputFields[7] = source.Clr.v;
      outputFields[8] = source.Qual.v;
      outputFields[9] = source.Turb.v;
      outputFields[10] = source.Jag.v;
      outputFields[11] = source.Opct.v.val;
      outputFields[12] = source.Lins.v;
      outputFields[13] = source.Botm.v;
      outputFields[14] = source.Styl.v;
      outputFields[15] = source.Shap.v;
      outputFields[16] = source.RnSh.v;
      outputFields[17] = source.Arng.v;
    },
    gFlam: function(flameSettings, flameSettingValues) {
      flameSettings.Type.v = flameSettingValues[0];
      flameSettings.Leng.v = flameSettingValues[1];
      flameSettings.RndL.v = flameSettingValues[2];
      flameSettings.Widt.v = flameSettingValues[3];
      flameSettings.Angl.v = flameSettingValues[4];
      flameSettings.Intr.v = flameSettingValues[5];
      flameSettings.Adpt.v = flameSettingValues[6];
      flameSettings.Clr.v = flameSettingValues[7];
      flameSettings.Qual.v = flameSettingValues[8];
      flameSettings.Turb.v = flameSettingValues[9];
      flameSettings.Jag.v = flameSettingValues[10];
      flameSettings.Opct.v.val = flameSettingValues[11];
      flameSettings.Lins.v = flameSettingValues[12];
      flameSettings.Botm.v = flameSettingValues[13];
      flameSettings.Styl.v = flameSettingValues[14];
      flameSettings.Shap.v = flameSettingValues[15];
      flameSettings.RnSh.v = flameSettingValues[16];
      flameSettings.Arng.v = flameSettingValues[17];
    },
    sAdNs: function(inputObject, outputArray) {
      outputArray[0] = inputObject.Nose.v.val;
      outputArray[1] = ["Gsn", "Unfr"].indexOf(inputObject.Dstr.v.Dstr);
      outputArray[2] = inputObject.Mnch.v;
    },
    gAdNs: function(targetObject, sourceTuple) {
      targetObject.Nose.v.val = sourceTuple[0];
      targetObject.Dstr.v.Dstr = ["Gsn", "Unfr"][sourceTuple[1]];
      targetObject.Mnch.v = sourceTuple[2];
    },
    sDstS: function(sourceObject, resultSlots) {
      resultSlots[0] = sourceObject.Rds.v;
      resultSlots[1] = sourceObject.Thsh.v;
    },
    gDstS: function(targetObject, sourceValues) {
      targetObject.Rds.v = sourceValues[0];
      targetObject.Thsh.v = sourceValues[1];
    },
    sGsnB: function(rds, gsnValue) {
      gsnValue[0] = rds.Rds.v.val;
    },
    gGsnB: function(rdsValue, gsn) {
      rdsValue.Rds.v.val = gsn[0];
    },
    sDila: function(settings, outputArray) {
      outputArray[0] = settings.Crop.v.val;
      outputArray[1] = settings.Rds.v.val;
    },
    gDila: function(targetModel, valueArray) {
      targetModel.Crop.v.val = valueArray[0];
      targetModel.Rds.v.val = valueArray[1];
    },
    sHghP: function(sourceObject, destinationArray) {
      destinationArray[0] = sourceObject.Rds.v.val;
    },
    gHghP: function(targetObject, sourceArray) {
      targetObject.Rds.v.val = sourceArray[0];
    },
    sHsbP: function(colorProfile, colorSpaceIndices) {
      const colorSpaceNames = ["RGBC", "HSBl", "HSLC"];
      colorSpaceIndices[0] = colorSpaceNames.indexOf(colorProfile.Inpt.v.ClrS);
      colorSpaceIndices[1] = colorSpaceNames.indexOf(colorProfile.Otpt.v.ClrS);
    },
    gHsbP: function(colorSettings, inputOutputColorSpaceIndices) {
      const colorSpaceNames = ["RGBC", "HSBl", "HSLC"];
      colorSettings.Inpt.v.ClrS = colorSpaceNames[inputOutputColorSpaceIndices[0]];
      colorSettings.Otpt.v.ClrS = colorSpaceNames[inputOutputColorSpaceIndices[1]];
    },
    "sMxm ": function(sourceObject, resultArray) {
      const shapePropertyName = "preserveShape";
      resultArray[0] = sourceObject.Rds.v.val;
      resultArray[1] = sourceObject[shapePropertyName] ? ["squareness", "Rndn"].indexOf(sourceObject[shapePropertyName].v[shapePropertyName]) : 0;
    },
    "gMxm ": function(shapeConfig, shapeSettings) {
      const preserveShapeKey = "preserveShape";
      shapeConfig.Rds.v.val = shapeSettings[0];
      shapeConfig[preserveShapeKey] = {
        t: "enum",
        v: {
          preserveShape: ["squareness", "Rndn"][shapeSettings[1]]
        }
      };
    },
    "sMnm ": function(sourceObject, outputArray) {
      const propertyName = "preserveShape";
      outputArray[0] = sourceObject.Rds.v.val;
      outputArray[1] = sourceObject[propertyName] ? ["squareness", "Rndn"].indexOf(sourceObject[propertyName].v[propertyName]) : 0;
    },
    "gMnm ": function(targetObject, preserveShapeParts) {
      const preserveShapeKey = "preserveShape";
      targetObject.Rds.v.val = preserveShapeParts[0];
      targetObject[preserveShapeKey] = {
        t: "enum",
        v: {
          preserveShape: ["squareness", "Rndn"][preserveShapeParts[1]]
        }
      };
    },
    sMtnB: function(sourceObject, resultArray) {
      resultArray[0] = [sourceObject.Angl.v];
      resultArray[1] = sourceObject.Dstn.v.val;
      console.log(resultArray);
    },
    gMtnB: function(angleDistanceState, angleDistanceInput) {
      angleDistanceState.Angl.v = typeof angleDistanceInput[0] == "number" ? angleDistanceInput[0] : angleDistanceInput[0][0];
      angleDistanceState.Dstn.v.val = angleDistanceInput[1];
    },
    sOfst: function(fillSettings, offsets) {
      offsets[0] = fillSettings.Hrzn.v;
      offsets[1] = fillSettings.Vrtc.v;
      offsets[2] = ["Rpt", "Bckg", "Wrp"].indexOf(fillSettings.Fl.v.FlMd);
    },
    gOfst: function(offsetState, offsetComponents) {
      offsetState.Hrzn.v = offsetComponents[0];
      offsetState.Vrtc.v = offsetComponents[1];
      offsetState.Fl.v.FlMd = ["Rpt", "Bckg", "Wrp"][offsetComponents[2]];
    },
    sPnch: function(amountContainer, outputArray) {
      outputArray[0] = amountContainer.Amnt.v;
    },
    gPnch: function(targetObject, sourceValues) {
      targetObject.Amnt.v = sourceValues[0];
    },
    "sPlr ": function(conversationState, conversationTypeIndexOutput) {
      conversationTypeIndexOutput[0] = ["RctP", "PlrR"].indexOf(conversationState.Cnvr.v.Cnvr);
    },
    "gPlr ": function(targetObject, selectionCodes) {
      targetObject.Cnvr.v.Cnvr = ["RctP", "PlrR"][selectionCodes[0]];
    },
    sRple: function(configuration, resultSlots) {
      resultSlots[0] = configuration.Amnt.v;
      resultSlots[1] = ["Sml", "Mdm", "Lrg"].indexOf(configuration.RplS.v.RplS);
    },
    gRple: function(target, options) {
      target.Amnt.v = options[0];
      target.RplS.v.RplS = ["Sml", "Mdm", "Lrg"][options[1]];
    },
    sDnts: function(styleSource, resultsArray) {
      resultsArray[0] = styleSource.Scl.v;
      resultsArray[1] = styleSource.Refr.v;
      resultsArray[2] = styleSource.Trbl.v;
    },
    gDnts: function(effectSettings, effectValues) {
      effectSettings.Scl.v = effectValues[0];
      effectSettings.Refr.v = effectValues[1];
      effectSettings.Trbl.v = effectValues[2];
    },
    sTwrl: function(angleSource, angleTargetArray) {
      angleTargetArray[0] = angleSource.Angl.v;
    },
    gTwrl: function(angleObject, angleInput) {
      angleObject.Angl.v = angleInput[0];
    },
    sZgZg: function(sourceRecord, outputArray) {
      outputArray[0] = sourceRecord.Amnt.v;
      outputArray[1] = sourceRecord.NmbR.v;
      outputArray[2] = ["ArnC", "OtFr", "PndR"].indexOf(sourceRecord.ZZTy.v.ZZTy);
    },
    gZgZg: function(targetRecord, fieldValues) {
      targetRecord.Amnt.v = fieldValues[0];
      targetRecord.NmbR.v = fieldValues[1];
      targetRecord.ZZTy.v.ZZTy = ["ArnC", "OtFr", "PndR"][fieldValues[2]];
    },
    sUnsM: function(sourceConfig, outputState) {
      outputState[0] = sourceConfig.Amnt.v.val;
      outputState[1] = sourceConfig.Rds.v.val;
      outputState[2] = sourceConfig.Thsh.v;
    },
    gUnsM: function(measurementSettings, measurementInputs) {
      measurementSettings.Amnt.v.val = measurementInputs[0];
      measurementSettings.Rds.v.val = measurementInputs[1];
      measurementSettings.Thsh.v = measurementInputs[2];
    },
    sWave: function(waveConfig, serializedWave) {
      serializedWave[0] = waveConfig.NmbG.v;
      serializedWave[1] = waveConfig.WLMn.v;
      serializedWave[2] = waveConfig.WLMx.v;
      serializedWave[3] = waveConfig.AmMn.v;
      serializedWave[4] = waveConfig.AmMx.v;
      serializedWave[5] = waveConfig.SclH.v;
      serializedWave[6] = waveConfig.SclV.v;
      serializedWave[7] = ["WvSn", "WvTr", "WvSq"].indexOf(waveConfig.Wvtp.v.Wvtp);
      serializedWave[8] = ["WrpA", "RptE"].indexOf(waveConfig.UndA.v.UndA);
      serializedWave[9] = waveConfig.RndS.v;
    },
    gWave: function(waveState, waveSettings) {
      waveState.NmbG.v = waveSettings[0];
      waveState.WLMn.v = waveSettings[1];
      waveState.WLMx.v = waveSettings[2];
      waveState.AmMn.v = waveSettings[3];
      waveState.AmMx.v = waveSettings[4];
      waveState.SclH.v = waveSettings[5];
      waveState.SclV.v = waveSettings[6];
      waveState.Wvtp.v.Wvtp = ["WvSn", "WvTr", "WvSq"][waveSettings[7]];
      waveState.UndA.v.UndA = ["WrpA", "RptE"][waveSettings[8]];
      if (waveSettings[9] != null) {
        let randomSeed = parseInt(waveSettings[9]);
        if (isNaN(randomSeed)) randomSeed = 248325464;
        randomSeed = Math.max(0, Math.min(268435455, randomSeed));
        waveState.RndS.v = randomSeed;
      }
    },
    sDspl: function(displayObject, displayState) {
      displayState[0] = displayObject.HrzS.v;
      displayState[1] = displayObject.VrtS.v;
      displayState[2] = 0;
      displayState[3] = ["WrpA", "RptE"].indexOf(displayObject.UndA.v.UndA);
    },
    gDspl: function(displayState, displayValues) {
      displayState.HrzS.v = displayValues[0];
      displayState.VrtS.v = displayValues[1];
      displayState.UndA.v.UndA = ["WrpA", "RptE"][displayValues[3]];
      displayState.DspF.v.pth = displayValues[4];
    },
    sbrit: function(source, output) {
      output[0] = source.Brgh ? source.Brgh.v : 0;
      output[1] = source.Cntr ? source.Cntr.v : 0;
      output[2] = source.useLegacy ? source.useLegacy.v : false;
    },
    gbrit: function(settings, settingValues) {
      settings.Brgh.v = settingValues[0];
      settings.Cntr.v = settingValues[1];
      if (settingValues[2] != null) settings.useLegacy.v = settingValues[2];
    },
    sadaptCorrect: function(correctionSettings, correctionComponents) {
      var adjustmentGroup = correctionSettings.sdwM.v;
      correctionComponents[0] = adjustmentGroup.Amnt.v.val;
      correctionComponents[1] = adjustmentGroup.Wdth.v.val;
      correctionComponents[2] = adjustmentGroup.Rds.v;
      var adjustmentGroup = correctionSettings.hglM.v;
      correctionComponents[3] = adjustmentGroup.Amnt.v.val;
      correctionComponents[4] = adjustmentGroup.Wdth.v.val;
      correctionComponents[5] = adjustmentGroup.Rds.v;
      correctionComponents[6] = correctionSettings.ClrC.v;
    },
    gadaptCorrect: function(correctionModel, correctionValues) {
      var toneAdjustment = correctionModel.sdwM.v;
      toneAdjustment.Amnt.v.val = correctionValues[0];
      toneAdjustment.Wdth.v.val = correctionValues[1];
      toneAdjustment.Rds.v = correctionValues[2];
      var toneAdjustment = correctionModel.hglM.v;
      toneAdjustment.Amnt.v.val = correctionValues[3];
      toneAdjustment.Wdth.v.val = correctionValues[4];
      toneAdjustment.Rds.v = correctionValues[5];
      correctionModel.ClrC.v = correctionValues[6];
    }
  };
  filterCatalog.computeSmartFilterBoundsMargin = function(config) {
    const maxDimensions = new pointVector(0, 0);
    if (config.enab.v == false) return maxDimensions;
    const filterList = config.filterFXList.v;
    for (let filterIndex = 0; filterIndex < filterList.length; filterIndex++) {
      const filterEntry = filterList[filterIndex].v;
      if (filterEntry.enab.v == false) continue;
      const resolvedSource = filterCatalog.resolveFilterDisplayName(filterEntry);
      const measuredSize = filterCatalog.computeFilterExpansionMargin(resolvedSource, filterEntry.Fltr ? filterEntry.Fltr.v : null);
      if (measuredSize.x > maxDimensions.x) maxDimensions.x = measuredSize.x;
      if (measuredSize.y > maxDimensions.y) maxDimensions.y = measuredSize.y;
    }
    return maxDimensions;
  };
  filterCatalog.computeFilterExpansionMargin = function(effectName, val) {
    let effectAmount = 0;
    let alpha = 0;
    if (["GsnB", "boxblur", "smartSharpen", "UnsM", "HghP"].indexOf(effectName) != -1) {
      const bias = val.Rds ? val.Rds.v.val : 1;
      effectAmount = alpha = bias * 2.57;
    }
    if (effectName == "MtnB") effectAmount = alpha = val.Dstn.v.val;
    if ("Dila,Ofst,Rept,LqFy,Dspl,Pnch,Rple,Dnts,Shr ,Sphr,Twrl,ZgZg,Wave,RdlB,Clds,DfrC,Plr ,LnCr,Wnd ,lightFilterGradient,rigidTransform,blurbTransform,perspectiveWarpTransform,Frgm,Flam".split(",").indexOf(effectName) != -1) {
      effectAmount = alpha = 1e4;
    }
    if (effectName == "GEfc") return effectCatalog.computeFilterExpansionMargin(val);
    return new pointVector(Math.ceil(effectAmount), Math.ceil(alpha));
  };
  filterCatalog.createDefaultFilterFxStyle = function() {
    return {
      t: "Objc",
      v: {
        classID: "filterFXStyle",
        enab: {
          t: "bool",
          v: true
        },
        validAtPosition: {
          t: "bool",
          v: true
        },
        filterMaskEnable: {
          t: "bool",
          v: true
        },
        filterMaskLinked: {
          t: "bool",
          v: true
        },
        filterMaskExtendWithWhite: {
          t: "bool",
          v: true
        },
        filterFXList: {
          t: "VlLs",
          v: []
        }
      }
    };
  };
  filterCatalog.createFilterFxDescriptor = function(alpha, colorSettings) {
    const foregroundColor = {
      o: colorSettings.strokeStepSpacing >> 16,
      f: colorSettings.strokeStepSpacing >> 8 & 255,
      c: colorSettings.strokeStepSpacing & 255
    };
    const options = {
      o: colorSettings.strokeFillColor >> 16,
      f: colorSettings.strokeFillColor >> 8 & 255,
      c: colorSettings.strokeFillColor & 255
    };
    let record = filterCatalog.names[alpha];
    if (record == null) record = adjustmentTypeDefinitions.names[alpha];
    let entries = alpha;
    for (const blend in adjustmentTypeDefinitions.hP)
      if (adjustmentTypeDefinitions.hP[blend] == alpha) entries = blend;
    const filterDescriptor = {
      t: "Objc",
      v: {
        classID: "filterFX",
        Nm: {
          t: "TEXT",
          v: localizationTable.get(record)
        },
        blendOptions: {
          t: "Objc",
          v: {
            classID: "blendOptions",
            Opct: {
              t: "UntF",
              v: {
                type: "#Prc",
                val: 100
              }
            },
            Md: {
              t: "enum",
              v: {
                BlnM: "Nrml"
              }
            }
          }
        },
        enab: {
          t: "bool",
          v: true
        },
        hasoptions: {
          t: "bool",
          v: true
        },
        FrgC: {
          t: "Objc",
          v: util.Iw.dG(foregroundColor)
        },
        BckC: {
          t: "Objc",
          v: util.Iw.dG(options)
        },
        filterID: {
          t: "long",
          v: entries.length == 4 ? readUint16.fourCharacterCodeToInteger(entries) : 777
        }
      }
    };
    const filterSettings = filterCatalog.createDefaultConfig(alpha);
    if (filterSettings) filterDescriptor.v.Fltr = {
      t: "Objc",
      v: filterSettings
    };
    return filterDescriptor;
  };
  filterCatalog.applyAdaptiveBlur = function(flag, modeIndex, slice, alpha) {
    const nowMs = Date.now();
    const maxValue = webglState.CP && Math.max(alpha.width, alpha.height) <= webglState.renderContext2d.getParameter(webglState.renderContext2d.MAX_TEXTURE_SIZE);
    const sourceSlice = util.getBufferBitDepth(slice);
    if (flag < 1) {
      const elementSize = Math.round(flag * 5);
      let item = [1, 2, 1, 2, [40, 26, 13, 6, 4, 2][elementSize], 2, 1, 2, 1];
      item = util.Iv.normalizeKernel(item);
      if (!maxValue) {
        util.t6(slice);
        const width = slice.slice(0);
        util.Iv.convolvePixelBuffer(width, slice, alpha.width, alpha.height, item, true);
        util.unpremultiplyAlpha(slice);
      } else {
        var height = alpha.width;
        var heightScale = alpha.height;
        var get = webglState.getCachedTexture(0, height, heightScale, sourceSlice);
        get.set(slice);
        var textureView = webglState.getCachedTexture(1, height, heightScale, sourceSlice);
        var sourceChannel = new Float32Array([1 / height, 1 / heightScale]);
        webglState.bindRenderTarget(textureView);
        webglState.filter.runFilterPass({
          J: webglState.filter.aM1,
          L$: sourceChannel,
          a9I: new Float32Array(item)
        }, get.glTextureHandle);
        textureView.get(slice);
      }
    } else {
      const entries = [];
      while (modeIndex != 2 && flag * [1, 2.4][modeIndex] > 20 && entries.length < 4) {
        const blend = util.downsampleRgbaBufferHalf(slice, alpha);
        entries.push(slice, alpha);
        slice = blend.BY;
        alpha = blend.V;
        flag /= 2;
      }
      var height = alpha.width;
      var heightScale = alpha.height;
      if (!maxValue || modeIndex == 2 && flag > 15) {
        util.t6(slice);
        if (modeIndex == 0) util.jF.applySinglePassBoxBlurSingleChannel(slice, alpha, flag);
        if (modeIndex == 1) util.jF.applyMultiPassBoxBlurSingleChannel(slice, alpha, flag);
        if (modeIndex == 2) util.jF.parseAcoSwatches(slice, alpha, flag);
        util.unpremultiplyAlpha(slice);
      } else {
        var get = webglState.getCachedTexture(0, height, heightScale, sourceSlice);
        get.set(slice);
        var textureView = webglState.getCachedTexture(1, height, heightScale, sourceSlice);
        var sourceChannel = new Float32Array([1 / height, 1 / heightScale]);
        if (modeIndex == 0) {
          var count = 1;
          while (count < flag) count <<= 1;
          webglState.bindRenderTarget(textureView);
          webglState.filter.runFilterPass({
            J: webglState.filter.eM,
            L$: sourceChannel,
            swatchTileSize: flag,
            Cz: [0, 0, count]
          }, get.glTextureHandle);
          webglState.bindRenderTarget(get);
          webglState.filter.runFilterPass({
            J: webglState.filter.eM,
            L$: sourceChannel,
            swatchTileSize: flag,
            Cz: [0, 1, count]
          }, textureView.glTextureHandle);
          get.get(slice);
        } else if (modeIndex == 1) {
          const subdivisionSize = 3;
          const ratio = util.jF.aqx(flag, subdivisionSize);
          for (let itemIndex = 0; itemIndex < subdivisionSize; itemIndex++) {
            const powerOfTwo = ratio[itemIndex] >>> 1;
            let index = 1;
            while (index < powerOfTwo) index <<= 1;
            if (powerOfTwo == 0) continue;
            webglState.bindRenderTarget(textureView);
            webglState.filter.runFilterPass({
              J: webglState.filter.eM,
              L$: sourceChannel,
              swatchTileSize: powerOfTwo,
              Cz: [0, 0, index]
            }, get.glTextureHandle);
            webglState.bindRenderTarget(get);
            webglState.filter.runFilterPass({
              J: webglState.filter.eM,
              L$: sourceChannel,
              swatchTileSize: powerOfTwo,
              Cz: [0, 1, index]
            }, textureView.glTextureHandle);
          }
          get.get(slice);
        } else {
          var count = 1;
          while (count < flag) count <<= 1;
          webglState.bindRenderTarget(textureView);
          webglState.filter.runFilterPass({
            J: webglState.filter.eM,
            L$: sourceChannel,
            swatchTileSize: flag,
            Cz: [0, 0, count]
          }, get.glTextureHandle);
          textureView.get(slice);
        }
      }
      const timestamp = Date.now();
      while (entries.length != 0) {
        const popValue = entries.pop();
        const popValueValueValue = entries.pop();
        util.scale.upsampleRgbaBuffer2x(slice, alpha.width, alpha.height, popValueValueValue, popValue.width, popValue.height);
        slice = popValueValueValue;
        alpha = popValue;
      }
    }
  };
  filterCatalog.encodeFftMagnitudePhase = function(blend, flag, alphaChannel, ratio) {
    for (let item = 0; item < blend.length; item++) {
      alphaChannel[item] = blend[item] * (1 / 255);
      ratio[item] = 0;
    }
    FFT.fft2d(alphaChannel, ratio);
    const halfWindowSize = flag >>> 1;
    let count = 16384;
    let aky = 128;
    const unused = 100;
    while (aky < flag) {
      aky <<= 1;
      count <<= 2;
    }
    const logScale = 255 / Math.log(count);
    const placeholder = -100;
    for (let rowIndex = 0; rowIndex < flag; rowIndex++)
      for (let colIndex = 0; colIndex < halfWindowSize; colIndex++) {
        const bias = flag + halfWindowSize + rowIndex & flag - 1;
        const record = alphaChannel[bias * flag + colIndex];
        const akyValue = ratio[bias * flag + colIndex];
        const addr = Math.sqrt(record * record + akyValue * akyValue);
        const angleRadians = Math.atan2(akyValue, record);
        blend[rowIndex * flag + colIndex] = Math.round(logScale * Math.log(addr + 1));
        blend[rowIndex * flag + halfWindowSize + colIndex] = Math.round((Math.PI + angleRadians) * (255 * 0.5 / Math.PI));
      }
  };
  filterCatalog.decodeFftMagnitudePhase = function(entries, bits, fill, items) {
    fill.fill(0);
    items.fill(0);
    const halfBits = bits >>> 1;
    let count = 16384;
    let ayi = 128;
    while (ayi < bits) {
      ayi <<= 1;
      count <<= 2;
    }
    const attenuationScale = 255 / Math.log(count);
    const alpha = [];
    const phaseSinTable = [];
    const phaseCosTable = [];
    for (var item = 0; item < 256; item++) {
      alpha[item] = Math.exp(item / attenuationScale) - 1;
      var phaseAngleIndex = item * (2 * Math.PI / 255) - Math.PI;
      phaseSinTable[item] = Math.sin(phaseAngleIndex);
      phaseCosTable[item] = Math.cos(phaseAngleIndex);
    }
    for (let flag = 0; flag < bits; flag++)
      for (let itemIndex = 0; itemIndex < halfBits; itemIndex++) {
        const bias = bits + halfBits + flag & bits - 1;
        const ayiValue = alpha[entries[flag * bits + itemIndex]];
        var phaseAngleIndex = entries[flag * bits + halfBits + itemIndex];
        const record = ayiValue * phaseCosTable[phaseAngleIndex];
        const pixel = ayiValue * phaseSinTable[phaseAngleIndex];
        fill[bias * bits + itemIndex] = record;
        items[bias * bits + itemIndex] = pixel;
        if (itemIndex != 0) {
          const mirrorIndex = bias == 0 ? bias * bits + bits - itemIndex : (bits - bias) * bits + (bits - itemIndex);
          fill[mirrorIndex] = record;
          items[mirrorIndex] = -pixel;
        }
      }
    FFT.ifft2d(fill, items);
    for (var item = 0; item < entries.length; item++) {
      entries[item] = Math.max(0, Math.min(255, ~~(0.5 + 255 * fill[item])));
    }
  };
  filterCatalog.arU = new ArrayBuffer(512);
  filterCatalog.copyBytesToScratchBuffer = function(byteArray) {
    let arrayBuffer = filterCatalog.arU;
    const byteLength = byteArray.length;
    if (arrayBuffer.byteLength < byteLength) filterCatalog.arU = arrayBuffer = new ArrayBuffer(byteLength);
    const byteView = new Uint8Array(arrayBuffer);
    for (let offset = 0; offset < byteLength; offset += 4) {
      byteView[offset] = byteArray[offset];
      byteView[offset + 1] = byteArray[offset + 1];
      byteView[offset + 2] = byteArray[offset + 2];
      byteView[offset + 3] = byteArray[offset + 3];
    }
    return arrayBuffer;
  };
  filterCatalog.applyToBuffer = function(sourceMode, blend, alpha, modeInputValue, radius, buffer, targetMode) {
    let originalBlendBuffer;
    let originalOutputBuffer;
    const height = util.getBufferBitDepth(blend.buffer);
    if (buffer == null) buffer = {
      buffer: util.allocatePixelBuffer(blend.buffer.length, height),
      V: blend.V.clone()
    };
    buffer.buffer.set(blend.buffer);
    const unsupportedModes = "Blr ,BlrM,Shrp,ShrM,GsnB,boxblur,smartSharpen,UnsM,HghP,Ofst".split(",");
    const indexValue = height != 8 && unsupportedModes.indexOf(sourceMode) == -1;
    if (indexValue) {
      originalBlendBuffer = blend.buffer;
      originalOutputBuffer = buffer.buffer;
      blend.buffer = util.convertBufferToBitDepth(originalBlendBuffer, 8);
      buffer.buffer = util.convertBufferToBitDepth(originalOutputBuffer, 8);
    }
    buffer = filterCatalog.applyFilterEffect(sourceMode, blend, alpha, modeInputValue, radius, buffer, targetMode);
    if (indexValue) {
      blend.buffer = originalBlendBuffer;
      util.convertBufferToBitDepth(buffer.buffer, height, originalOutputBuffer);
      buffer.buffer = originalOutputBuffer;
    }
    return buffer;
  };
  filterCatalog.applyFilterEffect = function(effectIdentifier, entries, yPosition, imageBuffer, bias, buffer, items) {
    var randomSeed = yPosition && yPosition.RndS ? yPosition.RndS.v >>> 1 : 0;
    const baselineOpacity = util.getBufferBitDepth(entries.buffer);
    const gain = util.maxChannelValueForBitDepth(baselineOpacity);
    if (effectIdentifier == "GEfc") {
      let map = [];
      if (yPosition.GEfs) {
        const effectRecords = yPosition.GEfs.v;
        for (var xPosition = 0; xPosition < effectRecords.length; xPosition++) {
          const record = effectRecords[xPosition].v;
          if (record.GELv && record.GELv.v == false) continue;
          map.push(record);
        }
      } else map = [yPosition];
      for (var xPosition = 0; xPosition < map.length; xPosition++) {
        var outputBuffer;
        if (xPosition == 0) effectCatalog.applyToBuffer(effectIdentifier, entries, map[xPosition], imageBuffer, bias, buffer, items);
        else {
          if (outputBuffer == null) outputBuffer = {
            buffer: util.allocatePixelBuffer(entries.buffer.length),
            V: entries.V.clone()
          };
          util.copyBufferElements(buffer.buffer, outputBuffer.buffer);
          effectCatalog.applyToBuffer(effectIdentifier, outputBuffer, map[xPosition], imageBuffer, bias, buffer, items);
        }
      }
    }
    if (effectIdentifier == "Dila") {
      const cropAmount = yPosition.Crop.v.val;
      let radiusThresholdSquared = yPosition.Rds.v.val + cropAmount;
      radiusThresholdSquared = radiusThresholdSquared * radiusThresholdSquared;
      if (radiusThresholdSquared == 0) return;
      var blend = entries.V;
      var imageWidth = blend.width;
      var height = blend.height;
      var pixelTotal = imageWidth * height;
      var width = entries.buffer;
      var outputBuffer = buffer.buffer;
      var scale = util.allocatePixelBuffer(pixelTotal);
      util.extractInterleavedChannel(width, scale, 3);
      if (cropAmount != 0) {
        const workingBounds = blend.clone();
        workingBounds.inflate(1, 1);
        const cropScratchBuffer = util.allocatePixelBuffer(workingBounds.getArea());
        util.convertColorDepth(scale, blend, cropScratchBuffer, workingBounds);
        util.invertTransformOrBuffer(cropScratchBuffer);
        util.style.stroke(cropScratchBuffer, cropScratchBuffer, workingBounds, cropAmount);
        util.invertTransformOrBuffer(cropScratchBuffer);
        util.convertColorDepth(cropScratchBuffer, workingBounds, scale, blend);
      }
      const offsetMap = util.style.computeDistanceOffsetField(scale, imageWidth, height);
      outputBuffer.fill(0);
      for (var bits = 0; bits < height; bits++)
        for (var flag = 0; flag < imageWidth; flag++) {
          var xPosition = bits * imageWidth + flag;
          var byteOffset = xPosition << 1;
          var pixelByteIndex = xPosition << 2;
          var intensity = offsetMap[byteOffset];
          var item = offsetMap[byteOffset + 1];
          if (intensity * intensity + item * item < radiusThresholdSquared) {
            var addr = (bits + item) * imageWidth + (flag + intensity) << 2;
            outputBuffer[pixelByteIndex] = width[addr];
            outputBuffer[pixelByteIndex + 1] = width[addr + 1];
            outputBuffer[pixelByteIndex + 2] = width[addr + 2];
            outputBuffer[pixelByteIndex + 3] = 255;
          }
        }
    }
    if (effectIdentifier == "Adobe Camera Raw Filter") {
      var blend = entries.V;
      var imageWidth = blend.width;
      var height = blend.height;
      const normalizedFactor = util.convertBufferToBitDepth(entries.buffer, 32);
      const xValue = util.C(yPosition);
      delete xValue.Upri;
      delete xValue.GuUr;
      dimensionIndex(normalizedFactor, imageWidth, height, normalizedFactor, xValue);
      util.convertBufferToBitDepth(normalizedFactor, 8, buffer.buffer);
    }
    if (effectIdentifier == "Fct ") {
      let rotateKernel3x3 = function(dZ) {
        const rotatedArray = dZ.slice(0);
        for (let rowIndex2 = 0; rowIndex2 < 3; rowIndex2++)
          for (let columnIndex2 = 0; columnIndex2 < 3; columnIndex2++) rotatedArray[rowIndex2 * 3 + columnIndex2] = dZ[(2 - columnIndex2) * 3 + rowIndex2];
        return rotatedArray;
      }, convolvePixel3x3 = function(eb, dY, columnIndex2, ik) {
        let weightedNeighborhoodSum = 0;
        for (let kernelRowIndex = 0; kernelRowIndex < 3; kernelRowIndex++)
          for (let kernelColumnIndex2 = 0; kernelColumnIndex2 < 3; kernelColumnIndex2++) weightedNeighborhoodSum += dY[kernelRowIndex * 3 + kernelColumnIndex2] * eb[(ik - 1 + kernelRowIndex) * imageWidth + columnIndex2 - 1 + kernelColumnIndex2];
        return weightedNeighborhoodSum;
      };
      var blend = entries.V;
      var imageWidth = blend.width;
      var height = blend.height;
      var pixelTotal = imageWidth * height;
      var pixelByteLength = pixelTotal * 4;
      var pixel = [8, 5, 2, 5, 2, -1, 2, -1, -4];
      const edgeKernel = [5, 5, 5, 2, 2, 2, -1, -1, -1];
      var filterKernelIndex = [2, 2, 2, 2, 2, 2, 2, 2, 2];
      const filterKernels = [];
      filterKernels.push(pixel);
      for (var xPosition = 0; xPosition < 3; xPosition++) filterKernels.push(rotateKernel3x3(filterKernels[filterKernels.length - 1]));
      filterKernels.push(edgeKernel);
      for (var xPosition = 0; xPosition < 3; xPosition++) filterKernels.push(rotateKernel3x3(filterKernels[filterKernels.length - 1]));
      filterKernels.push(filterKernelIndex);
      for (var xPosition = 0; xPosition < 9; xPosition++) filterKernels[xPosition] = util.Iv.normalizeKernel(filterKernels[xPosition]);
      const neighborOffsets = [-imageWidth - 1, -imageWidth, -imageWidth + 1, -1, 0, 1, imageWidth - 1, imageWidth, imageWidth + 1];
      const kernelLevelValue = [-1, -1, 0, -1, 1, -1, -1, 0, 0, 0, 1, 0, -1, 1, 0, 1, 1, 1];
      var workingBuffer = util.allocatePixelBuffer(pixelTotal);
      const floatArray = new Float32Array(pixelTotal);
      var transformedResult = util.allocatePixelBuffer(pixelTotal);
      for (var channelIndex = 0; channelIndex < 3; channelIndex++) {
        util.extractInterleavedChannel(entries.buffer, workingBuffer, channelIndex);
        for (var radius = 0; radius < 1; radius++) {
          for (var bits = 1; bits < height - 1; bits++)
            for (var flag = 1; flag < imageWidth - 1; flag++) {
              var accumulatedError = bits * imageWidth + flag;
              var sourcePixelValue = workingBuffer[accumulatedError];
              floatArray[accumulatedError] = 1e9;
              for (var xPosition = 0; xPosition < 9; xPosition++) {
                var radiusLookup = convolvePixel3x3(workingBuffer, filterKernels[xPosition], flag, bits);
                var yCoord = (radiusLookup - sourcePixelValue) * (radiusLookup - sourcePixelValue);
                if (yCoord < floatArray[accumulatedError]) floatArray[accumulatedError] = yCoord;
              }
            }
          for (var bits = 1; bits < height - 1; bits++)
            for (var flag = 1; flag < imageWidth - 1; flag++) {
              var count = 0;
              let minimumError = 1e9;
              for (var xPosition = 0; xPosition < 9; xPosition++) {
                var byte = bits * imageWidth + flag + neighborOffsets[xPosition];
                var yCoord = floatArray[byte];
                if (yCoord < minimumError) {
                  minimumError = yCoord;
                  count = workingBuffer[byte];
                }
              }
              transformedResult[bits * imageWidth + flag] = count;
            }
          workingBuffer.set(transformedResult);
        }
        util.copyChannelToRgbaBuffer(transformedResult, buffer.buffer, channelIndex);
      }
    }
    if (effectIdentifier == "adaptCorrect") {
      var blend = entries.V;
      var imageWidth = blend.width;
      var height = blend.height;
      var pixelTotal = imageWidth * height;
      var pixelByteLength = pixelTotal * 4;
      const shadowSettings = yPosition.sdwM.v;
      const ratio = shadowSettings.Amnt.v.val / 100;
      const rate = shadowSettings.Wdth.v.val / 100;
      const shadowRadius = shadowSettings.Rds.v;
      const highlightSettings = yPosition.hglM.v;
      const highlightAmount = highlightSettings.Amnt.v.val / 100;
      const highlightWidth = highlightSettings.Wdth.v.val / 100;
      const highlightRadius = highlightSettings.Rds.v;
      util.a3v.computeEdgeAwareMatte(entries.buffer, buffer.buffer, imageWidth, height, ratio, rate, shadowRadius, highlightAmount, highlightWidth, highlightRadius, yPosition.ClrC.v / 100, yPosition.Cntr.v / 100);
    }
    if (effectIdentifier == "denoise") {
      var blend = entries.V;
      var imageWidth = blend.width;
      var height = blend.height;
      const channelDenoiseValue = yPosition.channelDenoise.v[0].v;
      util.LR.aJE(entries.buffer, imageWidth, height, buffer.buffer, channelDenoiseValue.Amnt.v / 10, channelDenoiseValue.EdgF.v / 100, yPosition.ClNs.v.val / 100);
    }
    if (effectIdentifier == "HsbP") {
      const inputColorSpace = yPosition.Inpt.v.ClrS;
      const outputColorSpace = yPosition.Otpt.v.ClrS;
      var blend = entries.V;
      var imageWidth = blend.width;
      var height = blend.height;
      var pixelTotal = imageWidth * height;
      for (var xPosition = 0; xPosition < pixelTotal; xPosition++) {
        var pixelByteIndex = xPosition * 4;
        var radius = entries.buffer[pixelByteIndex] * (1 / 255);
        var base = entries.buffer[pixelByteIndex + 1] * (1 / 255);
        var sourceBlueValue = entries.buffer[pixelByteIndex + 2] * (1 / 255);
        if (inputColorSpace == "RGBC") {
        } else if (inputColorSpace == "HSLC") {
          var transformedResult = util.convertHsvToRgb(radius, base, sourceBlueValue);
          radius = transformedResult.o;
          base = transformedResult.f;
          sourceBlueValue = transformedResult.c;
        } else if (inputColorSpace == "HSBl") {
          var transformedResult = util.hsbToRgb(radius, base, sourceBlueValue);
          radius = transformedResult.o;
          base = transformedResult.f;
          sourceBlueValue = transformedResult.c;
        }
        let redChannelValue = radius;
        var greenChannelValue = base;
        var blueChannelValue = sourceBlueValue;
        if (outputColorSpace == "RGBC") {
        } else if (outputColorSpace == "HSLC") {
          var transformedResult = util.convertRgbToHsv(radius, base, sourceBlueValue);
          redChannelValue = transformedResult.Gl;
          greenChannelValue = transformedResult.curveOptBlendFactor;
          blueChannelValue = transformedResult.PP;
        } else if (outputColorSpace == "HSBl") {
          var transformedResult = util.rgbToHsb(radius, base, sourceBlueValue);
          redChannelValue = transformedResult.Gl;
          greenChannelValue = transformedResult.curveOptBlendFactor;
          blueChannelValue = transformedResult.c;
        }
        buffer.buffer[pixelByteIndex] = ~~(255 * redChannelValue);
        buffer.buffer[pixelByteIndex + 1] = ~~(255 * greenChannelValue);
        buffer.buffer[pixelByteIndex + 2] = ~~(255 * blueChannelValue);
      }
    }
    if (effectIdentifier == "Fbrs") {
      var blend = entries.V;
      var imageWidth = blend.width;
      var height = blend.height;
      util.H.renderFibersNoise(entries.buffer, imageWidth, height, buffer.buffer, [yPosition.Vrnc.v, yPosition.Strg.v, randomSeed]);
      const filterScratchBuffer = util.allocatePixelBuffer(imageWidth * height);
      util.extractInterleavedChannel(buffer.buffer, filterScratchBuffer, 0);
      util.invertTransformOrBuffer(filterScratchBuffer);
      effectCatalog.blendGrayscaleLuminanceIntoRgb(filterScratchBuffer, buffer.buffer, imageBuffer, bias);
    }
    if (effectIdentifier == "Frgm") {
      var blend = entries.V;
      var imageWidth = blend.width;
      var height = blend.height;
      const sourceBufferCopy = entries.buffer.slice(0);
      util.t6(sourceBufferCopy);
      util.H.aGU(sourceBufferCopy, imageWidth, height, buffer.buffer);
      util.unpremultiplyAlpha(buffer.buffer);
    }
    if (effectIdentifier == "Flam") {
      var blend = entries.V;
      var imageWidth = blend.width;
      var height = blend.height;
      var colorSetting = yPosition.Clr.v;
      const flameParameters = {
        J: yPosition.Type.v + 1,
        length: yPosition.Leng.v,
        agR: yPosition.RndL.v,
        CC: yPosition.Widt.v,
        aH4: yPosition.Angl.v,
        aGS: yPosition.Intr.v,
        aj2: yPosition.Adpt.v,
        color: {
          o: colorSetting.Rd.v,
          f: colorSetting.Grn.v,
          c: colorSetting.Bl.v
        },
        xp: yPosition.Qual.v + 1,
        e7: yPosition.Turb.v,
        a7_: yPosition.Jag.v,
        layerOpacity: yPosition.Opct.v.val,
        Fe: yPosition.Lins.v,
        ahW: yPosition.Botm.v,
        style: yPosition.Styl.v + 1,
        shape: yPosition.Shap.v + 1,
        a8W: yPosition.RnSh.v,
        aDJ: yPosition.Arng.v,
        azt: false
      };
      if (items[3] == null) return;
      const unit = items[3];
      const pathEntries = unit[0];
      const pathIndices = unit[1];
      const selectedPathEntry = pathEntries[pathIndices.length != 0 ? pathIndices[0] : 0];
      if (selectedPathEntry == null) {
        alert("Make a path first");
        return;
      }
      var extentRadius = selectedPathEntry.add.vmsk.h;
      var targetSize = util.l.countPathSubpaths(extentRadius);
      const sampledContours = [];
      for (var addr = 0; addr < targetSize; addr++) {
        const pathOffset = util.l.findSubpathHeaderIndex(extentRadius, addr);
        const pathContourHeader = extentRadius[pathOffset];
        if (pathContourHeader.length < 2) continue;
        const sampledContourPoints = [];
        sampledContours.push(sampledContourPoints);
        const contourSegmentCount = pathContourHeader.length - (pathContourHeader.J == 3 ? 1 : 0);
        for (var accumulatedError = 0; accumulatedError < contourSegmentCount; accumulatedError++) {
          const currentPathPoint = extentRadius[pathOffset + 1 + accumulatedError];
          const nextPathPoint = accumulatedError == pathContourHeader.length - 1 ? extentRadius[pathOffset + 1] : extentRadius[pathOffset + 1 + accumulatedError + 1];
          var xCoord = currentPathPoint.P;
          var sampleValue = currentPathPoint.r7;
          var pixel = nextPathPoint.Oc;
          const nextAnchorPoint = nextPathPoint.P;
          const curveSegmentCount = Math.round(pointVector.euclideanDistance(xCoord, nextAnchorPoint) / 5);
          for (var curveSegmentIndex = 0; curveSegmentIndex < curveSegmentCount; curveSegmentIndex++) {
            var gridSize = curveSegmentIndex / curveSegmentCount;
            const curveFractionComplement = 1 - gridSize;
            var flag = curveFractionComplement * curveFractionComplement * curveFractionComplement * xCoord.x + 3 * curveFractionComplement * curveFractionComplement * gridSize * sampleValue.x + 3 * curveFractionComplement * gridSize * gridSize * pixel.x + gridSize * gridSize * gridSize * nextAnchorPoint.x;
            var bits = curveFractionComplement * curveFractionComplement * curveFractionComplement * xCoord.y + 3 * curveFractionComplement * curveFractionComplement * gridSize * sampleValue.y + 3 * curveFractionComplement * gridSize * gridSize * pixel.y + gridSize * gridSize * gridSize * nextAnchorPoint.y;
            sampledContourPoints.push(flag, bits);
          }
        }
      }
      var windowRadius = [sampledContours, flameParameters];
      var timestampMs = Date.now();
      const generatedFlameGeometry = flameGeometryGenerator(windowRadius);
      flameInput(entries.buffer, imageWidth, height, buffer.buffer, generatedFlameGeometry, windowRadius);
    }
    if (effectIdentifier == "Dfs ") {
      var blend = entries.V;
      var imageWidth = blend.width;
      var height = blend.height;
      const diffusionModeIndex = ["Nrml", "DrkO", "LghO", "anisotropic"].indexOf(yPosition.Md.v.DfsM);
      if (diffusionModeIndex < 3) util.H.aP8(entries.buffer, imageWidth, height, buffer.buffer, [diffusionModeIndex]);
      else {
        var windowRadius = [1.4, 1.6, 1, 4, false, 2, [0, 0, 1e-3]];
        var blend = entries.V.clone();
        blend.x = blend.y = 0;
        util.I2.filter(entries.buffer, blend, buffer.buffer, windowRadius);
      }
    }
    if (effectIdentifier == "TrcC") {
      let indexOffset = function(lM, offset2) {
        indexLookup(lM, offset2);
        indexLookup(lM + 1, offset2 + 1);
        indexLookup(lM + 2, offset2 + 2);
      }, accumulateRgbEdgeStep = function(lM, offset2) {
        accumulateChannelEdge(lM, offset2);
        accumulateChannelEdge(lM + 1, offset2 + 1);
        accumulateChannelEdge(lM + 2, offset2 + 2);
      }, indexLookup = function(indexKey, sourceKey) {
        const entryValue = entriesBuffer[indexKey];
        const sourceKeyValue = entriesBuffer[sourceKey];
        if (entryValue >= edgeThreshold && sourceKeyValue < edgeThreshold) pixelBuffer[indexKey] = 0;
        if (entryValue < edgeThreshold && sourceKeyValue >= edgeThreshold) pixelBuffer[sourceKey] = 0;
      }, accumulateChannelEdge = function(lM, frameIndex) {
        const firstEntryValue = entriesBuffer[lM];
        const frameIndexEntryValue = entriesBuffer[frameIndex];
        if (firstEntryValue > edgeThreshold && frameIndexEntryValue <= edgeThreshold) pixelBuffer[frameIndex] = 0;
        if (firstEntryValue <= edgeThreshold && frameIndexEntryValue > edgeThreshold) pixelBuffer[lM] = 0;
      };
      var blend = entries.V;
      var imageWidth = blend.width;
      const rowStrideBytes = imageWidth << 2;
      var height = blend.height;
      var edgeThreshold = yPosition.Lvl.v;
      const useLowerEdgeMode = yPosition.Edg.v.CntE == "Lwr";
      var entriesBuffer = entries.buffer;
      var pixelBuffer = buffer.buffer;
      util.fillBufferRgbChannels(pixelBuffer, 1, 1, 1);
      if (useLowerEdgeMode)
        for (var bits = 1; bits < height; bits++)
          for (var flag = 1; flag < imageWidth; flag++) {
            var pixelByteIndex = bits * imageWidth + flag << 2;
            indexOffset(pixelByteIndex, pixelByteIndex - 4);
            indexOffset(pixelByteIndex, pixelByteIndex - rowStrideBytes);
          }
      else
        for (var bits = 1; bits < height; bits++)
          for (var flag = 1; flag < imageWidth; flag++) {
            var pixelByteIndex = bits * imageWidth + flag << 2;
            accumulateRgbEdgeStep(pixelByteIndex, pixelByteIndex - 4);
            accumulateRgbEdgeStep(pixelByteIndex, pixelByteIndex - rowStrideBytes);
          }
    }
    if (effectIdentifier == "Embs") {
      var blend = entries.V;
      var imageWidth = blend.width;
      var height = blend.height;
      var colorOffset = -yPosition.Angl.v * Math.PI / 180;
      let heightValue = yPosition.Hght.v;
      var bestMatchScore = yPosition.Amnt.v / 100;
      heightValue /= 2;
      var intensity = Math.cos(colorOffset) * heightValue;
      var item = Math.sin(colorOffset) * heightValue;
      var entriesBuffer = entries.buffer;
      var pixelBuffer = buffer.buffer;
      pixelBuffer.fill(0);
      const pixelWords = new Uint32Array(entriesBuffer.buffer);
      var transformedResult = new Uint8Array(4);
      const scratchWords = new Uint32Array(transformedResult.buffer);
      for (var bits = 0; bits < height; bits++)
        for (var flag = 0; flag < imageWidth; flag++) {
          var accumDelta = 0;
          let greenChannelDelta = 0;
          var sampleCount = 0;
          if (0 <= flag + intensity && flag + intensity < imageWidth && 0 <= bits + item && bits + item < height) {
            util.w.sampleBilinearPackedRgba(flag + intensity + 0.5, bits + item + 0.5, pixelWords, imageWidth, height, scratchWords, 0, 0);
            accumDelta += transformedResult[0] - 128;
            greenChannelDelta += transformedResult[1] - 128;
            sampleCount += transformedResult[2] - 128;
          }
          if (0 <= flag - intensity && flag - intensity < imageWidth && 0 <= bits - item && bits - item < height) {
            util.w.sampleBilinearPackedRgba(flag - intensity + 0.5, bits - item + 0.5, pixelWords, imageWidth, height, scratchWords, 0, 0);
            accumDelta -= transformedResult[0] - 128;
            greenChannelDelta -= transformedResult[1] - 128;
            sampleCount -= transformedResult[2] - 128;
          }
          var pixelByteIndex = bits * imageWidth + flag << 2;
          pixelBuffer[pixelByteIndex] = Math.max(0, Math.min(255, accumDelta * bestMatchScore + 128));
          pixelBuffer[pixelByteIndex + 1] = Math.max(0, Math.min(255, greenChannelDelta * bestMatchScore + 128));
          pixelBuffer[pixelByteIndex + 2] = Math.max(0, Math.min(255, sampleCount * bestMatchScore + 128));
          pixelBuffer[pixelByteIndex + 3] = entriesBuffer[pixelByteIndex + 3];
        }
    }
    if (effectIdentifier == "ShrE") {
      var blend = entries.V;
      var imageWidth = blend.width;
      var height = blend.height;
      util.H.a06(entries.buffer, imageWidth, height, buffer.buffer);
    }
    if (effectIdentifier == "Dspc") {
      var blend = entries.V;
      var imageWidth = blend.width;
      var height = blend.height;
      util.H.aAK(entries.buffer, imageWidth, height, buffer.buffer);
    }
    if (effectIdentifier == "Slrz") {
      var radiusPixels = buffer.buffer;
      const pixelInversionThreshold = 128;
      for (var xPosition = 0; xPosition < radiusPixels.length; xPosition += 4) {
        if (radiusPixels[xPosition] > pixelInversionThreshold) radiusPixels[xPosition] = 255 - radiusPixels[xPosition];
        if (radiusPixels[xPosition + 1] > pixelInversionThreshold) radiusPixels[xPosition + 1] = 255 - radiusPixels[xPosition + 1];
        if (radiusPixels[xPosition + 2] > pixelInversionThreshold) radiusPixels[xPosition + 2] = 255 - radiusPixels[xPosition + 2];
      }
    }
    if (effectIdentifier == "Wnd ") {
      var blend = entries.V;
      var imageWidth = blend.width;
      var height = blend.height;
      const windowModeTokens = ["Wnd", "Blst", "Stgr"];
      var windowMode = yPosition.WndM.v.WndM;
      util.H.dm(entries.buffer, imageWidth, height, buffer.buffer, [windowModeTokens.indexOf(windowMode), yPosition.Drct.v.Drct != "Left"]);
    }
    if (effectIdentifier == "Bokh") {
      var blend = entries.V;
      var imageWidth = blend.width;
      var height = blend.height;
      var pixelTotal = imageWidth * height;
      var pixelByteLength = pixelTotal * 4;
      let workingPixelBuffer = entries.buffer.slice(0);
      const mask = yPosition.BkDi.v.BtDi;
      const depthMapAlphaChannelIndex = yPosition.BkDc;
      const invertDepthMapAlpha = yPosition.BkDs.v;
      let backgroundDepthRatio = yPosition.BkDp.v / 255;
      if (mask == "BeIn") backgroundDepthRatio = 0;
      const powValue = 57 * (0.3 + 0.7 * ((imageWidth + height) / 2) / 1750) * (yPosition.BkIb.v / 100) * (1 + 0.2 * Math.pow(backgroundDepthRatio, 0.1));
      const polygonSegmentCount = parseInt(yPosition.BkIs.v.BtIs.slice(3));
      const polygonStartAngle = -yPosition.BkIr.v * Math.PI / 180;
      const renderPixelBuffer = [];
      for (var xPosition = 0; xPosition < 8; xPosition++) {
        var offset = polygonStartAngle + xPosition * (Math.PI * 2 / polygonSegmentCount);
        var nextAngle = polygonStartAngle + (xPosition + 1) * (Math.PI * 2 / polygonSegmentCount);
        var startCosine = Math.cos(offset);
        var startSine = Math.sin(offset);
        var cosValue = Math.cos(nextAngle);
        var sinValue = Math.sin(nextAngle);
        const workingArray = [0, 0, 0];
        util.Xc.solveLinearSystem([
          [startCosine, startSine, 1, 0],
          [cosValue, sinValue, 1, 0],
          [1, 1, 1, 1]
        ], workingArray);
        if (workingArray[2] > 0) {
          workingArray[0] *= -1;
          workingArray[1] *= -1;
          workingArray[2] *= -1;
        }
        renderPixelBuffer.push(workingArray[0], workingArray[1], workingArray[2], 0);
      }
      if (mask == "BeIn") {
        util.setRgbaBufferAlpha(workingPixelBuffer, 0);
        backgroundDepthRatio = 1;
      } else if (mask == "BeIt" && depthMapAlphaChannelIndex.v.BtDc == "BeCt") {
      } else {
        let byteLength;
        if (mask == "BeIt" && depthMapAlphaChannelIndex.v.BtDc == "BeCm") byteLength = items[1];
        else if (mask == "BeIa") byteLength = items[2][depthMapAlphaChannelIndex.v];
        if (byteLength == null) {
          util.setRgbaBufferAlpha(workingPixelBuffer, 0);
        } else {
          var workingBuffer;
          if (byteLength.V.equals(blend)) workingBuffer = byteLength.G;
          else workingBuffer = byteLength.extractEffectiveMaskRect(blend);
          util.copyChannelToRgbaBuffer(workingBuffer, workingPixelBuffer, 3);
        }
      }
      if (invertDepthMapAlpha)
        for (var xPosition = 0; xPosition < pixelByteLength; xPosition += 4) workingPixelBuffer[xPosition + 3] = 255 - workingPixelBuffer[xPosition + 3];
      if (webglState.CP) {
        const thresholdScale = workingPixelBuffer;
        var channelMix = imageWidth;
        var pixelIndex = height;
        var blurScale = 1;
        const useSimpleMaskPath = (yPosition.BkSb.v == 0 || yPosition.BkSt.v == 255) && mask == "BeIn";
        if (!useSimpleMaskPath) {
          let vertexCountOffset = 0;
          for (var xPosition = 0; xPosition < pixelByteLength; xPosition += 4) vertexCountOffset += Math.abs(backgroundDepthRatio - workingPixelBuffer[xPosition + 3] * (1 / 255));
          vertexCountOffset = vertexCountOffset / pixelTotal * powValue;
          const estimatedBlurArea = 3.14 * vertexCountOffset * vertexCountOffset * imageWidth * height / 3e6;
          if (estimatedBlurArea > 2e3) {
            alert("too large radius");
            return;
          }
        }
        while (useSimpleMaskPath && 3 * (powValue / blurScale) * (powValue / blurScale) * imageWidth * height > 500 * 2e3 * 2e3) {
          const pixelKernelRow = util.downsampleRgbaHalfBox(workingPixelBuffer, new layoutRect(0, 0, channelMix, pixelIndex));
          workingPixelBuffer = pixelKernelRow.BY;
          channelMix = pixelKernelRow.V.width;
          pixelIndex = pixelKernelRow.V.height;
          blurScale *= 2;
        }
        var timestampMs = Date.now();
        var width = webglState.getCachedTexture(0, channelMix, pixelIndex);
        width.set(workingPixelBuffer);
        const rasterOffset = webglState.getCachedTexture(1, imageWidth, height);
        webglState.bindRenderTarget(rasterOffset);
        webglState.filter.runFilterPass({
          J: webglState.filter.akt,
          L$: new Float32Array([1 / channelMix, 1 / pixelIndex]),
          atD: backgroundDepthRatio,
          C3: powValue / blurScale,
          aCI: new Float32Array([yPosition.BkSb.v / 100, yPosition.BkSt.v / 255]),
          avA: new Float32Array([yPosition.BkNa.v / 100, yPosition.BkNt.v.BtNt == "BeNu" ? 0 : 1, yPosition.BkNm.v ? 1 : 0]),
          abb: new Float32Array(renderPixelBuffer.slice(0, 16)),
          aDM: new Float32Array(renderPixelBuffer.slice(16))
        }, width.glTextureHandle);
        rasterOffset.get(buffer.buffer);
        const dataIndex = buffer.buffer;
        for (var xPosition = 0; xPosition < pixelByteLength; xPosition += 4) dataIndex[xPosition + 3] = entries.buffer[xPosition + 3];
      }
    }
    if (effectIdentifier == "blurbTransform") {
      util.WM.apply(yPosition, entries, buffer);
    }
    if (effectIdentifier == "rigidTransform") {
      var timestampMs = Date.now();
      const pinVertexArray = filterCatalog.copyBytesToScratchBuffer;
      var width = entries.buffer.slice(0);
      let vertexBaseIndex = 0;
      let positionIndex = 0;
      util.t6(width);
      var imageWidth = entries.V.width;
      var height = entries.V.height;
      const puppetShapeList = yPosition.puppetShapeList.v;
      const strideBytes = [];
      const viewport = [];
      const triangleIndices = [];
      const vertexAlphaWeights = [];
      for (var accumulatedError = 0; accumulatedError < puppetShapeList.length; accumulatedError++) {
        var pinVertexIndices = puppetShapeList[accumulatedError].v;
        var byteOffset = vertexBaseIndex * 2;
        const triangleIndexOffset = positionIndex * 3;
        const vertexCount = pinVertexIndices.originalVertexArray.v.length >>> 2;
        const indexCount = pinVertexIndices.indexArray.v.length >>> 2;
        const arrayValue = new Float32Array(pinVertexArray(pinVertexIndices.originalVertexArray.v));
        for (var xPosition = 0; xPosition < vertexCount; xPosition++) strideBytes[byteOffset + xPosition] = arrayValue[xPosition];
        const deformedVertexCoordinates = new Float32Array(pinVertexArray(pinVertexIndices.deformedVertexArray.v));
        for (var xPosition = 0; xPosition < vertexCount; xPosition++) viewport[byteOffset + xPosition] = deformedVertexCoordinates[xPosition];
        var bytes = new Uint32Array(pinVertexArray(pinVertexIndices.indexArray.v));
        for (var xPosition = 0; xPosition < indexCount; xPosition++) triangleIndices[triangleIndexOffset + xPosition] = vertexBaseIndex + bytes[xPosition];
        const pinnedVertexIndices = [];
        const pinDeformationValues = [];
        const pinDeformationRecords = pinVertexIndices.PnDp.v;
        for (var xPosition = 0; xPosition < pinDeformationRecords.length; xPosition++) {
          pinnedVertexIndices.push(pinVertexIndices.pinVertexIndices.v[xPosition].v);
          pinDeformationValues.push(pinDeformationRecords[xPosition].v);
        }
        const shapeAlphaWeights = util.su.interpolateMeshPinDepths(arrayValue, bytes, pinnedVertexIndices, pinDeformationValues);
        for (var xPosition = 0; xPosition < shapeAlphaWeights.length; xPosition++) vertexAlphaWeights[vertexBaseIndex + xPosition] = shapeAlphaWeights[xPosition];
        vertexBaseIndex += vertexCount >>> 1;
        positionIndex += ~~(indexCount / 3);
      }
      var rotationRadiansValue = new matrixTransform(1, 0, 0, 1, -entries.V.x, -entries.V.y);
      util.R.t(strideBytes, rotationRadiansValue, strideBytes);
      util.R.t(viewport, rotationRadiansValue, viewport);
      buffer.buffer.fill(0);
      util.su.rasterizeSegmentSpan(width, imageWidth, height, buffer.buffer, imageWidth, height, strideBytes, viewport, vertexAlphaWeights, triangleIndices);
      util.unpremultiplyAlpha(buffer.buffer);
    }
    if (effectIdentifier == "perspectiveWarpTransform") {
      let computeTriangleEdgeVec = function(dY, indexArray, indexOffset, jH) {
        const firstPointOffset = indexArray[indexOffset] * 2;
        const secondPointOffset = indexArray[indexOffset + 1] * 2;
        const thirdPointOffset = indexArray[indexOffset + 2] * 2;
        const fourthPointOffset = indexArray[indexOffset + 3] * 2;
        return util.w.rectToQuadTransform([dY[firstPointOffset], dY[firstPointOffset + 1], dY[secondPointOffset], dY[secondPointOffset + 1], dY[thirdPointOffset], dY[thirdPointOffset + 1], dY[fourthPointOffset], dY[fourthPointOffset + 1]], jH);
      };
      const perspectiveWarp = util.RP.aEr(yPosition);
      if (perspectiveWarp.symmetryAngleCount == 0) {
        buffer.buffer.set(entries.buffer);
        return;
      }
      const vertexOffsets = perspectiveWarp.bL;
      const unwarpedVertices = perspectiveWarp.bS;
      const warpedVertices = perspectiveWarp.Yi;
      var accumDelta = entries.V;
      var blurRadius = buffer.V;
      buffer.buffer.fill(0);
      var translate = new matrixTransform();
      translate.translate(-blurRadius.x, -blurRadius.y);
      if (vertexOffsets.length == 4) {
        var angleIndex = computeTriangleEdgeVec(unwarpedVertices, vertexOffsets, 0);
        var componentOffset = computeTriangleEdgeVec(warpedVertices, vertexOffsets, 0);
        var componentIndex = util.w.combineTransformOrMask(componentOffset, util.w.invertTransformOrBuffer(angleIndex));
        const byteStep = TransformTool.TransformTool.renderTransformedPixels([entries.buffer, accumDelta], 1, componentIndex, null, null, buffer.V, false);
        if (byteStep) util.copyRgbaPixelsInRect(byteStep.buffer, byteStep.V, buffer.buffer, buffer.V);
      } else {
        var angleOffsetList = [];
        let targetVertexCoordinates = [];
        let orientationVector = [];
        for (var xPosition = 0; xPosition < vertexOffsets.length; xPosition += 4) {
          var angleIndex = computeTriangleEdgeVec(unwarpedVertices, vertexOffsets, xPosition);
          var componentOffset = computeTriangleEdgeVec(warpedVertices, vertexOffsets, xPosition);
          const outputWidth = [];
          const spacing = 24;
          const gridCoordinateStep = 1 / (spacing - 1);
          const horizontalCoordinateComplement = targetVertexCoordinates.length >>> 1;
          for (var bits = 0; bits < spacing; bits++)
            for (var flag = 0; flag < spacing; flag++) {
              outputWidth.push(flag * gridCoordinateStep, bits * gridCoordinateStep);
              if (flag < spacing - 1 && bits < spacing - 1) angleOffsetList.push(horizontalCoordinateComplement + bits * spacing + flag, horizontalCoordinateComplement + bits * spacing + flag + 1, horizontalCoordinateComplement + (bits + 1) * spacing + flag + 1, horizontalCoordinateComplement + bits * spacing + flag, horizontalCoordinateComplement + (bits + 1) * spacing + flag + 1, horizontalCoordinateComplement + (bits + 1) * spacing + flag);
            }
          var xCoord = outputWidth.slice(0);
          util.w.t(angleIndex, xCoord);
          targetVertexCoordinates = targetVertexCoordinates.concat(xCoord);
          var sampleValue = outputWidth.slice(0);
          util.w.t(componentOffset, sampleValue);
          orientationVector = orientationVector.concat(sampleValue);
        }
        util.R.t(targetVertexCoordinates, translate, targetVertexCoordinates);
        util.R.t(orientationVector, translate, orientationVector);
        var timestampMs = Date.now();
        util.su.rasterizeSegmentSpan(entries.buffer, accumDelta.width, accumDelta.height, buffer.buffer, blurRadius.width, blurRadius.height, targetVertexCoordinates, orientationVector, null, angleOffsetList);
      }
    }
    if (effectIdentifier == "lightFilterGradient") {
      let normalizeVector3 = function(vectorComponents) {
        const inverseMagnitude = 1 / Math.sqrt(vectorComponents[0] * vectorComponents[0] + vectorComponents[1] * vectorComponents[1] + vectorComponents[2] * vectorComponents[2]);
        vectorComponents[0] *= inverseMagnitude;
        vectorComponents[1] *= inverseMagnitude;
        vectorComponents[2] *= inverseMagnitude;
      };
      var imageWidth = entries.V.width;
      var height = entries.V.height;
      var pixelTotal = imageWidth * height;
      var timestampMs = Date.now();
      const channelScale = util.allocatePixelBuffer(pixelTotal);
      var greenChannelValue = 0.3;
      var blueChannelValue = 0.7;
      util.convertRgbaBufferToGrayscale(buffer.buffer, channelScale);
      const lowDetailPixels = channelScale.slice(0);
      util.jF.applyMultiPassBoxBlur(lowDetailPixels, buffer.V, 16);
      const mediumDetailPixels = channelScale.slice(0);
      util.jF.applyMultiPassBoxBlur(mediumDetailPixels, buffer.V, 8);
      const highDetailPixels = channelScale;
      const intensityBuffer = new Float32Array(pixelTotal);
      const entryIndex = yPosition.Dtl.v;
      let halfSize = entryIndex[2].v;
      let bound = entryIndex[1].v;
      let strideIndex = entryIndex[0].v;
      var deltaValue = yPosition.Scl.v * 40 * yPosition.textureScale.v / (halfSize + bound + strideIndex);
      halfSize *= deltaValue;
      bound *= deltaValue;
      strideIndex *= deltaValue;
      for (var xPosition = 0; xPosition < pixelTotal; xPosition++) {
        const lowDetailSample = lowDetailPixels[xPosition] * (1 / 255);
        const mediumDetailSample = mediumDetailPixels[xPosition] * (1 / 255);
        let pixelValue = highDetailPixels[xPosition] * (1 / 255);
        pixelValue = pixelValue * pixelValue;
        intensityBuffer[xPosition] = halfSize * lowDetailSample + bound * mediumDetailSample + strideIndex * pixelValue;
      }
      const blur = yPosition.blur.v;
      if (blur != 0) {
        util.jF.applyMultiPassBoxBlur(intensityBuffer, buffer.V, blur);
      }
      const lastColumnIndex = imageWidth - 1;
      var imageHeight = height - 1;
      for (var bits = 0; bits < height; bits++)
        for (var flag = 0; flag < imageWidth; flag++) {
          var xPosition = bits * imageWidth + flag;
          var pixelByteIndex = xPosition * 4;
          const channelDelta = intensityBuffer[xPosition];
          var intensity = greenChannelValue * (intensityBuffer[xPosition + (flag == lastColumnIndex ? 0 : 1)] - channelDelta) + blueChannelValue * (channelDelta - intensityBuffer[xPosition - (flag == 0 ? 0 : 1)]);
          var item = greenChannelValue * (intensityBuffer[xPosition + (bits == imageHeight ? 0 : imageWidth)] - channelDelta) + blueChannelValue * (channelDelta - intensityBuffer[xPosition - (bits == 0 ? 0 : imageWidth)]);
          var xCoord = [1, 0, intensity];
          var sampleValue = [0, 1, item];
          normalizeVector3(xCoord);
          normalizeVector3(sampleValue);
          var nextAngle = xCoord[0];
          const pixelXOffset = xCoord[2];
          const thresholdDelta = sampleValue[1];
          const lookupValue = sampleValue[2];
          const redChannelOffset = -pixelXOffset * thresholdDelta;
          const termCoefficient = -nextAngle * lookupValue;
          const termScale = nextAngle * thresholdDelta;
          buffer.buffer[pixelByteIndex] = ~~(127.5 + redChannelOffset * 127.5);
          buffer.buffer[pixelByteIndex + 1] = ~~(127.5 + termCoefficient * 127.5);
          buffer.buffer[pixelByteIndex + 2] = ~~(127.5 + termScale * 127.5);
        }
    }
    if (effectIdentifier == "defr") {
      var imageWidth = entries.V.width;
      var height = entries.V.height;
      stepSize(entries.buffer, imageWidth, height, buffer.buffer);
    }
    if (effectIdentifier == "dDFT" || effectIdentifier == "iDFT") {
      let nextPowerOfTwo = function(count2) {
        if (count2 == 0) return 1;
        count2--;
        count2 |= count2 >> 1;
        count2 |= count2 >> 2;
        count2 |= count2 >> 4;
        count2 |= count2 >> 8;
        count2 |= count2 >> 16;
        return count2 + 1;
      };
      var imageWidth = entries.V.width;
      var height = entries.V.height;
      const apertureSize = nextPowerOfTwo(Math.max(imageWidth, height));
      const blurRadiusThreshold = apertureSize >>> 1;
      const scratchBuffer = new layoutRect(0, 0, apertureSize, apertureSize);
      var xOffset = new layoutRect(0, 0, imageWidth, height);
      xOffset.y = apertureSize - height >>> 1;
      const byteIndex = imageWidth >>> 1;
      var limit = new layoutRect(0, xOffset.y, byteIndex, height);
      var lookupIndex = new util.createPlanarChannelBuffers(imageWidth * height);
      util.deinterleaveRgbaToPlanarChannels(entries.buffer, lookupIndex);
      const curveCount = new Float64Array(apertureSize * apertureSize);
      const segmentIndex = new Float64Array(apertureSize * apertureSize);
      var workingBuffer = util.allocatePixelBuffer(apertureSize * apertureSize);
      FFT.init(apertureSize);
      const neighborScale = [lookupIndex.o, lookupIndex.f, lookupIndex.c];
      for (var xPosition = 0; xPosition < 3; xPosition++) {
        var mapValue = neighborScale[xPosition];
        workingBuffer.fill(0);
        if (effectIdentifier == "dDFT") {
          util.convertColorDepth(mapValue, xOffset, workingBuffer, scratchBuffer);
          filterCatalog.encodeFftMagnitudePhase(workingBuffer, apertureSize, curveCount, segmentIndex);
          util.convertColorDepth(workingBuffer, scratchBuffer, mapValue, xOffset, limit);
          limit.x += byteIndex;
          scratchBuffer.x -= blurRadiusThreshold - byteIndex;
          util.convertColorDepth(workingBuffer, scratchBuffer, mapValue, xOffset, limit);
          limit.x -= byteIndex;
          scratchBuffer.x += blurRadiusThreshold - byteIndex;
        } else {
          util.convertColorDepth(mapValue, xOffset, workingBuffer, scratchBuffer, limit);
          limit.x += blurRadiusThreshold;
          xOffset.x += blurRadiusThreshold - byteIndex;
          util.convertColorDepth(mapValue, xOffset, workingBuffer, scratchBuffer, limit);
          limit.x -= blurRadiusThreshold;
          xOffset.x -= blurRadiusThreshold - byteIndex;
          filterCatalog.decodeFftMagnitudePhase(workingBuffer, apertureSize, curveCount, segmentIndex);
          util.convertColorDepth(workingBuffer, scratchBuffer, mapValue, xOffset);
        }
      }
      util.interleavePlanarChannelsToRgba(lookupIndex, buffer.buffer);
    }
    if (effectIdentifier == "Avrg") {
      var weightedSum = 0;
      let weight = 0;
      let contrastFactor = 0;
      let totalWeight = 0;
      const alpha = 1;
      for (var xPosition = 0; xPosition < entries.buffer.length; xPosition += 4) {
        var scale = entries.buffer[xPosition + 3];
        weightedSum += entries.buffer[xPosition] * scale;
        weight += entries.buffer[xPosition + 1] * scale;
        contrastFactor += entries.buffer[xPosition + 2] * scale;
        totalWeight += scale;
      }
      const mixFactor = 1 / totalWeight;
      weightedSum = Math.round(alpha * (weightedSum * mixFactor) + (1 - alpha) * 255);
      weight = Math.round(alpha * (weight * mixFactor) + (1 - alpha) * 255);
      contrastFactor = Math.round(alpha * (contrastFactor * mixFactor) + (1 - alpha) * 255);
      util.fillBufferRgbChannels(buffer.buffer, weightedSum / 255, weight / 255, contrastFactor / 255);
    }
    if (["GsnB", "boxblur", "smartSharpen", "UnsM", "HghP"].indexOf(effectIdentifier) != -1) {
      var radiusValue = yPosition.Rds ? yPosition.Rds.v.val : 1;
      filterCatalog.applyAdaptiveBlur(radiusValue, effectIdentifier == "boxblur" ? 0 : 1, buffer.buffer, buffer.V);
      if (effectIdentifier == "UnsM" || effectIdentifier == "smartSharpen") {
        var bestMatchScore = (yPosition.Amnt ? yPosition.Amnt.v.val : 200) / 100;
        let threshold = 0;
        if (effectIdentifier == "UnsM") threshold = yPosition.Thsh.v * gain / 255;
        else bestMatchScore *= 0.75;
        for (var xPosition = 0; xPosition < entries.buffer.length; xPosition++) {
          if ((xPosition & 3) == 3) {
            buffer.buffer[xPosition] = entries.buffer[xPosition];
            continue;
          }
          var sourcePixelValue = entries.buffer[xPosition];
          var radiusLookup = buffer.buffer[xPosition];
          let ceiling = bestMatchScore * (sourcePixelValue - radiusLookup);
          if (ceiling > 0) ceiling = Math.max(0, ceiling - threshold);
          else ceiling = Math.min(0, ceiling + threshold);
          buffer.buffer[xPosition] = Math.max(0, Math.min(gain, sourcePixelValue + ceiling));
        }
      }
      if (effectIdentifier == "HghP")
        for (var xPosition = 0; xPosition < entries.buffer.length; xPosition++) {
          if ((xPosition & 3) == 3) {
            buffer.buffer[xPosition] = entries.buffer[xPosition];
            continue;
          }
          var sourcePixelValue = entries.buffer[xPosition];
          var radiusLookup = buffer.buffer[xPosition];
          buffer.buffer[xPosition] = Math.max(0, Math.min(gain, 0.5 * gain + sourcePixelValue - radiusLookup));
        }
    }
    if (effectIdentifier == "AdNs") {
      const clampedPixels = new Uint8ClampedArray(buffer.buffer.buffer);
      const noiseAmount = 255 * yPosition.Nose.v.val / 100;
      let noiseValue;
      if (yPosition.Dstr.v.Dstr == "Gsn") noiseValue = function() {
        return (Math.random() + Math.random() + Math.random() + Math.random() - 2) * 2;
      };
      else noiseValue = function() {
        return Math.random() * 2 - 1;
      };
      for (var xPosition = 0; xPosition < clampedPixels.length; xPosition += 4) {
        var radius = clampedPixels[xPosition];
        var base = clampedPixels[xPosition + 1];
        var sourceBlueValue = clampedPixels[xPosition + 2];
        var circleRadius;
        var channelValue;
        var circleCenterX;
        if (yPosition.Mnch.v) {
          circleRadius = channelValue = circleCenterX = noiseValue();
        } else {
          circleRadius = noiseValue();
          channelValue = noiseValue();
          circleCenterX = noiseValue();
        }
        radius += noiseAmount * circleRadius;
        base += noiseAmount * channelValue;
        sourceBlueValue += noiseAmount * circleCenterX;
        clampedPixels[xPosition] = radius;
        clampedPixels[xPosition + 1] = base;
        clampedPixels[xPosition + 2] = sourceBlueValue;
      }
    }
    var timestampMs = Date.now();
    if (effectIdentifier == "Mdn " || effectIdentifier == "DstS" || effectIdentifier == "Mxm " || effectIdentifier == "Mnm " || effectIdentifier == "surfaceBlur") {
      var radius = 0;
      var blurRadius = yPosition.Thsh;
      var pinVertexIndices = 0;
      if (blurRadius) blurRadius = blurRadius.v;
      else blurRadius = 0;
      if (effectIdentifier == "Mdn " || effectIdentifier == "Mxm " || effectIdentifier == "Mnm " || effectIdentifier == "surfaceBlur") radius = yPosition.Rds.v.val;
      else radius = yPosition.Rds.v;
      const roundedRadius = 10 * Math.ceil(radius / 10);
      var imageWidth = entries.V.width;
      var height = entries.V.height;
      var effectStrength = ["Mnm ", "Mxm ", "surfaceBlur"].indexOf(effectIdentifier);
      const preserveShape = yPosition.preserveShape;
      if (preserveShape && preserveShape.v.preserveShape == "Rndn") pinVertexIndices = 1;
      const stride = (pinVertexIndices == 0 ? 1 : 0.75) * [0.73, 0.73, 1.2][effectStrength] * (imageWidth * height * Math.pow(roundedRadius * roundedRadius, 1.05)) / 6022387;
      let pixelThreshold = 0.6 * (imageWidth * height * Math.pow(radius, 1 / 2.6)) / 6500;
      if (effectIdentifier == "Mxm " || effectIdentifier == "Mnm ") pixelThreshold = imageWidth * height / 13e3;
      if (webglState.CP && effectStrength != -1 && (stride < pixelThreshold || pinVertexIndices == 1) && stride < 1e3) {
        var width = webglState.getCachedTexture(0, imageWidth, height);
        width.set(entries.buffer);
        var outputBuffer = webglState.getCachedTexture(1, imageWidth, height);
        webglState.bindRenderTarget(outputBuffer);
        webglState.filter.runFilterPass({
          J: webglState.filter.aun,
          L$: new Float32Array([1 / imageWidth, 1 / height]),
          C3: radius,
          aC2: blurRadius / 255,
          Cz: [pinVertexIndices, effectStrength, roundedRadius]
        }, width.glTextureHandle);
        outputBuffer.get(buffer.buffer);
      } else if (effectIdentifier == "Mxm " || effectIdentifier == "Mnm ") {
        var imageWidth = entries.V.width;
        var height = entries.V.height;
        util.yF.akW(entries.buffer, buffer.buffer, imageWidth, height, 1 + Math.floor(yPosition.Rds.v.val) * 2, effectIdentifier == "Mxm ");
      } else {
        radius = Math.round(radius);
        util.LZ.MD = 0.5;
        util.LZ.R_ = blurRadius;
        var separator = effectIdentifier == "surfaceBlur" ? 1 : 0;
        util.LZ.pf(entries.buffer, buffer.buffer, imageWidth, height, radius, separator);
        if (effectIdentifier == "DstS")
          for (var xPosition = 0; xPosition < imageWidth * height * 4; xPosition++) {
            var absoluteDifference = Math.abs(entries.buffer[xPosition] - buffer.buffer[xPosition]);
            if (absoluteDifference <= blurRadius) buffer.buffer[xPosition] = entries.buffer[xPosition];
          }
      }
    }
    if (effectIdentifier == "ClrH") {
      var limit = entries.V.clone();
      let bitIndex = 0;
      limit.x = limit.y = 0;
      var radius = yPosition.Rds.v;
      radius = radius * Math.sqrt(2);
      var imageWidth = limit.width;
      var height = limit.height;
      var getImageData = util.getPooledCanvas2dContext(imageWidth, height);
      const shouldUseLowerEdgeMode = new Float32Array(256);
      for (var xPosition = 0; xPosition < 256; xPosition++) {
        var colorSetting = xPosition / 255;
        var radiusValue = Math.sqrt(colorSetting * (1 / Math.PI));
        if (radiusValue > 0.5) radiusValue = 0.5 + Math.pow((radiusValue - 0.5) / (0.564 - 0.5), 1.35) * 0.2;
        shouldUseLowerEdgeMode[xPosition] = radius * radiusValue;
      }
      var rowCount = Math.floor(2 * imageWidth / radius);
      var floorValue = Math.floor(2 * height / radius);
      var neighborOffset = 10 - (radius - 54 * Math.sqrt(2)) * 1.5;
      const blendAmount = [entries.buffer, limit];
      util.buildRgbaMipmapPyramid(blendAmount);
      while (blendAmount[bitIndex * 2 + 1].width > 1.5 * imageWidth / radius) bitIndex++;
      var accumDelta = blendAmount[bitIndex * 2 + 1];
      var sampleCount = blendAmount[bitIndex * 2];
      const coordinateScale = util.allocatePixelBuffer(accumDelta.getArea());
      var blurScale = 1 / (1 << bitIndex);
      var channelMix = accumDelta.width;
      var pixelIndex = accumDelta.height;
      var workingBuffer = util.allocatePixelBuffer(imageWidth * height);
      for (var componentIndex = 0; componentIndex < 3; componentIndex++) {
        util.extractInterleavedChannel(sampleCount, coordinateScale, componentIndex);
        util.invertTransformOrBuffer(coordinateScale);
        var colorOffset = Math.PI * yPosition["Ang" + (componentIndex + 1)].v / 180;
        var translate = new matrixTransform();
        translate.translate(-imageWidth / 2, -height / 2);
        translate.rotate(-colorOffset);
        translate.translate(imageWidth / 2, height / 2);
        getImageData.clearRect(0, 0, imageWidth, height);
        for (var bits = -(floorValue >>> 2); bits < floorValue; bits++)
          for (var flag = -(rowCount >>> 2); flag < rowCount; flag++) {
            const cqLookupIndex = translate.transformPoint(new pointVector((flag + 0.5) * radius - neighborOffset, (bits + 0.5) * radius - neighborOffset));
            var clampedX = Math.max(0, Math.min(cqLookupIndex.x * blurScale, channelMix - 0.51));
            var maxValue = Math.max(0, Math.min(cqLookupIndex.y * blurScale, pixelIndex - 0.51));
            var pixelTotal = ~~util.w.sampleBilinearWrappedPixel(clampedX, maxValue, coordinateScale, channelMix, pixelIndex);
            getImageData.beginPath();
            getImageData.arc(cqLookupIndex.x, cqLookupIndex.y, shouldUseLowerEdgeMode[pixelTotal], 0, 2 * Math.PI);
            getImageData.fill();
          }
        var imageData = getImageData.getImageData(0, 0, imageWidth, height);
        util.extractInterleavedChannel(imageData.data, workingBuffer, 3);
        util.invertTransformOrBuffer(workingBuffer);
        util.copyChannelToRgbaBuffer(workingBuffer, buffer.buffer, componentIndex);
      }
    }
    if (effectIdentifier == "ShMs") {
      var timestampMs = Date.now();
      var targetSize = yPosition.ClSz.v.val;
      const shapeMode = yPosition.Shap.v;
      const spreadAmount = yPosition.Sprd.v;
      const invertMode = yPosition.Invr.v;
      var imageWidth = entries.V.width;
      var height = entries.V.height;
      var ceilValue = Math.ceil(imageWidth / targetSize);
      var tileRowCount = Math.ceil(height / targetSize);
      var radiusPixels = entries.buffer.slice(0);
      const phaseOffset = util.allocatePixelBuffer(imageWidth * height);
      var rowCount = 1;
      var floorValue = 1;
      util.convertRgbaBufferToGrayscale(radiusPixels, phaseOffset);
      if (yPosition.Mono.v) util.copyGrayscaleToRgbChannels(phaseOffset, radiusPixels);
      var getImageData = util.getPooledCanvas2dContext(imageWidth, height);
      getImageData.fillStyle = invertMode ? "white" : "black";
      getImageData.fillRect(0, 0, imageWidth, height);
      getImageData.globalCompositeOperation = invertMode ? "multiply" : "lighter";
      const colorPalette = invertMode ? ["#00ffff", "#ff00ff", "#ffff00"] : ["#ff0000", "#00ff00", "#0000ff"];
      var kernelColumnIndex = [27.865, 31.83, 17.615, 26.209, 7.462, 32.009, 9.553, 20.362, 0.99, 12.335, 12.532, 10.758, 17.394, 0, 22.436, 10.672, 34, 12.047, 25.574, 20.22];
      var accumDelta = new layoutRect(0, 0, targetSize, targetSize);
      var sampleCount = util.allocatePixelBuffer(accumDelta.getArea() * 4);
      for (var bits = 0; bits < tileRowCount; bits++)
        for (var flag = 0; flag < ceilValue; flag++) {
          for (var componentIndex = 0; componentIndex < 3; componentIndex++) {
            var deltaValue = 0;
            var startCosine = flag * targetSize;
            var cosValue = Math.min(startCosine + targetSize, imageWidth);
            var startSine = bits * targetSize;
            var sinValue = Math.min(startSine + targetSize, height);
            for (var maxValue = startSine; maxValue < sinValue; maxValue++)
              for (var clampedX = startCosine; clampedX < cosValue; clampedX++) {
                var xPosition = maxValue * imageWidth + clampedX;
                deltaValue += radiusPixels[4 * xPosition + componentIndex];
              }
            var blurScale = deltaValue / ((cosValue - startCosine) * (sinValue - startSine) * 255);
            blurScale = util.srgbToLinear(blurScale);
            if (invertMode) blurScale = 1 - blurScale;
            getImageData.fillStyle = colorPalette[componentIndex];
            getImageData.translate(startCosine + targetSize / 2 + 0.5, startSine + targetSize / 2 + 0.5);
            const scaleAmount = (spreadAmount == 0 ? Math.sqrt(blurScale) : blurScale) * targetSize;
            var targetWidth = scaleAmount;
            var spreadFactor = scaleAmount;
            if (spreadAmount == 1) spreadFactor = targetSize - 1;
            if (spreadAmount == 2) targetWidth = targetSize - 1;
            getImageData.scale(targetWidth, spreadFactor);
            if (shapeMode == 0) getImageData.fillRect(-0.5, -0.5, 1, 1);
            if (shapeMode == 1) {
              getImageData.beginPath();
              getImageData.arc(0, 0, 0.6, 0, Math.PI * 2, true);
              getImageData.fill();
            }
            if (shapeMode == 2) {
              getImageData.beginPath();
              for (var xPosition = 0; xPosition < kernelColumnIndex.length; xPosition += 2) {
                const yCoordinate = -0.65 + kernelColumnIndex[xPosition] * (1.3 / 32);
                const loopIndex = -0.65 + kernelColumnIndex[xPosition + 1] * (1.3 / 32);
                if (xPosition == 0) getImageData.moveTo(yCoordinate, loopIndex);
                else getImageData.lineTo(yCoordinate, loopIndex);
              }
              getImageData.fill();
            }
            getImageData.resetTransform();
          }
        }
      getImageData.globalCompositeOperation = "source-over";
      var imageData = getImageData.getImageData(0, 0, imageWidth, height);
      buffer.buffer.set(imageData.data);
    }
    if (effectIdentifier == "Crst" || effectIdentifier == "Pntl") {
      var imageWidth = entries.V.width;
      var height = entries.V.height;
      var separator = effectIdentifier == "Crst" ? util.Ns.applyCrystallizeEffect : util.Ns.applyPointillizeEffect;
      separator(entries.buffer, imageWidth, height, buffer.buffer, yPosition.ClSz.v, [Math.round(bias.o), Math.round(bias.f), Math.round(bias.c)]);
    }
    if (effectIdentifier == "Mztn") {
      var imageWidth = entries.V.width;
      var height = entries.V.height;
      var pixelTotal = imageWidth * height;
      var lookupIndex = new util.createPlanarChannelBuffers(pixelTotal);
      const channelBuffers = [lookupIndex.o, lookupIndex.f, lookupIndex.c];
      util.deinterleaveRgbaToPlanarChannels(entries.buffer, lookupIndex);
      var windowMode = yPosition.MztT.v.MztT;
      const alphaWeights = {
        FnDt: [0.1, 0, 0.3, 1.4],
        MdmD: [0.9, 0, 0.1, 1.4],
        GrnD: [3, 0, 0.2, 1.4],
        CrsD: [7, 0, 0.1, 1.4],
        ShrL: [0, 10, 0.16, 3],
        MdmL: [0, 22, 0.06, 3],
        LngL: [0, 25, 0.01, 4.5],
        ShSt: [3, 10, 0.05, 4.4],
        MdmS: [4, 25, 0.15, 4],
        LngS: [4, 30, 0.05, 4]
      }[windowMode];
      var timestampMs = Date.now();
      const maskBuffer = [];
      for (var xPosition = 0; xPosition < pixelTotal; xPosition++) {
        maskBuffer[xPosition] = Math.random();
      }
      var pixelTotal = imageWidth * height;
      const roundValue = Math.round(pixelTotal * alphaWeights[0]);
      const intensityValue = pixelTotal - imageWidth - 1;
      for (var xPosition = 0; xPosition < roundValue; xPosition++) {
        var randomValue = Math.random();
        let step = 1;
        if (randomValue < 0.5) {
          step = imageWidth;
          randomValue *= 2;
        } else randomValue = 2 * (randomValue - 0.5);
        var multiplier = Math.floor(randomValue * intensityValue);
        const stepOffset = multiplier + step;
        maskBuffer[multiplier] = maskBuffer[stepOffset];
      }
      const yOffset = Math.round(imageWidth * alphaWeights[1]);
      for (var bits = 0; bits < height; bits++)
        for (var xPosition = 0; xPosition < yOffset; xPosition++) {
          var randomValue = util.v.hashIntegerBits(bits * pixelTotal + xPosition);
          var multiplier = bits * imageWidth + Math.floor(randomValue * (imageWidth - 1));
          maskBuffer[multiplier] = maskBuffer[multiplier + 1];
        }
      var appState = new Float64Array(256);
      for (var xPosition = 0; xPosition < 256; xPosition++) {
        var normalizationFactor = xPosition / 255;
        let weightValue = 2 * (normalizationFactor < 0.5 ? normalizationFactor : 1 - normalizationFactor);
        weightValue = alphaWeights[2] + Math.pow(weightValue, alphaWeights[3]) * (1 - alphaWeights[2]);
        normalizationFactor = normalizationFactor < 0.5 ? weightValue * 0.5 : 1 - weightValue * 0.5;
        appState[xPosition] = normalizationFactor;
      }
      for (var channelIndex = 0; channelIndex < 3; channelIndex++) {
        var workingBuffer = channelBuffers[channelIndex];
        for (var bits = 0; bits < height; bits++) {
          for (var flag = 0; flag < imageWidth; flag++) {
            var xPosition = bits * imageWidth + flag;
            const pixelMaskIndex = workingBuffer[xPosition];
            var normalizationFactor = appState[pixelMaskIndex];
            var randomValue = maskBuffer[xPosition];
            workingBuffer[xPosition] = randomValue > normalizationFactor ? 0 : 255;
          }
        }
      }
      util.interleavePlanarChannelsToRgba(lookupIndex, buffer.buffer);
    }
    if (effectIdentifier == "Msc ") {
      var targetSize = yPosition.ClSz.v.val;
      var imageWidth = entries.V.width;
      var height = entries.V.height;
      var ceilValue = Math.ceil(imageWidth / targetSize);
      var tileRowCount = Math.ceil(height / targetSize);
      const scaleOutput = util.allocatePixelBuffer(ceilValue * tileRowCount * 4);
      util.scale.scaleRgbaBuffer(entries.buffer, imageWidth, height, scaleOutput, ceilValue, tileRowCount, 1 / targetSize);
      util.scale.scaleRgbaBuffer(scaleOutput, ceilValue, tileRowCount, buffer.buffer, imageWidth, height, targetSize);
    }
    if (effectIdentifier == "Clds" || effectIdentifier == "DfrC") {
      var imageWidth = buffer.V.width;
      var height = buffer.V.height;
      var pixelTotal = imageWidth * height;
      const centerOffset = util.allocatePixelBuffer(pixelTotal);
      if (effectIdentifier == "Clds") util.fillBufferUint32(buffer.buffer, 4278190080);
      const componentValue = util.allocatePixelBuffer(256 * 4);
      for (var xPosition = 0; xPosition < 256; xPosition++) {
        var pixelByteIndex = xPosition << 2;
        const blendValue = xPosition / 255;
        var bytes = 1 - blendValue;
        componentValue[pixelByteIndex] = Math.round(blendValue * imageBuffer.o + bytes * bias.o);
        componentValue[pixelByteIndex + 1] = Math.round(blendValue * imageBuffer.f + bytes * bias.f);
        componentValue[pixelByteIndex + 2] = Math.round(blendValue * imageBuffer.c + bytes * bias.c);
      }
      var randomSeed = Math.random();
      if (yPosition && yPosition.FlRs) {
        var sourceBlueValue = new Int32Array(1);
        sourceBlueValue[0] = yPosition.FlRs.v;
        randomSeed = new Uint32Array(sourceBlueValue.buffer)[0] / 4294967295;
        console.log(randomSeed);
      }
      util.H.abX(entries.buffer, imageWidth, height, centerOffset, null, randomSeed);
      var thresholdValue = buffer.buffer;
      for (var xPosition = 0; xPosition < pixelTotal; xPosition++) {
        var pixelByteIndex = xPosition << 2;
        var channelIndex = centerOffset[xPosition] << 2;
        var radius = componentValue[channelIndex];
        var base = componentValue[channelIndex + 1];
        var sourceBlueValue = componentValue[channelIndex + 2];
        if (effectIdentifier == "Clds") {
          thresholdValue[pixelByteIndex] = radius;
          thresholdValue[pixelByteIndex + 1] = base;
          thresholdValue[pixelByteIndex + 2] = sourceBlueValue;
        } else {
          thresholdValue[pixelByteIndex] = Math.abs(thresholdValue[4 * xPosition] - radius);
          thresholdValue[pixelByteIndex + 1] = Math.abs(thresholdValue[4 * xPosition + 1] - base);
          thresholdValue[pixelByteIndex + 2] = Math.abs(thresholdValue[4 * xPosition + 2] - sourceBlueValue);
        }
      }
    }
    if (effectIdentifier == "LnsF") {
      var imageWidth = entries.V.width;
      var height = entries.V.height;
      var windowMode = ["Zm", "Nkn", "Nkn1", "PnVs"].indexOf(yPosition.Lns.v.Lns);
      const flareCenter = yPosition.FlrC.v;
      const effectTargetVector = [Math.min(windowMode, 2), yPosition.Brgh.v / 100, flareCenter.Hrzn.v, flareCenter.Vrtc.v];
      var timestampMs = Date.now();
      util.renderLensFlare(entries.buffer, imageWidth, height, buffer.buffer, effectTargetVector);
    }
    const strengthScale = ["Blr ", "BlrM", "Shrp", "ShrM"].indexOf(effectIdentifier);
    if (strengthScale != -1) {
      const effectModeIndex = strengthScale > 1;
      var imageWidth = entries.V.width;
      var height = entries.V.height;
      const roundedThresholds = util.Iv.W5[strengthScale];
      const quantizationStep = entries.buffer.slice(0);
      if (!effectModeIndex) util.t6(quantizationStep);
      util.Iv.convolvePixelBuffer(quantizationStep, buffer.buffer, imageWidth, height, roundedThresholds, true, false);
      if (!effectModeIndex) util.unpremultiplyAlpha(buffer.buffer);
    }
    if (effectIdentifier == "MtnB") {
      var twistRadians = -yPosition.Angl.v * Math.PI / 180;
      const sampleScale = yPosition.Dstn.v.val / 2;
      var timestampMs = Date.now();
      var imageWidth = entries.V.width;
      var height = entries.V.height;
      var blend = entries.V.clone();
      blend.x = blend.y = 0;
      if (webglState.CP) {
        var timestampMs = Date.now();
        const channelBuffer = buffer.buffer;
        channelBuffer.set(entries.buffer);
        util.t6(channelBuffer);
        const targetBuffer = webglState.getCachedTexture(0, imageWidth, height);
        targetBuffer.set(channelBuffer);
        var entriesBuffer = util.allocatePixelBuffer(4);
        entriesBuffer[0] = Math.round(128 + 127 * Math.cos(twistRadians));
        entriesBuffer[1] = Math.round(128 + 127 * Math.sin(twistRadians));
        util.fillBufferUint32(channelBuffer, new Uint32Array(entriesBuffer.buffer)[0]);
        const renderTarget = webglState.getCachedTexture(1, imageWidth, height);
        renderTarget.set(channelBuffer);
        webglState.bindRenderTarget(targetBuffer, blend);
        targetBuffer.copyFramebufferToBackdrop(blend);
        webglState.filter.runFilterPass({
          J: webglState.filter.webglFilterModeCode,
          Ok: renderTarget.glTextureHandle,
          L$: new Float32Array([1 / imageWidth, 1 / height]),
          l$: sampleScale / 2,
          a6Z: 1
        }, targetBuffer.backdropCopyTexture);
        targetBuffer.get(channelBuffer);
        util.unpremultiplyAlpha(channelBuffer);
      } else {
        var columnIndex = buffer.buffer;
        var rotationRadiansValue = new matrixTransform();
        rotationRadiansValue.rotate(twistRadians);
        var transformedResult = TransformTool.TransformTool.renderTransformedBitmap([entries.buffer, entries.V], rotationRadiansValue);
        filterCatalog.applyAdaptiveBlur(sampleScale, 2, transformedResult.buffer, transformedResult.V);
        rotationRadiansValue.invertTransformOrBuffer();
        transformedResult = TransformTool.TransformTool.renderTransformedBitmap([transformedResult.buffer, transformedResult.V], rotationRadiansValue, false, columnIndex.buffer, buffer.V);
        if (!util.hasTransparency(entries.buffer))
          for (var xPosition = 0; xPosition < columnIndex.length; xPosition += 4) columnIndex[xPosition + 3] = 255;
      }
      console.log(Date.now() - timestampMs);
    }
    if (effectIdentifier == "RdlB") {
      var imageWidth = entries.V.width;
      var height = entries.V.height;
      var bestMatchScore = yPosition.Amnt.v;
      var intensityScale = yPosition.BlrM.v.BlrM == "Zm";
      var componentIndex = yPosition.Cntr.v;
      var gridWidth = componentIndex.Hrzn.v;
      var iterationCount = componentIndex.Vrtc.v;
      var intensity = Math.max(gridWidth, 1 - gridWidth) * imageWidth;
      var item = Math.max(iterationCount, 1 - iterationCount) * height;
      var radiusValue = Math.sqrt(intensity * intensity + item * item);
      const angleOffset = 2 * Math.PI * radiusValue * 1.5;
      var targetWidth = Math.round(angleOffset);
      var spreadFactor = Math.round(radiusValue);
      var limit = new layoutRect(0, 0, targetWidth, spreadFactor);
      let inversionThreshold = util.allocatePixelBuffer(targetWidth * spreadFactor * 4);
      const blendWeight = intensityScale ? 4 : 1;
      var index = intensityScale ? 0.6 : 8 * ((imageWidth + height) / 2) / 1400;
      const blurStrength = 0.1;
      var blurScale = 1;
      var rowCount = 1;
      util.w.convertPolarToRectangularPixels(entries.buffer, imageWidth, height, inversionThreshold, targetWidth, spreadFactor, gridWidth, iterationCount, blendWeight, blurStrength, blurScale, rowCount);
      let curveSample = intensityScale ? util.allocatePixelBuffer(targetWidth * spreadFactor * 4) : null;
      if (intensityScale) {
        util.w.convertWarpGridToControlPoints(inversionThreshold, curveSample, targetWidth, spreadFactor);
        var gridSize = curveSample;
        curveSample = inversionThreshold;
        inversionThreshold = gridSize;
        limit.width = spreadFactor;
        limit.height = targetWidth;
      }
      filterCatalog.applyAdaptiveBlur(index * bestMatchScore, 2, inversionThreshold, limit);
      if (intensityScale) {
        util.w.convertWarpGridToControlPoints(inversionThreshold, curveSample, spreadFactor, targetWidth);
        var gridSize = curveSample;
        curveSample = inversionThreshold;
        inversionThreshold = gridSize;
        limit.width = targetWidth;
        limit.height = spreadFactor;
      }
      util.w.convertRectangularToPolarPixels(inversionThreshold, targetWidth, spreadFactor, buffer.buffer, imageWidth, height, gridWidth, iterationCount, blendWeight, blurStrength, blurScale, rowCount);
    }
    if (effectIdentifier == "Plr ") {
      var imageWidth = entries.V.width;
      var height = entries.V.height;
      if (yPosition.Cnvr.v.Cnvr == "RctP") util.w.convertRectangularToPolarPixels(entries.buffer, imageWidth, height, buffer.buffer, imageWidth, height, 0.5, 0.5, 1, 0, 2, imageWidth / height);
      else util.w.convertPolarToRectangularPixels(entries.buffer, imageWidth, height, buffer.buffer, imageWidth, height, 0.5, 0.5, 1, 0, 2, imageWidth / height);
    }
    if (effectIdentifier == "FndE") {
      var imageWidth = entries.V.width;
      var height = entries.V.height;
      util.Iv.applyInvertedSobelEdgeDetection(entries.buffer, buffer.buffer, imageWidth, height);
    }
    if (effectIdentifier == "oilPaint") {
      var colorOffset = yPosition.LghD.v * Math.PI / 180;
      const colorComponentScale = [Math.cos(colorOffset), Math.sin(colorOffset), 1e-3];
      var windowRadius = [yPosition.stylization.v, yPosition.cleanliness.v, yPosition.brushScale.v, yPosition.microBrush.v, yPosition.lightingOn.v, yPosition.specularity.v, colorComponentScale];
      var blend = entries.V.clone();
      blend.x = blend.y = 0;
      util.I2.filter(entries.buffer, blend, buffer.buffer, windowRadius);
    }
    if (effectIdentifier == "Ofst") {
      let copyPixelRgba4 = function(dY, index2, cf, fC) {
        const sourceOffset = index2 * 4;
        const targetOffset2 = fC * 4;
        cf[targetOffset2] = dY[sourceOffset];
        cf[targetOffset2 + 1] = dY[sourceOffset + 1];
        cf[targetOffset2 + 2] = dY[sourceOffset + 2];
        cf[targetOffset2 + 3] = dY[sourceOffset + 3];
      };
      var imageWidth = entries.V.width;
      var height = entries.V.height;
      const kernelScale = entries.buffer;
      const frequencyKernel = buffer.buffer;
      frequencyKernel.fill(0);
      let clampedY = yPosition.Hrzn.v;
      let verticalPosition = yPosition.Vrtc.v;
      const filterMode = yPosition.Fl.v.FlMd;
      if (filterMode == "Bckg" || filterMode == "Rpt") {
        var limit = entries.V.clone();
        limit.offset(clampedY, verticalPosition);
        util.copyRgbaPixelsInRect(kernelScale, limit, frequencyKernel, buffer.V);
      }
      if (filterMode == "Rpt") {
        var startCosine;
        var startSine;
        var cosValue;
        var sinValue;
        var targetOffset;
        clampedY = Math.max(-imageWidth, Math.min(imageWidth, clampedY));
        verticalPosition = Math.max(-height, Math.min(height, verticalPosition));
        startCosine = clampedY > 0 ? clampedY : 0;
        cosValue = clampedY > 0 ? imageWidth : imageWidth + clampedY;
        startSine = verticalPosition > 0 ? 0 : verticalPosition + height;
        sinValue = verticalPosition > 0 ? verticalPosition : height;
        targetOffset = verticalPosition > 0 ? 0 : imageWidth * (height - 1);
        for (var bits = startSine; bits < sinValue; bits++)
          for (var flag = startCosine; flag < cosValue; flag++) copyPixelRgba4(kernelScale, targetOffset + flag - clampedY, frequencyKernel, bits * imageWidth + flag);
        startCosine = clampedY > 0 ? 0 : imageWidth + clampedY;
        cosValue = clampedY > 0 ? clampedY : imageWidth;
        startSine = verticalPosition > 0 ? verticalPosition : 0;
        sinValue = verticalPosition > 0 ? height : height + verticalPosition;
        targetOffset = clampedY > 0 ? 0 : imageWidth - 1;
        for (var bits = startSine; bits < sinValue; bits++)
          for (var flag = startCosine; flag < cosValue; flag++) copyPixelRgba4(kernelScale, targetOffset + imageWidth * (bits - verticalPosition), frequencyKernel, bits * imageWidth + flag);
        if (clampedY >= 0 && verticalPosition >= 0) {
          startCosine = 0;
          cosValue = clampedY;
          startSine = 0;
          sinValue = verticalPosition;
          targetOffset = 0;
        }
        if (clampedY >= 0 && verticalPosition < 0) {
          startCosine = 0;
          cosValue = clampedY;
          startSine = height + verticalPosition;
          sinValue = height;
          targetOffset = imageWidth * (height - 1);
        }
        if (clampedY < 0 && verticalPosition >= 0) {
          startCosine = imageWidth + clampedY;
          cosValue = imageWidth;
          startSine = 0;
          sinValue = verticalPosition;
          targetOffset = imageWidth - 1;
        }
        if (clampedY < 0 && verticalPosition < 0) {
          startCosine = imageWidth + clampedY;
          cosValue = imageWidth;
          startSine = height + verticalPosition;
          sinValue = height;
          targetOffset = imageWidth * height - 1;
        }
        for (var bits = startSine; bits < sinValue; bits++)
          for (var flag = startCosine; flag < cosValue; flag++) copyPixelRgba4(kernelScale, targetOffset, frequencyKernel, bits * imageWidth + flag);
      }
      if (filterMode == "Wrp") {
        clampedY = (clampedY + 100 * imageWidth) % imageWidth;
        verticalPosition = (verticalPosition + 100 * height) % height;
        var limit = new layoutRect(clampedY - imageWidth, verticalPosition - height, imageWidth, height);
        util.copyRgbaPixelsInRect(kernelScale, limit, frequencyKernel, buffer.V);
        limit.offset(imageWidth, 0);
        util.copyRgbaPixelsInRect(kernelScale, limit, frequencyKernel, buffer.V);
        limit.offset(0, height);
        util.copyRgbaPixelsInRect(kernelScale, limit, frequencyKernel, buffer.V);
        limit.offset(-imageWidth, 0);
        util.copyRgbaPixelsInRect(kernelScale, limit, frequencyKernel, buffer.V);
      }
    }
    if (effectIdentifier == "Rept") {
      let truncateTowardZero = function(number) {
        return number < 0 ? Math.ceil(number) : Math.floor(number);
      };
      const clampLimit = yPosition.Rsft.v.val / 100;
      let horizontalSpacing = yPosition.SpcX.v.val / 100;
      horizontalSpacing = Math.max(horizontalSpacing, -0.99);
      let verticalSpacing = yPosition.SpcY.v.val / 100;
      verticalSpacing = Math.max(verticalSpacing, -0.99);
      var blurScale = yPosition.Scl.v.val / 100;
      var rotationRadiansValue = new matrixTransform();
      rotationRadiansValue.rotate(yPosition.Angl.v * Math.PI / 180);
      rotationRadiansValue.scale(blurScale, blurScale);
      const yScale = {
        buffer: entries.buffer,
        V: entries.V
      };
      util.trimRgbaBuffer(yScale);
      if (yScale.V.isEmpty()) {
        yScale.buffer = entries.buffer;
        yScale.V = entries.V;
      }
      var thresholdValue = yScale.buffer;
      var limit = yScale.V;
      const dataBuffer = util.computeTrimBounds(thresholdValue, limit, 0);
      let view = new Uint32Array(thresholdValue.buffer)[0];
      if (!dataBuffer.isEmpty() && !dataBuffer.equals(limit)) {
        const strideOffset = util.allocatePixelBuffer(dataBuffer.getArea() * 4);
        util.copyRgbaPixelsInRect(thresholdValue, limit, strideOffset, dataBuffer);
        thresholdValue = strideOffset;
        limit = dataBuffer;
      }
      limit.x = limit.y = 0;
      view = horizontalSpacing == 0 && verticalSpacing == 0 && !util.hasTransparency(entries.buffer) || yPosition.SpcC.v ? view : 0;
      const gridCoordinate = rotationRadiansValue.transformPoint(new pointVector(limit.width, 0));
      gridCoordinate.x = truncateTowardZero(gridCoordinate.x);
      gridCoordinate.y = truncateTowardZero(gridCoordinate.y);
      const inputBuffer = rotationRadiansValue.transformPoint(new pointVector(0, limit.height));
      inputBuffer.x = truncateTowardZero(inputBuffer.x);
      inputBuffer.y = truncateTowardZero(inputBuffer.y);
      var transformedResult = TransformTool.TransformTool.renderTransformedBitmap([thresholdValue, limit], rotationRadiansValue, false);
      var xOffset = transformedResult.V;
      var pixelBuffer = transformedResult.buffer;
      const offsetX = Math.round(xOffset.x);
      const pixelYOffset = Math.round(xOffset.y);
      let rasterScale = Math.max(buffer.V.width, buffer.V.height) / Math.min(limit.width * blurScale * (1 + horizontalSpacing), limit.height * blurScale * (1 + verticalSpacing));
      rasterScale = Math.ceil(rasterScale * 1.7);
      util.fillBufferUint32(buffer.buffer, view);
      for (var bits = -rasterScale; bits < rasterScale; bits++) {
        for (var flag = -rasterScale; flag < rasterScale; flag++) {
          const horizontalCoordinate = (flag + bits * clampLimit) * (1 + horizontalSpacing);
          const verticalCoordinate = bits * (1 + verticalSpacing);
          xOffset.x = offsetX + Math.round(horizontalCoordinate * gridCoordinate.x + verticalCoordinate * inputBuffer.x);
          xOffset.y = pixelYOffset + Math.round(horizontalCoordinate * gridCoordinate.y + verticalCoordinate * inputBuffer.y);
          if (xOffset.intersectsRect(buffer.V)) util.v.blendLayersWithMode("norm", pixelBuffer, xOffset, buffer.buffer, buffer.V, xOffset, 1);
        }
      }
    }
    if (effectIdentifier == "Ctoa") {
      var bias = util.Iw.resolveRgbColor(yPosition.Clr.v);
      var blurRadius = yPosition.Trsp.v.val / 100;
      var opacityRatio = yPosition.Opct.v.val / 100;
      blurRadius = opacityRatio == 0 ? 0 : blurRadius / opacityRatio;
      var imageWidth = entries.V.width;
      var height = entries.V.height;
      const maxChannelDelta = ~~bias.o;
      const baselineValue = ~~bias.f;
      const deltaMagnitude = ~~bias.c;
      var targetOffset = entries.buffer;
      var byte = buffer.buffer;
      for (var bits = 0; bits < height; bits++)
        for (var flag = 0; flag < imageWidth; flag++) {
          var xPosition = bits * imageWidth + flag;
          var pixelByteIndex = xPosition << 2;
          var limit = targetOffset[pixelByteIndex];
          const opacity = targetOffset[pixelByteIndex + 1];
          var thresholdValue = targetOffset[pixelByteIndex + 2];
          var absValue = Math.abs(maxChannelDelta - limit);
          const targetOpacity = Math.abs(baselineValue - opacity);
          const filterStrength = Math.abs(deltaMagnitude - thresholdValue);
          let spacingScale = Math.max(absValue, targetOpacity, filterStrength) * (1 / 255);
          spacingScale = Math.max(0, Math.min(1, spacingScale / opacityRatio));
          const normalizedIntensity = spacingScale == 0 ? 0 : 1 / spacingScale;
          const thresholdLookup = blurRadius == 1 ? 1 : Math.max(0, Math.min(1, (spacingScale - blurRadius) / (1 - blurRadius)));
          byte[pixelByteIndex] = Math.max(0, Math.min(255, (limit - maxChannelDelta * (1 - spacingScale)) * normalizedIntensity));
          byte[pixelByteIndex + 1] = Math.max(0, Math.min(255, (opacity - baselineValue * (1 - spacingScale)) * normalizedIntensity));
          byte[pixelByteIndex + 2] = Math.max(0, Math.min(255, (thresholdValue - deltaMagnitude * (1 - spacingScale)) * normalizedIntensity));
          byte[pixelByteIndex + 3] = Math.min(byte[pixelByteIndex + 3], ~~(0.5 + thresholdLookup * 255));
        }
    }
    if (effectIdentifier == "Dthr") {
      const channelWeightScalar = effectCatalog.buildRgbCubePaletteEntries(yPosition.Plte.v);
      const roundedValue = new Uint32Array(effectCatalog.packPaletteFrameColorsToArgb(channelWeightScalar));
      util.convertSrgbBufferToLinear(new Uint8Array(roundedValue.buffer));
      var imageWidth = entries.V.width;
      var height = entries.V.height;
      var pixelTotal = imageWidth * height;
      const kernelWeights = pixelTotal * 4;
      var sampleCount = entries.buffer.slice(0);
      const turbulenceScale = buffer.buffer;
      util.convertSrgbBufferToLinear(sampleCount);
      var angleOffsetList = util.allocatePixelBuffer(imageWidth * height);
      UPNG.encode.dither(sampleCount, imageWidth, height, roundedValue, turbulenceScale, angleOffsetList, yPosition.Mthd ? yPosition.Mthd.v : 1);
      util.convertLinearBufferToSrgb(turbulenceScale);
    }
    if (effectIdentifier == "Part") {
      const roundingBase = [yPosition.RndS.v, yPosition.Cont.v / 100, yPosition.Size.v, yPosition.Dpth.v / 100, yPosition.Brgh.v / 100, util.Iw.resolveRgbColor(yPosition.Clr.v), yPosition.Time.v, yPosition.Blnk.v, yPosition.Fall.v, yPosition.Turb.v / 100];
      util.CG.renderOilPaintEffect(buffer.buffer, entries.V.width, entries.V.height, roundingBase);
    }
    if ("LqFy,Dspl,Pnch,Sphr,Twrl,Rple,Dnts,Shr ,Wave,LnCr,ZgZg,Kale".split(",").indexOf(effectIdentifier) != -1) {
      const effectItems = items[0];
      var imageWidth = entries.V.width;
      var height = entries.V.height;
      var appState;
      let iterationValue = 0;
      if (effectIdentifier == "LqFy") appState = parseBuffer.parseFormatData(new Uint8Array(yPosition.LqMe.v).buffer);
      else {
        let renderHeight = 3;
        if (effectIdentifier == "Wave") renderHeight = Math.min(3, yPosition.WLMn.v);
        appState = {
          LE: Math.floor(imageWidth / renderHeight),
          Gl: Math.floor(height / renderHeight)
        };
        appState.map = new Float32Array(appState.LE * appState.Gl * 2);
        if (effectIdentifier == "LnCr") {
          var gridWidth = 0.5 * (appState.LE - 1);
          var iterationCount = 0.5 * (appState.Gl - 1);
          const indexValue = Math.max(Math.abs(0 - gridWidth), Math.abs(1 - gridWidth));
          const delta = Math.max(Math.abs(0 - iterationCount), Math.abs(1 - iterationCount));
          var translate = Math.sqrt(indexValue * indexValue + delta * delta);
          const unusedValue = 0;
          const thresholdFactor = 0;
          const activePixelBuffer = -1;
          const translateDelta = 2;
          var blurScale = yPosition.LnSi.v / 100;
          var intensityScale = 1 / blurScale;
          const translateScale = yPosition.LnIa.v / 100;
          const radiusScale = translateScale == 0 ? 1e-6 : translateScale * 4.6;
          const angleScale = intensityScale / translate;
          for (var bits = 0; bits < appState.Gl; bits++) {
            for (var flag = 0; flag < appState.LE; flag++) {
              var intensity = (flag - gridWidth) * angleScale;
              var item = (bits - iterationCount) * angleScale;
              var radius = Math.sqrt(intensity * intensity + item * item) * radiusScale;
              const atanValue = Math.atan(radius);
              var warpRatio = translateScale > 0 ? atanValue / radius : radius / atanValue;
              var rowCount = gridWidth + translate * warpRatio * intensity;
              var floorValue = iterationCount + translate * warpRatio * item;
              var xPosition = bits * appState.LE + flag << 1;
              appState.map[xPosition] = rowCount - flag;
              appState.map[xPosition + 1] = floorValue - bits;
            }
          }
        } else if (effectIdentifier == "Kale") {
          var ceilValue = appState.LE;
          var tileRowCount = appState.Gl;
          var targetScale = (ceilValue - 1) * 0.5;
          var imageHeight = (tileRowCount - 1) * 0.5;
          const rotationRadians = yPosition.MRot.v * Math.PI / 180 + Math.PI / 2 + 4 * Math.PI;
          const mirrorCount = yPosition.Mirr.v;
          var rowIndex = Math.PI * 2 / mirrorCount;
          const deltaThreshold = 0.5 * rowIndex;
          for (var bits = 0; bits < tileRowCount; bits++)
            for (var flag = 0; flag < ceilValue; flag++) {
              var intensity = flag - targetScale;
              var item = bits - imageHeight;
              const rotatedRadius = Math.sqrt(intensity * intensity + item * item);
              var colorOffset = Math.atan2(item, intensity) + rotationRadians;
              colorOffset = colorOffset % rowIndex;
              if (colorOffset > deltaThreshold) colorOffset = rowIndex - colorOffset;
              var rowCount = targetScale + Math.cos(colorOffset - rotationRadians) * rotatedRadius;
              var floorValue = imageHeight + Math.sin(colorOffset - rotationRadians) * rotatedRadius;
              var xPosition = (bits * ceilValue + flag) * 2;
              appState.map[xPosition] = rowCount - flag;
              appState.map[xPosition + 1] = floorValue - bits;
            }
        } else if (effectIdentifier == "Dspl" && effectItems.length != 0) {
          iterationValue = yPosition.UndA.v.UndA == "WrpA" ? 2 : 1;
          const displacementPath = yPosition.DspF.v.pth;
          let displacementScale;
          const displacementDirection = yPosition.DspD;
          let layerCount;
          let channelCount;
          var entriesSize;
          if (displacementDirection) {
            var weightedSum = displacementDirection.v;
            channelCount = weightedSum[1] * 256 + weightedSum[0];
            layerCount = weightedSum[5] * 256 + weightedSum[4];
            entriesSize = new Uint8Array(weightedSum.slice(10, 10 + layerCount * channelCount));
          } else {
            for (var xPosition = 0; xPosition < effectItems.length; xPosition++)
              if (effectItems[xPosition].mediaChunkFourCc == displacementPath) displacementScale = effectItems[xPosition];
            if (displacementScale == null) displacementScale = effectItems[0];
            /** @type {Record<string, any>} */
            displacementScale.Vc();
            var absValue = displacementScale.decodedMipmapPyramid[1];
            var entriesSize = util.allocatePixelBuffer(absValue.getArea());
            util.convertRgbaBufferToGrayscale(displacementScale.decodedMipmapPyramid[0], entriesSize);
            layerCount = absValue.width;
            channelCount = absValue.height;
          }
          appState = {
            LE: layerCount,
            Gl: channelCount
          };
          appState.map = new Float32Array(appState.LE * appState.Gl * 2);
          const horizontalSize = 2.54 * yPosition.HrzS.v * layerCount / imageWidth;
          const verticalSize = 2.54 * yPosition.VrtS.v * channelCount / height;
          for (var bits = 0; bits < appState.Gl; bits++) {
            for (var flag = 0; flag < appState.LE; flag++) {
              var absoluteDifference = -0.5 + entriesSize[bits * layerCount + flag] * (1 / 255);
              var xPosition = bits * appState.LE + flag << 1;
              appState.map[xPosition] = absoluteDifference * horizontalSize;
              appState.map[xPosition + 1] = absoluteDifference * verticalSize;
            }
          }
        } else if (effectIdentifier == "Pnch" || effectIdentifier == "Twrl" || effectIdentifier == "Sphr" || effectIdentifier == "ZgZg") {
          let applyToneResponseCurve = function(exponentInput) {
            exponentInput = Math.pow(exponentInput, 1 - exponentInput * 0.3 - exponentInput * exponentInput * (exponentInput * exponentInput) * 0.5);
            return -0.225 * Math.sin(exponentInput * Math.PI);
          }, radialGridSize = function(originX, centerToY, targetRadius, centerX, centerY, directionX, pointY, aCoeff) {
            const deltaX = directionX - centerX;
            const deltaY = pointY - centerY;
            const bCoeff = centerX - originX;
            const deltaCenterY = centerY - centerToY;
            const deltaSquared = deltaX * deltaX + deltaY * deltaY;
            const quadraticA = 2 * (deltaX * bCoeff + deltaY * deltaCenterY);
            const farT = bCoeff * bCoeff + deltaCenterY * deltaCenterY - targetRadius * targetRadius;
            const otherRoot = Math.sqrt(quadraticA * quadraticA - 4 * deltaSquared * farT);
            const inverseTwoA = aCoeff / (2 * deltaSquared);
            const nearT = (-quadraticA + otherRoot) * inverseTwoA;
            const distanceTerm2 = (-quadraticA - otherRoot) * inverseTwoA;
            return aCoeff * Math.min(nearT, distanceTerm2);
          };
          var bestMatchScore = 1;
          var twistRadians = Math.PI;
          let stepCount = 0;
          let refractionRatio = 1;
          let curveMode = 0;
          var componentIndex = 3;
          var targetSize = 1.53;
          var warpRatio = 1;
          if (effectIdentifier == "Pnch" || effectIdentifier == "Sphr" || effectIdentifier == "ZgZg") bestMatchScore = yPosition.Amnt.v / 100;
          if (effectIdentifier == "ZgZg") {
            refractionRatio = yPosition.NmbR.v;
            curveMode = ["ArnC", "OtFr", "PndR"].indexOf(yPosition.ZZTy.v.ZZTy);
          }
          if (effectIdentifier == "Twrl") twistRadians = yPosition.Angl.v * Math.PI / 180;
          if (effectIdentifier == "Sphr") stepCount = ["Nrml", "HrzO", "VrtO"].indexOf(yPosition.SphM.v.SphM);
          var ceilValue = appState.LE;
          var tileRowCount = appState.Gl;
          var targetScale = appState.LE / 2;
          var imageHeight = appState.Gl / 2;
          var distanceTerm = 1 / targetScale;
          var radius = Math.sqrt(componentIndex * componentIndex + 1) / componentIndex;
          var mapValue = componentIndex + Math.sqrt(1 / (componentIndex * componentIndex));
          if (bestMatchScore < 0) {
            componentIndex = 1.72;
            radius = 1;
            mapValue = componentIndex;
            targetSize = -1;
            warpRatio = -1;
          }
          for (var bits = 0; bits < tileRowCount; bits++) {
            var item = (bits - imageHeight) / imageHeight;
            for (var flag = 0; flag < ceilValue; flag++) {
              var intensity = (flag - targetScale) * distanceTerm;
              if (stepCount == 1) item = 0;
              else if (stepCount == 2) intensity = 0;
              const radialDistance = Math.sqrt(intensity * intensity + item * item);
              if (radialDistance < 1 && radialDistance != 0) {
                var xPosition = bits * appState.LE + flag << 1;
                if (effectIdentifier == "Pnch") {
                  const weightArray = -bestMatchScore * applyToneResponseCurve(radialDistance) / radialDistance;
                  appState.map[xPosition] = intensity * weightArray * targetScale;
                  appState.map[xPosition + 1] = item * weightArray * imageHeight;
                } else if (effectIdentifier == "Sphr") {
                  var gridSize = radialGridSize(0, mapValue, radius, 0, 0, radialDistance, componentIndex, warpRatio);
                  var neighborOffset = targetSize * bestMatchScore * (gridSize - 1);
                  appState.map[xPosition] = intensity * neighborOffset * targetScale;
                  appState.map[xPosition + 1] = item * neighborOffset * imageHeight;
                } else if (effectIdentifier == "Twrl") {
                  var colorOffset = Math.atan2(item, intensity) - twistRadians * (1 - radialDistance) * (1 - radialDistance);
                  var angleValue = Math.cos(colorOffset);
                  var curveFlag = Math.sin(colorOffset);
                  appState.map[xPosition] = (radialDistance * angleValue - intensity) * targetScale;
                  appState.map[xPosition + 1] = (radialDistance * curveFlag - item) * imageHeight;
                } else if (effectIdentifier == "ZgZg") {
                  var angleValue = 0;
                  var curveFlag = 0;
                  var curveOffset = bestMatchScore * (0.5 - 0.5 * Math.cos(radialDistance * refractionRatio * 2 * Math.PI)) * (1 - radialDistance);
                  if (curveMode == 0) {
                    var colorOffset = Math.atan2(item, intensity) - 3.5 * curveOffset;
                    angleValue = radialDistance * Math.cos(colorOffset);
                    curveFlag = radialDistance * Math.sin(colorOffset);
                  }
                  if (curveMode == 1) {
                    curveOffset = 100 / imageWidth * curveOffset / radialDistance;
                    angleValue = (1 - curveOffset) * intensity;
                    curveFlag = (1 - curveOffset) * item;
                  }
                  if (curveMode == 2) {
                    var filterKernelIndex = 512 / imageWidth * curveOffset * Math.PI / 4;
                    angleValue = filterKernelIndex + intensity;
                    curveFlag = filterKernelIndex + item;
                  }
                  appState.map[xPosition] = (angleValue - intensity) * targetScale;
                  appState.map[xPosition + 1] = (curveFlag - item) * imageHeight;
                }
              }
            }
          }
        } else if (effectIdentifier == "Shr ") {
          var extentRadius = util.C(yPosition.ShrP.v);
          util.xD.t(extentRadius, new matrixTransform(0, 255 / 127, 255 / 127, 0, -2, 0));
          const extentValues = util.xD.sampleCurveValues(extentRadius, appState.Gl, true);
          iterationValue = yPosition.UndA.v.UndA == "WrpA" ? 2 : 1;
          for (var bits = 0; bits < appState.Gl; bits++) {
            var intensity = -extentValues[bits] * appState.LE;
            for (var flag = 0; flag < appState.LE; flag++) {
              var xPosition = bits * appState.LE + flag << 1;
              appState.map[xPosition] = intensity;
            }
          }
        } else if (effectIdentifier == "Wave") {
          const iterationIndex = yPosition.NmbG.v;
          const coordOffset = yPosition.WLMn.v;
          const wavePhase = yPosition.WLMx.v;
          const startOffset = yPosition.AmMn.v * (Math.PI / 4);
          const biasLimit = yPosition.AmMx.v * (Math.PI / 4);
          const horizontalScale = yPosition.SclH.v / 100;
          const verticalScale = yPosition.SclV.v / 100;
          var windowMode = yPosition.Wvtp.v.Wvtp;
          var curveOffset = Math.sin;
          if (windowMode == "WvTr") curveOffset = function(angleRadians) {
            angleRadians *= 2 / Math.PI;
            return -0.5 + Math.abs(angleRadians % 2 - 1);
          };
          if (windowMode == "WvSq") curveOffset = function(angleRadians) {
            angleRadians *= 2 / Math.PI;
            return 1 + 2 * Math.floor(angleRadians % 2 - 1);
          };
          const gridHeight = [];
          const flagIndex = new util.v.seededHashRng(yPosition.RndS.v);
          for (var xPosition = 0; xPosition < iterationIndex; xPosition++) {
            gridHeight.push(flagIndex.get() * 10);
            gridHeight.push(Math.PI * renderHeight / (coordOffset + flagIndex.get() * (wavePhase - coordOffset)));
            gridHeight.push(horizontalScale * (startOffset + flagIndex.get() * (biasLimit - startOffset)) / renderHeight);
            gridHeight.push(flagIndex.get() * 10);
            gridHeight.push(Math.PI * renderHeight / (coordOffset + flagIndex.get() * (wavePhase - coordOffset)));
            gridHeight.push(verticalScale * (startOffset + flagIndex.get() * (biasLimit - startOffset)) / renderHeight);
          }
          const detailIndex = [];
          const sourceChannelValue = [];
          const thresholdDeltaValue = Math.max(appState.LE, appState.Gl);
          for (var xPosition = 0; xPosition < thresholdDeltaValue; xPosition++) {
            var intensity = 0;
            var item = 0;
            for (var curveSegmentIndex = 0; curveSegmentIndex < iterationIndex; curveSegmentIndex++) {
              const sampleArray = curveSegmentIndex * 6;
              intensity += gridHeight[sampleArray + 2] * curveOffset(gridHeight[sampleArray] + xPosition * gridHeight[sampleArray + 1]);
              item += gridHeight[sampleArray + 5] * curveOffset(gridHeight[sampleArray + 3] + xPosition * gridHeight[sampleArray + 4]);
            }
            detailIndex[xPosition] = item;
            sourceChannelValue[xPosition] = intensity;
          }
          for (var bits = 0; bits < appState.Gl; bits++) {
            for (var flag = 0; flag < appState.LE; flag++) {
              var xPosition = bits * appState.LE + flag << 1;
              appState.map[xPosition] = sourceChannelValue[bits];
              appState.map[xPosition + 1] = detailIndex[flag];
            }
          }
          iterationValue = yPosition.UndA.v.UndA == "WrpA" ? 2 : 1;
        } else if (effectIdentifier == "Dnts") {
          const contributionWeight = util.H.aKI;
          const mapWriteIndexValue = 0;
          const termCount = 1;
          contributionWeight.rngSeedState(yPosition.RndS.v / 4294967295);
          var effectStrength = function(dZ, dE) {
            return dZ % dE;
          };
          const scaleFactor = yPosition.Scl.v;
          const refractionValue = yPosition.Refr.v;
          const detailValue = yPosition.Dtl.v;
          const turbulenceValue = yPosition.Trbl.v;
          const minValue = Math.min(appState.LE, appState.Gl) / 2;
          const refractionAmplitude = 400 / minValue / scaleFactor;
          const detailAmount = detailValue;
          const kernelCoordThreshold = 1 + detailAmount / 10;
          const logKernelLevel = Math.floor(Math.log(refractionAmplitude) / Math.log(0.5));
          const coefficients = {
            aaf: kernelCoordThreshold > logKernelLevel && logKernelLevel >= 1 ? logKernelLevel : kernelCoordThreshold,
            aJf: detailAmount / 100,
            aGO: refractionValue / 100 / refractionAmplitude,
            amg: refractionAmplitude,
            aJK: Math.PI * 2 * turbulenceValue / 10
          };
          const channelWeight = contributionWeight.cX(appState.LE, appState.Gl, termCount, yPosition.RndS.v / 4294967295);
          const termWeight = channelWeight[0];
          const weightOffsetParameter = channelWeight[1];
          const parameterValue = channelWeight[2];
          const channelWeightZ = channelWeight[3];
          var opacityRatio = channelWeight[4];
          for (var bits = 0; bits < appState.Gl; bits++)
            for (var flag = 0; flag < appState.LE; flag++) {
              let fillValue = 0;
              for (let itemNum = 0; itemNum < termCount; itemNum++) {
                var blurScale = coefficients.amg;
                fillValue += contributionWeight.ao5(flag * blurScale, bits * blurScale, appState.LE * termWeight[itemNum], appState.Gl * weightOffsetParameter[itemNum], effectStrength) * channelWeightZ[itemNum];
              }
              const spreadOffset = coefficients.aJK * fillValue;
              var xPosition = bits * appState.LE + flag << 1;
              appState.map[xPosition] = coefficients.aGO * Math.sin(-spreadOffset);
              appState.map[xPosition + 1] = coefficients.aGO * Math.cos(spreadOffset);
            }
        } else if (effectIdentifier == "Rple") {
          iterationValue = 1;
          var bestMatchScore = yPosition.Amnt.v / 100;
          const kernelSize = 4;
          let kernelCoefficients = [0, -0.19, -0.29, -0.32, 0.92, 0.37, 0.93, 0.54, -0.54, 0.42, -0.29, -0.58, -0.67, 0.85, 0, 0.64];
          let blendRatio = 1;
          let blurScaleFactor = 1;
          let kernelIndexOffset = 0;
          const detailPresetIndex = ["Sml", "Mdm", "Lrg"].indexOf(yPosition.RplS.v.RplS);
          if (detailPresetIndex == 0) {
            blendRatio = 1;
            blurScaleFactor = 0.2;
            kernelIndexOffset = 3;
          }
          if (detailPresetIndex == 2) {
            blendRatio = 1;
            blurScaleFactor = 2;
            kernelIndexOffset = -1;
            kernelCoefficients = kernelCoefficients.reverse();
          }
          const functionValue = function(rowFrequency, columnFrequency) {
            const cosine = Math.cos;
            let weightedCosineSum = 0;
            for (let rowIndex2 = 0; rowIndex2 < kernelSize; rowIndex2++)
              for (let coefficientColumnIndex = 0; coefficientColumnIndex < kernelSize; coefficientColumnIndex++) weightedCosineSum += kernelCoefficients[rowIndex2 * kernelSize + coefficientColumnIndex] * cosine(rowFrequency * (rowIndex2 + kernelIndexOffset) - columnFrequency * (coefficientColumnIndex + kernelIndexOffset));
            return weightedCosineSum;
          };
          const gridScale = Math.floor(50 / renderHeight);
          const lookupScale = new Float32Array(gridScale * gridScale * 2);
          const pointIndex = blurScaleFactor * bestMatchScore * 0.5 / renderHeight;
          for (var bits = 0; bits < gridScale; bits++)
            for (var flag = 0; flag < gridScale; flag++) {
              var gridWidth = blendRatio * flag * 2 * Math.PI / gridScale;
              var iterationCount = blendRatio * bits * 2 * Math.PI / gridScale;
              const phaseDivisor = functionValue(gridWidth, iterationCount);
              var intensity = (functionValue(gridWidth + 0.01, iterationCount) - phaseDivisor) * 100;
              var item = (functionValue(gridWidth, iterationCount + 0.01) - phaseDivisor) * 100;
              var xPosition = (bits * gridScale + flag) * 2;
              lookupScale[xPosition] = intensity * pointIndex;
              lookupScale[xPosition + 1] = item * pointIndex;
            }
          for (var bits = 0; bits < appState.Gl; bits++)
            for (var flag = 0; flag < appState.LE; flag++) {
              var curveFlag = bits % gridScale;
              var angleValue = flag % gridScale;
              var xPosition = bits * appState.LE + flag << 1;
              const curveIndex = curveFlag * gridScale + angleValue << 1;
              appState.map[xPosition] = lookupScale[curveIndex];
              appState.map[xPosition + 1] = lookupScale[curveIndex + 1];
            }
        }
      }
      util.KG.applyDisplacementMap(entries.buffer, buffer.buffer, imageWidth, height, null, appState.map, appState.LE, appState.Gl, iterationValue);
    }
    return buffer;
  };
  effectCatalog = {};
  effectCatalog.al9 = "BrSm BrsL BrDR BrsW BrbW BrSp".split(" ");
  effectCatalog.Fk = "LDBt LDBL LDLf LDTL LDTp LDTR LDRg LDBR".split(" ");
  effectCatalog.gf = ["ScrC", "ScrD", "ScrL"];
  effectCatalog.LV = ["SDRD", "SDHz", "SDLD", "SDVt"];
  effectCatalog.w0 = "TxBl TxCa TxFr TxTL TxBr TxBu TxSt".split(" ");
  effectCatalog.j1 = "LPBt LPBL LPLf LPTL LPTp LPTR LPRg LPBR".split(" ");
  effectCatalog.e$ = "GrnR GrSf GrSr GrnC GrCn GrnE GrSt GrnH GrnV GrSp".split(" ");
  effectCatalog.effectCategoryEntries = [
    [24, 19, 0],
    [24, 19, 1],
    [24, 4],
    [24, 19, 2],
    [24, 14],
    [12, 67]
  ];
  effectCatalog.names = {
    ClrP: [0, [24, 20, 0]],
    Ct: [0, [24, 20, 1]],
    DryB: [0, [24, 20, 2]],
    FlmG: [0, [24, 20, 3]],
    Frsc: [0, [24, 20, 4]],
    NGlw: [0, [24, 20, 5]],
    PntD: [0, [24, 20, 6]],
    PltK: [0, [24, 20, 7]],
    PlsW: [0, [24, 20, 8]],
    PstE: [0, [24, 20, 9]],
    RghP: [0, [24, 20, 10]],
    SmdS: [0, [24, 20, 11]],
    Spng: [0, [24, 20, 12]],
    Undr: [0, [24, 20, 13]],
    Wtrc: [0, [24, 20, 14]],
    AccE: [1, [24, 20, 15]],
    AngS: [1, [24, 20, 16]],
    Crsh: [1, [24, 20, 17]],
    DrkS: [1, [24, 20, 18]],
    InkO: [1, [24, 20, 19]],
    Spt: [1, [24, 20, 20]],
    SprS: [1, [24, 20, 21]],
    Smie: [1, [24, 20, 22]],
    DfsG: [2, [24, 20, 23]],
    Gls: [2, [24, 20, 24]],
    OcnR: [2, [24, 20, 25]],
    BsRl: [3, [24, 20, 26]],
    ChlC: [3, [24, 20, 27]],
    Chrc: [3, [24, 20, 28]],
    Chrm: [3, [24, 20, 29]],
    CntC: [3, [24, 20, 30]],
    GraP: [3, [24, 20, 31]],
    HlfS: [3, [24, 20, 32]],
    NtPr: [3, [24, 20, 33]],
    Phtc: [3, [24, 20, 34]],
    Plst: [3, [24, 20, 35]],
    Rtcl: [3, [24, 20, 36]],
    Stmp: [3, [24, 20, 37]],
    TrnE: [3, [24, 20, 38]],
    WtrP: [3, [24, 20, 39]],
    GlwE: [4, [24, 20, 40]],
    Crql: [5, [24, 20, 41]],
    Grn: [5, [24, 20, 42]],
    MscT: [5, [24, 20, 43]],
    Ptch: [5, [24, 20, 44]],
    StnG: [5, [24, 20, 45]],
    Txtz: [5, [24, 20, 46]]
  };
  effectCatalog.createDefaultConfig = function(filterKey) {
    let gelv;
    if (filterKey == "ClrP") gelv = {
      Pncl: {
        t: "long",
        v: 4
      },
      StrP: {
        t: "long",
        v: 8
      },
      PprB: {
        t: "long",
        v: 25
      }
    };
    if (filterKey == "Ct") gelv = {
      NmbL: {
        t: "long",
        v: 4
      },
      EdgS: {
        t: "long",
        v: 3
      },
      EdgF: {
        t: "long",
        v: 1
      }
    };
    if (filterKey == "DryB") gelv = {
      BrsS: {
        t: "long",
        v: 4
      },
      BrsD: {
        t: "long",
        v: 4
      },
      Txtr: {
        t: "long",
        v: 2
      }
    };
    if (filterKey == "FlmG") gelv = {
      Grn: {
        t: "long",
        v: 4
      },
      HghA: {
        t: "long",
        v: 0
      },
      Intn: {
        t: "long",
        v: 10
      },
      FlRs: {
        t: "long",
        v: 23068185
      }
    };
    if (filterKey == "Frsc") gelv = {
      BrsS: {
        t: "long",
        v: 2
      },
      BrsD: {
        t: "long",
        v: 8
      },
      Txtr: {
        t: "long",
        v: 1
      }
    };
    if (filterKey == "NGlw") gelv = {
      Sz: {
        t: "long",
        v: 5
      },
      Brgh: {
        t: "long",
        v: 15
      },
      Clr: {
        t: "Objc",
        v: {
          classID: "RGBC",
          Rd: {
            t: "doub",
            v: 0
          },
          Grn: {
            t: "doub",
            v: 0
          },
          Bl: {
            t: "doub",
            v: 255
          }
        }
      }
    };
    if (filterKey == "PntD") gelv = {
      Sz: {
        t: "long",
        v: 10
      },
      Shrp: {
        t: "long",
        v: 10
      },
      BrsT: {
        t: "enum",
        v: {
          BrsT: "BrSm"
        }
      }
    };
    if (filterKey == "PltK") gelv = {
      StrS: {
        t: "long",
        v: 25
      },
      StDt: {
        t: "long",
        v: 3
      },
      Sftn: {
        t: "long",
        v: 2
      }
    };
    if (filterKey == "PlsW") gelv = {
      HghS: {
        t: "long",
        v: 20
      },
      Dtl: {
        t: "long",
        v: 4
      },
      Smth: {
        t: "long",
        v: 5
      }
    };
    if (filterKey == "PstE") gelv = {
      EdgT: {
        t: "long",
        v: 2
      },
      EdgI: {
        t: "long",
        v: 1
      },
      Pstr: {
        t: "long",
        v: 2
      }
    };
    if (filterKey == "RghP") gelv = {
      StrL: {
        t: "long",
        v: 6
      },
      StDt: {
        t: "long",
        v: 4
      },
      TxtT: {
        t: "enum",
        v: {
          TxtT: "TxCa"
        }
      },
      Scln: {
        t: "long",
        v: 100
      },
      Rlf: {
        t: "long",
        v: 20
      },
      LghD: {
        t: "enum",
        v: {
          LghD: "LDBt"
        }
      },
      InvT: {
        t: "bool",
        v: false
      }
    };
    if (filterKey == "SmdS") gelv = {
      StrL: {
        t: "long",
        v: 2
      },
      HghA: {
        t: "long",
        v: 0
      },
      Intn: {
        t: "long",
        v: 10
      },
      FlRs: {
        t: "long",
        v: 6399750
      }
    };
    if (filterKey == "Spng") gelv = {
      BrsS: {
        t: "long",
        v: 2
      },
      Dfnt: {
        t: "long",
        v: 12
      },
      Smth: {
        t: "long",
        v: 5
      },
      FlRs: {
        t: "long",
        v: 218877241
      }
    };
    if (filterKey == "Undr") gelv = {
      BrsS: {
        t: "long",
        v: 6
      },
      TxtC: {
        t: "long",
        v: 16
      },
      TxtT: {
        t: "enum",
        v: {
          TxtT: "TxCa"
        }
      },
      Scln: {
        t: "long",
        v: 100
      },
      Rlf: {
        t: "long",
        v: 4
      },
      LghD: {
        t: "enum",
        v: {
          LghD: "LDTp"
        }
      },
      InvT: {
        t: "bool",
        v: false
      }
    };
    if (filterKey == "Wtrc") gelv = {
      BrsD: {
        t: "long",
        v: 9
      },
      ShdI: {
        t: "long",
        v: 1
      },
      Txtr: {
        t: "long",
        v: 3
      }
    };
    if (filterKey == "AccE") gelv = {
      EdgW: {
        t: "long",
        v: 2
      },
      EdgB: {
        t: "long",
        v: 38
      },
      Smth: {
        t: "long",
        v: 5
      }
    };
    if (filterKey == "AngS") gelv = {
      DrcB: {
        t: "long",
        v: 50
      },
      StrL: {
        t: "long",
        v: 15
      },
      Shrp: {
        t: "long",
        v: 3
      }
    };
    if (filterKey == "Crsh") gelv = {
      StrL: {
        t: "long",
        v: 9
      },
      Shrp: {
        t: "long",
        v: 6
      },
      Strg: {
        t: "long",
        v: 1
      }
    };
    if (filterKey == "DrkS") gelv = {
      Blnc: {
        t: "long",
        v: 5
      },
      BlcI: {
        t: "long",
        v: 6
      },
      WhtI: {
        t: "long",
        v: 2
      }
    };
    if (filterKey == "InkO") gelv = {
      StrL: {
        t: "long",
        v: 4
      },
      DrkI: {
        t: "long",
        v: 20
      },
      LghI: {
        t: "long",
        v: 10
      }
    };
    if (filterKey == "Smie") gelv = {
      StrW: {
        t: "long",
        v: 10
      },
      StrP: {
        t: "long",
        v: 5
      },
      Cntr: {
        t: "long",
        v: 16
      }
    };
    if (filterKey == "Spt") gelv = {
      SprR: {
        t: "long",
        v: 10
      },
      Smth: {
        t: "long",
        v: 5
      },
      FlRs: {
        t: "long",
        v: 10738420
      }
    };
    if (filterKey == "SprS") gelv = {
      StrL: {
        t: "long",
        v: 12
      },
      SprR: {
        t: "long",
        v: 7
      },
      SDir: {
        t: "enum",
        v: {
          StrD: "SDRD"
        }
      },
      FlRs: {
        t: "long",
        v: 893120664
      }
    };
    if (filterKey == "DfsG") gelv = {
      Grns: {
        t: "long",
        v: 6
      },
      GlwA: {
        t: "long",
        v: 10
      },
      ClrA: {
        t: "long",
        v: 15
      },
      FlRs: {
        t: "long",
        v: 325892160
      }
    };
    if (filterKey == "Gls") gelv = {
      Dstr: {
        t: "long",
        v: 3
      },
      Smth: {
        t: "long",
        v: 1
      },
      TxtT: {
        t: "enum",
        v: {
          TxtT: "TxTL"
        }
      },
      Scln: {
        t: "long",
        v: 100
      },
      InvT: {
        t: "bool",
        v: false
      }
    };
    if (filterKey == "OcnR") gelv = {
      RplS: {
        t: "long",
        v: 5
      },
      RplM: {
        t: "long",
        v: 15
      },
      FlRs: {
        t: "long",
        v: 64008840
      }
    };
    if (filterKey == "BsRl") gelv = {
      Dtl: {
        t: "long",
        v: 11
      },
      Smth: {
        t: "long",
        v: 7
      },
      LghD: {
        t: "enum",
        v: {
          LghD: "LDBt"
        }
      }
    };
    if (filterKey == "ChlC") gelv = {
      ChrA: {
        t: "long",
        v: 6
      },
      ChlA: {
        t: "long",
        v: 6
      },
      StrP: {
        t: "long",
        v: 1
      },
      FlRs: {
        t: "long",
        v: 314004633
      }
    };
    if (filterKey == "Chrc") gelv = {
      ChAm: {
        t: "long",
        v: 1
      },
      Dtl: {
        t: "long",
        v: 5
      },
      LgDr: {
        t: "long",
        v: 50
      },
      GELv: {
        t: "bool",
        v: true
      }
    };
    if (filterKey == "Chrm") gelv = {
      Dtl: {
        t: "long",
        v: 4
      },
      Smth: {
        t: "long",
        v: 4
      }
    };
    if (filterKey == "CntC") gelv = {
      FrgL: {
        t: "long",
        v: 11
      },
      BckL: {
        t: "long",
        v: 7
      },
      TxtT: {
        t: "enum",
        v: {
          TxtT: "TxCa"
        }
      },
      Scln: {
        t: "long",
        v: 100
      },
      Rlf: {
        t: "long",
        v: 4
      },
      LghD: {
        t: "enum",
        v: {
          LghD: "LDTp"
        }
      },
      InvT: {
        t: "bool",
        v: false
      }
    };
    if (filterKey == "GraP") gelv = {
      StrL: {
        t: "long",
        v: 7
      },
      LgDr: {
        t: "long",
        v: 50
      },
      SDir: {
        t: "enum",
        v: {
          StrD: "SDRD"
        }
      },
      FlRs: {
        t: "long",
        v: 55993248
      }
    };
    if (filterKey == "HlfS") gelv = {
      HlSz: {
        t: "long",
        v: 1
      },
      Cntr: {
        t: "long",
        v: 5
      },
      ScrT: {
        t: "enum",
        v: {
          ScrT: "ScrD"
        }
      }
    };
    if (filterKey == "NtPr") gelv = {
      ImgB: {
        t: "long",
        v: 25
      },
      Grns: {
        t: "long",
        v: 10
      },
      Rlf: {
        t: "long",
        v: 11
      },
      FlRs: {
        t: "long",
        v: 52642770
      }
    };
    if (filterKey == "Phtc") gelv = {
      Dtl: {
        t: "long",
        v: 10
      },
      Drkn: {
        t: "long",
        v: 4
      }
    };
    if (filterKey == "Plst") gelv = {
      ImgB: {
        t: "long",
        v: 20
      },
      Smth: {
        t: "long",
        v: 2
      },
      LghP: {
        t: "enum",
        v: {
          LghP: "LPTp"
        }
      }
    };
    if (filterKey == "Rtcl") gelv = {
      Dnst: {
        t: "long",
        v: 12
      },
      BlcL: {
        t: "long",
        v: 40
      },
      WhtL: {
        t: "long",
        v: 5
      },
      FlRs: {
        t: "long",
        v: 301835400
      }
    };
    if (filterKey == "Stmp") gelv = {
      LgDr: {
        t: "long",
        v: 25
      },
      Smth: {
        t: "long",
        v: 4
      }
    };
    if (filterKey == "TrnE") gelv = {
      ImgB: {
        t: "long",
        v: 25
      },
      Smth: {
        t: "long",
        v: 11
      },
      Cntr: {
        t: "long",
        v: 17
      },
      FlRs: {
        t: "long",
        v: 461109340
      }
    };
    if (filterKey == "WtrP") gelv = {
      FbrL: {
        t: "long",
        v: 15
      },
      Brgh: {
        t: "long",
        v: 60
      },
      Cntr: {
        t: "long",
        v: 80
      },
      FlRs: {
        t: "long",
        v: 83852682
      }
    };
    if (filterKey == "GlwE") gelv = {
      EdgW: {
        t: "long",
        v: 1
      },
      EdgB: {
        t: "long",
        v: 10
      },
      Smth: {
        t: "long",
        v: 1
      }
    };
    if (filterKey == "Crql") gelv = {
      CrcS: {
        t: "long",
        v: 15
      },
      CrcD: {
        t: "long",
        v: 6
      },
      CrcB: {
        t: "long",
        v: 9
      },
      FlRs: {
        t: "long",
        v: 495615720
      }
    };
    if (filterKey == "Grn") gelv = {
      Intn: {
        t: "long",
        v: 40
      },
      Cntr: {
        t: "long",
        v: 50
      },
      Grnt: {
        t: "enum",
        v: {
          Grnt: "GrnR"
        }
      },
      FlRs: {
        t: "long",
        v: 217582197
      }
    };
    if (filterKey == "MscT") gelv = {
      TlSz: {
        t: "long",
        v: 12
      },
      GrtW: {
        t: "long",
        v: 3
      },
      LghG: {
        t: "long",
        v: 9
      },
      FlRs: {
        t: "long",
        v: 25445584
      }
    };
    if (filterKey == "Ptch") gelv = {
      SqrS: {
        t: "long",
        v: 4
      },
      Rlf: {
        t: "long",
        v: 8
      },
      FlRs: {
        t: "long",
        v: 383529723
      }
    };
    if (filterKey == "StnG") gelv = {
      ClSz: {
        t: "long",
        v: 10
      },
      BrdT: {
        t: "long",
        v: 4
      },
      LghI: {
        t: "long",
        v: 0
      },
      FlRs: {
        t: "long",
        v: 319935998
      }
    };
    if (filterKey == "Txtz") gelv = {
      TxtT: {
        t: "enum",
        v: {
          TxtT: "TxBr"
        }
      },
      Scln: {
        t: "long",
        v: 100
      },
      Rlf: {
        t: "long",
        v: 10
      },
      LghD: {
        t: "enum",
        v: {
          LghD: "LDBL"
        }
      },
      InvT: {
        t: "bool",
        v: false
      }
    };
    gelv.__name = "Filter Gallery";
    gelv.classID = "GEfc";
    gelv.GEfk = {
      t: "enum",
      v: {
        GEft: filterKey
      }
    };
    gelv.GELv = {
      t: "bool",
      v: true
    };
    return gelv;
  };
  effectCatalog.convertRgbaToGrayscale = function(items, entries) {
    for (let item = 0; item < entries.length; item++) ~~(entries[item] = (items[4 * item] + items[4 * item + 1] + items[4 * item + 2]) * (1 / 3));
  };
  effectCatalog.quantizeImageToPalette = function(imageData, colorCount, unusedValue, unusedParam) {
    let plte = UPNG.quantize(imageData, colorCount);
    plte = {
      cQ: plte.inds,
      documentGridConfig: effectCatalog.convertQuantizedPaletteToColorEntries(plte.plte)
    };
    return plte;
  };
  effectCatalog.convertQuantizedPaletteToColorEntries = function(entries) {
    const push = [];
    for (let item = 0; item < entries.length; item++) {
      const quaternionComponents = entries[item].est.q;
      push.push(["", {
        o: quaternionComponents[0] * 255,
        f: quaternionComponents[1] * 255,
        c: quaternionComponents[2] * 255,
        _: quaternionComponents[3] * 255
      }]);
    }
    return push;
  };
  effectCatalog.packPaletteFrameColorsToArgb = function(entries) {
    const push = [];
    for (let item = 0; item < entries.length; item++) {
      const frameDescriptor = entries[item][1];
      push.push(frameDescriptor._ << 24 | frameDescriptor.c << 16 | frameDescriptor.f << 8 | frameDescriptor.o);
    }
    return push;
  };
  effectCatalog.azN = [
    [4, 7],
    "RGB 2x2x2",
    "RGB 4x4x4",
    "RGB 8x8x4"
  ];
  effectCatalog.buildRgbCubePaletteEntries = function(colorDepth) {
    let push = [];
    if (colorDepth == 0) push = [
      ["", {
        o: 0,
        f: 0,
        c: 0,
        _: 255
      }],
      ["", {
        o: 255,
        f: 255,
        c: 255,
        _: 255
      }]
    ];
    else {
      const channelBitDepths = [
        [1, 1, 1],
        [2, 2, 2],
        [3, 3, 2]
      ][colorDepth - 1];
      const entries = [1 << channelBitDepths[0], 1 << channelBitDepths[1], 1 << channelBitDepths[2]];
      const record = [~~(255 / (entries[0] - 1)), ~~(255 / (entries[1] - 1)), ~~(255 / (entries[2] - 1))];
      push = [];
      for (let item = 0; item < entries[0]; item++)
        for (let itemIndex = 0; itemIndex < entries[1]; itemIndex++)
          for (let blueIndex = 0; blueIndex < entries[2]; blueIndex++) push.push(["", {
            o: item * record[0],
            f: itemIndex * record[1],
            c: blueIndex * record[2],
            _: 255
          }]);
    }
    return push;
  };
  effectCatalog.applyToBuffer = function(effectId, sourceLayer, settings, primaryColor, secondaryColor, targetLayer, textureOption) {
    effectId = settings.GEfk ? settings.GEfk.v.GEft : settings.classID;
    const sourceState = sourceLayer.V;
    const width = sourceState.width;
    const height = sourceState.height;
    var imageSize = width * height;
    const flowHalf = settings.FlRs ? settings.FlRs.v >>> 1 : 0;
    function packColorBytes(byteComponents) {
      return byteComponents.o << 24 | byteComponents.f << 16 | byteComponents.c << 8 | 255;
    }
    if (effectId == "ClrP") util.H.applyColoredPencilEffect(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.Pncl.v, settings.StrP.v, settings.PprB.v]);
    if (effectId == "Ct") {
      const levelCount = settings.NmbL.v;
      const edgeStrength = settings.EdgS.v;
      const contourResult = effectCatalog.quantizeImageToPalette(sourceLayer.buffer.buffer, levelCount * 2, width, height);
      util.sb.mergeSmallConnectedRegions(contourResult.cQ, width, height, Math.floor((width + height) * 0.015));
      for (var pixelIndex = 0; pixelIndex < contourResult.cQ.length; pixelIndex++) contourResult.cQ[pixelIndex]++;
      const paddedMask = new Uint8Array((width + 2) * (height + 2));
      util.convertColorDepth(contourResult.cQ, new layoutRect(1, 1, width, height), paddedMask, new layoutRect(0, 0, width + 2, height + 2));
      const contours = util.R.traceLabelMaskPolygons(paddedMask, width + 2, height + 2, edgeStrength, false);
      const pathTransform = new matrixTransform(1, 0, 0, 1, -1, -1);
      for (var pixelIndex = 0; pixelIndex < contours.length; pixelIndex++) util.R.t(contours[pixelIndex].path.p, pathTransform, contours[pixelIndex].path.p);
      const colorTable = contourResult.documentGridConfig;
      const context = util.getPooledCanvas2dContext(width, height);
      for (var pixelIndex = 0; pixelIndex < contours.length; pixelIndex++) {
        const contour = contours[pixelIndex];
        var colorEntry = colorTable[contour.color - 1][1];
        if (colorEntry._ == 0) continue;
        context.fillStyle = "rgba(" + colorEntry.o + "," + colorEntry.f + "," + colorEntry.c + "," + colorEntry._ / 255 + ")";
        context.beginPath();
        Typr.U.pathToContext({
          crds: contour.path.p,
          cmds: contour.path.I
        }, context);
        context.fill();
      }
      if (!sourceState.isEmpty()) {
        const imageData = context.getImageData(0, 0, width, height);
        util.copyBufferElements(imageData.data, targetLayer.buffer);
      }
    }
    const texturePair = [settings.TxtT, textureOption];
    if (effectId == "DryB") util.H.renderDryBrushEffect(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.BrsS.v, settings.BrsD.v, settings.Txtr.v]);
    if (effectId == "FlmG") util.H.applyFilmGrainEffect(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.Grn.v, settings.HghA.v, settings.Intn.v, flowHalf]);
    if (effectId == "Frsc") util.H.applyFrescoEffect(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.BrsS.v, settings.BrsD.v, settings.Txtr.v]);
    if (effectId == "NGlw") util.H.applyNeonGlowEffect(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.Sz.v, settings.Brgh.v, packColorBytes(util.Iw.resolveRgbColor(settings.Clr.v)), packColorBytes(primaryColor), packColorBytes(secondaryColor)]);
    if (effectId == "PltK") util.H.applyPaletteKnifeEffect(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.StrS.v, settings.StDt.v, settings.Sftn.v]);
    if (effectId == "PstE") util.H.applyPosterEdgesEffect(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.EdgT.v, settings.EdgI.v, settings.Pstr.v]);
    if (effectId == "RghP") util.H.applyRoughPastelsEffect(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.StrL.v, settings.StDt.v, texturePair, settings.Scln.v, settings.Rlf.v, effectCatalog.Fk.indexOf(settings.LghD.v.LghD), settings.InvT.v]);
    if (effectId == "SmdS") util.H.applySmudgeStickEffect(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.StrL.v, settings.HghA.v, settings.Intn.v, settings.FlRs ? settings.FlRs.v : 0, flowHalf]);
    if (effectId == "Spng") util.H.applySpongeEffect(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.BrsS.v, settings.Dfnt.v, settings.Smth.v, settings.FlRs ? settings.FlRs.v : 0, flowHalf]);
    if (effectId == "Undr") util.H.renderUnderpaintingEffect(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.BrsS.v, settings.TxtC.v, texturePair, settings.Scln.v, settings.Rlf.v, effectCatalog.Fk.indexOf(settings.LghD.v.LghD), settings.InvT.v]);
    if (effectId == "Wtrc") util.H.applyWatercolorEffect(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.BrsD.v, settings.ShdI.v, settings.Txtr.v]);
    if (effectId == "AccE") util.H.applyAccentedEdgesEffect(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.EdgW.v, settings.EdgB.v, settings.Smth.v]);
    if (effectId == "AngS") util.H.applyAngledStrokesEffect(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.DrcB.v, settings.StrL.v, settings.Shrp.v]);
    if (effectId == "Crsh") util.H.applyCrosshatchEffect(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.StrL.v, settings.Shrp.v, settings.Strg.v]);
    if (effectId == "DrkS") util.H.applyDarkStrokes(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.Blnc.v, settings.BlcI.v, settings.WhtI.v]);
    if (effectId == "InkO") util.H.applyInkOutlinesEffect(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.StrL.v, settings.DrkI.v, settings.LghI.v]);
    if (effectId == "Smie") util.H.applySumiEFilter(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.StrW.v, settings.StrP.v, settings.Cntr.v]);
    if (effectId == "DfsG") util.H.applyDiffuseGlowFilter(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.Grns.v, settings.GlwA.v, settings.ClrA.v, packColorBytes(secondaryColor), flowHalf]);
    if (effectId == "CntC") util.H.applyConteCrayonEffect(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.FrgL.v, settings.BckL.v, texturePair, settings.Scln.v, settings.Rlf.v, effectCatalog.Fk.indexOf(settings.LghD.v.LghD), settings.InvT ? settings.InvT.v : false, packColorBytes(secondaryColor), packColorBytes(primaryColor)]);
    if (effectId == "ChlC") util.H.applyChalkCharcoalFilter(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.ChrA.v, settings.ChlA.v, settings.StrP.v, flowHalf, packColorBytes(secondaryColor), packColorBytes(primaryColor)]);
    const isReliefEffect = effectId == "GraP" || effectId == "Chrc" || effectId == "Plst" || effectId == "Rtcl" || effectId == "Stmp" || effectId == "TrnE";
    if (isReliefEffect) {
      const workBuffer = util.allocatePixelBuffer(width * height);
      if (effectId == "GraP") util.H.applyGraphicPenEffect(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.StrL.v, settings.LgDr.v, effectCatalog.LV.indexOf(settings.SDir.v.StrD), flowHalf]);
      if (effectId == "Chrc") util.H.applyCharcoalFilter(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.ChAm.v, settings.Dtl.v, settings.LgDr.v]);
      if (effectId == "Plst") util.H.applyPlasterFilter(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.ImgB.v, effectCatalog.j1.indexOf(settings.LghP.v.LghP), settings.Smth.v]);
      if (effectId == "Rtcl") util.H.renderReticulationFilter(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.Dnst.v, settings.BlcL.v, settings.WhtL.v, flowHalf]);
      if (effectId == "Stmp") util.H.applyStampFilter(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.LgDr.v, settings.Smth.v]);
      if (effectId == "TrnE") util.H.applyTornEdgesEffect(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.ImgB.v, settings.Smth.v, settings.Cntr.v, flowHalf]);
      util.extractInterleavedChannel(targetLayer.buffer, workBuffer, 0);
      effectCatalog.blendGrayscaleLuminanceIntoRgb(workBuffer, targetLayer.buffer, primaryColor, secondaryColor);
    }
    if (effectId == "NtPr") util.H.applyNotePaperFilter(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.ImgB.v, settings.Grns.v, settings.Rlf.v, packColorBytes(primaryColor), packColorBytes(secondaryColor), flowHalf]);
    if (effectId == "WtrP") util.H.applyWaterPaperFilter(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.FbrL.v, settings.Brgh.v, settings.Cntr.v, flowHalf >>> 1]);
    if (effectId == "Crql") util.H.applyCraquelureEffect(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.CrcS.v, settings.CrcD.v, settings.CrcB.v, flowHalf]);
    if (effectId == "Grn") util.H.applyGrainFilter(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.Intn.v, effectCatalog.e$.indexOf(settings.Grnt.v.Grnt), settings.Cntr.v, packColorBytes(primaryColor), packColorBytes(secondaryColor), flowHalf]);
    if (effectId == "MscT") util.H.applyMosaicTilesEffect(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.TlSz.v, settings.GrtW.v, settings.LghG.v, flowHalf]);
    if (effectId == "Ptch") util.H.applyPatchworkFilter(sourceLayer.buffer, width, height, targetLayer.buffer, [settings.SqrS.v, settings.Rlf.v, flowHalf]);
    if (effectId == "Phtc") {
      let updateChannelFromLevel = function(channelParameter, pixelChannel, sourceChannel, mixChannel) {
        util.jF.applyMultiPassBoxBlur(pixelChannel, sourceChannel, mixChannel, 2);
        for (let elementIndex = 0; elementIndex < imageSize; elementIndex++) pixelChannel[elementIndex] = Math.max(0, Math.min(255, 128 + channelParameter[elementIndex] - pixelChannel[elementIndex]));
      };
      var detailLevel = settings.Dtl.v;
      let darkenAmount = settings.Drkn.v;
      const baseBuffer = util.allocatePixelBuffer(imageSize);
      util.convertRgbaBufferToGrayscale(sourceLayer.buffer, baseBuffer);
      const firstCopy = baseBuffer.slice(0);
      updateChannelFromLevel(baseBuffer, firstCopy, sourceState, 1);
      if (detailLevel == 1) {
        detailLevel = 2;
        darkenAmount = Math.round(darkenAmount / 4);
      }
      const secondCopy = baseBuffer.slice(0);
      updateChannelFromLevel(baseBuffer, secondCopy, sourceState, detailLevel);
      for (var pixelIndex = 0; pixelIndex < imageSize; pixelIndex++) baseBuffer[pixelIndex] = Math.max(0, Math.min(255, 255 - (firstCopy[pixelIndex] - secondCopy[pixelIndex]) * darkenAmount));
      effectCatalog.blendGrayscaleLuminanceIntoRgb(baseBuffer, targetLayer.buffer, primaryColor, secondaryColor);
    }
    if (effectId == "Spt" || effectId == "SprS") {
      let displacementState;
      const strengthScale = 1;
      const cellDivisor = 1;
      displacementState = {
        LE: Math.floor(width / cellDivisor),
        Gl: Math.floor(height / cellDivisor)
      };
      displacementState.map = new Float32Array(displacementState.LE * displacementState.Gl * 2);
      const randomSource = new util.v.seededHashRng(flowHalf);
      const noiseTable = new Float32Array(8192);
      const sprayRadius = settings.SprR.v;
      let jitterAmount = sprayRadius < 20 ? 0.018 * sprayRadius : 0.36 + (sprayRadius - 20) * 0.128;
      if (effectId == "SprS") {
        jitterAmount = 0.07 + [0, 0.02, 0.04, 0.06, 0.08, 0.1, 0.12, 0.14, 0.16, 0.18, 0.2, 0.22, 0.24, 0.26, 0.28, 0.3, 0.34, 0.38, 0.5, 0.65, 0.75, 0.85, 1, 1.5, 2.2, 3][sprayRadius];
      }
      for (var pixelIndex = 0; pixelIndex < 8192; pixelIndex++) noiseTable[pixelIndex] = (-1 + 2 * randomSource.get()) * jitterAmount * 70;
      for (var rowIndex = 0; rowIndex < height; rowIndex++)
        for (var columnIndex = 0; columnIndex < width; columnIndex++) {
          var mapOffset = rowIndex * width + columnIndex << 1;
          displacementState.map[mapOffset] = noiseTable[mapOffset % 7919];
          displacementState.map[mapOffset + 1] = noiseTable[(mapOffset + 1) % 7919];
        }
      const smoothedMap = displacementState.map.slice(0);
      const bits = effectId == "Spt" ? settings.Smth.v - 1 : 1;
      if (effectId == "Spt" && bits != 0) {
        effectCatalog.blurDisplacementMapHorizontal(displacementState.map, smoothedMap, width, height, bits);
        effectCatalog.blurDisplacementMapVertical(smoothedMap, displacementState.map, width, height, bits);
      }
      if (effectId == "SprS") {
        const kernelRadius = settings.StrL.v >>> 1;
        const sourceChannelState = kernelRadius == 0 ? 2 : 1;
        effectCatalog.blurDisplacementMapHorizontal(displacementState.map, smoothedMap, width, height, sourceChannelState);
        effectCatalog.blurDisplacementMapVertical(smoothedMap, displacementState.map, width, height, sourceChannelState);
        if (kernelRadius != 0) {
          const verticalSampleDelta = effectCatalog.LV.indexOf(settings.SDir.v.StrD);
          var sampleDelta = [1, 1, 1, 0][verticalSampleDelta];
          var rowBandIndex = [-1, 0, 1, 1][verticalSampleDelta];
          var kernelSize = 2 * kernelRadius + 1;
          const kernelScale = 1 / kernelSize;
          for (var rowIndex = 0; rowIndex < height; rowIndex++)
            for (var columnIndex = 0; columnIndex < width; columnIndex++) {
              var mapOffset = rowIndex * width + columnIndex << 1;
              var cosValue = 0;
              var sinValue = 0;
              for (var pixelIndex = 0; pixelIndex < kernelSize; pixelIndex++) {
                var outputIntensityByte = Math.max(0, Math.min(width - 1, columnIndex - (kernelRadius + pixelIndex) * sampleDelta));
                var rgbaBytePack = Math.max(0, Math.min(height - 1, rowIndex - (kernelRadius + pixelIndex) * rowBandIndex));
                const neighborOffset = rgbaBytePack * width + outputIntensityByte << 1;
                cosValue += displacementState.map[neighborOffset];
                sinValue += displacementState.map[neighborOffset + 1];
              }
              smoothedMap[mapOffset] = cosValue * kernelScale;
              smoothedMap[mapOffset + 1] = sinValue * kernelScale;
            }
          displacementState.map = smoothedMap;
        }
      }
      util.KG.applyDisplacementMap(sourceLayer.buffer, targetLayer.buffer, width, height, null, displacementState.map, displacementState.LE, displacementState.Gl, strengthScale);
    }
    if (effectId == "BsRl" || effectId == "PlsW" || effectId == "Chrm") {
      var placeholder = Date.now();
      var packRgba8888 = util.allocatePixelBuffer(imageSize);
      util.convertRgbaBufferToGrayscale(sourceLayer.buffer, packRgba8888);
      var detailLevel = settings.Dtl.v;
      let smoothLevel = settings.Smth.v;
      if (detailLevel != 15) {
        util.jF.applyMultiPassBoxBlur(packRgba8888, sourceState, Math.round((15 - detailLevel) * 0.5));
      }
      var ratio = 1.4 / width;
      var yStep = 1.4 / height;
      var normalX = new Float32Array(imageSize);
      var packedRgbaBytes = new Float32Array(imageSize);
      var displacementStrength = new Float32Array(targetLayer.buffer.buffer);
      for (var rowIndex = 0; rowIndex < height; rowIndex++)
        for (var columnIndex = 0; columnIndex < width; columnIndex++) {
          var pixelIndex = rowIndex * width + columnIndex;
          var sampleDelta = columnIndex == width - 1 ? packRgba8888[pixelIndex] - packRgba8888[pixelIndex - 1] : packRgba8888[pixelIndex + 1] - packRgba8888[pixelIndex];
          var rowBandIndex = rowIndex == height - 1 ? packRgba8888[pixelIndex] - packRgba8888[pixelIndex - width] : packRgba8888[pixelIndex + width] - packRgba8888[pixelIndex];
          const reliefY = columnIndex * ratio - 0.7;
          const edgeDelta = rowIndex * yStep - 0.7;
          normalX[pixelIndex] = sampleDelta == 0 ? reliefY : sampleDelta * 0.4;
          packedRgbaBytes[pixelIndex] = rowBandIndex == 0 ? edgeDelta : rowBandIndex * 0.4;
        }
      if (effectId == "BsRl") {
        var directionAngle = (2 + effectCatalog.Fk.indexOf(settings.LghD.v.LghD)) * Math.PI * 0.25;
        var cosValue = Math.cos(directionAngle);
        if (Math.abs(cosValue) < 0.1) cosValue = 0;
        cosValue = Math.sign(cosValue);
        var sinValue = Math.sin(directionAngle);
        if (Math.abs(sinValue) < 0.1) sinValue = 0;
        sinValue = Math.sign(sinValue);
        const addr = 1 / (cosValue * cosValue + sinValue * sinValue);
        const reliefAlpha = packRgba8888.slice(0);
        for (var rowIndex = 0; rowIndex < height; rowIndex++)
          for (var columnIndex = 0; columnIndex < width; columnIndex++) {
            var pixelIndex = rowIndex * width + columnIndex;
            const maxValue = Math.max(-1, Math.min(1, cosValue * normalX[pixelIndex]));
            const coordinateValue = Math.max(-1, Math.min(1, sinValue * packedRgbaBytes[pixelIndex]));
            reliefAlpha[pixelIndex] = 128 + 127 * (maxValue + coordinateValue) * addr;
          }
        if (smoothLevel != 1) {
          util.jF.applyMultiPassBoxBlur(reliefAlpha, sourceState, Math.round((smoothLevel - 1) * 0.5));
        }
        effectCatalog.blendGrayscaleLuminanceIntoRgb(reliefAlpha, targetLayer.buffer, primaryColor, secondaryColor);
      } else {
        if (effectId == "Chrm") smoothLevel = 5 + smoothLevel;
        if (smoothLevel > 1) effectCatalog.applyAdaptiveBlur(normalX, packedRgbaBytes, displacementStrength, sourceState, smoothLevel - 1);
        if (effectId == "PlsW") {
          const view = new Uint8Array(normalX.buffer);
          for (var pixelIndex = 0; pixelIndex < imageSize; pixelIndex++) {
            var packRGBA32 = pixelIndex << 2;
            var sampleDelta = normalX[pixelIndex];
            var rowBandIndex = packedRgbaBytes[pixelIndex];
            const normalizationFactor = 1 / (Math.sqrt(1 + sampleDelta * sampleDelta) * Math.sqrt(1 + rowBandIndex * rowBandIndex));
            const normalizationSquared = normalizationFactor * normalizationFactor;
            const rate = normalizationSquared * normalizationSquared;
            var colorEntry = ~~(255 * (rate * rate * normalizationSquared));
            view[packRGBA32 + 0] = colorEntry;
            view[packRGBA32 + 1] = colorEntry;
            view[packRGBA32 + 2] = colorEntry;
            view[packRGBA32 + 3] = colorEntry;
          }
          targetLayer.buffer.set(sourceLayer.buffer);
          util.v.blendLayersWithMode("norm", view, sourceState, targetLayer.buffer, sourceState, sourceState, settings.HghS.v / 20);
        } else if (effectId == "Chrm") {
          var verticalDelta = targetLayer.buffer;
          const halfWidth = width >>> 1;
          const halfHeight = height >>> 1;
          for (var pixelIndex = 0; pixelIndex < imageSize; pixelIndex++) {
            var packRGBA32 = pixelIndex << 2;
            var sampleDelta = normalX[pixelIndex];
            var rowBandIndex = packedRgbaBytes[pixelIndex];
            var colorByteToUint32 = {
              x: 1,
              y: 0,
              iU: sampleDelta
            };
            layerEffectProcessor.normalizeVector3D(colorByteToUint32);
            var packRgbaFromBytes = {
              x: 0,
              y: 1,
              iU: rowBandIndex
            };
            layerEffectProcessor.normalizeVector3D(packRgbaFromBytes);
            var channelIndex = layerEffectProcessor.crossProduct3D(colorByteToUint32, packRgbaFromBytes);
            var packRgba32 = 1 / channelIndex.iU;
            var minValue = ~~Math.max(0, Math.min(width - 1, halfWidth - channelIndex.x * packRgba32 * halfWidth));
            var sourceRowIndex = ~~Math.max(0, Math.min(height - 1, halfHeight - channelIndex.y * packRgba32 * halfHeight));
            var colorEntry = packRgba8888[sourceRowIndex * width + minValue];
            verticalDelta[packRGBA32 + 0] = colorEntry;
            verticalDelta[packRGBA32 + 1] = colorEntry;
            verticalDelta[packRGBA32 + 2] = colorEntry;
          }
        }
      }
    }
    if (effectId == "Gls" || effectId == "OcnR" || effectId == "Txtz") {
      let adjustChannelByLevels = function(component, channel, fm) {
        return ~~(textureMappingScale * (component + channel) + 8192) & 127;
      }, blendAlphaTerm = function(overChannel, topChannel, baseChannel) {
        const overCoverageOpacity = util.v.overF(topChannel, overChannel, 1);
        const blendedOpacityTerm = (1 - baseChannel) * overChannel + baseChannel * (baseChannel * topChannel + (1 - baseChannel) * overCoverageOpacity);
        return blendedOpacityTerm * 255;
      };
      let alphaChannelValue = settings.TxtT;
      var kernelSize = 24;
      let effectStrength = 0;
      let lightVector;
      let reliefStrength;
      if (effectId == "OcnR") alphaChannelValue = {
        t: "enum",
        v: {
          TxtT: "TxFr"
        }
      };
      let packColorARGB = effectCatalog.w0.indexOf(alphaChannelValue.v.TxtT);
      if (packColorARGB == -1) packColorARGB = 0;
      const textureLayers = effectCatalog.scaleAlphaMaskBuffer([alphaChannelValue, textureOption]);
      const horizontalSampleDelta = textureLayers[0];
      var packRgba8888 = textureLayers[1];
      const colorToUint32 = horizontalSampleDelta.width;
      const sourceAlpha = horizontalSampleDelta.height;
      var normalX = new Float32Array(imageSize);
      var packedRgbaBytes = new Float32Array(imageSize);
      var displacementStrength = new Float32Array(targetLayer.buffer.buffer);
      var textureMappingScale = effectId == "OcnR" ? 1 / (1 + (settings.RplS.v - 1) * 0.1) : 100 / settings.Scln.v;
      if (packColorARGB == 3) textureMappingScale *= 32 / 22.2;
      var placeholder = Date.now();
      let displacementScale = textureMappingScale;
      var ratio = 1.4 / width;
      var yStep = 1.4 / height;
      if (effectId == "Txtz") {
        displacementScale *= 1 / 255;
        kernelSize = 256;
      }
      for (var rowIndex = 0; rowIndex < height; rowIndex++) {
        var packRGBA = adjustChannelByLevels(rowIndex, sourceState.y, sourceAlpha);
        var rgbaBytePack = packRGBA + 1 & 127;
        if (sourceAlpha != 128) {
          packRGBA = Math.round(rowIndex * textureMappingScale) % sourceAlpha;
          rgbaBytePack = (Math.round(rowIndex * textureMappingScale) + 1) % sourceAlpha;
        }
        for (var columnIndex = 0; columnIndex < width; columnIndex++) {
          var pixelIndex = rowIndex * width + columnIndex;
          var smoothedDelta = adjustChannelByLevels(columnIndex, sourceState.x, colorToUint32);
          var outputIntensityByte = smoothedDelta + 1 & 127;
          let normalY = 0;
          let index = 0;
          let horizontalDelta = 0;
          if (colorToUint32 != 128) {
            smoothedDelta = Math.round(columnIndex * textureMappingScale) % colorToUint32;
            outputIntensityByte = (Math.round(columnIndex * textureMappingScale) + 1) % colorToUint32;
          }
          if (effectId == "Txtz") {
            normalY = util.w.sampleBilinearWrappedPixel(textureMappingScale * columnIndex, textureMappingScale * rowIndex, packRgba8888, 128, 128);
            index = util.w.sampleBilinearWrappedPixel(textureMappingScale * columnIndex, textureMappingScale * rowIndex + 1, packRgba8888, 128, 128);
            horizontalDelta = util.w.sampleBilinearWrappedPixel(textureMappingScale * columnIndex + 1, textureMappingScale * rowIndex, packRgba8888, 128, 128);
          } else {
            normalY = packRgba8888[packRGBA * colorToUint32 + smoothedDelta];
            index = packRgba8888[rgbaBytePack * colorToUint32 + smoothedDelta];
            horizontalDelta = packRgba8888[packRGBA * colorToUint32 + outputIntensityByte];
          }
          normalX[pixelIndex] = Math.max(-kernelSize, Math.min((horizontalDelta - normalY) * displacementScale, kernelSize));
          packedRgbaBytes[pixelIndex] = Math.max(-kernelSize, Math.min((index - normalY) * displacementScale, kernelSize));
        }
      }
      if (effectId == "Txtz") effectCatalog.convolveDisplacementGradientPair(normalX, packedRgbaBytes, displacementStrength, sourceState, 6);
      else effectCatalog.applyAdaptiveBlur(normalX, packedRgbaBytes, displacementStrength, sourceState, effectId == "Txtz" ? 1 : effectId == "OcnR" ? 3.5 / textureMappingScale : settings.Smth.v);
      if (effectId == "Txtz") effectStrength = settings.InvT.v ? -1 : 1;
      else if (effectId == "Gls") {
        effectStrength = [1, 0.4, 0.5, 0.5, 0.5, 0.5, 0.5, 1][packColorARGB] * (Math.exp(settings.Dstr.v * 0.155) - 1);
        if (settings.InvT.v) effectStrength = -effectStrength;
      } else {
        effectStrength = 0.5 * (Math.exp(settings.RplM.v * 0.155) - 1);
      }
      var verticalDelta = targetLayer.buffer;
      if (effectId == "Txtz") {
        var directionAngle = (2 + effectCatalog.Fk.indexOf(settings.LghD.v.LghD)) * Math.PI * 0.25;
        var cosValue = Math.cos(directionAngle);
        var sinValue = Math.sin(directionAngle);
        lightVector = {
          x: cosValue,
          y: sinValue,
          iU: 0
        };
        layerEffectProcessor.normalizeVector3D(lightVector);
        reliefStrength = settings.Rlf.v;
        reliefStrength = reliefStrength / 4 + Math.max(0, (reliefStrength - 35) * 2);
      }
      for (var rowIndex = 0; rowIndex < height; rowIndex++)
        for (var columnIndex = 0; columnIndex < width; columnIndex++) {
          var pixelIndex = rowIndex * width + columnIndex;
          var packRGBA32 = pixelIndex << 2;
          var sampleDelta = normalX[pixelIndex];
          var rowBandIndex = packedRgbaBytes[pixelIndex];
          var colorByteToUint32 = {
            x: 1,
            y: 0,
            iU: sampleDelta
          };
          layerEffectProcessor.normalizeVector3D(colorByteToUint32);
          var packRgbaFromBytes = {
            x: 0,
            y: 1,
            iU: rowBandIndex
          };
          layerEffectProcessor.normalizeVector3D(packRgbaFromBytes);
          var channelIndex = layerEffectProcessor.crossProduct3D(colorByteToUint32, packRgbaFromBytes);
          if (effectId == "Txtz") {
            let scale = layerEffectProcessor.dotProduct3d(channelIndex, lightVector) * effectStrength;
            var sharpenBaseline = 1;
            var colorEntry = 1;
            if (scale < 0) {
              colorEntry = 0;
              scale = -scale;
            }
            sharpenBaseline = Math.min(1, scale * reliefStrength);
            verticalDelta[packRGBA32 + 0] = ~~blendAlphaTerm(sourceLayer.buffer[packRGBA32] * (1 / 255), colorEntry, sharpenBaseline);
            verticalDelta[packRGBA32 + 1] = ~~blendAlphaTerm(sourceLayer.buffer[packRGBA32 + 1] * (1 / 255), colorEntry, sharpenBaseline);
            verticalDelta[packRGBA32 + 2] = ~~blendAlphaTerm(sourceLayer.buffer[packRGBA32 + 2] * (1 / 255), colorEntry, sharpenBaseline);
          } else {
            var packRgba32 = effectStrength / channelIndex.iU;
            var minValue = ~~Math.max(0, Math.min(width - 1, columnIndex - channelIndex.x * packRgba32));
            var sourceRowIndex = ~~Math.max(0, Math.min(height - 1, rowIndex - channelIndex.y * packRgba32));
            const sourcePixelOffset = sourceRowIndex * width + minValue << 2;
            verticalDelta[packRGBA32 + 0] = sourceLayer.buffer[sourcePixelOffset];
            verticalDelta[packRGBA32 + 1] = sourceLayer.buffer[sourcePixelOffset + 1];
            verticalDelta[packRGBA32 + 2] = sourceLayer.buffer[sourcePixelOffset + 2];
          }
        }
    }
    if (effectId == "PntD") {
      const id = settings.Shrp.v * 0.4;
      const brushType = settings.BrsT.v.BrsT;
      const pixelOffset = {
        BrSm: [0.75],
        BrsL: [0.85],
        BrDR: [0.68],
        BrsW: [0.75],
        BrbW: [0.78],
        BrSp: [0.62]
      }[brushType];
      const roundValue = Math.round(settings.Sz.v * 0.5);
      util.LZ.MD = pixelOffset[0];
      util.LZ.pf(sourceLayer.buffer, targetLayer.buffer, width, height, roundValue, 0, []);
      let sharpenKernel = [-0.7, -1, -0.7, -1, 10, -1, -0.7, -1, -0.7];
      sharpenKernel = util.Iv.normalizeKernel(sharpenKernel);
      const coverageOpacity = targetLayer.buffer.slice(0);
      util.Iv.convolvePixelBuffer(coverageOpacity, targetLayer.buffer, width, height, sharpenKernel);
      for (var pixelIndex = 0; pixelIndex < sourceLayer.buffer.length; pixelIndex++) {
        const bias = targetLayer.buffer[pixelIndex] - coverageOpacity[pixelIndex];
        targetLayer.buffer[pixelIndex] = Math.max(0, Math.min(255, coverageOpacity[pixelIndex] + id * bias));
      }
    }
    if (effectId == "GlwE") {
      const packRgbaBytes = targetLayer.buffer.slice(0);
      util.LZ.MD = 0.5;
      util.LZ.pf(sourceLayer.buffer, packRgbaBytes, width, height, settings.Smth.v >>> 1, 0, []);
      util.Iv.applyInvertedSobelEdgeDetection(packRgbaBytes, targetLayer.buffer, width, height);
      util.copyBufferElements(targetLayer.buffer, packRgbaBytes);
      util.invertTransformOrBuffer(packRgbaBytes);
      util.setRgbaBufferAlpha(packRgbaBytes, 1);
      util.yF.akW(packRgbaBytes, targetLayer.buffer, width, height, (settings.EdgW.v >>> 1) * 2 + 1, true);
      var effectScale = settings.EdgB.v / 10;
      for (var pixelIndex = 0; pixelIndex < packRgbaBytes.length; pixelIndex++) {
        if ((pixelIndex & 3) == 3) continue;
        const gain = targetLayer.buffer[pixelIndex];
        targetLayer.buffer[pixelIndex] = Math.max(0, Math.min(255, gain * effectScale));
      }
    }
    if (effectId == "StnG") {
      util.Ns.applyStainedGlassSeamBh(sourceLayer.buffer, width, height, targetLayer.buffer, settings.ClSz.v, [Math.round(primaryColor.o), Math.round(primaryColor.f), Math.round(primaryColor.c)], settings.BrdT.v, flowHalf);
    }
    if (effectId == "HlfS") {
      const halfSize = settings.HlSz.v;
      const base = halfSize * 2 + 1;
      const contrastAmount = settings.Cntr.v;
      const composeRGBA = effectCatalog.gf.indexOf(settings.ScrT.v.ScrT);
      var imageSize = width * height;
      const unusedValue = imageSize * 4;
      const packARGB32 = util.allocatePixelBuffer(imageSize);
      const buffer = sourceLayer.buffer;
      let heightSignal = 0;
      let count = 0;
      effectCatalog.convertRgbaToGrayscale(buffer, packARGB32);
      util.jF.applySinglePassBoxBlur(packARGB32, sourceState, halfSize);
      const angleScale = Math.PI / base;
      const firstCopyBuffer = new Float64Array(width);
      var cosValue = new Float64Array(width);
      const cosTimesDelta = new Float64Array(2 * width);
      for (var columnIndex = 0; columnIndex < width; columnIndex++) {
        var smoothedDelta = (columnIndex - (width >>> 1)) * angleScale;
        firstCopyBuffer[columnIndex] = smoothedDelta * smoothedDelta;
        cosValue[columnIndex] = Math.cos(smoothedDelta);
        var sampleDelta = columnIndex << 1;
        cosTimesDelta[sampleDelta] = Math.sin(sampleDelta * (1 / 4.5));
        cosTimesDelta[sampleDelta + 1] = Math.sin((sampleDelta + 1) * (1 / 4.5));
      }
      for (var rowIndex = 0; rowIndex < height; rowIndex++) {
        var packRGBA = (rowIndex - (height >>> 1)) * angleScale;
        var sinValue = Math.cos(packRGBA);
        const pixelDelta = packRGBA * packRGBA;
        for (var columnIndex = 0; columnIndex < width; columnIndex++) {
          var colorEntry = sinValue;
          if (composeRGBA == 0) {
            const byte = 0.5 + Math.sqrt(firstCopyBuffer[columnIndex] + pixelDelta) * 4.5;
            colorEntry = cosTimesDelta[~~byte];
          } else if (composeRGBA == 1) {
            colorEntry = cosValue[columnIndex] * sinValue;
          }
          var pixelIndex = rowIndex * width + columnIndex;
          var adjustedLuminance = packARGB32[pixelIndex] * (0.75 + 0.25 * colorEntry);
          var sharpenBaseline = buffer[(pixelIndex << 2) + 3] * (1 / 255);
          const clampedByte = Math.max(0, Math.min(255, ~~adjustedLuminance));
          heightSignal += clampedByte * sharpenBaseline, count += sharpenBaseline;
          packARGB32[pixelIndex] = clampedByte;
        }
      }
      heightSignal /= count;
      const baselineLuminance = 128 + 1.26 * (heightSignal - 128);
      var effectScale = 0.08 + 0.25 * Math.abs((128 - heightSignal) / 128);
      const contrastGain = 1 + effectScale * contrastAmount;
      for (var pixelIndex = 0; pixelIndex < imageSize; pixelIndex++) {
        var adjustedLuminance = baselineLuminance + (packARGB32[pixelIndex] - baselineLuminance) * contrastGain;
        packARGB32[pixelIndex] = Math.max(0, Math.min(255, ~~adjustedLuminance));
      }
      if (contrastAmount > 46) util.round(packARGB32);
      effectCatalog.blendGrayscaleLuminanceIntoRgb(packARGB32, targetLayer.buffer, primaryColor, secondaryColor);
    }
    for (var pixelIndex = 0; pixelIndex < sourceLayer.buffer.length; pixelIndex += 4) targetLayer.buffer[pixelIndex + 3] = sourceLayer.buffer[pixelIndex + 3];
  };
  effectCatalog.blendGrayscaleLuminanceIntoRgb = function(entries, items, blend, ratio) {
    const entryCount = entries.length;
    const bias = blend.o;
    const gain = blend.f;
    const blueBias = blend.c;
    const blueGain = ratio.o;
    const greenGain = ratio.f;
    const greenBias = ratio.c;
    for (let item = 0; item < entryCount; item++) {
      const record = entries[item] * (1 / 255);
      const rate = 1 - record;
      const byteIndex = item << 2;
      items[byteIndex] = ~~(bias * rate + blueGain * record);
      items[byteIndex + 1] = ~~(gain * rate + greenGain * record);
      items[byteIndex + 2] = ~~(blueBias * rate + greenBias * record);
    }
  };
  effectCatalog.scaleAlphaMaskBuffer = function(entries) {
    const alphaKey = entries[0];
    const key = entries[1];
    let textureSlot = effectCatalog.w0.indexOf(alphaKey.v.TxtT);
    let result = null;
    if (textureSlot == -1 && key[0].length == 0) textureSlot = 0;
    else if (textureSlot == -1) {
      const alpha = alphaKey.v.pth;
      const record = key[0];
      let selectedRecord = null;
      for (let item = 0; item < record.length; item++)
        if (record[item].mediaChunkFourCc == alpha) selectedRecord = record[item];
      if (selectedRecord == null) selectedRecord = record[0];
      /** @type {Record<string, any>} */
      selectedRecord.Vc();
      const items = selectedRecord.decodedMipmapPyramid;
      const initialTexture = util.allocatePixelBuffer(items[1].getArea());
      util.convertRgbaBufferToGrayscale(items[0], initialTexture);
      textureSlot = 7;
      util.convertSrgbBufferToLinear(initialTexture);
      result = [items[1], initialTexture];
    } else {
      if (textureSlot == 6) textureSlot = 2;
      const indexSlice = "blocks canvas frosted tinylens brick burlap".split(" ")[textureSlot];
      if (effectCatalog.FH == null) effectCatalog.FH = [];
      if (effectCatalog.FH[textureSlot] == null) {
        var hashTableEntry;
        let textureSource;
        if (textureSlot == 2) {
          textureSource = new layoutRect(0, 0, 128, 128);
          const valValue = filterCatalog.createDefaultConfig("AdNs");
          valValue.Mnch.v = true;
          valValue.Dstr.v.Dstr = "Gsn";
          valValue.Nose.v.val = 50;
          var hashTableEntry = util.allocatePixelBuffer(textureSource.getArea() * 4);
          const slice = hashTableEntry.slice(0);
          util.fillBufferUint32(slice.buffer, 4286611584);
          filterCatalog.applyToBuffer("AdNs", {
            buffer: slice,
            V: textureSource
          }, valValue, 0, 0, {
            buffer: hashTableEntry,
            V: textureSource
          });
        } else {
          const data = encodeOptions.bindb.get("tex/" + indexSlice, true)[0];
          textureSource = data.framePixelBounds;
          hashTableEntry = new Uint8Array(data.data);
        }
        const textureLayout = util.allocatePixelBuffer(textureSource.getArea());
        util.extractInterleavedChannel(hashTableEntry, textureLayout, 0);
        effectCatalog.FH[textureSlot] = [textureSource, textureLayout];
      }
      result = effectCatalog.FH[textureSlot];
    }
    return result;
  };
  effectCatalog.applyAdaptiveBlur = function(primaryTarget, secondaryTarget, alpha, sharedParameter, bias) {
    if (bias <= 1) {
      bias = Math.round(bias);
      effectCatalog.convolveDisplacementGradientPair(primaryTarget, secondaryTarget, alpha, sharedParameter, [1, 16, 4][bias]);
      return;
    }
    const scaledBias = bias * 0.42;
    if (primaryTarget) {
      util.jF.applyMultiPassBoxBlur(primaryTarget, sharedParameter, scaledBias, 3);
    }
    if (secondaryTarget) {
      util.jF.applyMultiPassBoxBlur(secondaryTarget, sharedParameter, scaledBias, 3);
    }
  };
  effectCatalog.convolveDisplacementGradientPair = function(newValue, set, alpha, inputState, seed) {
    const item = util.Iv.normalizeKernel([1, 2, 1, 2, seed, 2, 1, 2, 1]);
    if (newValue) {
      alpha.set(newValue);
      util.Iv.convolveSingleChannelBuffer3x3(newValue, alpha, inputState.width, inputState.height, item);
      newValue.set(alpha);
    }
    if (set) {
      alpha.set(set);
      util.Iv.convolveSingleChannelBuffer3x3(set, alpha, inputState.width, inputState.height, item);
      set.set(alpha);
    }
  };
  effectCatalog.computeFilterExpansionMargin = function(gefs) {
    if (gefs == null) return new pointVector(0, 0);
    let count = 0;
    const records = gefs.GEfs ? gefs.GEfs.v : [{
      v: gefs
    }];
    for (let item = 0; item < records.length; item++) {
      const record = records[item].v;
      let recordContribution = 1e4;
      if (record.GELv && !record.GELv.v) continue;
      const classID = record.GEfk ? record.GEfk.v.GEft : record.classID;
      if (classID == "GlwE" || classID == "Phtc" || classID == "BsRl" || classID == "PlsW" || classID == "Chrm" || classID == "Gls" || classID == "OcnR" || classID == "InkO") recordContribution = 0;
      count = Math.max(count, recordContribution);
    }
    return new pointVector(count, count);
  };
  effectCatalog.buildGaussianKernelWeights = function(sigmaIndex) {
    const entries = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    const sigma = [0, 0.6, 0.7, 0.8, 1, 1.2, 1.4, 1.6, 1.8, 2, 2.2, 2.6, 3, 4, 5][sigmaIndex];
    for (let item = 0; item < 13; item++) {
      const offset = item - 6;
      entries[item] = 1 / (sigma * Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * (offset / sigma) * (offset / sigma));
    }
    return entries;
  };
  effectCatalog.blurDisplacementMapHorizontal = function(bias, entries, alpha, amu11Limit, alphaLimit) {
    const amuValue = effectCatalog.buildGaussianKernelWeights(alphaLimit);
    const count = 6;
    const loopIndex = 13;
    for (let item = 0; item < amu11Limit; item++)
      for (let offset = 0; offset < alpha; offset++) {
        const aShift = item * alpha + offset << 1;
        let accumulatedValue = 0;
        let blend = 0;
        for (let amu = 0; amu < loopIndex; amu++) {
          const ratio = offset + amu - count;
          const clampedIndex = ratio < 0 ? 0 : ratio >= alpha ? alpha - 1 : ratio;
          const addr = (item * alpha + clampedIndex) * 2;
          const record = amuValue[amu];
          accumulatedValue += record * bias[addr];
          blend += record * bias[addr + 1];
        }
        entries[aShift] = accumulatedValue;
        entries[aShift + 1] = blend;
      }
  };
  effectCatalog.blurDisplacementMapVertical = function(entries, items, gain, alpha, inputRatioIndex) {
    const ratio = effectCatalog.buildGaussianKernelWeights(inputRatioIndex);
    const count = 6;
    const entryCount = 13;
    for (let arz = 0; arz < alpha; arz++)
      for (let accumulator = 0; accumulator < gain; accumulator++) {
        const itemOffset = arz * gain + accumulator << 1;
        let outputHigh = 0;
        let index = 0;
        for (let item = 0; item < entryCount; item++) {
          const baseIndex = arz + item - count;
          const bias = baseIndex < 0 ? 0 : baseIndex >= alpha ? alpha - 1 : baseIndex;
          const addr = (bias * gain + accumulator) * 2;
          const record = ratio[item];
          outputHigh += record * entries[addr];
          index += record * entries[addr + 1];
        }
        items[itemOffset] = outputHigh;
        items[itemOffset + 1] = index;
      }
  };
}

// src/filters/chunk-10-util-bitcount-and-regions.js
import { parsedDoc } from "./engine.js";
import { brushPresetFactory } from "./engine.js";
import { ByteBufferWriter } from "./ui.js";
var bitCountTable;
var o;
var regionProcessor;
var dimensionIndex;
function setHoistedLoopVarO(value) {
  o = value;
}
var parseUtil = function parseUtil2() {
};
var curveUtil = function curveUtil2() {
};
var filterEffectBuffer = function filterEffectBuffer2() {
};
var adjustmentBuilder = function adjustmentBuilder2() {
};
var entryCodes = function entryCodes2() {
};
var absoluteColorMethod = function absoluteColorMethod2() {
};
var binaryResourceCodec = function binaryResourceCodec2() {
};
function initChunk10() {
  util2.featureAlignSolver.ransacHomographyFromDescriptorMatches = function(indexMapA, indexMapB, indexArray, distanceSquaredThreshold) {
    const timestamp = Date.now();
    let bestPoint;
    let bestCount = 0;
    let bestTotalDistanceSquared = 0;
    const candidateCount = indexArray.length;
    const arraySize = new Float64Array(2);
    for (let innerIndex = 0; innerIndex < 3e3; innerIndex++) {
      const aPoint = ~~(Math.random() * candidateCount);
      const bPoint = ~~(Math.random() * candidateCount);
      const cPoint = ~~(Math.random() * candidateCount);
      const dPoint = ~~(Math.random() * candidateCount);
      let outerIndex = 0;
      let accumulatedDistanceSquared = 0;
      if (aPoint == bPoint || aPoint == cPoint || aPoint == dPoint || bPoint == cPoint || bPoint == dPoint || cPoint == dPoint) continue;
      const thresholdState = indexArray[aPoint];
      const arrayPoint = indexArray[bPoint];
      const pointA = indexArray[cPoint];
      const pointB = indexArray[dPoint];
      const indexValueA = indexMapA[thresholdState[0]];
      const indexValueB = indexMapB[thresholdState[1]];
      const indexValueC = indexMapA[arrayPoint[0]];
      const indexValueD = indexMapB[arrayPoint[1]];
      const earliestIndexOffset = indexMapA[pointA[0]];
      const elevationValue = indexMapB[pointA[1]];
      const squaredDistance = indexMapA[pointB[0]];
      const elements = indexMapB[pointB[1]];
      const bestScoreFunctionResult = [indexValueA.x, indexValueA.y, indexValueC.x, indexValueC.y, earliestIndexOffset.x, earliestIndexOffset.y, squaredDistance.x, squaredDistance.y];
      const lookupIndex = [indexValueB.x, indexValueB.y, indexValueD.x, indexValueD.y, elevationValue.x, elevationValue.y, elements.x, elements.y];
      const candidatePair = util2.w.computeHomographyFromQuads(bestScoreFunctionResult, lookupIndex);
      if (candidatePair[0] == 0 && candidatePair[1] == 0 && candidatePair[3] == 0 && candidatePair[4] == 0) continue;
      const allowedOffset = candidateCount - bestCount + 2;
      for (let comparisonCount = 0; comparisonCount < candidateCount && comparisonCount - outerIndex < allowedOffset; comparisonCount++) {
        const deltaX = indexMapA[indexArray[comparisonCount][0]];
        const deltaY = indexMapB[indexArray[comparisonCount][1]];
        util2.w.applyHomogeneousPoint2D(deltaY.x, deltaY.y, candidatePair, arraySize);
        const pairIndexA = arraySize[0] - deltaX.x;
        const distanceToReferenceSquared = arraySize[1] - deltaX.y;
        const xVectorLength = pairIndexA * pairIndexA + distanceToReferenceSquared * distanceToReferenceSquared;
        if (xVectorLength < distanceSquaredThreshold) {
          outerIndex++;
          accumulatedDistanceSquared += xVectorLength;
        }
      }
      if (outerIndex > bestCount || outerIndex == bestCount && accumulatedDistanceSquared < bestTotalDistanceSquared) {
        bestPoint = candidatePair;
        bestCount = outerIndex;
        bestTotalDistanceSquared = accumulatedDistanceSquared;
      }
    }
    return bestPoint;
  };
  bitCountTable = new Uint8Array(256);
  for (o = 0; o < 256; o++) {
    let setBitCount = 0;
    let remainingBits = o;
    while (remainingBits != 0) {
      remainingBits = remainingBits & remainingBits - 1;
      setBitCount++;
    }
    bitCountTable[o] = setBitCount;
  }
  util2.featureAlignSolver.sumXorPopcountUntilLimit = function(inputBytes, xorKeyBytes, scoreLimit) {
    let totalScore = 0;
    const byteCount = inputBytes.length;
    for (let byteIndex = 0; byteIndex < byteCount && totalScore < scoreLimit; byteIndex++) totalScore += bitCountTable[inputBytes[byteIndex] ^ xorKeyBytes[byteIndex]];
    return totalScore;
  };
  util2.featureAlignSolver.updateTopTwoDescriptorMatches = function(firstOperand, secondOperand, itemIndex, top, processedFlags) {
    if (processedFlags[itemIndex] == 1) return;
    const distance = util2.featureAlignSolver.sumXorPopcountUntilLimit(firstOperand.Kg, secondOperand.Kg, top[0]);
    if (distance < top[0]) {
      if (distance < top[2]) {
        top[0] = top[2];
        top[1] = top[3];
        top[2] = distance;
        top[3] = itemIndex;
      } else {
        top[0] = distance;
        top[1] = itemIndex;
      }
    }
    processedFlags[itemIndex] = 1;
  };
  util2.featureAlignSolver.buildDescriptorIndex = function(items) {
    const groupZeroIndices = [];
    const groupOneIndices = [];
    const bitBuckets = [
      [],
      []
    ];
    const topK = 4;
    for (var indexBuckets = 0; indexBuckets < items.length; indexBuckets++) (items[indexBuckets].amQ == 0 ? groupZeroIndices : groupOneIndices).push(indexBuckets);
    for (let sortedByCostBuckets = 0; sortedByCostBuckets < 2; sortedByCostBuckets++) {
      var rowIndices = new Array(topK);
      var selectedBitPositions = [];
      const bitGroup = sortedByCostBuckets == 0 ? groupZeroIndices : groupOneIndices;
      const expectedPerBucket = bitGroup.length / 256;
      const bitToIndexBuckets = [];
      for (let bitCost = 0; bitCost < 32; bitCost++) {
        const bitValueBuckets = new Array(256);
        let bitValue = 0;
        for (var totalDeviation = 0; totalDeviation < 256; totalDeviation++) bitValueBuckets[totalDeviation] = [];
        for (var totalDeviation = 0; totalDeviation < bitGroup.length; totalDeviation++) {
          const candidateIndex = bitGroup[totalDeviation];
          bitValueBuckets[items[candidateIndex].Kg[bitCost]].push(candidateIndex);
        }
        for (var totalDeviation = 0; totalDeviation < 256; totalDeviation++) bitValue += Math.abs(bitValueBuckets[totalDeviation].length - expectedPerBucket);
        bitToIndexBuckets.push([bitValue, bitCost, bitValueBuckets]);
      }
      bitToIndexBuckets.sort(function(left, right) {
        return left[0] - right[0];
      });
      var selectedBitPositions = [];
      var rowIndices = [];
      bitBuckets[sortedByCostBuckets] = [selectedBitPositions, rowIndices];
      for (var indexBuckets = 0; indexBuckets < topK; indexBuckets++) {
        selectedBitPositions.push(bitToIndexBuckets[indexBuckets][1]);
        rowIndices.push(bitToIndexBuckets[indexBuckets][2]);
      }
    }
    return bitBuckets;
  };
  util2.featureAlignSolver.match = function(sourceItems, targets, indexMap) {
    const bestMatches = [];
    const distanceByTargetIndex = new Uint16Array(targets.length);
    distanceByTargetIndex.fill(65535);
    const byteStateByTargetIndex = new Uint8Array(targets.length);
    const top = new Uint32Array(4);
    const matches = [];
    for (let candidateDistance = 0; candidateDistance < sourceItems.length; candidateDistance++) {
      const sourceItem = sourceItems[candidateDistance];
      const offsetFromSourceItem = sourceItem.Kg;
      top.fill(1e6);
      byteStateByTargetIndex.fill(0);
      const groupIndex = indexMap[sourceItem.amQ];
      for (let normalizedScoreComponent = 0; normalizedScoreComponent < groupIndex[1].length; normalizedScoreComponent++) {
        const sourceToTargetMap = groupIndex[1][normalizedScoreComponent][offsetFromSourceItem[groupIndex[0][normalizedScoreComponent]]];
        for (let targetScore = 0; targetScore < sourceToTargetMap.length; targetScore++) {
          const targetIndex = sourceToTargetMap[targetScore];
          util2.featureAlignSolver.updateTopTwoDescriptorMatches(sourceItem, targets[targetIndex], targetIndex, top, byteStateByTargetIndex);
        }
      }
      if (top[2] < 50 && top[2] < top[0] * 0.5) {
        const recordDistance = distanceByTargetIndex[top[3]];
        if (recordDistance == 65535) {
          distanceByTargetIndex[top[3]] = bestMatches.length;
          bestMatches.push([candidateDistance, top[3], top[2]]);
        } else if (top[2] < bestMatches[recordDistance][2]) {
          bestMatches[recordDistance] = [candidateDistance, top[3], top[2]];
        }
      }
    }
    bestMatches.sort(function(leftRecord, rightRecord) {
      return leftRecord[2] - rightRecord[2];
    });
    return bestMatches;
  };
  util2.featureAlignSolver.compositeAlignedFramesUnion = function(inputPairs) {
    let normalizationState = new layoutRect2();
    for (var pairIndex = 0; pairIndex < inputPairs.length; pairIndex++) normalizationState = normalizationState.unionWith(inputPairs[pairIndex][1]);
    const derivedLength = util2.allocatePixelBuffer(normalizationState.getArea() * 4);
    for (var pairIndex = 0; pairIndex < inputPairs.length; pairIndex++) util2.v.blendLayersWithMode("norm", inputPairs[pairIndex][0], inputPairs[pairIndex][1], derivedLength, normalizationState, normalizationState, 1);
    return [derivedLength, normalizationState];
  };
  util2.featureAlignSolver.renderKeypointMatchComparison = function(sourcePointsByIndex, targetPointsByIndex, pointLookup, colorLookup, connections, highlightConnectionList, frameOffsetPoints, frameRowOffset) {
    const baseTransform = sourcePointsByIndex[1].clone();
    const baseOffsetY = baseTransform.clone();
    baseTransform.x = baseTransform.y = 0;
    const sourceTransform = targetPointsByIndex[1].clone();
    const sourceOrigin = sourceTransform.clone();
    sourceTransform.x = sourceTransform.y = 0;
    sourceTransform.x = baseTransform.width;
    const canvasSpec = baseTransform.unionWith(sourceTransform);
    const verticalSpan = sourceOrigin.y - baseOffsetY.y;
    const scaledCanvasHeight = util2.allocatePixelBuffer(canvasSpec.getArea() * 4);
    util2.copyRgbaPixelsInRect(sourcePointsByIndex[0], baseTransform, scaledCanvasHeight, canvasSpec);
    util2.copyRgbaPixelsInRect(targetPointsByIndex[0], new layoutRect2(sourceTransform.x, sourceTransform.y + verticalSpan, sourceTransform.width, sourceTransform.height), scaledCanvasHeight, canvasSpec);
    const heightBufferWidth = document.createElement("canvas");
    heightBufferWidth.width = canvasSpec.width;
    heightBufferWidth.height = canvasSpec.height;
    const drawingContext = heightBufferWidth.getContext("2d");
    drawingContext.lineWidth = 0.5;
    drawingContext.putImageData(new ImageData(new Uint8ClampedArray(scaledCanvasHeight.buffer), canvasSpec.width, canvasSpec.height), 0, 0);
    if (highlightConnectionList) {
      const highlightItem = highlightConnectionList[0];
      const pathConfig = util2.Xc.convertWarpGridToControlPoints(highlightItem);
      const verticalBaseIndex = baseTransform.width;
      const overlayCurrentDepth = frameRowOffset.width;
      for (var tempIndex = 0; tempIndex < connections.length; tempIndex++) {
        var connectionPairSource = connections[tempIndex];
        var sourcePointsByIndex = pointLookup[connectionPairSource[0]];
        var targetPointsByIndex = colorLookup[connectionPairSource[1]];
        drawingContext.strokeStyle = "#ff0000";
        drawingContext.beginPath();
        const pixelCursor = util2.lG.a7i(pathConfig, frameOffsetPoints[0], targetPointsByIndex, 0, overlayCurrentDepth);
        const bitDepthColorFactor = util2.lG.a7i(highlightItem, frameOffsetPoints[1], sourcePointsByIndex, 0, overlayCurrentDepth);
        drawingContext.moveTo(-baseOffsetY.x + pixelCursor[0], -baseOffsetY.y + pixelCursor[1]);
        drawingContext.lineTo(-baseOffsetY.x + pixelCursor[2], -baseOffsetY.y + pixelCursor[3]);
        drawingContext.moveTo(verticalBaseIndex - sourceOrigin.x + bitDepthColorFactor[0], -sourceOrigin.y + verticalSpan + bitDepthColorFactor[1]);
        drawingContext.lineTo(verticalBaseIndex - sourceOrigin.x + bitDepthColorFactor[2], -sourceOrigin.y + verticalSpan + bitDepthColorFactor[3]);
        drawingContext.stroke();
      }
    }
    if (connections) {
      const strideOffset = connections.length;
      for (var tempIndex = 0; tempIndex < strideOffset; tempIndex++) {
        var connectionPairSource = connections[tempIndex];
        var sourcePointsByIndex = pointLookup[connectionPairSource[0]];
        var targetPointsByIndex = colorLookup[connectionPairSource[1]];
        drawingContext.strokeStyle = "#ffff00";
      }
    }
    const imageDataBytes = new Uint8Array(drawingContext.getImageData(0, 0, canvasSpec.width, canvasSpec.height).data.buffer);
    if (false) {
      for (let rowToggle = 0; rowToggle < 2; rowToggle++) {
        const selectedPointSet = rowToggle == 0 ? pointLookup : colorLookup;
        const pointSetLength = rowToggle * baseTransform.width;
        for (var tempIndex = 0; tempIndex < selectedPointSet.length; tempIndex++) {
          const pointEntry = selectedPointSet[tempIndex];
          const pixelX = ~~pointEntry.x;
          const pixelY = ~~pointEntry.y;
          const byteIndex = (pixelY * canvasSpec.width + pixelX + pointSetLength) * 4;
          imageDataBytes[byteIndex + 1] = imageDataBytes[byteIndex + 2] = pointEntry.a4X * 60;
          imageDataBytes[byteIndex + 0] = 0;
          imageDataBytes[byteIndex + 3] = 255;
        }
      }
    }
    return [imageDataBytes, canvasSpec];
  };
  util2.hE = {};
  util2.hE.list = [
    [
      [22, 4, 1],
      0
    ],
    [
      [22, 4, 0],
      0
    ],
    ["Dual Axis", 0],
    ["Diagonal", 0],
    [
      [22, 5, 9],
      0
    ],
    [
      [12, 93, 5],
      0
    ],
    [
      [12, 93, 2],
      0
    ],
    ["Parallel", 0],
    [
      [19, 0, 1],
      1
    ],
    ["Mandala", 2]
  ];
  util2.hE.as7 = ["BasicPath", "Radial", "Mandala", "RectangularTile"];
  util2.hE.buildSymmetryPath = function(entryIndex, pointCount) {
    const curveControlOffset = 0.28 * 0.5;
    const entries = [{
      I: ["M", "L"],
      p: [0.5, 0.1, 0.5, 0.9]
    }, {
      I: ["M", "L"],
      p: [0.1, 0.5, 0.9, 0.5]
    }, {
      I: ["M", "L", "M", "L"],
      p: [0.5, 0.1, 0.5, 0.9, 0.1, 0.5, 0.9, 0.5]
    }, {
      I: ["M", "L"],
      p: [0.1, 0.1, 0.9, 0.9]
    }, {
      I: ["M", "C", "C"],
      p: [0.5, 0.1, 0.4, 0.2, 0.4, 0.4, 0.5, 0.5, 0.6, 0.6, 0.6, 0.8, 0.5, 0.9]
    }, {
      I: ["M", "C", "C", "C", "C"],
      p: [0.5, 0.25, 0.5 + curveControlOffset, 0.25, 0.75, 0.5 - curveControlOffset, 0.75, 0.5, 0.75, 0.5 + curveControlOffset, 0.5 + curveControlOffset, 0.75, 0.5, 0.75, 0.5 - curveControlOffset, 0.75, 0.25, 0.5 + curveControlOffset, 0.25, 0.5, 0.25, 0.5 - curveControlOffset, 0.5 - curveControlOffset, 0.25, 0.5, 0.25]
    }, null, {
      I: ["M", "L", "M", "L"],
      p: [0.35, 0.1, 0.35, 0.9, 0.65, 0.1, 0.65, 0.9]
    }];
    const radius = 0.4;
    if (entries[entryIndex]) return entries[entryIndex];
    if (entryIndex == 6) {
      const svgPath = "m418 377c30 0 16-55-28-48-78 12-76 160 54 166 135 6 204-212 34-302-135-71-303 53-296 214 8 177 170 240 236 243";
      let normalizedPath = Typr.U.SVGToPath(svgPath);
      normalizedPath = {
        p: normalizedPath.crds,
        I: normalizedPath.cmds
      };
      util2.R.t(normalizedPath.p, new matrixTransform2(1 / 840, 0, 0, 1 / 840, 0, 0), normalizedPath.p);
      return normalizedPath;
    }
    const push = {
      I: [],
      p: []
    };
    const bias = 2 * Math.PI / pointCount;
    for (let item = 0; item < pointCount; item++) {
      push.I.push("M", "L");
      push.p.push(0.5, 0.5, 0.5 + Math.sin(item * bias) * radius, 0.5 - Math.cos(item * bias) * radius);
    }
    return push;
  };
  util2.hE.buildLineReflectionMatrix = function(firstPoint, secondPoint) {
    const rotationAngle = Math.PI * 0.5 + Math.atan2(firstPoint.y - secondPoint.y, secondPoint.x - firstPoint.x);
    const translate = new matrixTransform2();
    translate.translate(-firstPoint.x, -firstPoint.y);
    translate.rotate(-rotationAngle);
    translate.scale(-1, 1);
    translate.rotate(rotationAngle);
    translate.translate(firstPoint.x, firstPoint.y);
    return translate;
  };
  util2.hE.buildSymmetryTransforms = function(blend, bias, alpha) {
    let push = [new matrixTransform2()];
    if (alpha == null) return push;
    const record = alpha[0];
    const item = alpha[1];
    const pixel = alpha[2];
    if (record == 0) {
      const recordState = util2.l.countPathSubpaths(pixel, true);
      const pixelWidth = util2.l.findSubpathHeaderIndex(pixel, 0, true);
      const pixelChannelCount = pixel[pixelWidth].length;
      if (recordState == 1) {
        if (pixelChannelCount == 2) {
          push.push(util2.hE.buildLineReflectionMatrix(pixel[pixelWidth + 1].P, pixel[pixelWidth + 2].P));
        } else {
          let curveIndex = util2.R.Vw(pixel);
          curveIndex = util2.R.convertPathCommandsToCubicCurves(curveIndex);
          const curvePoint = util2.R.sampleBezierPathSegments(curveIndex);
          const gain = util2.R.findClosestPolylineVertexIndex(curvePoint, blend.x, blend.y);
          const addr = new pointVector2(curvePoint[gain * 2], curvePoint[gain * 2 + 1]);
          const secondaryRecordOffset = blend.x - addr.x;
          const deltaY = blend.y - addr.y;
          const pointA = new pointVector2(addr.x - deltaY, addr.y + secondaryRecordOffset);
          push.push(util2.hE.buildLineReflectionMatrix(addr, pointA));
        }
      }
      if (recordState == 2) {
        const curveDataOffset = util2.l.findSubpathHeaderIndex(pixel, 1, true);
        const bits = pixel[curveDataOffset].length;
        if (pixelChannelCount == 2 && bits == 2) {
          const entryPointA = pixel[pixelWidth + 1].P;
          const entry = pixel[pixelWidth + 2].P;
          const endPoint = pixel[curveDataOffset + 1].P;
          const word = pixel[curveDataOffset + 2].P;
          const flag = util2.R.getLineIntersectionParameter(entryPointA.x, entryPointA.y, entry.x - entryPointA.x, entry.y - entryPointA.y, endPoint.x, endPoint.y, word.x - endPoint.x, word.y - endPoint.y);
          let concat = util2.hE.buildLineReflectionMatrix(entryPointA, entry);
          push.push(concat);
          const rToWordTransform = util2.hE.buildLineReflectionMatrix(endPoint, word);
          push.push(rToWordTransform);
          if (0 < flag && flag < 1) {
            concat = concat.Y();
            concat.concat(rToWordTransform);
            push.push(concat);
          }
        } else alert("two curves");
      }
    }
    if (record == 1 || record == 2) {
      push = [];
      const cell = pixel[3].P;
      const cellZPoint = pixel[4].P;
      for (let itemIndex = 0; itemIndex < item; itemIndex++) {
        var translate = new matrixTransform2();
        translate.translate(-cell.x, -cell.y);
        translate.rotate(itemIndex * Math.PI * 2 / item);
        translate.translate(cell.x, cell.y);
        push.push(translate);
        if (record == 2) {
          translate = translate.Y();
          translate.concat(util2.hE.buildLineReflectionMatrix(cell, cellZPoint));
          push.push(translate);
        }
      }
    }
    if (record == 3) {
      push = [];
      for (let rate = -1; rate < 2; rate++)
        for (let scale = -1; scale < 2; scale++) {
          var translate = new matrixTransform2();
          translate.translate(scale * bias.width, rate * bias.height);
          push.push(translate);
        }
    }
    return push;
  };
  util2.stack = {};
  util2.stack.stack = function(channelCount, outputArray, statisticType) {
    const sourceLength = channelCount.length;
    const sampleCount = outputArray.length;
    if (sourceLength == 1) {
      outputArray.set(channelCount[0]);
      return;
    }
    if (statisticType == "avrg" || statisticType == "stdv" || statisticType == "summ" || statisticType == "vari") {
      const invSourceLength = 1 / sourceLength;
      for (var componentIndex = 0; componentIndex < sampleCount; componentIndex++) {
        let elementIndex = 0;
        for (var accumulator = 0; accumulator < sourceLength; accumulator++) elementIndex += channelCount[accumulator][componentIndex];
        const intermediateValue = ~~(elementIndex * invSourceLength + 0.5);
        if (statisticType == "avrg" || (componentIndex & 3) == 3) outputArray[componentIndex] = intermediateValue;
        else if (statisticType == "summ") outputArray[componentIndex] = 255 * Math.pow(Math.min(255, elementIndex) * (1 / 255), 1 / 2.4);
        else {
          let rangeOrThreshold = 0;
          for (var accumulator = 0; accumulator < sourceLength; accumulator++) {
            const medianHighIndex = channelCount[accumulator][componentIndex] - intermediateValue;
            rangeOrThreshold += medianHighIndex * medianHighIndex;
          }
          const minuendMinusSubtrahend = Math.sqrt(rangeOrThreshold * invSourceLength) * (1 / 255);
          if (statisticType == "stdv") outputArray[componentIndex] = 255 * Math.pow(minuendMinusSubtrahend, 1 / 2.4);
          else outputArray[componentIndex] = 255 * Math.pow(minuendMinusSubtrahend * minuendMinusSubtrahend, 1 / 2.4);
        }
      }
    } else if (statisticType == "maxx") {
      for (var componentIndex = 0; componentIndex < sampleCount; componentIndex++) {
        var maxValue = 0;
        for (var accumulator = 0; accumulator < sourceLength; accumulator++) maxValue = Math.max(maxValue, channelCount[accumulator][componentIndex]);
        outputArray[componentIndex] = maxValue;
      }
    } else if (statisticType == "minn") {
      for (var componentIndex = 0; componentIndex < sampleCount; componentIndex++) {
        var maxValue = 255;
        for (var accumulator = 0; accumulator < sourceLength; accumulator++) maxValue = Math.min(maxValue, channelCount[accumulator][componentIndex]);
        outputArray[componentIndex] = maxValue;
      }
    } else if (statisticType == "medn" || statisticType == "rang") {
      const differenceSelector = function(minuend, subtrahend) {
        return minuend - subtrahend;
      };
      const sortedBuffer = new Array(sourceLength);
      let lowerMedianIndex = 0;
      let medianMiddleIndex = 0;
      if ((sourceLength & 1) == 0) {
        medianMiddleIndex = sourceLength >>> 1;
        lowerMedianIndex = medianMiddleIndex - 1;
      } else {
        lowerMedianIndex = medianMiddleIndex = sourceLength >>> 1;
      }
      for (var componentIndex = 0; componentIndex < sampleCount; componentIndex++) {
        for (var accumulator = 0; accumulator < sourceLength; accumulator++) sortedBuffer[accumulator] = channelCount[accumulator][componentIndex];
        sortedBuffer.sort(differenceSelector);
        if (statisticType == "medn") outputArray[componentIndex] = sortedBuffer[lowerMedianIndex] + sortedBuffer[medianMiddleIndex] >>> 1;
        else outputArray[componentIndex] = (componentIndex & 3) == 3 ? sortedBuffer[sourceLength - 1] : sortedBuffer[sourceLength - 1] - sortedBuffer[0];
      }
    } else console.log(statisticType);
  };
  util2.sb = {};
  util2.sb.mergeSmallConnectedRegions = function(items, bias, gain, inputThreshold) {
    if (inputThreshold == 0) return;
    const startTime = Date.now();
    const fillValueValue = new Uint32Array(bias * gain);
    const edgeMask = new Uint8Array(bias * gain);
    while (true) {
      edgeMask.fill(0);
      fillValueValue.fill(0);
      const edgeList = [];
      let count = 0;
      for (var leftIndex = 0; leftIndex < gain; leftIndex++) {
        for (var rightIndex = 0; rightIndex < bias; rightIndex++) {
          var addr = leftIndex * bias + rightIndex;
          if (edgeMask[addr] == 0) {
            var vertexIdList = edgeList.length;
            var alpha = util2.sb.floodFillRegionWithBoundary(items, bias, gain, rightIndex, leftIndex, edgeMask, fillValueValue, vertexIdList);
            edgeList.push([vertexIdList, rightIndex, leftIndex, alpha[0], alpha[1], items[addr]]);
            if (alpha[0] < inputThreshold) count++;
          }
        }
      }
      if (count == 0) break;
      const edgeCount = edgeList.length;
      const link = new UnionFind(edgeCount);
      const push = [];
      for (var addr = 0; addr < edgeCount; addr++) push.push([]);
      for (var addr = 0; addr < edgeCount; addr++) {
        var alpha = edgeList[addr];
        const record = alpha[4];
        let index = 0;
        let neighborIndex = 0;
        if (alpha[3] >= inputThreshold) continue;
        var vertexIdList = alpha[0];
        for (var xPosition = 0; xPosition < record.length; xPosition += 2) {
          const hIndex = fillValueValue[record[xPosition + 1] * bias + record[xPosition]];
          const item = edgeList[hIndex];
          if (item[3] > neighborIndex) {
            neighborIndex = item[3];
            index = hIndex;
          }
        }
        if (link.find(vertexIdList) != link.find(index)) {
          link.link(vertexIdList, index);
          push[vertexIdList].push(index);
          push[index].push(vertexIdList);
        }
      }
      const fillValue = new Uint32Array(edgeCount);
      fillValue.fill(4294967295);
      const bytes = new Uint32Array(edgeCount);
      for (var addr = 0; addr < edgeCount; addr++) {
        if (fillValue[addr] != 4294967295 || push[addr].length == 0) continue;
        const pixel = [addr];
        const entry = [addr];
        let componentTextIndex = addr;
        let word = edgeList[addr][3];
        while (entry.length != 0) {
          const popValue = entry.pop();
          const blend = push[popValue];
          for (var xPosition = 0; xPosition < blend.length; xPosition++) {
            const cell = blend[xPosition];
            if (pixel.indexOf(cell) == -1) {
              pixel.push(cell);
              entry.push(cell);
              const part = edgeList[cell];
              if (part[3] > word) {
                word = part[3];
                componentTextIndex = cell;
              }
            }
          }
        }
        for (var xPosition = 0; xPosition < pixel.length; xPosition++) {
          fillValue[pixel[xPosition]] = componentTextIndex;
          const slot = edgeList[componentTextIndex];
          bytes[pixel[xPosition]] = items[slot[2] * bias + slot[1]];
        }
      }
      for (var leftIndex = 0; leftIndex < gain; leftIndex++)
        for (var rightIndex = 0; rightIndex < bias; rightIndex++) {
          var addr = leftIndex * bias + rightIndex;
          const text = fillValue[fillValueValue[addr]];
          if (text != 4294967295) items[addr] = bytes[text];
        }
    }
  };
  util2.sb.floodFillRegionWithBoundary = function(entries, alpha, ratio, startIndex, gain, items, map, blend) {
    const push = [startIndex, gain];
    const rowIndex = entries[gain * alpha + startIndex];
    let offset = 0;
    const result = [];
    items[gain * alpha + startIndex] = 1;
    while (push.length != 0) {
      const popValue = push.pop();
      const neighborIndex = push.pop();
      const addr = popValue * alpha + neighborIndex;
      map[addr] = blend;
      offset++;
      if (popValue != ratio - 1)
        if (entries[addr + alpha] == rowIndex) {
          if (items[addr + alpha] == 0) {
            push.push(neighborIndex, popValue + 1);
            items[addr + alpha] = 1;
          }
        } else result.push(neighborIndex, popValue + 1);
      if (popValue != 0)
        if (entries[addr - alpha] == rowIndex) {
          if (items[addr - alpha] == 0) {
            push.push(neighborIndex, popValue - 1);
            items[addr - alpha] = 1;
          }
        } else result.push(neighborIndex, popValue - 1);
      if (neighborIndex != alpha - 1)
        if (entries[addr + 1] == rowIndex) {
          if (items[addr + 1] == 0) {
            push.push(neighborIndex + 1, popValue);
            items[addr + 1] = 1;
          }
        } else result.push(neighborIndex + 1, popValue);
      if (neighborIndex != 0)
        if (entries[addr - 1] == rowIndex) {
          if (items[addr - 1] == 0) {
            push.push(neighborIndex - 1, popValue);
            items[addr - 1] = 1;
          }
        } else result.push(neighborIndex - 1, popValue);
    }
    return [offset, result];
  };
  util2.sb.computeConnectedRegionCenters = function(inputHeights, width, height) {
    const thresholdedDepths = new Uint32Array(width * height);
    for (var maxBorderScore = 0; maxBorderScore < thresholdedDepths.length; maxBorderScore++) thresholdedDepths[maxBorderScore] = inputHeights[maxBorderScore];
    const centerScore = [];
    for (var borderRecord = 0; borderRecord < height; borderRecord++) {
      for (var tileMaxHeight = 0; tileMaxHeight < width; tileMaxHeight++) {
        var maxBorderScore = borderRecord * width + tileMaxHeight;
        var depthsMinusOneKBuffer = thresholdedDepths[maxBorderScore];
        if (depthsMinusOneKBuffer < 1e3) {
          const depthIndex = util2.sb.floodFillConnectedRegion(thresholdedDepths, width, height, tileMaxHeight, borderRecord, 1e3 + centerScore.length);
          centerScore.push([tileMaxHeight, borderRecord, depthsMinusOneKBuffer, depthIndex, 0]);
        }
      }
    }
    for (var maxBorderScore = 0; maxBorderScore < thresholdedDepths.length; maxBorderScore++) thresholdedDepths[maxBorderScore] -= 1e3;
    const heightAtIndex = new Float32Array(width * height);
    heightAtIndex.fill(width + height);
    for (var borderRecord = 0; borderRecord < height; borderRecord++)
      for (var tileMaxHeight = 0; tileMaxHeight < width; tileMaxHeight++) {
        var maxBorderScore = borderRecord * width + tileMaxHeight;
        var depthsMinusOneKBuffer = thresholdedDepths[maxBorderScore];
        if (tileMaxHeight == 0 || borderRecord == 0 || thresholdedDepths[maxBorderScore - 1] != depthsMinusOneKBuffer || thresholdedDepths[maxBorderScore - width] != depthsMinusOneKBuffer) heightAtIndex[maxBorderScore] = 0;
        else {
          var minNeighborDistance = Math.min(heightAtIndex[maxBorderScore], heightAtIndex[maxBorderScore - 1] + 1, heightAtIndex[maxBorderScore - width] + 1);
          if (thresholdedDepths[maxBorderScore - width - 1] == depthsMinusOneKBuffer) minNeighborDistance = Math.min(minNeighborDistance, heightAtIndex[maxBorderScore - width - 1] + 1.414);
          heightAtIndex[maxBorderScore] = minNeighborDistance;
        }
      }
    for (var borderRecord = height - 1; borderRecord >= 0; borderRecord--)
      for (var tileMaxHeight = width - 1; tileMaxHeight >= 0; tileMaxHeight--) {
        var maxBorderScore = borderRecord * width + tileMaxHeight;
        var depthsMinusOneKBuffer = thresholdedDepths[maxBorderScore];
        if (tileMaxHeight == width - 1 || borderRecord == height - 1 || thresholdedDepths[maxBorderScore + 1] != depthsMinusOneKBuffer || thresholdedDepths[maxBorderScore + width] != depthsMinusOneKBuffer) heightAtIndex[maxBorderScore] = 0;
        else {
          var minNeighborDistance = Math.min(heightAtIndex[maxBorderScore], heightAtIndex[maxBorderScore + 1] + 1, heightAtIndex[maxBorderScore + width] + 1);
          if (thresholdedDepths[maxBorderScore + width + 1] == depthsMinusOneKBuffer) minNeighborDistance = Math.min(minNeighborDistance, heightAtIndex[maxBorderScore + width + 1] + 1.414);
          heightAtIndex[maxBorderScore] = minNeighborDistance;
        }
      }
    for (var borderRecord = 0; borderRecord < height; borderRecord++)
      for (var tileMaxHeight = 0; tileMaxHeight < width; tileMaxHeight++) {
        var maxBorderScore = borderRecord * width + tileMaxHeight;
        const bestHit = centerScore[thresholdedDepths[maxBorderScore]];
        if (heightAtIndex[maxBorderScore] > bestHit[4]) {
          bestHit[4] = heightAtIndex[maxBorderScore];
          bestHit[0] = tileMaxHeight;
          bestHit[1] = borderRecord;
        }
      }
    return centerScore;
  };
  util2.sb.floodFillConnectedRegion = function(grid, stride, threshold, offset, startRow, markValue) {
    const workStack = [offset, startRow];
    const targetValue = grid[startRow * stride + offset];
    let visitedCount = 0;
    grid[startRow * stride + offset] = 4294967295;
    while (workStack.length != 0) {
      var startRow = workStack.pop();
      var offset = workStack.pop();
      const index = startRow * stride + offset;
      visitedCount++;
      grid[index] = markValue;
      if (startRow < threshold - 1 && grid[index + stride] == targetValue) {
        workStack.push(offset, startRow + 1);
        grid[index + stride] = 4294967295;
      }
      if (startRow > 0 && grid[index - stride] == targetValue) {
        workStack.push(offset, startRow - 1);
        grid[index - stride] = 4294967295;
      }
      if (offset > 0 && grid[index - 1] == targetValue) {
        workStack.push(offset - 1, startRow);
        grid[index - 1] = 4294967295;
      }
      if (offset < stride - 1 && grid[index + 1] == targetValue) {
        workStack.push(offset + 1, startRow);
        grid[index + 1] = 4294967295;
      }
    }
    return visitedCount;
  };
  util2.sb.quantizeCartoonColors = function(img, width, height, maxColors, threshold) {
    const palette = util2.sb.collectUniformNeighborhoodColors(img.buffer, width, height).documentGridConfig;
    const timestamp = Date.now();
    const indices = [];
    for (var offset = 0; offset < palette.length; offset++) {
      const entry = palette[offset];
      const repeatCount = 1;
      for (let copyIndex = 0; copyIndex < repeatCount; copyIndex++) indices.push(entry.packedCurveNodes);
    }
    const indexBuffer = new Uint32Array(indices);
    const tree = UPNG.quantize.getKDtree(new Uint8Array(indexBuffer.buffer), maxColors);
    const neighborOffsets = [width, 1, -width, -1, width + 1, -width + 1, -width - 1, width - 1, width + width, 2, -width - width, -2, width + width - 1, width + width + 1, width + 2, -width + 2, -width - width + 1, -width - width - 1, -width - 2, width - 2, width + width + 2, -width - width + 2 - width - width - 2, width + width - 2];
    const indexedPixels = new Uint8Array(width * height);
    const pixels = img;
    for (let row = 0; row < height; row++)
      for (let col = 0; col < width; col++) {
        var offset = row * width + col << 2;
        const red = pixels[offset] * (1 / 255);
        const green = pixels[offset + 1] * (1 / 255);
        const blue = pixels[offset + 2] * (1 / 255);
        const alpha = pixels[offset + 3] * (1 / 255);
        let match = util2.sb.findNearestColorWithinThreshold(tree, red, green, blue, alpha, threshold);
        if (match == null) {
          const candidates = [];
          let neighborIndex = 0;
          while (neighborIndex < 20) {
            const neighborOffset = row * width + col + neighborOffsets[neighborIndex] << 2;
            const neighborRed = pixels[neighborOffset] * (1 / 255);
            const neighborGreen = pixels[neighborOffset + 1] * (1 / 255);
            const neighborBlue = pixels[neighborOffset + 2] * (1 / 255);
            const neighborAlpha = pixels[neighborOffset + 3] * (1 / 255);
            const neighborMatch = util2.sb.findNearestColorWithinThreshold(tree, neighborRed, neighborGreen, neighborBlue, neighborAlpha, 5e-3);
            if (neighborMatch != null) {
              if (candidates.indexOf(neighborMatch) == -1) {
                candidates.push(neighborMatch);
                neighborMatch.Og = 1;
              } else neighborMatch.Og++;
            }
            neighborIndex++;
          }
          candidates.sort(function(rightValue, leftValue) {
            return leftValue.Og - rightValue.Og;
          });
          while (candidates.length != 0 && candidates[candidates.length - 1].Og < 3) candidates.pop();
          if (candidates.length == 0) match = util2.sb.findNearestColorWithinThreshold(tree, red, green, blue, alpha, 100);
          else if (candidates.length == 1) match = candidates[0];
          else if (candidates.length == 2) {
            var firstCandidate = candidates[0];
            var secondCandidate = candidates[1];
            var firstColor = firstCandidate.est.q;
            var secondColor = secondCandidate.est.q;
            const edgeDiffRed = secondColor[0] - firstColor[0];
            const edgeDiffGreen = secondColor[1] - firstColor[1];
            const edgeDiffBlue = secondColor[2] - firstColor[2];
            const edgeDiffAlpha = secondColor[3] - firstColor[3];
            const pixelDiffRed = red - firstColor[0];
            const pixelDiffGreen = green - firstColor[1];
            const pixelDiffBlue = blue - firstColor[2];
            const pixelDiffAlpha = alpha - firstColor[3];
            const edgeLengthSq = edgeDiffRed * edgeDiffRed + edgeDiffGreen * edgeDiffGreen + edgeDiffBlue * edgeDiffBlue + edgeDiffAlpha * edgeDiffAlpha;
            const pointLengthSq = pixelDiffRed * pixelDiffRed + pixelDiffGreen * pixelDiffGreen + pixelDiffBlue * pixelDiffBlue + pixelDiffAlpha * pixelDiffAlpha;
            var candidateEdgeCoordinate = (pixelDiffRed * edgeDiffRed + pixelDiffGreen * edgeDiffGreen + pixelDiffBlue * edgeDiffBlue + pixelDiffAlpha * edgeDiffAlpha) / edgeLengthSq;
            const distanceSq = pointLengthSq - candidateEdgeCoordinate * candidateEdgeCoordinate * edgeLengthSq;
            if (distanceSq < 0.5) match = candidateEdgeCoordinate < 0.5 ? firstCandidate : secondCandidate;
            else {
              match = util2.sb.findNearestColorWithinThreshold(tree, red, green, blue, alpha, 100);
            }
          } else {
            var firstCandidate = candidates[0];
            var secondCandidate = candidates[1];
            const thirdCandidate = candidates[2];
            var firstColor = firstCandidate.est.q;
            var secondColor = secondCandidate.est.q;
            const thirdColor = thirdCandidate.est.q;
            const edgeARed = firstColor[0] - thirdColor[0];
            const firstEdgeComponentOneDelta = firstColor[1] - thirdColor[1];
            const edgeAGreen = firstColor[2] - thirdColor[2];
            const edgeABlue = firstColor[3] - thirdColor[3];
            const edgeBRed = secondColor[0] - thirdColor[0];
            const edgeBGreen = secondColor[1] - thirdColor[1];
            const edgeBBlueDelta = secondColor[2] - thirdColor[2];
            const edgeBAlpha = secondColor[3] - thirdColor[3];
            const pixelOffsetRed = thirdColor[0] - red;
            const pixelOffsetGreen = thirdColor[1] - green;
            const pixelOffsetBlue = thirdColor[2] - blue;
            const pixelOffsetAlpha = thirdColor[3] - alpha;
            const edgeALengthSq = edgeARed * edgeARed + firstEdgeComponentOneDelta * firstEdgeComponentOneDelta + edgeAGreen * edgeAGreen + edgeABlue * edgeABlue;
            const dotAB = edgeARed * edgeBRed + firstEdgeComponentOneDelta * edgeBGreen + edgeAGreen * edgeBBlueDelta + edgeABlue * edgeBAlpha;
            const pixelOffsetEdgeADotProduct = pixelOffsetRed * edgeARed + pixelOffsetGreen * firstEdgeComponentOneDelta + pixelOffsetBlue * edgeAGreen + pixelOffsetAlpha * edgeABlue;
            const edgeVectorDotProduct = edgeARed * edgeBRed + firstEdgeComponentOneDelta * edgeBGreen + edgeAGreen * edgeBBlueDelta + edgeABlue * edgeBAlpha;
            const edgeBLengthSq = edgeBRed * edgeBRed + edgeBGreen * edgeBGreen + edgeBBlueDelta * edgeBBlueDelta + edgeBAlpha * edgeBAlpha;
            const pixelOffsetEdgeBDotProduct = pixelOffsetRed * edgeBRed + pixelOffsetGreen * edgeBGreen + pixelOffsetBlue * edgeBBlueDelta + pixelOffsetAlpha * edgeBAlpha;
            const inverseEdgeSolveDenominator = 1 / (dotAB * edgeVectorDotProduct - edgeALengthSq * edgeBLengthSq);
            var candidateEdgeCoordinate = (edgeBLengthSq * pixelOffsetEdgeADotProduct - pixelOffsetEdgeBDotProduct * dotAB) * inverseEdgeSolveDenominator;
            const secondCandidateWeight = (pixelOffsetEdgeBDotProduct * edgeALengthSq - pixelOffsetEdgeADotProduct * edgeVectorDotProduct) * inverseEdgeSolveDenominator;
            const thirdCandidateWeight = 1 - candidateEdgeCoordinate - secondCandidateWeight;
            const dominantCandidateWeight = Math.max(candidateEdgeCoordinate, secondCandidateWeight, thirdCandidateWeight);
            if (dominantCandidateWeight == candidateEdgeCoordinate) match = firstCandidate;
            else if (dominantCandidateWeight == secondCandidateWeight) match = secondCandidate;
            else match = thirdCandidate;
          }
        }
        indexedPixels[offset >> 2] = match.ind;
      }
    return {
      cQ: indexedPixels,
      documentGridConfig: tree[1]
    };
  };
  util2.sb.collectUniformNeighborhoodColors = function(boardSize, stepSizeX, stepSizeY) {
    const entries = [];
    const valueToIndex = {};
    const maxRow = stepSizeX - 1;
    const maxCol = stepSizeY - 1;
    let matchCount = 0;
    const offsetsBuffer = new Uint32Array(boardSize);
    const neighborOffsets = [-stepSizeX - 1, -stepSizeX, -stepSizeX + 1, -1, 1, stepSizeX - 1, stepSizeX, stepSizeX + 1, stepSizeX + stepSizeX, 2, -stepSizeX - stepSizeX, -2, stepSizeX + stepSizeX - 1, stepSizeX + stepSizeX + 1, stepSizeX + 2, -stepSizeX + 2, -stepSizeX - stepSizeX + 1, -stepSizeX - stepSizeX - 1, -stepSizeX - 2, stepSizeX - 2, stepSizeX + stepSizeX + 2, -stepSizeX - stepSizeX + 2 - stepSizeX - stepSizeX - 2, stepSizeX + stepSizeX - 2];
    for (let col = 1; col < maxCol; col++)
      for (let row = 1; row < maxRow; row++) {
        const cellIndex = col * stepSizeX + row;
        const cellValue = offsetsBuffer[cellIndex];
        let isMatch = true;
        for (let shiftedIndex = 0; shiftedIndex < 8; shiftedIndex++) isMatch = isMatch && offsetsBuffer[cellIndex + neighborOffsets[shiftedIndex]] == cellValue;
        if (isMatch) {
          matchCount++;
          const entryIndex = valueToIndex[cellValue];
          if (entryIndex == null) {
            valueToIndex[cellValue] = entries.length;
            entries.push({
              packedCurveNodes: cellValue,
              _u: 1
            });
          } else entries[entryIndex]._u++;
        }
      }
    return {
      documentGridConfig: entries,
      apC: matchCount
    };
  };
  util2.sb.findNearestColorWithinThreshold = function(pixelData, width, height, paletteDepth, quantizeLevels, minErrorThreshold) {
    const quantizedPalette = UPNG.quantize.getNearest(pixelData[0], width, height, paletteDepth, quantizeLevels);
    return util2.sb.computeSquaredRgbaDistanceFromCenter(quantizedPalette, width, height, paletteDepth, quantizeLevels) < minErrorThreshold ? quantizedPalette : null;
  };
  util2.sb.computeSquaredRgbaDistanceFromCenter = function(x, y, z, w, u) {
    const center = x.est.q;
    const firstCoordinateDelta = y - center[0];
    const secondCoordinateDelta = z - center[1];
    const thirdCoordinateDelta = w - center[2];
    const deltaU = u - center[3];
    return firstCoordinateDelta * firstCoordinateDelta + secondCoordinateDelta * secondCoordinateDelta + thirdCoordinateDelta * thirdCoordinateDelta + deltaU * deltaU;
  };
  (function() {
    util2.sb.labelConnectedSuperpixelComponents = function(alpha, bias, gain, blend, threshold) {
      const nodeCount = alpha.oT;
      const rowCount = bias * gain;
      const sourceBits = alpha.ZK;
      const entries = alpha.cQ;
      const bits = ratioToFlagArray(blend, entries, nodeCount, rowCount);
      const findValue = new UnionFind(nodeCount);
      let componentId = 0;
      for (let outerIndex = 1; outerIndex < gain; outerIndex++)
        for (let count = 1; count < bias; count++) {
          var addr = outerIndex * bias + count;
          const neighborIndex = entries[addr];
          let rate = 0;
          if ((rate = entries[addr - 1]) != neighborIndex && bits[rate] == bits[neighborIndex] && similarityDistance(sourceBits, 0, neighborIndex * 6, rate * 6) < threshold) findValue.link(neighborIndex, rate);
          if ((rate = entries[addr - bias]) != neighborIndex && bits[rate] == bits[neighborIndex] && similarityDistance(sourceBits, 0, neighborIndex * 6, rate * 6) < threshold) findValue.link(neighborIndex, rate);
        }
      const fill = new Uint16Array(nodeCount);
      fill.fill(65535);
      const nodeComponentIndex = new Uint16Array(nodeCount);
      for (var addr = 0; addr < nodeCount; addr++) {
        const findValueValue = findValue.find(addr);
        if (fill[findValueValue] == 65535) fill[findValueValue] = componentId++;
        nodeComponentIndex[addr] = fill[findValueValue];
      }
      const outputArray = new Uint16Array(rowCount);
      for (var addr = 0; addr < rowCount; addr++) outputArray[addr] = nodeComponentIndex[entries[addr]];
      return {
        cQ: outputArray,
        oT: componentId
      };
    };
    util2.sb.findConflictingSuperpixelComponent = function(alpha, pixelFlags, entries) {
      const pixelIndex = util2.allocatePixelBuffer(pixelFlags);
      const alphaLength = alpha.length;
      for (let item = 0; item < alphaLength; item++) {
        const record = entries[item];
        if (record == 0 || record == 255) {
          const pixel = alpha[item];
          const recordBitMask = 2 - (record >>> 7);
          const entry = pixelIndex[pixel] = pixelIndex[pixel] | recordBitMask;
          if (entry == 3) return pixel;
        }
      }
      return -1;
    };
    function similarityDistance(sourceArray, weight, indexA, indexB) {
      const deltaX = 1 / sourceArray[indexA + 5];
      const deltaY = 1 / sourceArray[indexB + 5];
      const scaledDeltaA = sourceArray[indexA] * deltaX - sourceArray[indexB] * deltaY;
      const scaledDeltaB = sourceArray[indexA + 1] * deltaX - sourceArray[indexB + 1] * deltaY;
      const scaledDeltaC = sourceArray[indexA + 2] * deltaX - sourceArray[indexB + 2] * deltaY;
      const scaledDeltaD = sourceArray[indexA + 3] * deltaX - sourceArray[indexB + 3] * deltaY;
      const scaledDeltaE = sourceArray[indexA + 4] * deltaX - sourceArray[indexB + 4] * deltaY;
      const distanceAB = Math.sqrt(scaledDeltaA * scaledDeltaA + scaledDeltaB * scaledDeltaB + scaledDeltaC * scaledDeltaC);
      const distanceCD = Math.sqrt(scaledDeltaD * scaledDeltaD + scaledDeltaE * scaledDeltaE);
      return ~~(distanceAB + weight * distanceCD + 0.5);
    }
    function flag(flags, targetFlag) {
      let index = 0;
      const flagsLength = flags.length;
      while (index != flagsLength && flags[index] != targetFlag) index += 2;
      return index == flagsLength ? -1 : index;
    }
    function swapOrRemovePair(items, index) {
      if (index == items.length - 2) {
        items.pop();
        items.pop();
      } else {
        items[index + 1] = items.pop();
        items[index] = items.pop();
      }
    }
    util2.sb.buildSuperpixelHistogramAndNeighborSimilarities = function(entries, bias, alpha, blend, gain) {
      const bytes = new Uint32Array(gain * 4400);
      const push = [];
      for (var item = 0; item < gain; item++) push.push([]);
      for (let aep = 0; aep < alpha; aep++)
        for (let aepValue = 0; aepValue < bias; aepValue++) {
          var item = aep * bias + aepValue;
          const bitShiftedItem = item << 2;
          const record = blend[item];
          let neighborRecord = 0;
          const pixel = entries[bitShiftedItem] >>> 4;
          const rowValue = entries[bitShiftedItem + 1] >>> 4;
          var entry = entries[bitShiftedItem + 2] >>> 4;
          bytes[record * 4400 + (pixel << 8 | rowValue << 4 | entry)]++;
          bytes[record * 4400 + 4096]++;
          bytes[record * 4400 + 4100 + (pixel << 4 | rowValue)]++;
          bytes[record * 4400 + 4360 + pixel]++;
          if (aepValue != 0 && (neighborRecord = blend[item - 1]) != record && flag(push[record], neighborRecord) == -1) {
            push[record].push(neighborRecord, 0);
            push[neighborRecord].push(record, 0);
          }
          if (aep != 0 && (neighborRecord = blend[item - bias]) != record && flag(push[record], neighborRecord) == -1) {
            push[record].push(neighborRecord, 0);
            push[neighborRecord].push(record, 0);
          }
        }
      for (var item = 0; item < gain; item++) {
        var entry = push[item];
        for (let xPosition = 0; xPosition < entry.length; xPosition += 2) entry[xPosition + 1] = embeddingSimilarityScore(bytes, item, entry[xPosition]);
      }
      return [bytes, push];
    };
    function ratioToFlagArray(sourceBuffer, indexMap, initialArray, length) {
      const outputArray = util2.allocatePixelBuffer(initialArray);
      for (let mappedValue = 0; mappedValue < length; mappedValue++) {
        const byteValue = sourceBuffer[mappedValue];
        if (byteValue == 0 || byteValue == 255) outputArray[indexMap[mappedValue]] = 2 - (byteValue >>> 7);
      }
      return outputArray;
    }
    util2.sb.mergeSuperpixelForegroundMask = function(entries, bias, gain, blend, ratio, items, map) {
      const maxEntriesStride = bias * gain;
      const record = map[0];
      const item = map[1];
      const find = new UnionFind(blend);
      const indexFlags = ratioToFlagArray(ratio, entries, blend, maxEntriesStride);
      let count = -1;
      let changed = true;
      let index = 0;
      for (var itemIndex = 0; itemIndex < blend; itemIndex++)
        if (indexFlags[itemIndex] == 1) {
          if (count == -1) count = itemIndex;
          else find.link(itemIndex, count);
        }
      if (count == -1) {
        for (var itemIndex = 0; itemIndex < maxEntriesStride; itemIndex++) items[itemIndex] = ratio[itemIndex] == 255 ? 255 : 0;
        return;
      }
      while (changed) {
        while (changed) {
          changed = false;
          for (var itemIndex = 0; itemIndex < blend; itemIndex++) {
            if (indexFlags[itemIndex] == 0) {
              var pixel = maximumPartnerEntry(item[itemIndex]);
              if (indexFlags[pixel] == 1) {
                indexFlags[itemIndex] = indexFlags[pixel];
                changed = true;
                find.link(itemIndex, pixel);
              }
            }
          }
        }
        changed = true;
        index = 0;
        while (changed) {
          changed = false;
          for (var itemIndex = 0; itemIndex < blend; itemIndex++) {
            if (indexFlags[itemIndex] == 0) {
              var pixel = maximumPartnerEntry(item[itemIndex]);
              if (indexFlags[pixel] == 0) {
                const destOffset = itemIndex * 4400;
                const sourceOffset = pixel * 4400;
                for (let xPosition = 0; xPosition < 4400; xPosition += 2) {
                  record[destOffset + xPosition] += record[sourceOffset + xPosition];
                  record[destOffset + xPosition + 1] += record[sourceOffset + xPosition + 1];
                }
                updateComponentConnections(item, record, itemIndex, pixel);
                index++;
                indexFlags[pixel] = 3;
                changed = true;
                find.link(itemIndex, pixel);
              }
            }
          }
        }
        changed = index != 0;
      }
      const representative = find.find(count);
      for (var itemIndex = 0; itemIndex < blend; itemIndex++) indexFlags[itemIndex] = find.find(itemIndex) == representative ? 255 : 0;
      for (var itemIndex = 0; itemIndex < maxEntriesStride; itemIndex++) {
        items[itemIndex] = indexFlags[entries[itemIndex]];
      }
      for (var itemIndex = 0; itemIndex < maxEntriesStride; itemIndex++) {
        var pixel = ratio[itemIndex];
        if (pixel == 0 || pixel == 255) items[itemIndex] = pixel;
      }
    };
    function maximumPartnerEntry(entries) {
      let selectedIndex = 0;
      let maximumValue = 0;
      const entryCount = entries.length;
      for (let indexValue = 0; indexValue < entryCount; indexValue += 2) {
        const candidateValue = entries[indexValue + 1];
        if (candidateValue > maximumValue) {
          maximumValue = candidateValue;
          selectedIndex = indexValue;
        }
      }
      return entries[selectedIndex];
    }
    function updateComponentConnections(source, state, startIndex, entryIndex) {
      const groupArray = source[startIndex];
      const linkedArray = source[entryIndex];
      swapOrRemovePair(groupArray, flag(groupArray, entryIndex));
      swapOrRemovePair(linkedArray, flag(linkedArray, startIndex));
      for (var entryId = 0; entryId < linkedArray.length; entryId += 2) {
        var currentId = linkedArray[entryId];
        var currentEntry = source[currentId];
        swapOrRemovePair(currentEntry, flag(currentEntry, entryIndex));
        if (flag(currentEntry, startIndex) == -1) {
          currentEntry.push(startIndex, 0);
          groupArray.push(currentId, 0);
        }
      }
      for (var entryId = 0; entryId < groupArray.length; entryId += 2) {
        var currentId = groupArray[entryId];
        var currentEntry = source[currentId];
        const computedValue = embeddingSimilarityScore(state, startIndex, currentId);
        groupArray[entryId + 1] = computedValue;
        currentEntry[flag(currentEntry, startIndex) + 1] = computedValue;
      }
    }
    function embeddingSimilarityScore(embeddingArray, rowIndexA, rowIndexB) {
      let componentIndexA = 0;
      const blockStride = 4096;
      const baseOffsetA = rowIndexA * 4400;
      const baseOffsetB = rowIndexB * 4400;
      for (let nIndex = 0; nIndex < 16; nIndex++) {
        if (embeddingArray[baseOffsetA + 4360 + nIndex] == 0 || embeddingArray[baseOffsetB + 4360 + nIndex] == 0) continue;
        for (let eIndex = 0; eIndex < 16; eIndex++) {
          const matrixIndexBase = nIndex << 4 | eIndex;
          if (embeddingArray[baseOffsetA + 4100 + matrixIndexBase] == 0 || embeddingArray[baseOffsetB + 4100 + matrixIndexBase] == 0) continue;
          const rowColumnBase = baseOffsetA + (matrixIndexBase << 4);
          const componentOffset = baseOffsetB + (matrixIndexBase << 4);
          for (let sumIndexB = 0; sumIndexB < 16; sumIndexB++) componentIndexA += Math.sqrt(embeddingArray[rowColumnBase + sumIndexB] * embeddingArray[componentOffset + sumIndexB]);
        }
      }
      const normalizationResult = componentIndexA / Math.sqrt(embeddingArray[baseOffsetA + blockStride] * embeddingArray[baseOffsetB + blockStride]);
      return ~~(999.99999 * normalizationResult);
    }
  })();
  util2.sb.v0 = (function() {
    var entries;
    var yPosition;
    var bias;
    var count = 0;
    var index = 0;
    function candidateCoordinatePairs(gridWidth, gridHeight, cellSize) {
      const coordinates = [];
      const rowStride = cellSize;
      const rowStrideValue = cellSize;
      const quarterCellSize = cellSize >>> 2;
      for (let bestRow = 0; bestRow < gridHeight; bestRow++)
        for (let bestCol = 0; bestCol < gridWidth; bestCol++) {
          let bestAlphaRow = ~~((bestCol + 0.5) * rowStride);
          let bestAlphaCol = ~~((bestRow + 0.5) * rowStrideValue);
          let alphaThreshold = 1e9;
          const startRow = Math.max(0, bestAlphaRow - quarterCellSize);
          const endRowExclusive = Math.min(yPosition, bestAlphaRow + quarterCellSize + 1);
          const startCol = Math.max(0, bestAlphaCol - quarterCellSize);
          const endColExclusive = Math.min(bias, bestAlphaCol + quarterCellSize + 1);
          for (let scanCol = startCol; scanCol < endColExclusive; scanCol++)
            for (let scanRow = startRow; scanRow < endRowExclusive; scanRow++) {
              const minAlphaAtCandidate = alpha(scanRow, scanCol);
              if (minAlphaAtCandidate < alphaThreshold) {
                bestAlphaRow = scanRow;
                bestAlphaCol = scanCol;
                alphaThreshold = minAlphaAtCandidate;
              }
            }
          coordinates.push(bestAlphaRow, bestAlphaCol);
        }
      return coordinates;
    }
    function alpha(xPosition, yCoordinate) {
      const pixelOffset = (yCoordinate * yPosition + xPosition) * 4;
      const rowStride = yPosition * 4;
      const horizontalBlendValue = blend(pixelOffset - 4, pixelOffset) + blend(pixelOffset, pixelOffset + 4);
      const verticalBlendValue = blend(pixelOffset - rowStride, pixelOffset) + blend(pixelOffset, pixelOffset + rowStride);
      return horizontalBlendValue + verticalBlendValue;
    }
    function blend(firstEntryIndex, secondEntryIndex) {
      const firstComponentDifference = entries[firstEntryIndex] - entries[secondEntryIndex];
      const secondComponentDifference = entries[firstEntryIndex + 1] - entries[secondEntryIndex + 1];
      const thirdComponentDifference = entries[firstEntryIndex + 2] - entries[secondEntryIndex + 2];
      return firstComponentDifference * firstComponentDifference + secondComponentDifference * secondComponentDifference + thirdComponentDifference * thirdComponentDifference;
    }
    function bucketPushPair(buckets, firstItem, secondItem, bucketIndex) {
      index++;
      if (bucketIndex < count) count = bucketIndex;
      buckets[bucketIndex].push(firstItem, secondItem);
    }
    function skipEmptyBucket(sourceArray) {
      index--;
      while (sourceArray[count].length == 0) count++;
    }
    function vectorDistanceBlend(blendFactor, entryOffsetIndex, rowBaseIndex, matrixBase, matrixOffsetIndex) {
      const entryIndex = (rowBaseIndex * yPosition + entryOffsetIndex) * 4;
      const invW = matrixBase[matrixOffsetIndex + 5];
      const normalizationFactor = 1 / invW;
      const deltaY = entries[entryIndex] * invW - matrixBase[matrixOffsetIndex];
      const deltaZ = entries[entryIndex + 1] * invW - matrixBase[matrixOffsetIndex + 1];
      const deltaW = entries[entryIndex + 2] * invW - matrixBase[matrixOffsetIndex + 2];
      const xDelta = entryOffsetIndex * invW - matrixBase[matrixOffsetIndex + 3];
      const yDelta = rowBaseIndex * invW - matrixBase[matrixOffsetIndex + 4];
      const vectorStart = Math.sqrt(deltaY * deltaY + deltaZ * deltaZ + deltaW * deltaW);
      const vectorEnd = Math.sqrt(xDelta * xDelta + yDelta * yDelta);
      return ~~((vectorStart + blendFactor * vectorEnd) * normalizationFactor + 0.5);
    }
    function result(imageEntries, imageYPosition, imageBias, scale, range) {
      entries = imageEntries;
      yPosition = imageYPosition;
      bias = imageBias;
      count = 0;
      index = 0;
      const rowCount = yPosition * bias;
      let interval = Math.round(Math.min(yPosition, bias) / (scale ? scale : 30));
      if (interval == 0) interval = 1;
      const blockSize = (range ? range : 30) / interval;
      const rowIndexCount = Math.floor(yPosition / interval);
      const columnCount = Math.floor(bias / interval);
      const sourceArrayIndex = new Uint16Array(rowCount);
      for (var outputBufferIndex = 0; outputBufferIndex < rowCount; outputBufferIndex++) sourceArrayIndex[outputBufferIndex] = 65535;
      const lookupTable = candidateCoordinatePairs(rowIndexCount, columnCount, interval);
      const tableLength = lookupTable.length >>> 1;
      if (tableLength > 65535) throw tableLength;
      var resultBuffer = new Uint32Array(tableLength * 6);
      const columnSlices = [];
      for (var outputBufferIndex = 0; outputBufferIndex < 1e3 + bias; outputBufferIndex++) columnSlices.push([]);
      const minValue = 1e3 * 700 / (yPosition * bias);
      let stride = Math.floor(columnCount * minValue);
      stride = Math.min(columnCount, Math.max(4, stride));
      stride = columnCount;
      var resultBuffer = new Uint32Array(tableLength * 6);
      for (let endIndex = 0; endIndex < columnCount; endIndex += stride) {
        const sliceEnd = Math.min(endIndex + stride, columnCount);
        for (let startColumn = endIndex; startColumn < sliceEnd; startColumn++)
          for (let startRow = 0; startRow < rowIndexCount; startRow++) {
            var outputBufferIndex = startColumn * rowIndexCount + startRow;
            bucketPushPair(columnSlices, lookupTable[outputBufferIndex * 2 + 1] << 16 | lookupTable[outputBufferIndex * 2], outputBufferIndex, 0);
          }
        let rowOffset = Math.min(bias, sliceEnd * interval);
        if (endIndex + stride >= columnCount) rowOffset = bias;
        floodFillAtlas(resultBuffer, columnSlices, sourceArrayIndex, blockSize, rowOffset);
      }
      entries = null;
      return {
        cQ: sourceArrayIndex,
        oT: tableLength,
        ZK: resultBuffer,
        aK7: blockSize
      };
    }
    function floodFillAtlas(world, state, entriesByIndex, context, maxY) {
      while (index != 0) {
        skipEmptyBucket(state);
        const removedIndex = state[count].pop();
        const packedCoord = state[count].pop();
        const xCoord = packedCoord >>> 16;
        const yCoord = packedCoord & 65535;
        const entryOffset = xCoord * yPosition + yCoord;
        if (entriesByIndex[entryOffset] == null) throw "e";
        if (entriesByIndex[entryOffset] == 65535) {
          const entriesBase = removedIndex * 6;
          const arrayOffset = entryOffset << 2;
          entriesByIndex[entryOffset] = removedIndex;
          world[entriesBase] += entries[arrayOffset];
          world[entriesBase + 1] += entries[arrayOffset + 1];
          world[entriesBase + 2] += entries[arrayOffset + 2];
          world[entriesBase + 3] += yCoord;
          world[entriesBase + 4] += xCoord;
          world[entriesBase + 5]++;
          if (xCoord != maxY - 1 && entriesByIndex[entryOffset + yPosition] == 65535) bucketPushPair(state, xCoord + 1 << 16 | yCoord, removedIndex, vectorDistanceBlend(context, yCoord, xCoord + 1, world, entriesBase));
          if (xCoord != 0 && entriesByIndex[entryOffset - yPosition] == 65535) bucketPushPair(state, xCoord - 1 << 16 | yCoord, removedIndex, vectorDistanceBlend(context, yCoord, xCoord - 1, world, entriesBase));
          if (yCoord != 0 && entriesByIndex[entryOffset - 1] == 65535) bucketPushPair(state, xCoord << 16 | yCoord - 1, removedIndex, vectorDistanceBlend(context, yCoord - 1, xCoord, world, entriesBase));
          if (yCoord != yPosition - 1 && entriesByIndex[entryOffset + 1] == 65535) bucketPushPair(state, xCoord << 16 | yCoord + 1, removedIndex, vectorDistanceBlend(context, yCoord + 1, xCoord, world, entriesBase));
        }
      }
    }
    result.simplifyPolylinePoints = function(imageEntries, imageYPosition, imageBias, atlas, regionCoords, targetPairs) {
      entries = imageEntries;
      yPosition = imageYPosition;
      bias = imageBias;
      const matrixStride = atlas.oT = atlas.oT + 1;
      const rowMap = atlas.cQ;
      const sourceRowMap = atlas.ZK;
      const nextAtlasBuffer = atlas.ZK = new Uint32Array(matrixStride * 6);
      nextAtlasBuffer.set(sourceRowMap, 0);
      const pixelKey = rowMap[regionCoords[1] * yPosition + regionCoords[0]];
      for (var rowIndex = 0; rowIndex < rowMap.length; rowIndex++)
        if (rowMap[rowIndex] == pixelKey) rowMap[rowIndex] = 65535;
      for (var rowIndex = 0; rowIndex < 6; rowIndex++) nextAtlasBuffer[pixelKey * 6 + rowIndex] = 0;
      const worklist = [];
      for (var rowIndex = 0; rowIndex < 1e3 + bias; rowIndex++) worklist.push([]);
      for (var rowIndex = 0; rowIndex < regionCoords.length; rowIndex += 2) bucketPushPair(worklist, regionCoords[rowIndex + 1] << 16 | regionCoords[rowIndex], pixelKey, 0);
      for (var rowIndex = 0; rowIndex < targetPairs.length; rowIndex += 2) bucketPushPair(worklist, targetPairs[rowIndex + 1] << 16 | targetPairs[rowIndex], matrixStride - 1, 0);
      floodFillAtlas(nextAtlasBuffer, worklist, rowMap, atlas.aK7, bias);
      entries = null;
    };
    return result;
  })();
  util2.LR = {};
  util2.LR.aJE = (function() {
    var alpha = 11;
    const blend = 7;
    var channelOffset = alpha >>> 1;
    var edgePadding = blend >>> 1;
    var bias = 2;
    var gain = 2e3 / bias;
    var entries = [];
    var items = null;
    var filterCacheKey = "";
    function lookupWeight(sourceChannelValues, offset, otherOffset) {
      const redDiff = (sourceChannelValues[offset + 0] - sourceChannelValues[otherOffset + 0]) * (1 / 255);
      const greenDiff = (sourceChannelValues[offset + 1] - sourceChannelValues[otherOffset + 1]) * (1 / 255);
      const blueDiff = (sourceChannelValues[offset + 2] - sourceChannelValues[otherOffset + 2]) * (1 / 255);
      const alphaDiff = (sourceChannelValues[offset + 3] - sourceChannelValues[otherOffset + 3]) * (1 / 255);
      const weightedDistance = redDiff * redDiff * 0.125 + greenDiff * greenDiff * 0.25 + blueDiff * blueDiff * 0.5 + alphaDiff * alphaDiff;
      return entries[~~(weightedDistance * gain)];
    }
    function result(i, h, W, d, n, E, M) {
      let stageStartTime = Date.now();
      const logStageTimings = false;
      const inputStorageType = util2.getBufferBitDepth(i);
      const unusedLocal = util2.maxChannelValueForBitDepth(inputStorageType);
      if (M != 0) {
        const originalPixels = i;
        i = i.slice(0);
        util2.convertRgbBufferToYcbcr(i, i);
        if (logStageTimings) console.log(Date.now() - stageStartTime, "to YCbCr");
        stageStartTime = Date.now();
        const channelPlaneBuffer = util2.allocatePixelBuffer(h * W, inputStorageType);
        const channelIndices = [1, 2];
        for (var loopIndex = 0; loopIndex < 2; loopIndex++) {
          util2.extractInterleavedChannel(i, channelPlaneBuffer, channelIndices[loopIndex]);
          util2.jF.applyMultiPassBoxBlur(channelPlaneBuffer, new layoutRect2(0, 0, h, W), 6 + Math.round(M * 6), 1);
          util2.copyChannelToRgbaBuffer(channelPlaneBuffer, i, channelIndices[loopIndex]);
        }
        if (logStageTimings) console.log(Date.now() - stageStartTime, "blur");
        stageStartTime = Date.now();
        util2.convertYcbcrBufferToRgb(i, i);
        if (logStageTimings) console.log(Date.now() - stageStartTime, "to RGB");
        stageStartTime = Date.now();
        if (M != 1)
          for (var loopIndex = 0; loopIndex < i.length; loopIndex += 4) {
            i[loopIndex] = M * i[loopIndex] + (1 - M) * originalPixels[loopIndex];
            i[loopIndex + 1] = M * i[loopIndex + 1] + (1 - M) * originalPixels[loopIndex + 1];
            i[loopIndex + 2] = M * i[loopIndex + 2] + (1 - M) * originalPixels[loopIndex + 2];
          }
        if (logStageTimings) console.log(Date.now() - stageStartTime, "combine with the old");
        stageStartTime = Date.now();
      }
      if (n == 0) {
        d.set(i);
        return;
      }
      const workingPixelArray = util2.allocatePixelBuffer(h * W, inputStorageType);
      util2.convertRgbaBufferToGrayscale(i, workingPixelArray);
      const pixelPlaneData = util2.convertBufferToBitDepth(workingPixelArray, 8);
      const imageDataChecksum = UZIP.adler(pixelPlaneData, 0, h * W);
      if (imageDataChecksum != filterCacheKey) {
        const imageValuePlane = util2.computeIntegralImage(pixelPlaneData, h, W);
        items = util2.allocatePixelBuffer(h * W * 4);
        filterCacheKey = imageDataChecksum;
        const distanceWeights = [1, 1 / 9, 1 / 25, 1 / 49, 1 / 81];
        for (var column = 0; column < W; column++)
          for (var row = 0; row < h; row++)
            for (var loopIndex = 0; loopIndex < 4; loopIndex++) {
              const minRow = Math.max(1, row - loopIndex);
              const maxNeighborRow = Math.min(h - 1, row + loopIndex);
              const minColumn = Math.max(1, column - loopIndex);
              const maxColumn = Math.min(W - 1, column + loopIndex);
              const neighborhoodValue = util2.sumIntegralRect(imageValuePlane, h, minRow, maxNeighborRow, minColumn, maxColumn);
              items[(column * h + row) * 4 + loopIndex] = neighborhoodValue * distanceWeights[loopIndex];
            }
        if (logStageTimings) console.log(Date.now() - stageStartTime, imageDataChecksum);
        stageStartTime = Date.now();
      }
      if (webglState2.CP) {
        const inputTexture = webglState2.getCachedTexture(0, h, W, inputStorageType);
        inputTexture.set(i);
        const filterTexture = webglState2.getCachedTexture(1, h, W);
        filterTexture.set(items);
        const outputRenderTarget = webglState2.getCachedTexture(2, h, W, inputStorageType);
        webglState2.bindRenderTarget(outputRenderTarget);
        webglState2.filter.runFilterPass({
          J: webglState2.filter.akN,
          L$: new Float32Array([1 / h, 1 / W]),
          adr: filterTexture.glTextureHandle,
          ahd: n,
          afF: E
        }, inputTexture.glTextureHandle);
        outputRenderTarget.get(d);
      } else {
        for (var loopIndex = 0; loopIndex < 2e3; loopIndex++) entries[loopIndex] = Math.exp(-(loopIndex / 2e3) * bias * (100 + (1 - n) * (1 - n) * 1e4));
        const denoiseInteriorInset = edgePadding + 2;
        for (var column = denoiseInteriorInset; column < W - denoiseInteriorInset; column++)
          for (var row = denoiseInteriorInset; row < h - denoiseInteriorInset; row++) {
            let weightedChannelSum = 0;
            let greenChannelSum = 0;
            let weightedThirdChannelTotal = 0;
            let totalNeighborWeight = 0;
            for (let neighborRowOffset = 0; neighborRowOffset < alpha; neighborRowOffset++)
              for (let rowOffsetIndex = 0; rowOffsetIndex < alpha; rowOffsetIndex++) {
                const sampleRow = row + rowOffsetIndex - channelOffset;
                const neighborColumn = column + neighborRowOffset - channelOffset;
                if (sampleRow == row && neighborColumn == column || sampleRow < denoiseInteriorInset || neighborColumn < denoiseInteriorInset || sampleRow >= h - denoiseInteriorInset || neighborColumn >= W - denoiseInteriorInset) continue;
                const neighborWeight = lookupWeight(items, (column * h + row) * 4, (neighborColumn * h + sampleRow) * 4);
                const neighborPixelOffset = neighborColumn * h + sampleRow << 2;
                weightedChannelSum += neighborWeight * i[neighborPixelOffset + 0];
                greenChannelSum += neighborWeight * i[neighborPixelOffset + 1];
                weightedThirdChannelTotal += neighborWeight * i[neighborPixelOffset + 2];
                totalNeighborWeight += neighborWeight;
              }
            if (totalNeighborWeight == 0) {
              continue;
            }
            const inverseWeightSum = 1 / totalNeighborWeight;
            const pixelOffset = (column * h + row) * 4;
            d[pixelOffset + 0] = (1 - E) * inverseWeightSum * weightedChannelSum + E * d[pixelOffset + 0];
            d[pixelOffset + 1] = (1 - E) * inverseWeightSum * greenChannelSum + E * d[pixelOffset + 1];
            d[pixelOffset + 2] = (1 - E) * inverseWeightSum * weightedThirdChannelTotal + E * d[pixelOffset + 2];
          }
      }
      if (logStageTimings) console.log(Date.now() - stageStartTime, "denoise");
    }
    return result;
  })();
  util2.a9t = (function() {
    const alpha = 6;
    const shiftedHalf = alpha >>> 1;
    var entries = [
      [-0.0662912607, -0.0855816496],
      [0.1104854346, -0.0855816496],
      [0.6629126074, 0.1711632992],
      [0.6629126074, 0.1711632992],
      [0.1104854346, -0.0855816496],
      [-0.0662912607, -0.0855816496],
      [0, 0],
      [0, 0]
    ];
    var items = [
      [-0.0662912607, 0.0855816496],
      [-0.1104854346, -0.0855816496],
      [0.6629126074, -0.1711632992],
      [-0.6629126074, 0.1711632992],
      [0.1104854346, 0.0855816496],
      [0.0662912607, -0.0855816496],
      [0, 0],
      [0, 0]
    ];
    function matchImageDescriptors(frameCount, frames) {
      const enableDebug = false;
      const sourceFrameIndex = frameCount.length;
      let baseChannelInfo = frames[0];
      let imageWidth = 5;
      let paddingRowOffset = 0;
      let paddingColumnOffset = 0;
      for (var byteIndex = 1; byteIndex < sourceFrameIndex; byteIndex++) baseChannelInfo = baseChannelInfo.unionWith(frames[byteIndex]);
      if ((baseChannelInfo.width & 1) != 0) baseChannelInfo.width++;
      if ((baseChannelInfo.height & 1) != 0) baseChannelInfo.height++;
      let width = baseChannelInfo.width;
      let height = baseChannelInfo.height;
      const paddedRowStride = Math.max(width, height);
      while (paddedRowStride >>> imageWidth > 8 && imageWidth < 10) imageWidth++;
      const thresholdG = 1 << imageWidth;
      if (width % thresholdG != 0) paddingRowOffset = thresholdG - width % thresholdG;
      if (height % thresholdG != 0) paddingColumnOffset = thresholdG - height % thresholdG;
      baseChannelInfo.inflate(paddingRowOffset >>> 1, paddingColumnOffset >>> 1);
      width = baseChannelInfo.width;
      height = baseChannelInfo.height;
      if (width % thresholdG != 0 || height % thresholdG != 0) throw "e";
      let activeRowIndex = Date.now();
      const channelArray = [];
      const planeParams = util2.allocatePixelBuffer(baseChannelInfo.getArea());
      const xCoord = [];
      const inputStride = width * height;
      const minAbsIndex = new Float32Array(width * height * 2);
      for (var byteIndex = 0; byteIndex < sourceFrameIndex; byteIndex++) {
        const channelOffset = frames[byteIndex];
        const xShifted = util2.allocatePixelBuffer(channelOffset.getArea());
        util2.convertRgbaBufferToGrayscale(frameCount[byteIndex], xShifted);
        planeParams.fill(0);
        util2.convertColorDepth(xShifted, channelOffset, planeParams, baseChannelInfo);
        channelArray.push(planeParams.slice(0));
        const offsetX = channelOffset.x - baseChannelInfo.x;
        const offsetY = channelOffset.y - baseChannelInfo.y;
        const widthStep = offsetX + channelOffset.width - 2;
        const heightStep = offsetY + channelOffset.height;
        for (var byteOffset = 0; byteOffset < channelOffset.height; byteOffset++) {
          const colIndex = (byteOffset + offsetY) * width;
          for (var rowIndex = 0; rowIndex < offsetX; rowIndex++) planeParams[colIndex + rowIndex] = planeParams[colIndex + offsetX];
          for (var rowIndex = widthStep; rowIndex < width; rowIndex++) planeParams[colIndex + rowIndex] = planeParams[colIndex + widthStep - 1];
        }
        for (var rowIndex = 0; rowIndex < width; rowIndex++) {
          for (var byteOffset = 0; byteOffset < offsetY; byteOffset++) planeParams[byteOffset * width + rowIndex] = planeParams[offsetY * width + rowIndex];
          for (var byteOffset = heightStep; byteOffset < height; byteOffset++) planeParams[byteOffset * width + rowIndex] = planeParams[(heightStep - 1) * width + rowIndex];
        }
        const channelOffsetValue = new Float32Array(width * height * 2);
        xCoord.push(channelOffsetValue);
        for (var rowStride = 0; rowStride < inputStride; rowStride++) channelOffsetValue[rowStride * 2] = planeParams[rowStride] * (1 / 255);
        channelOffsetVector(channelOffsetValue, minAbsIndex, width, height, imageWidth);
        pixelBufferChannel(channelOffsetValue, width, height, imageWidth);
      }
      if (enableDebug) console.log("to gray, decompose", Date.now() - activeRowIndex);
      activeRowIndex = Date.now();
      const sourceVector = util2.allocatePixelBuffer(width * height);
      for (var byteOffset = 0; byteOffset < height; byteOffset++)
        for (var rowIndex = 0; rowIndex < width; rowIndex++) {
          var selectedFrameIndex = 0;
          var denoiseChannelMask = 0;
          var coordinatePairOffset = byteOffset * width + rowIndex << 1;
          for (var byteIndex = 0; byteIndex < sourceFrameIndex; byteIndex++) {
            const channelCoordinateVector = xCoord[byteIndex];
            const pairIndex = channelCoordinateVector[coordinatePairOffset];
            const coordinateY = channelCoordinateVector[coordinatePairOffset + 1];
            var bitPackedIndex = pairIndex * pairIndex + coordinateY * coordinateY;
            if (bitPackedIndex > denoiseChannelMask) {
              denoiseChannelMask = bitPackedIndex;
              selectedFrameIndex = byteIndex;
            }
          }
          sourceVector[coordinatePairOffset >>> 1] = selectedFrameIndex;
        }
      if (enableDebug) console.log("max abs value", Date.now() - activeRowIndex);
      activeRowIndex = Date.now();
      vectorArray(sourceVector, width, height, imageWidth);
      sourceVectorGrid(sourceVector, width, height);
      if (enableDebug) console.log("denoise", Date.now() - activeRowIndex);
      activeRowIndex = Date.now();
      const packedValue = minAbsIndex.slice(0);
      for (var byteOffset = 0; byteOffset < height; byteOffset++)
        for (var rowIndex = 0; rowIndex < width; rowIndex++) {
          var byteIndex = byteOffset * width + rowIndex;
          var coordinatePairOffset = byteIndex << 1;
          const pixelPlaneX = xCoord[sourceVector[byteIndex]];
          packedValue[coordinatePairOffset] = pixelPlaneX[coordinatePairOffset];
          packedValue[coordinatePairOffset + 1] = pixelPlaneX[coordinatePairOffset + 1];
        }
      composedPixelBuffer(packedValue, minAbsIndex, width, height, imageWidth);
      if (enableDebug) console.log("compose", Date.now() - activeRowIndex);
      activeRowIndex = Date.now();
      for (var rowStride = 0; rowStride < inputStride; rowStride++) {
        var bitPackedIndex = packedValue[rowStride * 2] * 255;
        var selectedFrameIndex = 0;
        var denoiseChannelMask = 1e9;
        for (var byteIndex = 0; byteIndex < sourceFrameIndex; byteIndex++) {
          const absDiff = Math.abs(channelArray[byteIndex][rowStride] - bitPackedIndex);
          if (absDiff < denoiseChannelMask) {
            denoiseChannelMask = absDiff;
            selectedFrameIndex = byteIndex;
          }
          channelArray[byteIndex][rowStride] = 0;
        }
        channelArray[selectedFrameIndex][rowStride] = 255;
      }
      if (enableDebug) console.log("toRGB", Date.now() - activeRowIndex);
      activeRowIndex = Date.now();
      return [channelArray, baseChannelInfo];
    }
    function pixelBufferChannel(pixelBuffer, width, height, shift) {
      const colCount = width >>> shift;
      const rowCount = height >>> shift;
      const epsilon = 1e-4;
      for (let dstIndex = 0; dstIndex < height; dstIndex++)
        for (let srcIndex = 0; srcIndex < width; srcIndex++) {
          if (srcIndex < colCount && dstIndex < rowCount) continue;
          const rowVectorScale = (dstIndex * width + srcIndex) * 2;
          let xComponent = pixelBuffer[rowVectorScale];
          let yComponent = pixelBuffer[rowVectorScale + 1];
          const magnitudeSquared = xComponent * xComponent + yComponent * yComponent;
          if (magnitudeSquared < epsilon) xComponent = yComponent = 0;
          else {
            const scale = (magnitudeSquared - epsilon) / magnitudeSquared;
            xComponent *= scale;
            yComponent *= scale;
          }
          pixelBuffer[rowVectorScale] = xComponent;
          pixelBuffer[rowVectorScale + 1] = yComponent;
        }
    }
    function vectorArray(sourceArray, rowStride, startOffset, length) {
      for (let rowIndex = 0; rowIndex < length; rowIndex++) {
        const subRowStart = rowStride >>> rowIndex;
        const halfSubRow = startOffset >>> rowIndex;
        const halfRow = subRowStart >>> 1;
        const halfColumnCount = halfSubRow >>> 1;
        for (let rowLoopIndex = 0; rowLoopIndex < halfColumnCount; rowLoopIndex++)
          for (let colLoopIndex = 0; colLoopIndex < halfRow; colLoopIndex++) {
            const destIndexZ = rowLoopIndex * rowStride + halfRow + colLoopIndex;
            const destIndexL = (rowLoopIndex + halfColumnCount) * rowStride + halfRow + colLoopIndex;
            const destIndexF = (rowLoopIndex + halfColumnCount) * rowStride + colLoopIndex;
            const valueAtP = sourceArray[destIndexZ];
            const valueAtL = sourceArray[destIndexL];
            const valueAtF = sourceArray[destIndexF];
            if (valueAtP == valueAtL == valueAtF) {
            } else if (valueAtP == valueAtL) sourceArray[destIndexF] = valueAtP;
            else if (valueAtL == valueAtF) sourceArray[destIndexZ] = valueAtL;
            else if (valueAtP == valueAtF) sourceArray[destIndexL] = valueAtP;
          }
      }
    }
    function sourceVectorGrid(grid, columns, rows) {
      for (let cellIndex = 1; cellIndex < rows - 1; cellIndex++)
        for (let rowIndex = 1; rowIndex < columns - 1; rowIndex++) {
          const neighborBaseIndex = cellIndex * columns + rowIndex;
          const leftValue = grid[neighborBaseIndex - columns];
          const leftNeighborValue = grid[neighborBaseIndex - 1];
          const centerValue = grid[neighborBaseIndex];
          const rightValue = grid[neighborBaseIndex + 1];
          const bottomValue = grid[neighborBaseIndex + columns];
          const shouldUpdate = leftValue == leftNeighborValue && leftValue == rightValue || leftValue == rightValue && rightValue == bottomValue || rightValue == bottomValue && leftNeighborValue == bottomValue || leftValue == leftNeighborValue && bottomValue == leftNeighborValue;
          if (shouldUpdate) grid[neighborBaseIndex] = leftValue == leftNeighborValue ? leftValue : leftNeighborValue == rightValue ? leftNeighborValue : leftValue;
          else if (centerValue > leftValue && centerValue > leftNeighborValue && centerValue > rightValue && centerValue > bottomValue) grid[neighborBaseIndex] = leftValue + leftNeighborValue + rightValue + bottomValue >>> 2;
          else if (centerValue < leftValue && centerValue < leftNeighborValue && centerValue < rightValue && centerValue < bottomValue) grid[neighborBaseIndex] = leftValue + leftNeighborValue + rightValue + bottomValue >>> 2;
        }
    }
    function channelOffsetVector(startValue, endValue, bitPattern, bitWidth, shiftIterations) {
      for (let iterationIndex = 0; iterationIndex < shiftIterations; iterationIndex++) {
        const shiftedHigh = bitPattern >>> iterationIndex;
        const shiftedLow = bitWidth >>> iterationIndex;
        gridMaskBuffer(startValue, endValue, bitPattern, bitWidth, shiftedHigh, shiftedLow);
      }
    }
    function composedPixelBuffer(firstArg, secondArg, maskValue, shiftBase, bitCount) {
      for (let shiftIndex = bitCount - 1; shiftIndex >= 0; shiftIndex--) {
        const shiftedMask = maskValue >> shiftIndex;
        const shiftedValue = shiftBase >> shiftIndex;
        denoiseMaskBuffer(firstArg, secondArg, maskValue, shiftBase, shiftedMask, shiftedValue);
      }
    }
    function gridMaskBuffer(leftOperand, rightOperand, sharedContext, sharedOptions, sharedState, sharedMetadata) {
      vectorPhaseBuffer(leftOperand, rightOperand, sharedContext, sharedOptions, sharedState, sharedMetadata, true);
      vectorPhaseBuffer(rightOperand, leftOperand, sharedContext, sharedOptions, sharedState, sharedMetadata, false);
    }
    function denoiseMaskBuffer(leftOperandValue, rightOperandValue, forwardedTransformInput, matrixTransformArgument, sharedTransformValue, sharedInputValue) {
      matrixTransformFunction(leftOperandValue, rightOperandValue, forwardedTransformInput, matrixTransformArgument, sharedTransformValue, sharedInputValue, true);
      matrixTransformFunction(rightOperandValue, leftOperandValue, forwardedTransformInput, matrixTransformArgument, sharedTransformValue, sharedInputValue, false);
    }
    function rowBuffer(frame, offset, multiplier, index, firstValue, secondValue) {
      const writeIndex = multiplier * index + offset << 1;
      frame[writeIndex] = firstValue;
      frame[writeIndex + 1] = secondValue;
    }
    function vectorPhaseBuffer(osphotoRepairBinding001, stripeCount, rowStride, unusedParam, startIndexOffset, endIndexOffset, wrapCount) {
      const rowCount = wrapCount ? startIndexOffset : endIndexOffset;
      const pairLength = wrapCount ? endIndexOffset : startIndexOffset;
      const halfStep = pairLength >>> 1;
      for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
        for (let colIndex = 0; colIndex < pairLength; colIndex += 2) {
          let anglePhase = 0;
          let localAngle = 0;
          let imagAcc = 0;
          let realAcc = 0;
          const nextYOffset = colIndex >>> 1;
          for (let realSum = 0; realSum < 6; realSum++) {
            let indexOffset = colIndex + realSum - 3;
            if (indexOffset < 0) indexOffset = pairLength + indexOffset;
            if (indexOffset >= pairLength) indexOffset = indexOffset - pairLength;
            const twiddleIndex = (wrapCount ? indexOffset * rowStride + rowIndex : rowIndex * rowStride + indexOffset) << 1;
            const nextColumn = osphotoRepairBinding001[twiddleIndex];
            const coordA = osphotoRepairBinding001[twiddleIndex + 1];
            const entryPair = entries[realSum];
            const itemsPair = items[realSum];
            anglePhase += nextColumn * entryPair[0] - coordA * entryPair[1];
            localAngle += coordA * entryPair[0] + nextColumn * entryPair[1];
            imagAcc += nextColumn * itemsPair[0] - coordA * itemsPair[1];
            realAcc += coordA * itemsPair[0] + nextColumn * itemsPair[1];
          }
          if (wrapCount) {
            rowBuffer(stripeCount, rowIndex, nextYOffset, rowStride, anglePhase, localAngle);
            rowBuffer(stripeCount, rowIndex, nextYOffset + halfStep, rowStride, imagAcc, realAcc);
          } else {
            rowBuffer(stripeCount, nextYOffset, rowIndex, rowStride, anglePhase, localAngle);
            rowBuffer(stripeCount, nextYOffset + halfStep, rowIndex, rowStride, imagAcc, realAcc);
          }
        }
      }
    }
    function matrixTransformFunction(inputArray, startColumn, thresholdOrStride, unusedParam, toggleOrMode, modeValue, upperLimit) {
      const outerLimit = upperLimit ? toggleOrMode : modeValue;
      const rowEnd = upperLimit ? modeValue : toggleOrMode;
      const accumulator = rowEnd >>> 1;
      let colIndexOrPhaseA;
      let colIndexOrPhaseB;
      let colIndexOrPhaseC;
      let colIndexOrPhaseD;
      for (let sumA = 0; sumA < outerLimit; sumA++) {
        for (let sumB = 0; sumB < rowEnd; sumB++) {
          let shiftedAccumulatorA = 0;
          let shiftedAccumulatorB = 0;
          for (let indexOffset = sumB + 3 & 1; indexOffset < 6; indexOffset += 2) {
            let secondOffset = sumB - indexOffset + 3 >> 1;
            if (secondOffset < 0) secondOffset = accumulator + secondOffset;
            if (secondOffset >= accumulator) secondOffset = secondOffset - accumulator;
            if (upperLimit) {
              colIndexOrPhaseA = sumA;
              colIndexOrPhaseB = secondOffset;
              colIndexOrPhaseC = sumA;
              colIndexOrPhaseD = secondOffset + accumulator;
            } else {
              colIndexOrPhaseB = sumA;
              colIndexOrPhaseA = secondOffset;
              colIndexOrPhaseD = sumA;
              colIndexOrPhaseC = secondOffset + accumulator;
            }
            const firstHalfIndex = colIndexOrPhaseB * thresholdOrStride + colIndexOrPhaseA << 1;
            const secondHalfIndex = colIndexOrPhaseD * thresholdOrStride + colIndexOrPhaseC << 1;
            const halfSpanIndex = inputArray[firstHalfIndex];
            const matrixOffsetA = inputArray[firstHalfIndex + 1];
            const matrixOffsetB = inputArray[secondHalfIndex];
            const matrixOffsetC = inputArray[secondHalfIndex + 1];
            const entryRow = entries[indexOffset];
            const entryColumn = items[indexOffset];
            shiftedAccumulatorA += halfSpanIndex * entryRow[0] + matrixOffsetB * entryColumn[0];
            shiftedAccumulatorA += matrixOffsetA * entryRow[1] + matrixOffsetC * entryColumn[1];
            shiftedAccumulatorB += matrixOffsetA * entryRow[0] + matrixOffsetC * entryColumn[0];
            shiftedAccumulatorB -= halfSpanIndex * entryRow[1] + matrixOffsetB * entryColumn[1];
          }
          if (upperLimit) rowBuffer(startColumn, sumA, sumB, thresholdOrStride, shiftedAccumulatorA, shiftedAccumulatorB);
          else rowBuffer(startColumn, sumB, sumA, thresholdOrStride, shiftedAccumulatorA, shiftedAccumulatorB);
        }
      }
    }
    return {
      slidingMaxOrMatchDescriptors: matchImageDescriptors
    };
  })();
  util2.aFR = (function() {
    var floorValue = Math.floor(12e3 / 8);
    var entries;
    var bits;
    var flag;
    var alpha;
    function result(sourcePixels, sourceWidth, sourceHeight, targetIndex) {
      const quantizeFn = UPNG.quantize.findNearest;
      const inputFrames = [sourcePixels, new layoutRect2(0, 0, sourceWidth, sourceHeight)];
      let resultBuffer;
      util2.buildRgbaMipmapPyramid(inputFrames);
      const timestamp = Date.now();
      const maxScaleSteps = sourceWidth + sourceHeight >>> 1;
      for (let rowStride = maxScaleSteps < 1e3 ? 2 : 4; rowStride >= 0; rowStride -= 2) {
        const rowSource = inputFrames[rowStride + 1];
        const rowN = rowSource.width;
        const rowT = rowSource.height;
        if (resultBuffer == null) {
          resultBuffer = new Uint8Array(rowN * rowT);
          quantizeFn(inputFrames[rowStride], resultBuffer, targetIndex);
        }
        adjustEntrySamples(inputFrames[rowStride], rowN, rowT, targetIndex, resultBuffer);
        if (rowStride != 0) {
          const prevRowN = inputFrames[rowStride - 1];
          const prevRowWidth = prevRowN.width;
          const prevRowHeight = prevRowN.height;
          const newIndexBuffer = new Uint8Array(prevRowWidth * prevRowHeight);
          for (let halfRowIndex = 0; halfRowIndex < prevRowHeight; halfRowIndex++)
            for (let halfColIndex = 0; halfColIndex < prevRowWidth; halfColIndex++) newIndexBuffer[halfRowIndex * prevRowWidth + halfColIndex] = resultBuffer[(halfRowIndex >>> 1) * rowN + (halfColIndex >>> 1)];
          resultBuffer = newIndexBuffer;
        }
      }
      return resultBuffer;
    }
    function adjustEntrySamples(osphotoRepairBinding018, osphotoRepairBinding019, osphotoRepairBinding020, osphotoRepairBinding021, sampler) {
      entries = osphotoRepairBinding018;
      bits = osphotoRepairBinding019;
      flag = osphotoRepairBinding020;
      alpha = osphotoRepairBinding021;
      const levelOffset = alpha.length >>> 2;
      const candidateNeighborsA = [-1, -bits, 1, bits];
      const candidateNeighborsB = [-1, -bits, -bits + 1, 2, bits + 1, bits];
      const candidateNeighborsC = [-1, -bits, 1, bits + 1, bits + bits, bits - 1];
      let radius = 8;
      let halfStep = bits + flag >>> 1;
      const MAX_SENTINEL = 1e9;
      while (halfStep > 512) {
        radius >>= 1;
        halfStep >>= 1;
      }
      radius = Math.max(1, Math.min(4, radius));
      for (let currentBaseIndex = 0; currentBaseIndex < radius; currentBaseIndex++) {
        let bestQuality = 0;
        for (let searchIndex = 0; searchIndex < flag; searchIndex++)
          for (let rowOrCol = 0; rowOrCol < bits; rowOrCol++) {
            if (neighborMismatchScore(sampler, rowOrCol, searchIndex) < 2) continue;
            const pixelIndex = searchIndex * bits + rowOrCol;
            const neighborValue = sampler[pixelIndex];
            let offsetBest = 1e9;
            let bestChannel = 0;
            const shouldResample = rowOrCol == 0 || searchIndex == 0 || rowOrCol > bits - 3 || searchIndex > flag - 3;
            if (shouldResample) {
              offsetBest = 1e9;
              for (var qualitySum = 0; qualitySum < levelOffset; qualitySum++) {
                sampler[pixelIndex] = qualitySum;
                var bestNeighbor = blend(sampler, rowOrCol, searchIndex, 2);
                if (bestNeighbor < offsetBest) {
                  offsetBest = bestNeighbor;
                  bestChannel = qualitySum;
                }
              }
              sampler[pixelIndex] = bestChannel;
              if (bestChannel == neighborValue && rowOrCol + 1 < bits && sampler[pixelIndex + 1] == neighborValue) {
                offsetBest = 1e9;
                for (var qualitySum = 0; qualitySum < levelOffset; qualitySum++) {
                  sampler[pixelIndex] = sampler[pixelIndex + 1] = qualitySum;
                  var bestNeighbor = blend(sampler, rowOrCol, searchIndex, 2) + blend(sampler, rowOrCol + 1, searchIndex, 2);
                  if (bestNeighbor < offsetBest) {
                    offsetBest = bestNeighbor;
                    bestChannel = qualitySum;
                  }
                }
                sampler[pixelIndex] = sampler[pixelIndex + 1] = bestChannel;
              }
              if (bestChannel == neighborValue && searchIndex + 1 < flag && sampler[pixelIndex + bits] == neighborValue) {
                offsetBest = 1e9;
                for (var qualitySum = 0; qualitySum < levelOffset; qualitySum++) {
                  sampler[pixelIndex] = sampler[pixelIndex + bits] = qualitySum;
                  var bestNeighbor = blend(sampler, rowOrCol, searchIndex, 2) + blend(sampler, rowOrCol, searchIndex + 1, 2);
                  if (bestNeighbor < offsetBest) {
                    offsetBest = bestNeighbor;
                    bestChannel = qualitySum;
                  }
                }
                sampler[pixelIndex] = sampler[pixelIndex + bits] = bestChannel;
              }
            } else {
              offsetBest = 1e9;
              bestChannel = -1;
              for (var qualitySum = 0; qualitySum < 4; qualitySum++) {
                var neighborCandidate = sampler[pixelIndex + candidateNeighborsA[qualitySum]];
                if (neighborCandidate == bestChannel) continue;
                sampler[pixelIndex] = neighborCandidate;
                var bestNeighbor = blend(sampler, rowOrCol, searchIndex, 2);
                if (bestNeighbor < offsetBest) {
                  offsetBest = bestNeighbor;
                  bestChannel = neighborCandidate;
                }
              }
              sampler[pixelIndex] = bestChannel;
              if (bestChannel == neighborValue && rowOrCol + 1 < bits && sampler[pixelIndex + 1] == neighborValue) {
                offsetBest = 1e9;
                bestChannel = -1;
                for (var qualitySum = 0; qualitySum < 6; qualitySum++) {
                  var neighborCandidate = sampler[pixelIndex + candidateNeighborsB[qualitySum]];
                  if (neighborCandidate == bestChannel) continue;
                  sampler[pixelIndex] = sampler[pixelIndex + 1] = neighborCandidate;
                  var bestNeighbor = blend(sampler, rowOrCol, searchIndex, 2) + blend(sampler, rowOrCol + 1, searchIndex, 2);
                  if (bestNeighbor < offsetBest) {
                    offsetBest = bestNeighbor;
                    bestChannel = neighborCandidate;
                  }
                }
                sampler[pixelIndex] = sampler[pixelIndex + 1] = bestChannel;
              }
              if (bestChannel == neighborValue && searchIndex + 1 < flag && sampler[pixelIndex + bits] == neighborValue) {
                offsetBest = 1e9;
                bestChannel = -1;
                for (var qualitySum = 0; qualitySum < 6; qualitySum++) {
                  var neighborCandidate = sampler[pixelIndex + candidateNeighborsC[qualitySum]];
                  if (neighborCandidate == bestChannel) continue;
                  sampler[pixelIndex] = sampler[pixelIndex + bits] = neighborCandidate;
                  var bestNeighbor = blend(sampler, rowOrCol, searchIndex, 2) + blend(sampler, rowOrCol, searchIndex + 1, 2);
                  if (bestNeighbor < offsetBest) {
                    offsetBest = bestNeighbor;
                    bestChannel = neighborCandidate;
                  }
                }
                sampler[pixelIndex] = sampler[pixelIndex + bits] = bestChannel;
              }
            }
            bestQuality += offsetBest;
          }
      }
    }
    function averageBlendScore(blendOperandValue) {
      let blendTotal = 0;
      for (let flagIndex = 0; flagIndex < flag; flagIndex++)
        for (let bitIndex = 0; bitIndex < bits; bitIndex++) blendTotal += blend(blendOperandValue, bitIndex, flagIndex, 1);
      return blendTotal / (bits * flag);
    }
    function alphaAdjustedEntriesSquared(rowIndex, osphotoRepairBinding022, columnIndex) {
      const entryIndexBase = columnIndex * bits + osphotoRepairBinding022;
      const rowEntryIndex = entryIndexBase * 4;
      const alphaValueAtE = rowIndex[entryIndexBase] * 4;
      const entriesAtNMinusAlpha = entries[rowEntryIndex] - alpha[alphaValueAtE];
      const nextEntriesAtNMinusAlpha = entries[rowEntryIndex + 1] - alpha[alphaValueAtE + 1];
      const nextNextEntriesAtNMinusAlpha = entries[rowEntryIndex + 2] - alpha[alphaValueAtE + 2];
      const fourthEntriesAtNMinusAlpha = entries[rowEntryIndex + 3] - alpha[alphaValueAtE + 3];
      return entriesAtNMinusAlpha * entriesAtNMinusAlpha + nextEntriesAtNMinusAlpha * nextEntriesAtNMinusAlpha + nextNextEntriesAtNMinusAlpha * nextNextEntriesAtNMinusAlpha + fourthEntriesAtNMinusAlpha * fourthEntriesAtNMinusAlpha;
    }
    function neighborMismatchScore(gridValues, columnIndexValue, rowIndexFactor) {
      if (columnIndexValue < 0 || columnIndexValue >= bits || rowIndexFactor < 0 || rowIndexFactor >= flag) throw "e";
      const cellIndex = rowIndexFactor * bits + columnIndexValue;
      const cellValue = gridValues[cellIndex];
      let mismatchScore = 0;
      if (rowIndexFactor > 0 && cellValue != gridValues[cellIndex - bits]) mismatchScore += 2;
      if (columnIndexValue > 0 && cellValue != gridValues[cellIndex - 1]) mismatchScore += 2;
      if (columnIndexValue < bits - 1 && cellValue != gridValues[cellIndex + 1]) mismatchScore += 2;
      if (rowIndexFactor < flag - 1 && cellValue != gridValues[cellIndex + bits]) mismatchScore += 2;
      if (rowIndexFactor > 0 && columnIndexValue > 0 && cellValue != gridValues[cellIndex - bits - 1]) mismatchScore++;
      if (rowIndexFactor < flag - 1 && columnIndexValue > 0 && cellValue != gridValues[cellIndex + bits - 1]) mismatchScore++;
      if (rowIndexFactor > 0 && columnIndexValue < bits - 1 && cellValue != gridValues[cellIndex - bits + 1]) mismatchScore++;
      if (rowIndexFactor < flag - 1 && columnIndexValue < bits - 1 && cellValue != gridValues[cellIndex + bits + 1]) mismatchScore++;
      return mismatchScore;
    }
    function blend(entryValues, sharedMetricInput, scoringParameter, blendFactor) {
      return alphaAdjustedEntriesSquared(entryValues, sharedMetricInput, scoringParameter) + neighborMismatchScore(entryValues, sharedMetricInput, scoringParameter) * blendFactor * floorValue;
    }
    return result;
  })();
  regionProcessor = /* @__PURE__ */ (function() {
    function regionCandidate() {
      this.u = 0;
      this.segmentPointCount = 0;
      this.meshVertexBuffer = {};
      this.contourVertices = [];
      this.boundsMinX = 1e5;
      this.boundsMinY = 1e5;
      this.boundsMaxX = -1;
      this.boundsMaxY = -1;
      this.color = 0;
    }
    function vertexFrameBuffer(frameCount) {
      this.segmentCount = frameCount;
      this.activeFilterCode = new Array(frameCount);
      this.packedCurveNodes = new Array(frameCount * 6);
      this.isAlphaCurve = 0;
      this.polygonVertices = new Array(frameCount * 2);
      this.alpha = new Array(frameCount);
      this.unclampedAlphas = new Array(frameCount);
      this.segmentBetas = new Array(frameCount);
    }
    function traceBitmapContours(grid, stride, unusedTimestamp, selectionMode) {
      function getCell(columnOffset2, rowStride, indexedSource, rowIndex2) {
        return indexedSource[rowIndex2 * rowStride + columnOffset2];
      }
      function findNextNonZeroCell(startIndex2) {
        const length = grid.length;
        while (startIndex2 < length && grid[startIndex2] == 0) startIndex2++;
        return startIndex2 < length ? startIndex2 : -1;
      }
      function xCoord(centerXValue, centerYValue, targetValueChannel) {
        for (let radius = 2; radius < 5; radius++) {
          let score = 0;
          for (let offsetLevel = -radius + 1; offsetLevel <= radius - 1; offsetLevel++) {
            score += getCell(centerXValue + offsetLevel, centerYValue + radius - 1, grid, stride) == targetValueChannel ? 1 : -1;
            score += getCell(centerXValue + radius - 1, centerYValue + offsetLevel - 1, grid, stride) == targetValueChannel ? 1 : -1;
            score += getCell(centerXValue + offsetLevel - 1, centerYValue - radius, grid, stride) == targetValueChannel ? 1 : -1;
            score += getCell(centerXValue - radius, centerYValue + offsetLevel, grid, stride) == targetValueChannel ? 1 : -1;
          }
          if (score > 0) return 1;
          else if (score < 0) return 0;
        }
        return 0;
      }
      function traceSingleContourLoop(row, col) {
        const result = new regionCandidate();
        let currentRow = row;
        let currentCol = col;
        let deltaRow = 0;
        let deltaCol = 1;
        let tempDelta;
        result.color = grid[col * stride + row];
        result.sign = getCell(row, col, grid, stride) == result.color ? "+" : "-";
        while (1) {
          result.contourVertices.push(currentRow, currentCol);
          if (currentRow > result.boundsMaxX) result.boundsMaxX = currentRow;
          if (currentRow < result.boundsMinX) result.boundsMinX = currentRow;
          if (currentCol > result.boundsMaxY) result.boundsMaxY = currentCol;
          if (currentCol < result.boundsMinY) result.boundsMinY = currentCol;
          result.segmentPointCount++;
          currentRow += deltaRow;
          currentCol += deltaCol;
          result.u -= currentRow * deltaCol;
          if (currentRow == row && currentCol == col) break;
          const isLeftBranch = getCell(currentRow + (deltaRow + deltaCol - 1 >> 1), currentCol + (deltaCol - deltaRow - 1 >> 1), grid, stride) == result.color;
          const isRightBranch = getCell(currentRow + (deltaRow - deltaCol - 1 >> 1), currentCol + (deltaCol + deltaRow - 1 >> 1), grid, stride) == result.color;
          if (isRightBranch && !isLeftBranch) {
            if (selectionMode.EP == "right" || selectionMode.EP == "black" && result.sign == "+" || selectionMode.EP == "white" && result.sign == "-" || selectionMode.EP == "majority" && xCoord(currentRow, currentCol, result.color) || selectionMode.EP == "minority" && !xCoord(currentRow, currentCol, result.color)) {
              tempDelta = deltaRow;
              deltaRow = -deltaCol;
              deltaCol = tempDelta;
            } else {
              tempDelta = deltaRow;
              deltaRow = deltaCol;
              deltaCol = -tempDelta;
            }
          } else if (isRightBranch) {
            tempDelta = deltaRow;
            deltaRow = -deltaCol;
            deltaCol = tempDelta;
          } else if (!isLeftBranch) {
            tempDelta = deltaRow;
            deltaRow = deltaCol;
            deltaCol = -tempDelta;
          }
        }
        return result;
      }
      var startIndex = 0;
      var rowIndex = [];
      while (true) {
        var startIndex = findNextNonZeroCell(startIndex);
        if (startIndex == -1) break;
        var columnOffset = Math.floor(startIndex / stride);
        const rowStart = traceSingleContourLoop(startIndex - columnOffset * stride, columnOffset);
        for (var vertexX = 0; vertexX < rowStart.contourVertices.length - 2; vertexX += 2) {
          const vertexOffset = rowStart.contourVertices[vertexX];
          const candidateX = rowStart.contourVertices[vertexX + 1];
          const vertexY = candidateX * stride + vertexOffset;
          if (vertexOffset == rowStart.contourVertices[vertexX + 2] && candidateX + 1 == rowStart.contourVertices[vertexX + 3] && grid[vertexY] != 0) regionProcessor.fill(vertexY, grid, stride, 0);
        }
        if (rowStart.u > selectionMode.a9N) rowIndex.push(rowStart);
      }
      for (var vertexX = 0; vertexX < rowIndex.length; vertexX++) rowIndex[vertexX].parent = -1;
      const unusedLocal = Date.now();
      for (var vertexX = 1; vertexX < rowIndex.length; vertexX++) {
        const timestamp = rowIndex[vertexX];
        for (let parentIndex = vertexX - 1; parentIndex >= 0; parentIndex--) {
          const node = rowIndex[parentIndex];
          if (timestamp.boundsMinX < node.boundsMinX || timestamp.boundsMaxX > node.boundsMaxX || timestamp.boundsMinY < node.boundsMinY || timestamp.boundsMaxY > node.boundsMaxY) continue;
          if (!regionProcessor.isPointInPolygon(node.contourVertices, timestamp.contourVertices[0] + 0.5, timestamp.contourVertices[1] + 0.5)) continue;
          timestamp.parent = parentIndex;
          break;
        }
      }
      return rowIndex;
    }
    function tracePotracePolygons(geometryCollection, blendThreshold) {
      function MomentAccumulator(x, y, rX, hZ, Kr) {
        this.x = x;
        this.y = y;
        this.sumXYProduct = rX;
        this.sumXSquared = hZ;
        this.sumYSquared = Kr;
      }
      function wrapIndex(offset, modulus) {
        return (modulus + offset) % modulus;
      }
      function determinant(minuendFactorLeft, subtrahendFactorRight, subtrahendFactorLeft, minuendFactorRight) {
        return minuendFactorLeft * minuendFactorRight - subtrahendFactorLeft * subtrahendFactorRight;
      }
      function bilinearSum(firstProductLeftOperand, secondProductLeftOperand, firstProductRightOperand, secondProductRightOperand) {
        return firstProductLeftOperand * firstProductRightOperand + secondProductLeftOperand * secondProductRightOperand;
      }
      function offsetIndex(start, point, end) {
        if (start <= end) return start <= point && point < end;
        else return start <= point || point < end;
      }
      function evalSurface(polynomialCoefficients, firstCoordinate, secondCoordinate) {
        let polynomialResult = 0;
        polynomialResult += firstCoordinate * polynomialCoefficients[0] * firstCoordinate;
        polynomialResult += firstCoordinate * polynomialCoefficients[1] * secondCoordinate;
        polynomialResult += firstCoordinate * polynomialCoefficients[2];
        polynomialResult += secondCoordinate * polynomialCoefficients[3] * firstCoordinate;
        polynomialResult += secondCoordinate * polynomialCoefficients[4] * secondCoordinate;
        polynomialResult += secondCoordinate * polynomialCoefficients[5];
        polynomialResult += polynomialCoefficients[6] * firstCoordinate;
        polynomialResult += polynomialCoefficients[7] * secondCoordinate;
        polynomialResult += polynomialCoefficients[8];
        return polynomialResult;
      }
      function curveWeights(interpolationFactor, startPoint, endPoint) {
        return startPoint + interpolationFactor * (endPoint - startPoint);
      }
      function curveBlendFactor(firstSubtrahend, secondSubtrahend, firstMinuend, secondMinuend) {
        const firstDifferenceSign = Math.sign(firstMinuend - firstSubtrahend);
        const negativeSecondDifferenceSign = -Math.sign(secondMinuend - secondSubtrahend);
        return firstDifferenceSign * (firstMinuend - firstSubtrahend) - negativeSecondDifferenceSign * (secondMinuend - secondSubtrahend);
      }
      function sampleIndex(xComponent, yComponent) {
        return Math.sqrt(xComponent * xComponent + yComponent * yComponent);
      }
      function evaluateBlend(progress, startValueAlt, firstControlPoint, secondControlPoint, endValueAlt) {
        const oneMinusProgress = 1 - progress;
        return oneMinusProgress * oneMinusProgress * oneMinusProgress * startValueAlt + 3 * (oneMinusProgress * oneMinusProgress * progress) * firstControlPoint + 3 * (progress * progress * oneMinusProgress) * secondControlPoint + progress * progress * progress * endValueAlt;
      }
      function discriminantParam(G, S, z, L, F, P, Y, _) {
        const primaryDeterminant = determinant(G, S, Y, _);
        const secondaryDeterminant = determinant(z, L, Y, _);
        const constantContribution = determinant(F, P, Y, _);
        const quadraticConstant = primaryDeterminant - 2 * secondaryDeterminant + constantContribution;
        const linearCoefficient = -2 * primaryDeterminant + 2 * secondaryDeterminant;
        const quadraticCoefficient = primaryDeterminant;
        const discriminant = linearCoefficient * linearCoefficient - 4 * quadraticConstant * quadraticCoefficient;
        if (quadraticConstant == 0 || discriminant < 0) return -1;
        const discriminantRoot = Math.sqrt(discriminant);
        const upperRoot = (-linearCoefficient + discriminantRoot) / (2 * quadraticConstant);
        const lowerRoot = (-linearCoefficient - discriminantRoot) / (2 * quadraticConstant);
        if (upperRoot >= 0 && upperRoot <= 1) return upperRoot;
        else if (lowerRoot >= 0 && lowerRoot <= 1) return lowerRoot;
        else return -1;
      }
      function computePathPrefixSums(geometry2) {
        let pointIndex;
        let xOffset;
        let yOffset;
        geometry2.Pb = geometry2.contourVertices[0];
        geometry2.aHy = geometry2.contourVertices[1];
        geometry2.a41 = [];
        const cumulativeMoments = geometry2.a41;
        cumulativeMoments.push(new MomentAccumulator(0, 0, 0, 0, 0));
        for (pointIndex = 0; pointIndex < geometry2.segmentPointCount; pointIndex++) {
          xOffset = geometry2.contourVertices[pointIndex << 1] - geometry2.Pb;
          yOffset = geometry2.contourVertices[(pointIndex << 1) + 1] - geometry2.aHy;
          cumulativeMoments.push(new MomentAccumulator(cumulativeMoments[pointIndex].x + xOffset, cumulativeMoments[pointIndex].y + yOffset, cumulativeMoments[pointIndex].sumXYProduct + xOffset * yOffset, cumulativeMoments[pointIndex].sumXSquared + xOffset * xOffset, cumulativeMoments[pointIndex].sumYSquared + yOffset * yOffset));
        }
      }
      function computeStraightSegments(frame) {
        const offset = frame.segmentPointCount;
        const sourceArray = frame.contourVertices;
        let currentCandidateIndex;
        const rightBounds = new Array(offset);
        const leftBounds = new Array(offset);
        const smallCountHistogram = new Array(4);
        let minStepLeft;
        let minStepRight;
        let lowerIndex;
        let upperIndex;
        let deltaX;
        let deltaY;
        let signDeltaX;
        let signDeltaY;
        let searchDirectionX;
        let searchDirectionY;
        let thresholdIndex;
        let rightPointer;
        let resultLimit;
        let leftValue;
        let finalResult;
        let distanceX;
        let distanceY;
        let constraintCoefficient;
        let minStep = 0;
        frame.Ub = new Array(offset);
        for (rightPointer = offset - 1; rightPointer >= 0; rightPointer--) {
          if (sourceArray[rightPointer << 1] != sourceArray[minStep << 1] && sourceArray[(rightPointer << 1) + 1] != sourceArray[(minStep << 1) + 1]) minStep = rightPointer + 1;
          leftBounds[rightPointer] = minStep;
        }
        for (rightPointer = offset - 1; rightPointer >= 0; rightPointer--) {
          const nextPointOffset = wrapIndex(rightPointer + 1, offset) << 1;
          smallCountHistogram[0] = smallCountHistogram[1] = smallCountHistogram[2] = smallCountHistogram[3] = 0;
          currentCandidateIndex = (3 + 3 * (sourceArray[nextPointOffset] - sourceArray[rightPointer << 1]) + (sourceArray[nextPointOffset + 1] - sourceArray[(rightPointer << 1) + 1])) / 2;
          smallCountHistogram[currentCandidateIndex]++;
          minStepLeft = 0;
          minStepRight = 0;
          lowerIndex = 0;
          upperIndex = 0;
          minStep = leftBounds[rightPointer];
          leftValue = rightPointer;
          while (1) {
            thresholdIndex = 0;
            currentCandidateIndex = (3 + 3 * Math.sign(sourceArray[minStep * 2] - sourceArray[leftValue * 2]) + Math.sign(sourceArray[minStep * 2 + 1] - sourceArray[leftValue * 2 + 1])) / 2;
            smallCountHistogram[currentCandidateIndex]++;
            if (smallCountHistogram[0] && smallCountHistogram[1] && smallCountHistogram[2] && smallCountHistogram[3]) {
              rightBounds[rightPointer] = leftValue;
              thresholdIndex = 1;
              break;
            }
            searchDirectionX = sourceArray[minStep * 2] - sourceArray[rightPointer * 2];
            searchDirectionY = sourceArray[minStep * 2 + 1] - sourceArray[rightPointer * 2 + 1];
            if (determinant(minStepLeft, minStepRight, searchDirectionX, searchDirectionY) < 0 || determinant(lowerIndex, upperIndex, searchDirectionX, searchDirectionY) > 0) {
              break;
            }
            if (Math.abs(searchDirectionX) <= 1 && Math.abs(searchDirectionY) <= 1) {
            } else {
              deltaX = searchDirectionX + (searchDirectionY >= 0 && (searchDirectionY > 0 || searchDirectionX < 0) ? 1 : -1);
              deltaY = searchDirectionY + (searchDirectionX <= 0 && (searchDirectionX < 0 || searchDirectionY < 0) ? 1 : -1);
              if (determinant(minStepLeft, minStepRight, deltaX, deltaY) >= 0) {
                minStepLeft = deltaX;
                minStepRight = deltaY;
              }
              deltaX = searchDirectionX + (searchDirectionY <= 0 && (searchDirectionY < 0 || searchDirectionX < 0) ? 1 : -1);
              deltaY = searchDirectionY + (searchDirectionX >= 0 && (searchDirectionX > 0 || searchDirectionY < 0) ? 1 : -1);
              if (determinant(lowerIndex, upperIndex, deltaX, deltaY) <= 0) {
                lowerIndex = deltaX;
                upperIndex = deltaY;
              }
            }
            leftValue = minStep;
            minStep = leftBounds[leftValue];
            if (!offsetIndex(minStep, rightPointer, leftValue)) {
              break;
            }
          }
          if (thresholdIndex == 0) {
            signDeltaX = Math.sign(sourceArray[minStep * 2] - sourceArray[leftValue * 2]);
            signDeltaY = Math.sign(sourceArray[minStep * 2 + 1] - sourceArray[leftValue * 2 + 1]);
            searchDirectionX = sourceArray[leftValue * 2] - sourceArray[rightPointer * 2];
            searchDirectionY = sourceArray[leftValue * 2 + 1] - sourceArray[rightPointer * 2 + 1];
            finalResult = determinant(minStepLeft, minStepRight, searchDirectionX, searchDirectionY);
            distanceX = determinant(minStepLeft, minStepRight, signDeltaX, signDeltaY);
            distanceY = determinant(lowerIndex, upperIndex, searchDirectionX, searchDirectionY);
            constraintCoefficient = determinant(lowerIndex, upperIndex, signDeltaX, signDeltaY);
            resultLimit = 1e7;
            if (distanceX < 0) {
              resultLimit = Math.floor(finalResult / -distanceX);
            }
            if (constraintCoefficient > 0) {
              resultLimit = Math.min(resultLimit, Math.floor(-distanceY / constraintCoefficient));
            }
            rightBounds[rightPointer] = wrapIndex(leftValue + resultLimit, offset);
          }
        }
        resultLimit = rightBounds[offset - 1];
        frame.Ub[offset - 1] = resultLimit;
        for (rightPointer = offset - 2; rightPointer >= 0; rightPointer--) {
          if (offsetIndex(rightPointer + 1, rightBounds[rightPointer], resultLimit)) {
            resultLimit = rightBounds[rightPointer];
          }
          frame.Ub[rightPointer] = resultLimit;
        }
        for (rightPointer = offset - 1; offsetIndex(wrapIndex(rightPointer + 1, offset), resultLimit, frame.Ub[rightPointer]); rightPointer--) {
          frame.Ub[rightPointer] = resultLimit;
        }
      }
      function findOptimalPolygon(geometrySource) {
        function computeSegmentPenalty(baseFrame, startIndex, endIndex) {
          const firstFrameOffset = baseFrame.segmentPointCount;
          const positions = baseFrame.contourVertices;
          const segmentLength = baseFrame.a41;
          let segmentXDelta;
          let segmentYDelta;
          let depthFrom;
          let depthTo;
          let kFrom;
          let length;
          let segmentIndex;
          let distanceCrossCoefficient;
          let discriminantC;
          let distanceSquared;
          let midpointXOffset;
          let midpointYOffset;
          let negB;
          let xPositionDelta;
          let paramP = 0;
          if (endIndex >= firstFrameOffset) {
            endIndex -= firstFrameOffset;
            paramP = 1;
          }
          if (paramP == 0) {
            segmentXDelta = segmentLength[endIndex + 1].x - segmentLength[startIndex].x;
            segmentYDelta = segmentLength[endIndex + 1].y - segmentLength[startIndex].y;
            depthTo = segmentLength[endIndex + 1].sumXSquared - segmentLength[startIndex].sumXSquared;
            depthFrom = segmentLength[endIndex + 1].sumXYProduct - segmentLength[startIndex].sumXYProduct;
            kFrom = segmentLength[endIndex + 1].sumYSquared - segmentLength[startIndex].sumYSquared;
            length = endIndex + 1 - startIndex;
          } else {
            segmentXDelta = segmentLength[endIndex + 1].x - segmentLength[startIndex].x + segmentLength[firstFrameOffset].x;
            segmentYDelta = segmentLength[endIndex + 1].y - segmentLength[startIndex].y + segmentLength[firstFrameOffset].y;
            depthTo = segmentLength[endIndex + 1].sumXSquared - segmentLength[startIndex].sumXSquared + segmentLength[firstFrameOffset].sumXSquared;
            depthFrom = segmentLength[endIndex + 1].sumXYProduct - segmentLength[startIndex].sumXYProduct + segmentLength[firstFrameOffset].sumXYProduct;
            kFrom = segmentLength[endIndex + 1].sumYSquared - segmentLength[startIndex].sumYSquared + segmentLength[firstFrameOffset].sumYSquared;
            length = endIndex + 1 - startIndex + firstFrameOffset;
          }
          midpointXOffset = (positions[startIndex << 1] + positions[endIndex << 1]) / 2 - positions[0];
          midpointYOffset = (positions[(startIndex << 1) + 1] + positions[(endIndex << 1) + 1]) / 2 - positions[1];
          xPositionDelta = positions[endIndex << 1] - positions[startIndex << 1];
          negB = -(positions[(endIndex << 1) + 1] - positions[(startIndex << 1) + 1]);
          segmentIndex = (depthTo - 2 * segmentXDelta * midpointXOffset) / length + midpointXOffset * midpointXOffset;
          distanceCrossCoefficient = (depthFrom - segmentXDelta * midpointYOffset - segmentYDelta * midpointXOffset) / length + midpointXOffset * midpointYOffset;
          discriminantC = (kFrom - 2 * segmentYDelta * midpointYOffset) / length + midpointYOffset * midpointYOffset;
          distanceSquared = negB * negB * segmentIndex + 2 * negB * xPositionDelta * distanceCrossCoefficient + xPositionDelta * xPositionDelta * discriminantC;
          return Math.sqrt(distanceSquared);
        }
        let currentIndex;
        let nextIndex;
        let segmentCount;
        let maxSegmentIndex;
        const weightIndex = geometrySource.segmentPointCount;
        const upperWeight = new Array(weightIndex + 1);
        const previousValue = new Array(weightIndex + 1);
        const yBoundary = new Array(weightIndex);
        const indexMap = new Array(weightIndex + 1);
        const qArrayEntry = new Array(weightIndex + 1);
        const cArrayStart = new Array(weightIndex + 1);
        let pathNodeIndex;
        let bestSplitIndex;
        let sweepIndex;
        for (currentIndex = 0; currentIndex < weightIndex; currentIndex++) {
          sweepIndex = wrapIndex(geometrySource.Ub[wrapIndex(currentIndex - 1, weightIndex)] - 1, weightIndex);
          if (sweepIndex == currentIndex) {
            sweepIndex = wrapIndex(currentIndex + 1, weightIndex);
          }
          if (sweepIndex < currentIndex) {
            yBoundary[currentIndex] = weightIndex;
          } else {
            yBoundary[currentIndex] = sweepIndex;
          }
        }
        nextIndex = 1;
        for (currentIndex = 0; currentIndex < weightIndex; currentIndex++) {
          while (nextIndex <= yBoundary[currentIndex]) {
            indexMap[nextIndex] = currentIndex;
            nextIndex++;
          }
        }
        currentIndex = 0;
        for (nextIndex = 0; currentIndex < weightIndex; nextIndex++) {
          qArrayEntry[nextIndex] = currentIndex;
          currentIndex = yBoundary[currentIndex];
        }
        qArrayEntry[nextIndex] = weightIndex;
        segmentCount = nextIndex;
        currentIndex = weightIndex;
        for (nextIndex = segmentCount; nextIndex > 0; nextIndex--) {
          cArrayStart[nextIndex] = currentIndex;
          currentIndex = indexMap[currentIndex];
        }
        cArrayStart[0] = 0;
        upperWeight[0] = 0;
        for (nextIndex = 1; nextIndex <= segmentCount; nextIndex++) {
          for (currentIndex = cArrayStart[nextIndex]; currentIndex <= qArrayEntry[nextIndex]; currentIndex++) {
            bestSplitIndex = -1;
            for (maxSegmentIndex = qArrayEntry[nextIndex - 1]; maxSegmentIndex >= indexMap[currentIndex]; maxSegmentIndex--) {
              pathNodeIndex = computeSegmentPenalty(geometrySource, maxSegmentIndex, currentIndex) + upperWeight[maxSegmentIndex];
              if (bestSplitIndex < 0 || pathNodeIndex < bestSplitIndex) {
                previousValue[currentIndex] = maxSegmentIndex;
                bestSplitIndex = pathNodeIndex;
              }
            }
            upperWeight[currentIndex] = bestSplitIndex;
          }
        }
        geometrySource.aPc = segmentCount;
        geometrySource.ao7 = new Array(segmentCount);
        for (currentIndex = weightIndex, nextIndex = segmentCount - 1; currentIndex > 0; nextIndex--) {
          currentIndex = previousValue[currentIndex];
          geometrySource.ao7[nextIndex] = currentIndex;
        }
      }
      function adjustPolygonVertices(pointSet) {
        function evaluateQuadFormPoint(frame, offsetA, offsetB, target, extra, index) {
          const minStep = frame.segmentPointCount;
          const points = frame.a41;
          let segmentOffset = 0;
          let norm;
          while (offsetB >= minStep) {
            offsetB -= minStep;
            segmentOffset += 1;
          }
          while (offsetA >= minStep) {
            offsetA -= minStep;
            segmentOffset -= 1;
          }
          while (offsetB < 0) {
            offsetB += minStep;
            segmentOffset -= 1;
          }
          while (offsetA < 0) {
            offsetA += minStep;
            segmentOffset += 1;
          }
          const unwrappedXDelta = points[offsetB + 1].x - points[offsetA].x + segmentOffset * points[minStep].x;
          const unwrappedYDelta = points[offsetB + 1].y - points[offsetA].y + segmentOffset * points[minStep].y;
          const weightScale = points[offsetB + 1].sumXSquared - points[offsetA].sumXSquared + segmentOffset * points[minStep].sumXSquared;
          const adjustedRXDelta = points[offsetB + 1].sumXYProduct - points[offsetA].sumXYProduct + segmentOffset * points[minStep].sumXYProduct;
          const unwrappedKrDelta = points[offsetB + 1].sumYSquared - points[offsetA].sumYSquared + segmentOffset * points[minStep].sumYSquared;
          const unwrappedPointSpan = offsetB + 1 - offsetA + segmentOffset * minStep;
          target[index] = unwrappedXDelta / unwrappedPointSpan;
          target[index + 1] = unwrappedYDelta / unwrappedPointSpan;
          let sigma = (weightScale - unwrappedXDelta * unwrappedXDelta / unwrappedPointSpan) / unwrappedPointSpan;
          const crossCovariance = (adjustedRXDelta - unwrappedXDelta * unwrappedYDelta / unwrappedPointSpan) / unwrappedPointSpan;
          let secondCovarianceDiagonal = (unwrappedKrDelta - unwrappedYDelta * unwrappedYDelta / unwrappedPointSpan) / unwrappedPointSpan;
          const principalEigenvalue = (sigma + secondCovarianceDiagonal + Math.sqrt((sigma - secondCovarianceDiagonal) * (sigma - secondCovarianceDiagonal) + 4 * crossCovariance * crossCovariance)) / 2;
          sigma -= principalEigenvalue;
          secondCovarianceDiagonal -= principalEigenvalue;
          if (Math.abs(sigma) >= Math.abs(secondCovarianceDiagonal)) {
            norm = Math.sqrt(sigma * sigma + crossCovariance * crossCovariance);
            if (norm != 0) {
              extra[index] = -crossCovariance / norm;
              extra[index + 1] = sigma / norm;
            }
          } else {
            norm = Math.sqrt(secondCovarianceDiagonal * secondCovarianceDiagonal + crossCovariance * crossCovariance);
            if (norm != 0) {
              extra[index] = -secondCovarianceDiagonal / norm;
              extra[index + 1] = crossCovariance / norm;
            }
          }
          if (norm == 0) {
            extra[index] = extra[index + 1] = 0;
          }
        }
        const size = pointSet.aPc;
        const offset = pointSet.ao7;
        const threshold = pointSet.segmentPointCount;
        const baseRadius = pointSet.contourVertices;
        const scale = pointSet.Pb;
        const scaleOffset = pointSet.aHy;
        const tempIndexX = new Array(size * 2);
        const normBuffer = new Array(size * 2);
        const matrixBuffer = new Array(size);
        const vectorCoefficients = new Array(3);
        let currentSampleIndex;
        let intermediateValue;
        let bestDistance;
        let minIndexValue;
        let bestYCandidate;
        let bestXCandidate;
        let candidateY;
        let bestDistanceAlt;
        let bestDistanceBound;
        let selectedXCoordinate;
        let scanIndex;
        pointSet.meshVertexBuffer = new vertexFrameBuffer(size);
        for (currentSampleIndex = 0; currentSampleIndex < size; currentSampleIndex++) {
          intermediateValue = offset[wrapIndex(currentSampleIndex + 1, size)];
          intermediateValue = wrapIndex(intermediateValue - offset[currentSampleIndex], threshold) + offset[currentSampleIndex];
          tempIndexX[currentSampleIndex << 1] = 0;
          tempIndexX[(currentSampleIndex << 1) + 1] = 0;
          normBuffer[currentSampleIndex << 1] = 0;
          normBuffer[(currentSampleIndex << 1) + 1] = 0;
          evaluateQuadFormPoint(pointSet, offset[currentSampleIndex], intermediateValue, tempIndexX, normBuffer, currentSampleIndex << 1);
        }
        for (currentSampleIndex = 0; currentSampleIndex < size; currentSampleIndex++) {
          matrixBuffer[currentSampleIndex] = [0, 0, 0, 0, 0, 0, 0, 0, 0];
          var pointOffset = normBuffer[currentSampleIndex << 1] * normBuffer[currentSampleIndex << 1] + normBuffer[(currentSampleIndex << 1) + 1] * normBuffer[(currentSampleIndex << 1) + 1];
          var pointYScale = 1 / pointOffset;
          if (pointOffset != 0) {
            vectorCoefficients[0] = normBuffer[(currentSampleIndex << 1) + 1];
            vectorCoefficients[1] = -normBuffer[currentSampleIndex << 1];
            vectorCoefficients[2] = -vectorCoefficients[1] * tempIndexX[(currentSampleIndex << 1) + 1] - vectorCoefficients[0] * tempIndexX[currentSampleIndex << 1];
            for (minIndexValue = 0; minIndexValue < 3; minIndexValue++) {
              matrixBuffer[currentSampleIndex][minIndexValue * 3 + 0] = vectorCoefficients[minIndexValue] * vectorCoefficients[0] * pointYScale;
              matrixBuffer[currentSampleIndex][minIndexValue * 3 + 1] = vectorCoefficients[minIndexValue] * vectorCoefficients[1] * pointYScale;
              matrixBuffer[currentSampleIndex][minIndexValue * 3 + 2] = vectorCoefficients[minIndexValue] * vectorCoefficients[2] * pointYScale;
            }
          }
        }
        const transformRow = [0, 0, 0, 0, 0, 0, 0, 0, 0];
        for (currentSampleIndex = 0; currentSampleIndex < size; currentSampleIndex++) {
          transformRow[0] = transformRow[1] = transformRow[2] = transformRow[3] = transformRow[4] = transformRow[5] = transformRow[6] = transformRow[7] = transformRow[8] = transformRow[9] = 0;
          const targetYCoordinate = baseRadius[offset[currentSampleIndex] << 1] - scale;
          const targetXCoordinate = baseRadius[(offset[currentSampleIndex] << 1) + 1] - scaleOffset;
          let minDistanceCandidate = 0;
          let candidateXCoordinate = 0;
          intermediateValue = wrapIndex(currentSampleIndex - 1, size);
          for (minIndexValue = 0; minIndexValue < 9; minIndexValue += 3) {
            transformRow[minIndexValue + 0] = matrixBuffer[intermediateValue][minIndexValue + 0] + matrixBuffer[currentSampleIndex][minIndexValue + 0];
            transformRow[minIndexValue + 1] = matrixBuffer[intermediateValue][minIndexValue + 1] + matrixBuffer[currentSampleIndex][minIndexValue + 1];
            transformRow[minIndexValue + 2] = matrixBuffer[intermediateValue][minIndexValue + 2] + matrixBuffer[currentSampleIndex][minIndexValue + 2];
          }
          while (1) {
            const pairDistSquared = transformRow[0] * transformRow[4] - transformRow[1] * transformRow[3];
            if (pairDistSquared != 0) {
              minDistanceCandidate = (-transformRow[2] * transformRow[4] + transformRow[5] * transformRow[0]) / pairDistSquared;
              candidateXCoordinate = (transformRow[2] * transformRow[3] - transformRow[5] * transformRow[0]) / pairDistSquared;
              break;
            }
            if (transformRow[0] > transformRow[4]) {
              vectorCoefficients[0] = -transformRow[1];
              vectorCoefficients[1] = transformRow[0];
            } else if (transformRow[4]) {
              vectorCoefficients[0] = -transformRow[4];
              vectorCoefficients[1] = transformRow[3];
            } else {
              vectorCoefficients[0] = 1;
              vectorCoefficients[1] = 0;
            }
            var pointOffset = vectorCoefficients[0] * vectorCoefficients[0] + vectorCoefficients[1] * vectorCoefficients[1];
            var pointYScale = 1 / pointOffset;
            vectorCoefficients[2] = -vectorCoefficients[1] * targetXCoordinate - vectorCoefficients[0] * targetYCoordinate;
            for (minIndexValue = 0; minIndexValue < 3; minIndexValue++) {
              transformRow[minIndexValue * 3 + 0] += vectorCoefficients[minIndexValue] * vectorCoefficients[0] * pointYScale;
              transformRow[minIndexValue * 3 + 1] += vectorCoefficients[minIndexValue] * vectorCoefficients[1] * pointYScale;
              transformRow[minIndexValue * 3 + 2] += vectorCoefficients[minIndexValue] * vectorCoefficients[2] * pointYScale;
            }
          }
          bestYCandidate = Math.abs(minDistanceCandidate - targetYCoordinate);
          bestXCandidate = Math.abs(candidateXCoordinate - targetXCoordinate);
          if (bestYCandidate <= 0.5 && bestXCandidate <= 0.5) {
            pointSet.meshVertexBuffer.polygonVertices[currentSampleIndex << 1] = minDistanceCandidate + scale;
            pointSet.meshVertexBuffer.polygonVertices[(currentSampleIndex << 1) + 1] = candidateXCoordinate + scaleOffset;
            continue;
          }
          candidateY = evalSurface(transformRow, targetYCoordinate, targetXCoordinate);
          bestDistanceBound = targetYCoordinate;
          selectedXCoordinate = targetXCoordinate;
          if (transformRow[0] != 0) {
            for (scanIndex = 0; scanIndex < 2; scanIndex++) {
              candidateXCoordinate = targetXCoordinate - 0.5 + scanIndex;
              minDistanceCandidate = -(transformRow[1] * candidateXCoordinate + transformRow[2]) / transformRow[0];
              bestYCandidate = Math.abs(minDistanceCandidate - targetYCoordinate);
              bestDistanceAlt = evalSurface(transformRow, minDistanceCandidate, candidateXCoordinate);
              if (bestYCandidate <= 0.5 && bestDistanceAlt < candidateY) {
                candidateY = bestDistanceAlt;
                bestDistanceBound = minDistanceCandidate;
                selectedXCoordinate = candidateXCoordinate;
              }
            }
          }
          if (transformRow[4] != 0) {
            for (scanIndex = 0; scanIndex < 2; scanIndex++) {
              minDistanceCandidate = targetYCoordinate - 0.5 + scanIndex;
              candidateXCoordinate = -(transformRow[3] * minDistanceCandidate + transformRow[5]) / transformRow[4];
              bestXCandidate = Math.abs(candidateXCoordinate - targetXCoordinate);
              bestDistanceAlt = evalSurface(transformRow, minDistanceCandidate, candidateXCoordinate);
              if (bestXCandidate <= 0.5 && bestDistanceAlt < candidateY) {
                candidateY = bestDistanceAlt;
                bestDistanceBound = minDistanceCandidate;
                selectedXCoordinate = candidateXCoordinate;
              }
            }
          }
          for (minIndexValue = 0; minIndexValue < 2; minIndexValue++) {
            for (bestDistance = 0; bestDistance < 2; bestDistance++) {
              minDistanceCandidate = targetYCoordinate - 0.5 + minIndexValue;
              candidateXCoordinate = targetXCoordinate - 0.5 + bestDistance;
              bestDistanceAlt = evalSurface(transformRow, minDistanceCandidate, candidateXCoordinate);
              if (bestDistanceAlt < candidateY) {
                candidateY = bestDistanceAlt;
                bestDistanceBound = minDistanceCandidate;
                selectedXCoordinate = candidateXCoordinate;
              }
            }
          }
          pointSet.meshVertexBuffer.polygonVertices[currentSampleIndex << 1] = bestDistanceBound + scale;
          pointSet.meshVertexBuffer.polygonVertices[(currentSampleIndex << 1) + 1] = selectedXCoordinate + scaleOffset;
        }
      }
      function smoothPolygonToBeziers(meshContext) {
        const segmentCount = meshContext.meshVertexBuffer.segmentCount;
        const vertexData = meshContext.meshVertexBuffer;
        let segmentIndex;
        let nextZIndex;
        let nextLIndex;
        let wDistanceScale;
        let denominator;
        let alpha;
        let unusedLocal;
        let tempValue;
        let unusedValue;
        for (segmentIndex = 0; segmentIndex < segmentCount; segmentIndex++) {
          nextZIndex = wrapIndex(segmentIndex + 1, segmentCount);
          nextLIndex = wrapIndex(segmentIndex + 2, segmentCount);
          const xCoord = vertexData.polygonVertices[segmentIndex << 1];
          const qCoord = vertexData.polygonVertices[(segmentIndex << 1) + 1];
          const kCoord = vertexData.polygonVertices[nextLIndex << 1];
          const gCoord = vertexData.polygonVertices[(nextLIndex << 1) + 1];
          const tCoord = vertexData.polygonVertices[nextZIndex << 1];
          const xzCoord = vertexData.polygonVertices[(nextZIndex << 1) + 1];
          const bValue = curveWeights(0.5, kCoord, tCoord);
          const tScale = curveWeights(0.5, gCoord, xzCoord);
          denominator = curveBlendFactor(xCoord, qCoord, kCoord, gCoord);
          if (denominator != 0) {
            wDistanceScale = determinant(tCoord - xCoord, xzCoord - qCoord, kCoord - xCoord, gCoord - qCoord) / denominator;
            wDistanceScale = Math.abs(wDistanceScale);
            alpha = wDistanceScale > 1 ? 1 - 1 / wDistanceScale : 0;
            alpha = alpha * (1 / 0.75);
          } else {
            alpha = 4 / 3;
          }
          vertexData.unclampedAlphas[nextZIndex] = alpha;
          const vWeight = 3 * nextZIndex << 1;
          if (alpha >= blendThreshold.acJ) {
            vertexData.activeFilterCode[nextZIndex] = 0;
            vertexData.packedCurveNodes[vWeight + 0] = vertexData.packedCurveNodes[vWeight + 1] = 0;
            vertexData.packedCurveNodes[vWeight + 2] = tCoord;
            vertexData.packedCurveNodes[vWeight + 3] = xzCoord;
            vertexData.packedCurveNodes[vWeight + 4] = bValue;
            vertexData.packedCurveNodes[vWeight + 5] = tScale;
          } else {
            if (alpha < 0.55) {
              alpha = 0.55;
            } else if (alpha > 1) {
              alpha = 1;
            }
            const uMix = 0.5 + 0.5 * alpha;
            vertexData.activeFilterCode[nextZIndex] = 1;
            vertexData.packedCurveNodes[vWeight] = curveWeights(uMix, xCoord, tCoord);
            vertexData.packedCurveNodes[vWeight + 1] = curveWeights(uMix, qCoord, xzCoord);
            vertexData.packedCurveNodes[vWeight + 2] = curveWeights(uMix, kCoord, tCoord);
            vertexData.packedCurveNodes[vWeight + 3] = curveWeights(uMix, gCoord, xzCoord);
            vertexData.packedCurveNodes[vWeight + 4] = bValue;
            vertexData.packedCurveNodes[vWeight + 5] = tScale;
          }
          vertexData.alpha[nextZIndex] = alpha;
          vertexData.segmentBetas[nextZIndex] = 0.5;
        }
        vertexData.aio = 1;
      }
      function optimizeBezierCurves(curveNodeTable) {
        function CurveOptCandidate() {
          this.mergePenalty = 0;
          this.controlPoint1X = 0;
          this.controlPoint1Y = 0;
          this.controlPoint2X = 0;
          this.controlPoint2Y = 0;
          this.f3 = 0;
          this.curveOptBlendFactor = 0;
          this.alpha = 0;
        }
        function evaluateCurveMergeOpt(startIndex, rangeStart, rangeEnd, gY, ju, weightsByIndex, fS) {
          const nodeTableHandle = startIndex.meshVertexBuffer.segmentCount;
          const nodePackedValues = startIndex.meshVertexBuffer.packedCurveNodes;
          const interleavedCoordinates = startIndex.meshVertexBuffer.polygonVertices;
          if (rangeStart == rangeEnd) return 1;
          let currentNodeIndex = rangeStart;
          const nextIndex = wrapIndex(rangeStart + 1, nodeTableHandle);
          var nextWrappedIndex = wrapIndex(currentNodeIndex + 1, nodeTableHandle);
          const startX = interleavedCoordinates[rangeStart << 1];
          const startY = interleavedCoordinates[(rangeStart << 1) + 1];
          const nextCoordinateX = interleavedCoordinates[nextIndex << 1];
          const nextVertexY = interleavedCoordinates[(nextIndex << 1) + 1];
          const expectedWeight = weightsByIndex[nextWrappedIndex];
          if (expectedWeight == 0) return 1;
          var edgeCrossProduct = sampleIndex(startX - nextCoordinateX, startY - nextVertexY);
          for (currentNodeIndex = nextWrappedIndex; currentNodeIndex != rangeEnd; currentNodeIndex = nextWrappedIndex) {
            var nextWrappedIndex = wrapIndex(currentNodeIndex + 1, nodeTableHandle);
            const lookaheadIndex = wrapIndex(currentNodeIndex + 2, nodeTableHandle);
            var nextNodeX = interleavedCoordinates[nextWrappedIndex << 1];
            var nextNodeY = interleavedCoordinates[(nextWrappedIndex << 1) + 1];
            const lookaheadNodeX = interleavedCoordinates[lookaheadIndex << 1];
            const lookaheadNodeY = interleavedCoordinates[(lookaheadIndex << 1) + 1];
            if (weightsByIndex[nextWrappedIndex] != expectedWeight) return 1;
            if (Math.sign(determinant(nextCoordinateX - startX, nextVertexY - startY, lookaheadNodeX - nextNodeX, lookaheadNodeY - nextNodeY)) != expectedWeight) return 1;
            if (bilinearSum(nextCoordinateX - startX, nextVertexY - startY, lookaheadNodeX - nextNodeX, lookaheadNodeY - nextNodeY) < edgeCrossProduct * sampleIndex(nextNodeX - lookaheadNodeX, nextNodeY - lookaheadNodeY) * -0.999847695156) return 1;
          }
          var nodePackedValueOffset = wrapIndex(rangeStart, nodeTableHandle) * 3 + 2 << 1;
          var nextNodeDataOffset = wrapIndex(rangeStart + 1, nodeTableHandle) << 1;
          const rangeEndCoordinateOffset = wrapIndex(rangeEnd, nodeTableHandle) << 1;
          const rangeEndPackedOffset = wrapIndex(rangeEnd, nodeTableHandle) * 3 + 2 << 1;
          const threshold = nodePackedValues[nodePackedValueOffset];
          const valueLower = nodePackedValues[nodePackedValueOffset + 1];
          let blendedNextX = interleavedCoordinates[nextNodeDataOffset];
          let blendedNextY = interleavedCoordinates[nextNodeDataOffset + 1];
          let rangeEndNodeX = interleavedCoordinates[rangeEndCoordinateOffset];
          let rangeEndNodeY = interleavedCoordinates[rangeEndCoordinateOffset + 1];
          const rangeEndPackedX = nodePackedValues[rangeEndPackedOffset];
          const startPackedValue = nodePackedValues[rangeEndPackedOffset + 1];
          const weightDelta = interleavedCoordinates[0];
          const firstCoordinateY = interleavedCoordinates[1];
          nodePackedValueOffset = rangeEnd * 3 + 2 << 1;
          const rangeEndPackedValue = nodePackedValues[nodePackedValueOffset];
          const rangeEndPackedY = nodePackedValues[nodePackedValueOffset + 1];
          let indexDiff = fS[rangeEnd] - fS[rangeStart];
          indexDiff -= determinant(rangeEndPackedValue - weightDelta, rangeEndPackedY - firstCoordinateY, rangeEndPackedValue - weightDelta, rangeEndPackedY - firstCoordinateY) / 2;
          if (rangeStart >= rangeEnd) {
            indexDiff += fS[nodeTableHandle];
          }
          const blendedXOffset = blendedNextX - threshold;
          const blendedYDelta = blendedNextY - valueLower;
          const rangeEndXOffset = rangeEndNodeX - threshold;
          const rangeEndYOffset = rangeEndNodeY - valueLower;
          const endXOffset = rangeEndPackedX - threshold;
          const rangeEndValueOffset = startPackedValue - valueLower;
          const nextVertexX = determinant(blendedXOffset, blendedYDelta, rangeEndXOffset, rangeEndYOffset);
          const cornerOffsetDeterminant = determinant(blendedXOffset, blendedYDelta, endXOffset, rangeEndValueOffset);
          const cornerDeterminant = determinant(rangeEndXOffset, rangeEndYOffset, endXOffset, rangeEndValueOffset);
          const cornerDeterminantCombination = nextVertexX + cornerDeterminant - cornerOffsetDeterminant;
          if (cornerOffsetDeterminant == nextVertexX) return 1;
          let accumulatedWeight = cornerDeterminant / (cornerDeterminant - cornerDeterminantCombination);
          const secondBlendFactor = cornerOffsetDeterminant / (cornerOffsetDeterminant - nextVertexX);
          const blendNumerator = cornerOffsetDeterminant * accumulatedWeight / 2;
          if (blendNumerator == 0) return 1;
          const scaledDistance = indexDiff / blendNumerator;
          const temporaryValue = 2 - Math.sqrt(4 - scaledDistance / 0.3);
          gY.controlPoint1X = curveWeights(accumulatedWeight * temporaryValue, threshold, blendedNextX);
          gY.controlPoint1Y = curveWeights(accumulatedWeight * temporaryValue, valueLower, blendedNextY);
          gY.controlPoint2X = curveWeights(secondBlendFactor * temporaryValue, rangeEndPackedX, rangeEndNodeX);
          gY.controlPoint2Y = curveWeights(secondBlendFactor * temporaryValue, startPackedValue, rangeEndNodeY);
          gY.alpha = temporaryValue;
          gY.f3 = accumulatedWeight;
          gY.curveOptBlendFactor = secondBlendFactor;
          blendedNextX = gY.controlPoint1X;
          blendedNextY = gY.controlPoint1Y;
          rangeEndNodeX = gY.controlPoint2X;
          rangeEndNodeY = gY.controlPoint2Y;
          gY.mergePenalty = 0;
          for (currentNodeIndex = wrapIndex(rangeStart + 1, nodeTableHandle); currentNodeIndex != rangeEnd; currentNodeIndex = nextWrappedIndex) {
            nextWrappedIndex = wrapIndex(currentNodeIndex + 1, nodeTableHandle);
            const nodeX = interleavedCoordinates[currentNodeIndex << 1];
            const currentNodeY = interleavedCoordinates[(currentNodeIndex << 1) + 1];
            var nextNodeX = interleavedCoordinates[nextWrappedIndex << 1];
            var nextNodeY = interleavedCoordinates[(nextWrappedIndex << 1) + 1];
            accumulatedWeight = discriminantParam(blendedNextX - threshold, blendedNextY - valueLower, rangeEndNodeX - blendedNextX, rangeEndNodeY - blendedNextY, rangeEndPackedX - rangeEndNodeX, startPackedValue - rangeEndNodeY, nextNodeX - nodeX, nextNodeY - currentNodeY);
            if (accumulatedWeight < -0.5) return 1;
            var blendedX = evaluateBlend(accumulatedWeight, threshold, blendedNextX, rangeEndNodeX, rangeEndPackedX);
            var blendedValueY = evaluateBlend(accumulatedWeight, valueLower, blendedNextY, rangeEndNodeY, startPackedValue);
            var edgeCrossProduct = sampleIndex(nextNodeX - nodeX, nextNodeY - currentNodeY);
            if (edgeCrossProduct == 0) return 1;
            var id = determinant(nextNodeX - nodeX, nextNodeY - currentNodeY, blendedX - nodeX, blendedValueY - currentNodeY) / edgeCrossProduct;
            if (Math.abs(id) > ju) return 1;
            if (bilinearSum(nextNodeX - nodeX, nextNodeY - currentNodeY, blendedX - nodeX, blendedValueY - currentNodeY) < 0 || bilinearSum(nodeX - nextNodeX, currentNodeY - nextNodeY, blendedX - nextNodeX, blendedValueY - nextNodeY) < 0) {
              return 1;
            }
            gY.mergePenalty += id * id;
          }
          for (currentNodeIndex = rangeStart; currentNodeIndex != rangeEnd; currentNodeIndex = nextWrappedIndex) {
            nextWrappedIndex = wrapIndex(currentNodeIndex + 1, nodeTableHandle);
            var nodePackedValueOffset = currentNodeIndex * 3 + 2 << 1;
            var nextNodeDataOffset = nextWrappedIndex * 3 + 2 << 1;
            const endPackedValue = nodePackedValues[nodePackedValueOffset];
            const nodePackedY = nodePackedValues[nodePackedValueOffset + 1];
            const nextNodePackedValue = nodePackedValues[nextNodeDataOffset];
            const endIndex = nodePackedValues[nextNodeDataOffset + 1];
            accumulatedWeight = discriminantParam(blendedNextX - threshold, blendedNextY - valueLower, rangeEndNodeX - blendedNextX, rangeEndNodeY - blendedNextY, rangeEndPackedX - rangeEndNodeX, startPackedValue - rangeEndNodeY, nextNodePackedValue - endPackedValue, endIndex - nodePackedY);
            if (accumulatedWeight < -0.5) return 1;
            var blendedX = evaluateBlend(accumulatedWeight, threshold, blendedNextX, rangeEndNodeX, rangeEndPackedX);
            var blendedValueY = evaluateBlend(accumulatedWeight, valueLower, blendedNextY, rangeEndNodeY, startPackedValue);
            var edgeCrossProduct = sampleIndex(nextNodePackedValue - endPackedValue, endIndex - nodePackedY);
            if (edgeCrossProduct == 0) return 1;
            var id = determinant(nextNodePackedValue - endPackedValue, endIndex - nodePackedY, blendedX - endPackedValue, blendedValueY - nodePackedY) / edgeCrossProduct;
            let scaledEdgeContribution = determinant(nextNodePackedValue - endPackedValue, endIndex - nodePackedY, interleavedCoordinates[nextWrappedIndex << 1] - endPackedValue, interleavedCoordinates[(nextWrappedIndex << 1) + 1] - nodePackedY) / edgeCrossProduct;
            scaledEdgeContribution *= 0.75 * startIndex.meshVertexBuffer.alpha[nextWrappedIndex];
            if (scaledEdgeContribution < 0) {
              id = -id;
              scaledEdgeContribution = -scaledEdgeContribution;
            }
            if (id < scaledEdgeContribution - ju) return 1;
            if (id < scaledEdgeContribution) {
              gY.mergePenalty += (id - scaledEdgeContribution) * (id - scaledEdgeContribution);
            }
          }
          return 0;
        }
        const curveNodeIndexTable = curveNodeTable.meshVertexBuffer;
        const leftWeightThresholdIndex = curveNodeIndexTable.segmentCount;
        const curveNodeTableValue = curveNodeIndexTable.polygonVertices;
        const curveParameterIndex = new Array(leftWeightThresholdIndex + 1);
        const curveWeightScale = new Array(leftWeightThresholdIndex + 1);
        const rangeEndNodeIndexTable = new Array(leftWeightThresholdIndex + 1);
        const curveSelectionCandidates = new Array(leftWeightThresholdIndex + 1);
        let primaryNodeResult;
        let accumulatedDistance;
        let blendAccumulationWeight;
        let blendDecisionThreshold;
        let nodeAlphaWeight = new CurveOptCandidate();
        let unused;
        let rangeStartValue;
        let rangeEndValue;
        let blendStartPackedOffset;
        let segmentResultNode;
        let curveBoundaryValue;
        let curveBoundaryStartValue;
        const weightEdgeValue = new Array(leftWeightThresholdIndex);
        const cumulativeCurveAreaByBoundary = new Array(leftWeightThresholdIndex + 1);
        for (accumulatedDistance = 0; accumulatedDistance < leftWeightThresholdIndex; accumulatedDistance++) {
          if (curveNodeIndexTable.activeFilterCode[accumulatedDistance] == "CURVE") {
            const curveTypeIdFlag = curveNodeTableValue[wrapIndex(accumulatedDistance - 1, leftWeightThresholdIndex) << 1];
            const previousNodeY = curveNodeTableValue[(wrapIndex(accumulatedDistance - 1, leftWeightThresholdIndex) << 1) + 1];
            const currentNodeX = curveNodeTableValue[accumulatedDistance << 1];
            const curveOffsetSign = curveNodeTableValue[(accumulatedDistance << 1) + 1];
            const nextCurveX = curveNodeTableValue[wrapIndex(accumulatedDistance + 1, leftWeightThresholdIndex) << 1];
            const segmentStartParam = curveNodeTableValue[(wrapIndex(accumulatedDistance + 1, leftWeightThresholdIndex) << 1) + 1];
            weightEdgeValue[accumulatedDistance] = Math.sign(determinant(currentNodeX - curveTypeIdFlag, curveOffsetSign - previousNodeY, nextCurveX - currentNodeX, segmentStartParam - curveOffsetSign));
          } else {
            weightEdgeValue[accumulatedDistance] = 0;
          }
        }
        rangeEndValue = 0;
        cumulativeCurveAreaByBoundary[0] = 0;
        const curveStartCoordinate = curveNodeIndexTable.polygonVertices[0];
        const curveEndCoordinate = curveNodeIndexTable.polygonVertices[1];
        for (accumulatedDistance = 0; accumulatedDistance < leftWeightThresholdIndex; accumulatedDistance++) {
          rangeStartValue = wrapIndex(accumulatedDistance + 1, leftWeightThresholdIndex);
          if (curveNodeIndexTable.activeFilterCode[rangeStartValue] == "CURVE") {
            blendStartPackedOffset = curveNodeIndexTable.alpha[rangeStartValue];
            const curveNodePackedValue = accumulatedDistance * 3 + 2 << 1;
            const rangeStartPackedOffset = rangeStartValue * 3 + 2 << 1;
            const currentPackedPairComponent = curveNodeIndexTable.packedCurveNodes[curveNodePackedValue];
            const curveIndexDelta = curveNodeIndexTable.packedCurveNodes[curveNodePackedValue + 1];
            const curveStartX = curveNodeTableValue[rangeStartValue << 1];
            const curveStartY = curveNodeTableValue[(rangeStartValue << 1) + 1];
            const curveIndexDistance = curveNodeIndexTable.packedCurveNodes[rangeStartPackedOffset];
            const successorPackedPairComponent = curveNodeIndexTable.packedCurveNodes[rangeStartPackedOffset + 1];
            rangeEndValue += 0.3 * blendStartPackedOffset * (4 - blendStartPackedOffset) * determinant(curveStartX - currentPackedPairComponent, curveStartY - curveIndexDelta, curveIndexDistance - currentPackedPairComponent, successorPackedPairComponent - curveIndexDelta) / 2;
            rangeEndValue += determinant(currentPackedPairComponent - curveStartCoordinate, curveIndexDelta - curveEndCoordinate, curveIndexDistance - curveStartCoordinate, successorPackedPairComponent - curveEndCoordinate) / 2;
          }
          cumulativeCurveAreaByBoundary[accumulatedDistance + 1] = rangeEndValue;
        }
        curveParameterIndex[0] = -1;
        curveWeightScale[0] = 0;
        rangeEndNodeIndexTable[0] = 0;
        for (blendAccumulationWeight = 1; blendAccumulationWeight <= leftWeightThresholdIndex; blendAccumulationWeight++) {
          curveParameterIndex[blendAccumulationWeight] = blendAccumulationWeight - 1;
          curveWeightScale[blendAccumulationWeight] = curveWeightScale[blendAccumulationWeight - 1];
          rangeEndNodeIndexTable[blendAccumulationWeight] = rangeEndNodeIndexTable[blendAccumulationWeight - 1] + 1;
          for (accumulatedDistance = blendAccumulationWeight - 2; accumulatedDistance >= 0; accumulatedDistance--) {
            blendDecisionThreshold = evaluateCurveMergeOpt(curveNodeTable, accumulatedDistance, wrapIndex(blendAccumulationWeight, leftWeightThresholdIndex), nodeAlphaWeight, blendThreshold.aoe, weightEdgeValue, cumulativeCurveAreaByBoundary);
            if (blendDecisionThreshold) {
              break;
            }
            if (rangeEndNodeIndexTable[blendAccumulationWeight] > rangeEndNodeIndexTable[accumulatedDistance] + 1 || rangeEndNodeIndexTable[blendAccumulationWeight] == rangeEndNodeIndexTable[accumulatedDistance] + 1 && curveWeightScale[blendAccumulationWeight] > curveWeightScale[accumulatedDistance] + nodeAlphaWeight.mergePenalty) {
              curveParameterIndex[blendAccumulationWeight] = accumulatedDistance;
              curveWeightScale[blendAccumulationWeight] = curveWeightScale[accumulatedDistance] + nodeAlphaWeight.mergePenalty;
              rangeEndNodeIndexTable[blendAccumulationWeight] = rangeEndNodeIndexTable[accumulatedDistance] + 1;
              curveSelectionCandidates[blendAccumulationWeight] = nodeAlphaWeight;
              nodeAlphaWeight = new CurveOptCandidate();
            }
          }
        }
        primaryNodeResult = rangeEndNodeIndexTable[leftWeightThresholdIndex];
        segmentResultNode = new vertexFrameBuffer(primaryNodeResult);
        curveBoundaryValue = new Array(primaryNodeResult);
        curveBoundaryStartValue = new Array(primaryNodeResult);
        blendAccumulationWeight = leftWeightThresholdIndex;
        for (accumulatedDistance = primaryNodeResult - 1; accumulatedDistance >= 0; accumulatedDistance--) {
          const loopIndexValue = wrapIndex(blendAccumulationWeight, leftWeightThresholdIndex);
          const resultNodePackedOffset = accumulatedDistance * 3 + 0 << 1;
          const sourceNodePackedOffset = loopIndexValue * 3 + 0 << 1;
          if (curveParameterIndex[blendAccumulationWeight] == blendAccumulationWeight - 1) {
            segmentResultNode.activeFilterCode[accumulatedDistance] = curveNodeIndexTable.activeFilterCode[loopIndexValue];
            segmentResultNode.packedCurveNodes[resultNodePackedOffset] = curveNodeIndexTable.packedCurveNodes[sourceNodePackedOffset];
            segmentResultNode.packedCurveNodes[resultNodePackedOffset + 1] = curveNodeIndexTable.packedCurveNodes[sourceNodePackedOffset + 1];
            segmentResultNode.packedCurveNodes[resultNodePackedOffset + 2] = curveNodeIndexTable.packedCurveNodes[sourceNodePackedOffset + 2];
            segmentResultNode.packedCurveNodes[resultNodePackedOffset + 3] = curveNodeIndexTable.packedCurveNodes[sourceNodePackedOffset + 3];
            segmentResultNode.packedCurveNodes[resultNodePackedOffset + 4] = curveNodeIndexTable.packedCurveNodes[sourceNodePackedOffset + 4];
            segmentResultNode.packedCurveNodes[resultNodePackedOffset + 5] = curveNodeIndexTable.packedCurveNodes[sourceNodePackedOffset + 5];
            segmentResultNode.polygonVertices[accumulatedDistance << 1] = curveNodeIndexTable.polygonVertices[loopIndexValue << 1];
            segmentResultNode.polygonVertices[(accumulatedDistance << 1) + 1] = curveNodeIndexTable.polygonVertices[(loopIndexValue << 1) + 1];
            segmentResultNode.alpha[accumulatedDistance] = curveNodeIndexTable.alpha[loopIndexValue];
            segmentResultNode.unclampedAlphas[accumulatedDistance] = curveNodeIndexTable.unclampedAlphas[loopIndexValue];
            segmentResultNode.segmentBetas[accumulatedDistance] = curveNodeIndexTable.segmentBetas[loopIndexValue];
            curveBoundaryValue[accumulatedDistance] = curveBoundaryStartValue[accumulatedDistance] = 1;
          } else {
            segmentResultNode.activeFilterCode[accumulatedDistance] = "CURVE";
            segmentResultNode.packedCurveNodes[resultNodePackedOffset] = curveSelectionCandidates[blendAccumulationWeight].controlPoint1X;
            segmentResultNode.packedCurveNodes[resultNodePackedOffset + 1] = curveSelectionCandidates[blendAccumulationWeight].controlPoint1Y;
            segmentResultNode.packedCurveNodes[resultNodePackedOffset + 2] = curveSelectionCandidates[blendAccumulationWeight].controlPoint2X;
            segmentResultNode.packedCurveNodes[resultNodePackedOffset + 3] = curveSelectionCandidates[blendAccumulationWeight].controlPoint2Y;
            segmentResultNode.packedCurveNodes[resultNodePackedOffset + 4] = curveNodeIndexTable.packedCurveNodes[sourceNodePackedOffset + 4];
            segmentResultNode.packedCurveNodes[resultNodePackedOffset + 5] = curveNodeIndexTable.packedCurveNodes[sourceNodePackedOffset + 5];
            segmentResultNode.polygonVertices[accumulatedDistance << 1] = curveWeights(curveSelectionCandidates[blendAccumulationWeight].curveOptBlendFactor, curveNodeIndexTable.packedCurveNodes[sourceNodePackedOffset + 4], curveNodeTableValue[loopIndexValue << 1]);
            segmentResultNode.polygonVertices[(accumulatedDistance << 1) + 1] = curveWeights(curveSelectionCandidates[blendAccumulationWeight].curveOptBlendFactor, curveNodeIndexTable.packedCurveNodes[sourceNodePackedOffset + 5], curveNodeTableValue[(loopIndexValue << 1) + 1]);
            segmentResultNode.alpha[accumulatedDistance] = curveSelectionCandidates[blendAccumulationWeight].alpha;
            segmentResultNode.unclampedAlphas[accumulatedDistance] = curveSelectionCandidates[blendAccumulationWeight].alpha;
            curveBoundaryValue[accumulatedDistance] = curveSelectionCandidates[blendAccumulationWeight].curveOptBlendFactor;
            curveBoundaryStartValue[accumulatedDistance] = curveSelectionCandidates[blendAccumulationWeight].f3;
          }
          blendAccumulationWeight = curveParameterIndex[blendAccumulationWeight];
        }
        for (accumulatedDistance = 0; accumulatedDistance < primaryNodeResult; accumulatedDistance++) {
          rangeStartValue = wrapIndex(accumulatedDistance + 1, primaryNodeResult);
          segmentResultNode.segmentBetas[accumulatedDistance] = curveBoundaryValue[accumulatedDistance] / (curveBoundaryValue[accumulatedDistance] + curveBoundaryStartValue[rangeStartValue]);
        }
        segmentResultNode.aio = 1;
        curveNodeTable.meshVertexBuffer = segmentResultNode;
      }
      for (let geometryIndex = 0; geometryIndex < geometryCollection.length; geometryIndex++) {
        var geometry = geometryCollection[geometryIndex];
        computePathPrefixSums(geometry);
        computeStraightSegments(geometry);
        findOptimalPolygon(geometry);
        adjustPolygonVertices(geometry);
        smoothPolygonToBeziers(geometry);
        if (blendThreshold.aGe) optimizeBezierCurves(geometry);
      }
    }
    return {
      ai5: traceBitmapContours,
      auK: tracePotracePolygons
    };
  })();
  regionProcessor.traceAndFitRegionContours = function(ai5PrimaryInput, ai5SecondaryInput, alpha, $) {
    const options = {
      EP: "minority",
      a9N: $,
      aGe: true,
      acJ: 1,
      aoe: 0.2
    };
    const computedValue = regionProcessor.ai5(ai5PrimaryInput, ai5SecondaryInput, alpha, options);
    regionProcessor.auK(computedValue, options);
    return computedValue;
  };
  regionProcessor.collectLayerEntries = function(entries) {
    const push = [];
    for (let item = 0; item < entries.length; item++) {
      const entry = entries[item];
      const pathData = entry.meshVertexBuffer;
      const pathCommands = ["M"];
      const pathCoordinates = [pathData.packedCurveNodes[(pathData.segmentCount - 1) * 6 + 4], pathData.packedCurveNodes[(pathData.segmentCount - 1) * 6 + 5]];
      for (let itemIndex = 0; itemIndex < pathData.segmentCount; itemIndex++) {
        const coordinateOffset = itemIndex * 6;
        if (pathData.activeFilterCode[itemIndex] == 1) {
          pathCommands.push("C");
          for (var itemNum = 0; itemNum < 6; itemNum++) pathCoordinates.push(pathData.packedCurveNodes[coordinateOffset + itemNum]);
        } else if (pathData.activeFilterCode[itemIndex] == 0) {
          pathCommands.push("L");
          for (var itemNum = 2; itemNum < 4; itemNum++) pathCoordinates.push(pathData.packedCurveNodes[coordinateOffset + itemNum]);
        }
      }
      pathCommands.push("Z");
      push.push({
        parent: entry.parent,
        color: entry.color,
        path: {
          p: pathCoordinates,
          I: pathCommands
        }
      });
    }
    return push;
  };
  regionProcessor.isPointInPolygon = function(entries, xCoordinate, alpha) {
    const bias = entries.length >> 1;
    let blend;
    let record = entries[2 * bias - 3] - alpha;
    let bits = entries[2 * bias - 2] - xCoordinate;
    let flag = entries[2 * bias - 1] - alpha;
    let edgeDirection = flag > record;
    let mask = 0;
    for (var item = 0; item < bias; item++) {
      blend = bits;
      record = flag;
      bits = entries[2 * item] - xCoordinate;
      flag = entries[2 * item + 1] - alpha;
      if (record == flag) continue;
      edgeDirection = flag > record;
    }
    for (var item = 0; item < bias; item++) {
      blend = bits;
      record = flag;
      bits = entries[2 * item] - xCoordinate;
      flag = entries[2 * item + 1] - alpha;
      if (record < 0 && flag < 0) continue;
      if (record > 0 && flag > 0) continue;
      if (blend < 0 && bits < 0) continue;
      if (record == flag && Math.min(blend, bits) <= 0) return true;
      if (record == flag) continue;
      const intersectionCoordinate = blend + (bits - blend) * -record / (flag - record);
      if (intersectionCoordinate == 0) return true;
      if (intersectionCoordinate > 0) mask++;
      if (record == 0 && edgeDirection && flag > record) mask--;
      if (record == 0 && !edgeDirection && flag < record) mask--;
      edgeDirection = flag > record;
    }
    return (mask & 1) == 1;
  };
  regionProcessor.fill = function(startIndex, sourceArray, rowStride, fillValue) {
    const targetValue = sourceArray[startIndex];
    const workQueue = [startIndex];
    let queueIndex = 0;
    while (queueIndex < workQueue.length) {
      const frontCellValue = workQueue[queueIndex];
      queueIndex++;
      sourceArray[frontCellValue] = fillValue;
      if (sourceArray[frontCellValue - rowStride] == targetValue) {
        workQueue.push(frontCellValue - rowStride);
        sourceArray[frontCellValue - rowStride] = 254;
      }
      if (sourceArray[frontCellValue - 1] == targetValue) {
        workQueue.push(frontCellValue - 1);
        sourceArray[frontCellValue - 1] = 254;
      }
      if (sourceArray[frontCellValue + 1] == targetValue) {
        workQueue.push(frontCellValue + 1);
        sourceArray[frontCellValue + 1] = 254;
      }
      if (sourceArray[frontCellValue + rowStride] == targetValue) {
        workQueue.push(frontCellValue + rowStride);
        sourceArray[frontCellValue + rowStride] = 254;
      }
    }
  };
  dimensionIndex = (function() {
    function unitIntervalClamp(clampedValue) {
      return Math.max(0, Math.min(1, clampedValue));
    }
    function curveBlendFactor(blendFactor, exponent) {
      const magnitude = exponent < 0 ? -exponent : exponent;
      if (blendFactor > 1) blendFactor = 0.99;
      blendFactor = blendFactor * 0.99;
      const weight = Math.pow(magnitude / 5, 0.16);
      let curveExponent = Math.pow(2, magnitude < 1 ? magnitude : 1 + (magnitude - 1) * 0.8);
      if (exponent < 0) curveExponent = 1 / curveExponent;
      blendFactor = weight * (1 - Math.pow(1 - blendFactor, curveExponent)) + (1 - weight) * blendFactor;
      return blendFactor;
    }
    function cosineEasedBlend(normalizedAmount, blendPercentage) {
      const blendRatio = blendPercentage / 100;
      normalizedAmount = normalizedAmount * 0.99;
      normalizedAmount = blendRatio * (0.5 - 0.5 * Math.cos(normalizedAmount * Math.PI)) + (1 - blendRatio) * normalizedAmount;
      return normalizedAmount;
    }
    function percentComponentAdjust(normalizedComponent, adjustmentPercent) {
      const scaledAdjustment = adjustmentPercent * 0.01;
      const adjustmentMagnitude = Math.abs(scaledAdjustment);
      if (adjustmentPercent < 0) normalizedComponent = Math.max(0, -adjustmentMagnitude * 0.33 + normalizedComponent * (1 + adjustmentMagnitude * 0.33));
      else {
        const quarterPointOutput = 0.25 + 0.15 * adjustmentMagnitude;
        if (normalizedComponent < 0.25) normalizedComponent *= quarterPointOutput / 0.25;
        else normalizedComponent = quarterPointOutput + (1 - quarterPointOutput) * ((normalizedComponent - 0.25) / (1 - 0.25));
      }
      return normalizedComponent;
    }
    function alpha(amount, adjustmentRate) {
      if (adjustmentRate < 0) amount = amount * (1 + 862e-6 * adjustmentRate);
      else amount = amount * (1 + 0.012 * adjustmentRate);
      return amount;
    }
    var sourceColorTransformBias = util2.l8.rotateBoundsQuad(1, 1, 1, -0.3);
    var sourceColorTransformMultiplier = util2.l8.invertTransformOrBuffer(sourceColorTransformBias);
    function matrixColorTransform(array, targetArray, modeFlags, blendMatrix, offsetVector, alphaVector, gammaVector, transformParams, enableFirstFilter, enableSecondFilter) {
      let firstColorComponent = array[modeFlags];
      let greenComponent = array[modeFlags + 1];
      let blueComponent = array[modeFlags + 2];
      var scaledComponents = util2.l8.multiplyVec4(sourceColorTransformBias, [firstColorComponent, greenComponent, blueComponent, 1]);
      firstColorComponent = scaledComponents[0];
      greenComponent = scaledComponents[1];
      blueComponent = scaledComponents[2];
      firstColorComponent = curveBlendFactor(firstColorComponent, blendMatrix);
      greenComponent = curveBlendFactor(greenComponent, blendMatrix);
      blueComponent = curveBlendFactor(blueComponent, blendMatrix);
      var scaledComponents = util2.l8.multiplyVec4(sourceColorTransformMultiplier, [firstColorComponent, greenComponent, blueComponent, 1]);
      firstColorComponent = scaledComponents[0];
      greenComponent = scaledComponents[1];
      blueComponent = scaledComponents[2];
      firstColorComponent = unitIntervalClamp(firstColorComponent);
      greenComponent = unitIntervalClamp(greenComponent);
      blueComponent = unitIntervalClamp(blueComponent);
      firstColorComponent = cosineEasedBlend(firstColorComponent, offsetVector);
      greenComponent = cosineEasedBlend(greenComponent, offsetVector);
      blueComponent = cosineEasedBlend(blueComponent, offsetVector);
      firstColorComponent = percentComponentAdjust(firstColorComponent, gammaVector);
      greenComponent = percentComponentAdjust(greenComponent, gammaVector);
      blueComponent = percentComponentAdjust(blueComponent, gammaVector);
      firstColorComponent = alpha(firstColorComponent, alphaVector);
      greenComponent = alpha(greenComponent, alphaVector);
      blueComponent = alpha(blueComponent, alphaVector);
      const tempComponents = adjustmentCatalog.applyWhiteBalanceTransform(firstColorComponent, greenComponent, blueComponent, transformParams);
      firstColorComponent = tempComponents[0];
      greenComponent = tempComponents[1];
      blueComponent = tempComponents[2];
      firstColorComponent = unitIntervalClamp(firstColorComponent);
      greenComponent = unitIntervalClamp(greenComponent);
      blueComponent = unitIntervalClamp(blueComponent);
      if (enableFirstFilter || enableSecondFilter) {
        const outputComponents = new Float32Array(4);
        const state = new layoutRect2(0, 0, 1, 1);
        outputComponents[0] = firstColorComponent;
        outputComponents[1] = greenComponent;
        outputComponents[2] = blueComponent;
        if (enableFirstFilter) adjustmentTypeDefinitions2.applyToBuffer(enableFirstFilter, outputComponents, outputComponents, state);
        if (enableSecondFilter) adjustmentTypeDefinitions2.applyToBuffer(enableSecondFilter, outputComponents, outputComponents, state);
        firstColorComponent = outputComponents[0];
        greenComponent = outputComponents[1];
        blueComponent = outputComponents[2];
      }
      targetArray[modeFlags] = firstColorComponent;
      targetArray[modeFlags + 1] = greenComponent;
      targetArray[modeFlags + 2] = blueComponent;
    }
    function result(destinationSurface, sourceHeight, sourceWidth, luminanceChannelConfig, colorTransformSettings) {
      let curvAdjustment = colorTransformSettings.Ex12 ? colorTransformSettings.Ex12.v : 0;
      const vibranceAdjustment = colorTransformSettings.Cr12 ? colorTransformSettings.Cr12.v : 0;
      const whiteningAdjustment = colorTransformSettings.Wh12 ? colorTransformSettings.Wh12.v : 0;
      const blackBoostAdjustment = colorTransformSettings.Bk12 ? colorTransformSettings.Bk12.v : 0;
      const tempShift = colorTransformSettings.Temp ? colorTransformSettings.Temp.v : 0;
      const tintShift = colorTransformSettings.Tint ? colorTransformSettings.Tint.v : 0;
      const vibrationStrength = colorTransformSettings.Vibr ? colorTransformSettings.Vibr.v : 0;
      const startOffset = colorTransformSettings.Strt ? colorTransformSettings.Strt.v : 0;
      const channelMapping = adjustmentCatalog.buildTemperatureTintWhiteBalanceParams(tempShift, tintShift);
      let vibranceLut = null;
      let curvLut = null;
      curvAdjustment += channelMapping.akG;
      if (vibrationStrength != 0 || startOffset != 0) vibranceLut = adjustmentTypeDefinitions2.buildAdjustmentEffect("vibA", {
        Strt: colorTransformSettings.Strt,
        vibrance: colorTransformSettings.Vibr
      });
      if (colorTransformSettings.Crv) {
        const intermediateCurveConfig = filterCatalog.createDefaultConfig("curv");
        let hasCurvChannel = false;
        for (let channelIndex = 0; channelIndex < 4; channelIndex++) {
          const curveBase = ["Crv", "CrvR", "CrvG", "CrvB"][channelIndex];
          if (colorTransformSettings[curveBase] == null) continue;
          const pixelChannelConfig = colorTransformSettings[curveBase].v;
          const yellowChannelLut = [];
          const lumaRedWeightArray = [];
          for (var workingBuffer = 0; workingBuffer < pixelChannelConfig.length; workingBuffer += 2) {
            var lutParameterA = pixelChannelConfig[workingBuffer].v;
            var lutParameterB = pixelChannelConfig[workingBuffer + 1].v;
            lumaRedWeightArray.push(lutParameterA, lutParameterB);
            yellowChannelLut.push(util2.xD.makeCurvePointDescriptor(lutParameterA, lutParameterB, true));
          }
          if (lumaRedWeightArray.join("-") == "0-0-255-255") continue;
          curveUtil.setChannelAdjustmentEntry(intermediateCurveConfig, channelIndex, yellowChannelLut);
          hasCurvChannel = true;
        }
        if (hasCurvChannel) curvLut = adjustmentTypeDefinitions2.buildAdjustmentEffect("curv", intermediateCurveConfig);
      }
      var currentColorAdjustments = Date.now();
      if (luminanceChannelConfig != destinationSurface) luminanceChannelConfig.set(destinationSurface);
      if (curvAdjustment != 0 || vibranceAdjustment != 0 || whiteningAdjustment != 0 || blackBoostAdjustment != 0 || tempShift != 0 || tintShift != 0 || vibranceLut || curvLut) {
        console.log(curvAdjustment, vibranceAdjustment, whiteningAdjustment, blackBoostAdjustment, tempShift, tintShift, vibranceLut);
        const sourceCurveStart = 17;
        const curveRangeEnd = 1 / (sourceCurveStart - 1);
        const curveOffset = sourceCurveStart * sourceCurveStart * sourceCurveStart;
        const curvLutBuilder = new Array(curveOffset * 3);
        for (var lutIndex = 0; lutIndex < sourceCurveStart; lutIndex++)
          for (var lutRowOffset = 0; lutRowOffset < sourceCurveStart; lutRowOffset++)
            for (var lutColumnOffset = 0; lutColumnOffset < sourceCurveStart; lutColumnOffset++) {
              var workingBuffer = lutIndex * sourceCurveStart * sourceCurveStart + lutRowOffset * sourceCurveStart + lutColumnOffset;
              const gammaAdjustedValue = workingBuffer * 3;
              curvLutBuilder[gammaAdjustedValue] = lutIndex * curveRangeEnd;
              curvLutBuilder[gammaAdjustedValue + 1] = lutRowOffset * curveRangeEnd;
              curvLutBuilder[gammaAdjustedValue + 2] = lutColumnOffset * curveRangeEnd;
            }
        for (var workingBuffer = 0; workingBuffer < curveOffset; workingBuffer++) matrixColorTransform(curvLutBuilder, curvLutBuilder, workingBuffer * 3, curvAdjustment, vibranceAdjustment, whiteningAdjustment, blackBoostAdjustment, channelMapping, vibranceLut, curvLut);
        console.log(Date.now() - currentColorAdjustments, "making LUT");
        currentColorAdjustments = Date.now();
        ICC.U.applyLUT(curvLutBuilder, sourceCurveStart, luminanceChannelConfig, luminanceChannelConfig);
        console.log(Date.now() - currentColorAdjustments, "applying LUT");
        currentColorAdjustments = Date.now();
      }
      const hueAdjust = (colorTransformSettings.Hi12 ? colorTransformSettings.Hi12.v : 0) * 0.01;
      const lightnessAdjust = (colorTransformSettings.Sh12 ? colorTransformSettings.Sh12.v : 0) * 0.01;
      if (hueAdjust != 0 || lightnessAdjust != 0) {
        var currentColorAdjustments = Date.now();
        var enableColorAdjustmentTimingLogs = false;
        var tempLookup = util2.allocatePixelBuffer(sourceHeight * sourceWidth, 32);
        const channelBufferLength = luminanceChannelConfig.length;
        const luminanceNoiseReductionStrength = 0.3;
        const isMidpointNotZero = 0.59;
        const blueLumaWeight = 0.11;
        for (var workingBuffer = 0; workingBuffer < channelBufferLength; workingBuffer += 4) {
          var pixelRChannelOffset = luminanceChannelConfig[workingBuffer + 0] * luminanceNoiseReductionStrength + luminanceChannelConfig[workingBuffer + 1] * isMidpointNotZero + luminanceChannelConfig[workingBuffer + 2] * blueLumaWeight;
          tempLookup[workingBuffer >> 2] = pixelRChannelOffset < 0.3 ? lightnessAdjust * 3 * (0.3 - pixelRChannelOffset) : hueAdjust * 0.7 * (pixelRChannelOffset - 0.3);
        }
        if (enableColorAdjustmentTimingLogs) console.log(0, Date.now() - currentColorAdjustments);
        currentColorAdjustments = Date.now();
        util2.jF.applyMultiPassBoxBlur(tempLookup, new layoutRect2(0, 0, sourceHeight, sourceWidth), 8);
        if (enableColorAdjustmentTimingLogs) console.log(1, Date.now() - currentColorAdjustments);
        currentColorAdjustments = Date.now();
        for (var lutParameterB = 0; lutParameterB < sourceWidth; lutParameterB++)
          for (var lutParameterA = 0; lutParameterA < sourceHeight; lutParameterA++) {
            var workingBuffer = lutParameterB * sourceHeight + lutParameterA;
            var lumaValues = workingBuffer * 4;
            const interpolatedValue = 1 + tempLookup[workingBuffer];
            luminanceChannelConfig[lumaValues] = unitIntervalClamp(luminanceChannelConfig[lumaValues] * interpolatedValue);
            luminanceChannelConfig[lumaValues + 1] = unitIntervalClamp(luminanceChannelConfig[lumaValues + 1] * interpolatedValue);
            luminanceChannelConfig[lumaValues + 2] = unitIntervalClamp(luminanceChannelConfig[lumaValues + 2] * interpolatedValue);
          }
        if (enableColorAdjustmentTimingLogs) console.log(2, Date.now() - currentColorAdjustments, sourceHeight, sourceWidth);
        currentColorAdjustments = Date.now();
      }
      const sampleLuma = (colorTransformSettings.CrTx ? colorTransformSettings.CrTx.v : 0) * 0.01;
      const localContrastStrength = (colorTransformSettings.Cl12 ? colorTransformSettings.Cl12.v : 0) * 0.01;
      const dehazeAdjustment = (colorTransformSettings.Dhze ? colorTransformSettings.Dhze.v : 0) * 0.01;
      if (sampleLuma != 0 || localContrastStrength != 0) {
        var tempLookup = util2.allocatePixelBuffer(sourceHeight * sourceWidth, 32);
        for (var workingBuffer = 0; workingBuffer < luminanceChannelConfig.length; workingBuffer += 4) tempLookup[workingBuffer >> 2] = (luminanceChannelConfig[workingBuffer + 0] + luminanceChannelConfig[workingBuffer + 1] + luminanceChannelConfig[workingBuffer + 2]) * 0.333333;
        const curveLookupFn = tempLookup.slice(0);
        util2.jF.applyMultiPassBoxBlur(curveLookupFn, new layoutRect2(0, 0, sourceHeight, sourceWidth), 16);
        if (enableColorAdjustmentTimingLogs) console.log(1, Date.now() - currentColorAdjustments);
        currentColorAdjustments = Date.now();
        for (var lutParameterB = 0; lutParameterB < sourceWidth; lutParameterB++)
          for (var lutParameterA = 0; lutParameterA < sourceHeight; lutParameterA++) {
            var workingBuffer = lutParameterB * sourceHeight + lutParameterA;
            var lumaValues = workingBuffer * 4;
            var pixelRChannelOffset = tempLookup[workingBuffer];
            const blurredLuminanceValue = curveLookupFn[workingBuffer];
            var lutIndex = luminanceChannelConfig[lumaValues];
            var lutRowOffset = luminanceChannelConfig[lumaValues + 1];
            var lutColumnOffset = luminanceChannelConfig[lumaValues + 2];
            const luminanceAdjustmentDelta = blurredLuminanceValue + (pixelRChannelOffset - blurredLuminanceValue) * (1 + sampleLuma * 0.3) - pixelRChannelOffset;
            lutIndex = lutIndex + luminanceAdjustmentDelta;
            lutRowOffset = lutRowOffset + luminanceAdjustmentDelta;
            lutColumnOffset = lutColumnOffset + luminanceAdjustmentDelta;
            lutIndex = lutIndex * (1 + localContrastStrength * (pixelRChannelOffset - blurredLuminanceValue));
            lutRowOffset = lutRowOffset * (1 + localContrastStrength * (pixelRChannelOffset - blurredLuminanceValue));
            lutColumnOffset = lutColumnOffset * (1 + localContrastStrength * (pixelRChannelOffset - blurredLuminanceValue));
            luminanceChannelConfig[lumaValues] = unitIntervalClamp(lutIndex);
            luminanceChannelConfig[lumaValues + 1] = unitIntervalClamp(lutRowOffset);
            luminanceChannelConfig[lumaValues + 2] = unitIntervalClamp(lutColumnOffset);
          }
      }
      const pixelCountAdjustment = sourceHeight * sourceWidth;
      if (dehazeAdjustment != 0) {
        var currentColorAdjustments = Date.now();
        let contrastAdjustmentMask = util2.allocatePixelBuffer(pixelCountAdjustment);
        var tempLookup = util2.allocatePixelBuffer(pixelCountAdjustment);
        let maximumAdjustmentPixelIndex = 0;
        for (var workingBuffer = 0; workingBuffer < pixelCountAdjustment; workingBuffer++) {
          var lumaValues = workingBuffer << 2;
          contrastAdjustmentMask[workingBuffer] = ~~(255 * Math.min(luminanceChannelConfig[lumaValues], luminanceChannelConfig[lumaValues + 1], luminanceChannelConfig[lumaValues + 2]));
          tempLookup[workingBuffer] = ~~(255 * (luminanceChannelConfig[lumaValues] + luminanceChannelConfig[lumaValues + 1] + luminanceChannelConfig[lumaValues + 2]) * (1 / 3));
        }
        const indexRefinement = Math.round(Math.min(sourceHeight, sourceWidth) / 80);
        const contrastMaskWorkBuffer = contrastAdjustmentMask.slice(0);
        util2.yF.slidingMaxOrMatchDescriptors(contrastMaskWorkBuffer, contrastAdjustmentMask, sourceHeight, sourceWidth, indexRefinement);
        contrastAdjustmentMask = util2.Ou.createDehazeMask(contrastAdjustmentMask, tempLookup, new layoutRect2(0, 0, sourceHeight, sourceWidth), Math.round(indexRefinement * 3), 0.1);
        let contrastMaskCopy = -1;
        for (var workingBuffer = 0; workingBuffer < pixelCountAdjustment; workingBuffer++)
          if (contrastAdjustmentMask[workingBuffer] > contrastMaskCopy) {
            contrastMaskCopy = contrastAdjustmentMask[workingBuffer];
            maximumAdjustmentPixelIndex = workingBuffer;
          }
        const referenceRedValue = luminanceChannelConfig[maximumAdjustmentPixelIndex * 4];
        const referenceGreenValue = luminanceChannelConfig[maximumAdjustmentPixelIndex * 4 + 1];
        const referenceBlueValue = luminanceChannelConfig[maximumAdjustmentPixelIndex * 4 + 2];
        const unusedLocal = (referenceRedValue + referenceGreenValue + referenceBlueValue) / 3;
        for (var workingBuffer = 0; workingBuffer < pixelCountAdjustment; workingBuffer++) {
          var lumaValues = workingBuffer * 4;
          const normalizedContrastMask = contrastAdjustmentMask[workingBuffer] * (1 / 255);
          const contrastScaleDenominator = 1 - 0.9 * dehazeAdjustment * normalizedContrastMask;
          const localLuminanceOffset = 1 / Math.max(contrastScaleDenominator, 0.1);
          luminanceChannelConfig[lumaValues] = unitIntervalClamp((luminanceChannelConfig[lumaValues] - referenceRedValue) * localLuminanceOffset + referenceRedValue);
          luminanceChannelConfig[lumaValues + 1] = unitIntervalClamp((luminanceChannelConfig[lumaValues + 1] - referenceGreenValue) * localLuminanceOffset + referenceGreenValue);
          luminanceChannelConfig[lumaValues + 2] = unitIntervalClamp((luminanceChannelConfig[lumaValues + 2] - referenceBlueValue) * localLuminanceOffset + referenceBlueValue);
        }
      }
      const luminanceNoiseReduction = (colorTransformSettings.LNR ? colorTransformSettings.LNR.v : 0) * 0.01;
      const chromaNoiseReductionStrength = (colorTransformSettings.CNR ? colorTransformSettings.CNR.v : 0) * 0.01;
      if (luminanceNoiseReduction + chromaNoiseReductionStrength != 0) util2.LR.aJE(luminanceChannelConfig, sourceHeight, sourceWidth, luminanceChannelConfig, luminanceNoiseReduction, 0, chromaNoiseReductionStrength);
    }
    return result;
  })();
  parseUtil.parseFormatData = function(sourceBuffer, split) {
    const frameBytes = new Uint8Array(sourceBuffer);
    let xPosition = 0;
    var kind = split.split("/").pop().split(".")[0];
    function setNestedNames(frames) {
      for (let item2 = 0; item2 < frames.length; item2++) frames[item2].v.Nm.v = kind + "/" + frames[item2].v.Nm.v.split("/").pop();
    }
    let listValueValue = {
      brushPipelineSeed: [],
      brushConfigSeed: [],
      list: []
    };
    const channelValueCount = readUint162.readUnsignedInt16(frameBytes, xPosition);
    xPosition += 2;
    if (channelValueCount <= 2) {
      listValueValue = parseUtil.parseLegacyAbrBrushFile(frameBytes);
      setNestedNames(listValueValue.list);
      return listValueValue;
    }
    const directoryOffset = readUint162.readUnsignedInt16(frameBytes, xPosition);
    xPosition += 2;
    const formatTag = readUint162.readAsciiString(frameBytes, xPosition, 8);
    xPosition += 8;
    const frameIndex = readUint162.readUnsignedInt32(frameBytes, xPosition);
    xPosition += 4;
    if (frameIndex > 0) listValueValue.brushPipelineSeed = parseUtil.parseSampledBrushTips(frameBytes, xPosition, frameIndex, directoryOffset, channelValueCount);
    xPosition += frameIndex;
    const formatMarker = readUint162.readAsciiString(frameBytes, xPosition, 8);
    xPosition += 8;
    const alpha = readUint162.readUnsignedInt32(frameBytes, xPosition);
    xPosition += 4;
    if (alpha > 0) listValueValue.brushConfigSeed = patternEntriesReader.readPatternEntries(frameBytes, xPosition, alpha, false, kind);
    xPosition += alpha;
    const frameTag = readUint162.readAsciiString(frameBytes, xPosition, 8);
    xPosition += 8;
    const blend = readUint162.readUnsignedInt32(frameBytes, xPosition);
    xPosition += 4;
    if (blend > 0) {
      const options = {};
      descriptorCodec.readActionDescriptor(frameBytes, options, xPosition + 4);
      listValueValue.list = options.Brsh.v;
    }
    xPosition += blend;
    const entries = listValueValue.list;
    for (var item = 0; item < entries.length; item++) {
      brushPresetFactory.updateStrokePreviewChannel.check(entries[item].v);
    }
    setNestedNames(entries);
    return listValueValue;
  };
  parseUtil.setItemName = function(target, newValue) {
    target.v.Nm.v = newValue;
  };
  parseUtil.parseLegacyAbrBrushFile = function(entries) {
    const push = {
      brushPipelineSeed: [],
      brushConfigSeed: [],
      list: []
    };
    let localState = 0;
    const blockCount = readUint162.readUnsignedInt16(entries, localState);
    localState += 2;
    const anw = readUint162.readUnsignedInt16(entries, localState);
    localState += 2;
    for (let item = 0; item < anw; item++) {
      const typeTag = readUint162.readUnsignedInt16(entries, localState);
      localState += 2;
      const alpha = readUint162.readUnsignedInt32(entries, localState);
      localState += 4;
      let offset = localState;
      if (typeTag == 2) {
        const blend = {};
        push.brushPipelineSeed.push(blend);
        const unusedPointer = readUint162.readUnsignedInt32(entries, offset);
        offset += 4;
        const itemIndex = readUint162.readUnsignedInt16(entries, offset);
        offset += 2;
        if (blockCount == 2) {
          const stringLength = readUint162.readUtf16BeStringTrimNull(entries, offset);
          offset += 4 + stringLength.length * 2 + 2;
        }
        blend.id = parsedDoc.generateRandomHexPrefix() + "-d71c-11e5-b1ae-a548a96e5f9f";
        offset++;
        offset += 8;
        blend.contentRectBounds = readUint162.readInt32Rect(entries, offset);
        offset += 16;
        const recordCount = readUint162.readUnsignedInt16(entries, offset);
        offset += 2;
        const record = entries[offset];
        offset++;
        let cyan = transformValue.decodeChannelData(false, recordCount, entries, blend.contentRectBounds.width, blend.contentRectBounds.height, offset, record);
        cyan = util2.convertBufferToBitDepth(cyan, 8);
        parseUtil.attachBrushTipBitmap(blend, cyan);
        const layout = brushPresetFactory.createBrushPreset(blend.id);
        const val = layout.Brsh.v;
        val.Dmtr.v.val = blend.contentRectBounds.width;
        val.Spcn.v.val = itemIndex;
        push.list.push({
          t: "Objc",
          v: layout
        });
      }
      localState += alpha;
    }
    return push;
  };
  parseUtil.encodeFormatData = function(bufferSpec) {
    const brushSet = new ByteBufferWriter();
    let offset = 0;
    let startOffset = 0;
    readUint162.writeUint16BEToWriter(brushSet, offset, 6);
    offset += 2;
    readUint162.writeUint16BEToWriter(brushSet, offset, 2);
    offset += 2;
    const brushData = {};
    const brushList = [];
    const brushIndexById = {};
    const patternList = [];
    for (var entryIndex = 0; entryIndex < bufferSpec.list.length; entryIndex++) {
      const itemEntry = bufferSpec.list[entryIndex].v;
      const brushRef = itemEntry.Brsh.v;
      if (brushRef.classID == "sampledBrush") brushData[brushRef.sampledData.v] = true;
      if (itemEntry.Txtr) brushIndexById[itemEntry.Txtr.v.Idnt.v] = true;
    }
    for (var entryIndex = 0; entryIndex < bufferSpec.brushPipelineSeed.length; entryIndex++)
      if (brushData[bufferSpec.brushPipelineSeed[entryIndex].id]) brushList.push(bufferSpec.brushPipelineSeed[entryIndex]);
    for (var entryIndex = 0; entryIndex < bufferSpec.brushConfigSeed.length; entryIndex++)
      if (brushIndexById[bufferSpec.brushConfigSeed[entryIndex].id]) patternList.push(bufferSpec.brushConfigSeed[entryIndex]);
    readUint162.writeAsciiStringToBuffer(brushSet, offset, "8BIMsamp");
    offset += 8;
    offset += 4;
    startOffset = offset;
    offset = parseUtil.writeSampledBrushTips(brushSet, offset, brushList);
    readUint162.writeUint32BEToByteBuffer(brushSet, startOffset - 4, offset - startOffset);
    readUint162.writeAsciiStringToBuffer(brushSet, offset, "8BIMpatt");
    offset += 8;
    offset += 4;
    startOffset = offset;
    offset = patternEntriesReader.writePatternEntries(brushSet, offset, patternList);
    readUint162.writeUint32BEToByteBuffer(brushSet, startOffset - 4, offset - startOffset);
    const listLength = util2.C(bufferSpec.list);
    for (var entryIndex = 0; entryIndex < listLength.length; entryIndex++) listLength[entryIndex].v.Nm.v = listLength[entryIndex].v.Nm.v.split("/").pop();
    const descObject = {
      classID: "null",
      Brsh: {
        t: "VlLs",
        v: listLength
      }
    };
    readUint162.writeAsciiStringToBuffer(brushSet, offset, "8BIMdesc");
    offset += 8;
    offset += 4;
    startOffset = offset;
    readUint162.writeUint32BEToByteBuffer(brushSet, offset, 16);
    offset += 4;
    offset += descriptorCodec.writeActionDescriptor(brushSet, descObject, offset);
    readUint162.writeUint32BEToByteBuffer(brushSet, startOffset - 4, offset - startOffset);
    return brushSet.data.slice(0, offset).buffer;
  };
  parseUtil.parseSampledBrushTips = function(entries, xPosition, alpha, mode, unusedParam) {
    const blend = readUint162.readUnsignedInt32;
    const ratio = readUint162.readInt32Rect;
    const endPosition = xPosition + alpha;
    const push = [];
    while (xPosition < endPosition) {
      const entry = {};
      push.push(entry);
      let blockSize = blend(entries, xPosition);
      xPosition += 4;
      const blockStart = xPosition;
      const nameString = readUint162.readPascalString(entries, xPosition);
      xPosition += nameString.length;
      entry.id = nameString.textStyleFontName;
      if (mode == 1) {
        xPosition += 9;
        entry.contentRectBounds = ratio(entries, xPosition);
        xPosition += 16;
      } else {
        xPosition += 7;
        const rawDecodedValue = blend(entries, xPosition);
        xPosition += 4;
        entry.contentRectBounds = ratio(entries, xPosition);
        xPosition += 16;
        const bias = blend(entries, xPosition);
        xPosition += 4;
        xPosition += bias * 4;
        const fieldValue = blend(entries, xPosition);
        xPosition += 4;
        const blockExtent = blend(entries, xPosition);
        xPosition += 4;
        const decodedValue = ratio(entries, xPosition);
        xPosition += 16;
      }
      const flags = readUint162.readUnsignedInt16(entries, xPosition);
      xPosition += 2;
      const record = entries[xPosition];
      xPosition += 1;
      let payload = transformValue.decodeChannelData(false, flags, entries, entry.contentRectBounds.width, entry.contentRectBounds.height, xPosition, record);
      payload = util2.convertBufferToBitDepth(payload, 8);
      parseUtil.attachBrushTipBitmap(entry, payload);
      if (blockSize % 4 != 0) blockSize += 4 - blockSize % 4;
      xPosition = blockStart + blockSize;
    }
    return push;
  };
  parseUtil.attachBrushTipBitmap = function(alpha, frameEntries) {
    const position = alpha.contentRectBounds.clone();
    position.x = position.y = 0;
    alpha.IN = [frameEntries, position];
  };
  parseUtil.writeSampledBrushTips = function(sourceBuffer, offset, entryCount) {
    const writer = readUint162.writeUint32BEToByteBuffer;
    const packager = readUint162.writeInt32BERectToBuffer;
    for (let constantWidth = 0; constantWidth < entryCount.length; constantWidth++) {
      const lengthData = entryCount[constantWidth];
      const fieldOffset = offset + 4;
      const typeLength = 56;
      const index = 1;
      offset += 4;
      readUint162.writePascalStringToBuffer(sourceBuffer, offset, lengthData.id);
      offset += lengthData.id.length + 2;
      sourceBuffer.ensureCapacity(offset, 1);
      sourceBuffer.data[offset] = 1;
      offset += 3;
      writer(sourceBuffer, offset, 3);
      offset += 4;
      const writeCallResult = offset;
      offset += 4;
      packager(sourceBuffer, offset, lengthData.contentRectBounds);
      offset += 16;
      writer(sourceBuffer, offset, typeLength);
      offset += 4;
      offset += typeLength * 4;
      writer(sourceBuffer, offset - 4, 1);
      const aParam = offset;
      offset += 4;
      writer(sourceBuffer, offset, 8);
      offset += 4;
      packager(sourceBuffer, offset, lengthData.contentRectBounds);
      offset += 16;
      readUint162.writeUint16BEToWriter(sourceBuffer, offset, 8);
      offset += 2;
      sourceBuffer.ensureCapacity(offset, 1);
      sourceBuffer.data[offset] = index;
      offset++;
      const firstElement = lengthData.IN[0];
      sourceBuffer.ensureCapacity(offset, lengthData.contentRectBounds.getArea() * 2);
      offset = transformValue.encodeChannelData(false, firstElement, sourceBuffer.data, lengthData.contentRectBounds.width, lengthData.contentRectBounds.height, offset, index);
      sourceBuffer.ensureCapacity(offset, 8);
      offset += 8;
      const segmentLength = offset - fieldOffset;
      writer(sourceBuffer, fieldOffset - 4, segmentLength);
      writer(sourceBuffer, writeCallResult, segmentLength - 49);
      writer(sourceBuffer, aParam, segmentLength - 305);
      if (segmentLength % 4 != 0) offset += 4 - segmentLength % 4;
    }
    return offset;
  };
  curveUtil.parseFormatData = function(curveBytes, curvePath) {
    const curveCount = new Uint8Array(curveBytes);
    const curveEntries = [];
    let offset = 0;
    const version = readUint162.readUnsignedInt16(curveCount, offset);
    offset += 2;
    if (version != 4) {
      throw "Unknown version of curves: " + version;
    }
    const entryCount = readUint162.readUnsignedInt16(curveCount, offset);
    offset += 2;
    for (let channelIndex = 0; channelIndex < entryCount; channelIndex++) {
      const curveEntryLength = curveUtil.readCurveControlPoints(curveCount, offset);
      offset += 2 + 2 * curveEntryLength.length;
      curveEntries.push(curveEntryLength);
    }
    if (offset != curveCount.length) {
      const ignoredInput = readUint162.readAsciiString(curveCount, offset, 4);
      offset += 4;
      const ignoredValue = readUint162.readUnsignedInt16(curveCount, offset);
      offset += 2;
      const extraChannels = readUint162.readUnsignedInt16(curveCount, offset);
      offset += 2;
      if (extraChannels != 0) throw "extra curves for channels";
    }
    const preset = curveUtil.buildCurvesDescriptorFromChannels(curveEntries, 0);
    preset.presetKind = {
      t: "long",
      v: 3
    };
    preset.presetFileName = {
      t: "TEXT",
      v: curvePath.split("/").pop().split(".")[0]
    };
    return [preset];
  };
  curveUtil.Nw = function(entries, xPosition, ignoredInput, inputModeFlag) {
    const blend = inputModeFlag ? readUint162.readUint32LittleEndian : readUint162.readUnsignedInt32;
    const ignoredValue = xPosition;
    const push = [];
    const channelIndex = entries[xPosition];
    xPosition += 3;
    const ratio = blend(entries, xPosition);
    xPosition += 4;
    for (let bits = 0; bits < 4; bits++) {
      const hasEntries = ratio >>> bits & 1;
      if (hasEntries) {
        if (channelIndex == 0) {
          var bitOffset = curveUtil.readCurveControlPoints(entries, xPosition, inputModeFlag);
          xPosition += 2 + 2 * bitOffset.length;
        } else {
          var bitOffset = curveUtil.readCurveLutBytes(entries, xPosition);
          xPosition += 256;
        }
        push.push(bitOffset);
      } else push.push(channelIndex == 0 ? [0, 0, 255, 255] : curveUtil.createIdentityCurveLut());
    }
    const outputValue = curveUtil.buildCurvesDescriptorFromChannels(push, channelIndex);
    return outputValue;
  };
  curveUtil.buildCurvesDescriptorFromChannels = function(entries, mode) {
    const curvatureKey = filterCatalog.createDefaultConfig("curv");
    for (let item = 0; item < 4; item++) {
      if (mode == 0) {
        const record = entries[item];
        const push = [];
        for (let coordinateValuePair = 0; coordinateValuePair < record.length; coordinateValuePair += 2) push.push(util2.xD.makeCurvePointDescriptor(record[coordinateValuePair], record[coordinateValuePair + 1], true));
        curveUtil.setChannelAdjustmentEntry(curvatureKey, item, push);
      } else curveUtil.setChannelAdjustmentEntry(curvatureKey, item, entries[item]);
    }
    return curvatureKey;
  };
  curveUtil.writeAdjustmentBinaryBlock = function(data, xPosition, alpha) {
    const entries = [];
    for (var item = 0; item < 4; item++) {
      const items = curveUtil.getChannelAdjustmentEntry(alpha, item);
      if (items.length == 256) entries.push(items);
      else {
        const push = [];
        for (let itemIndex = 0; itemIndex < items.length; itemIndex++) push.push(items[itemIndex].v.Hrzn.v, items[itemIndex].v.Vrtc.v);
        entries.push(push);
      }
    }
    const startPosition = xPosition;
    const record = entries[0].length == 256 ? 1 : 0;
    data.ensureCapacity(xPosition, 3);
    data.data[xPosition] = record;
    data.data[xPosition + 1] = 0;
    data.data[xPosition + 2] = 1;
    xPosition += 3;
    readUint162.writeUint32BEToByteBuffer(data, xPosition, 15);
    xPosition += 4;
    for (var item = 0; item < 4; item++) {
      const entryCoordinates = entries[item];
      if (record == 0) {
        curveUtil.writeCurveControlPoints(data, xPosition, entryCoordinates);
        xPosition += 2 + 2 * entryCoordinates.length;
      } else {
        curveUtil.writeCurveLutBytes(data, xPosition, entryCoordinates);
        xPosition += 256;
      }
    }
    return xPosition - startPosition;
  };
  curveUtil.createIdentityCurveLut = function() {
    const push = [];
    for (let ape = 0; ape < 256; ape++) push.push(ape);
    return push;
  };
  curveUtil.setChannelAdjustmentEntry = function(alpha, curveInput, entries) {
    let curveAdjustment = adjustmentBuilder.createChannelAdjustmentHeader("CrvA", curveInput);
    if (entries.length < 256) curveAdjustment.Crv = {
      t: "VlLs",
      v: entries
    };
    else {
      curveAdjustment.Mpng = {
        t: "VlLs",
        v: []
      };
      for (let item = 0; item < 256; item++) curveAdjustment.Mpng.v[item] = {
        t: "long",
        v: entries[item]
      };
    }
    curveAdjustment = {
      t: "Objc",
      v: curveAdjustment
    };
    if (alpha.Adjs == null) alpha.Adjs = {
      t: "VlLs",
      v: []
    };
    const push = alpha.Adjs.v;
    const existingAdjustmentIndex = adjustmentBuilder.findAdjustmentEntryIndex(push, curveInput);
    if (existingAdjustmentIndex == -1) push.push(curveAdjustment);
    else push[existingAdjustmentIndex] = curveAdjustment;
  };
  curveUtil.getChannelAdjustmentEntry = function(adjs, adjustmentId) {
    const entries = adjs.Adjs ? adjs.Adjs.v : [];
    const adjustmentIndex = adjustmentBuilder.findAdjustmentEntryIndex(entries, adjustmentId);
    if (adjustmentIndex == -1) {
      if (entries.length == 0 || entries[0].v.Crv) return [util2.xD.makeCurvePointDescriptor(0, 0, true), util2.xD.makeCurvePointDescriptor(255, 255, true)];
      if (entries[0].v.autoMachineLearning || entries[0].v.AuCo) return [util2.xD.makeCurvePointDescriptor(0, 0, true), util2.xD.makeCurvePointDescriptor(128, 160, true), util2.xD.makeCurvePointDescriptor(255, 255, true)];
      var push = [];
      for (var item = 0; item < 256; item++) push.push(item);
      return push;
    }
    const curveAdjustment = entries[adjustmentIndex].v;
    if (curveAdjustment.Crv) return curveAdjustment.Crv.v;
    if (curveAdjustment.Mpng) {
      var push = [];
      for (var item = 0; item < 256; item++) push.push(curveAdjustment.Mpng.v[item].v);
      return push;
    }
    return [util2.xD.makeCurvePointDescriptor(0, 0, true), util2.xD.makeCurvePointDescriptor(255, 255, true)];
  };
  curveUtil.readCurveControlPoints = function(inputBuffer, xPosition, alpha) {
    const blend = alpha ? readUint162.readUint16LE : readUint162.readUnsignedInt16;
    const push = [];
    const details = blend(inputBuffer, xPosition);
    xPosition += 2;
    for (let item = 0; item < details; item++) {
      const secondaryBlendValue = blend(inputBuffer, xPosition);
      xPosition += 2;
      const blendValue = blend(inputBuffer, xPosition);
      xPosition += 2;
      push.push(blendValue, secondaryBlendValue);
    }
    return push;
  };
  curveUtil.writeCurveControlPoints = function(source, xPosition, entries) {
    const rate = entries.length / 2;
    readUint162.writeUint16BEToWriter(source, xPosition, rate);
    xPosition += 2;
    for (let item = 0; item < rate; item++) {
      readUint162.writeUint16BEToWriter(source, xPosition, entries[item * 2 + 1]);
      xPosition += 2;
      readUint162.writeUint16BEToWriter(source, xPosition, entries[item * 2 + 0]);
      xPosition += 2;
    }
  };
  curveUtil.readCurveLutBytes = function(entries, offset) {
    const result = [];
    for (let item = 0; item < 256; item++) result.push(entries[offset + item]);
    return result;
  };
  curveUtil.writeCurveLutBytes = function(data, offset, entries) {
    data.ensureCapacity(offset, 256);
    for (let item = 0; item < 256; item++) data.data[offset + item] = entries[item];
  };
  filterEffectBuffer.Nw = function(entries, xPosition, ignoredInput, useEuVariant) {
    const push = {};
    const blend = useEuVariant ? readUint162.readUint16LE : readUint162.readUnsignedInt16;
    const entriesToValueConverter = useEuVariant ? readUint162.readInt16LE : readUint162.readInt16BE;
    const ignoredValue = blend(entries, xPosition);
    xPosition += 2;
    push.Aj = entries[xPosition] == 1;
    xPosition++;
    xPosition++;
    push.Sv = [entriesToValueConverter(entries, xPosition), entriesToValueConverter(entries, xPosition + 2), entriesToValueConverter(entries, xPosition + 4)];
    xPosition += 6;
    push.nM = [entriesToValueConverter(entries, xPosition), entriesToValueConverter(entries, xPosition + 2), entriesToValueConverter(entries, xPosition + 4)];
    xPosition += 6;
    push.FI = [];
    for (var item = 0; item < 6; item++) {
      const options = {};
      options.fO = [entriesToValueConverter(entries, xPosition), entriesToValueConverter(entries, xPosition + 2), entriesToValueConverter(entries, xPosition + 4), entriesToValueConverter(entries, xPosition + 6)];
      xPosition += 8;
      options.adjustmentPresetEntries = [entriesToValueConverter(entries, xPosition), entriesToValueConverter(entries, xPosition + 2), entriesToValueConverter(entries, xPosition + 4)];
      xPosition += 6;
      push.FI.push(options);
    }
    const resultConfig = filterCatalog.createDefaultConfig("hue2");
    const frameIndex = push;
    if (resultConfig.Clrz == null) resultConfig.Clrz = {
      t: "bool",
      v: false
    };
    resultConfig.Clrz.v = frameIndex.Aj;
    for (var item = 0; item < 7; item++) {
      const flagConfig = item == 0 ? frameIndex.Aj ? frameIndex.Sv : frameIndex.nM : frameIndex.FI[item - 1];
      filterEffectBuffer.setChannelAdjustmentEntry(resultConfig, item, flagConfig);
    }
    return resultConfig;
  };
  filterEffectBuffer.buildHueSaturationDescriptor = function(entries) {
    return {
      classID: "Hst2",
      H: {
        t: "long",
        v: entries[0]
      },
      Strt: {
        t: "long",
        v: entries[1]
      },
      Lght: {
        t: "long",
        v: entries[2]
      }
    };
  };
  filterEffectBuffer.findAdjustmentEntryIndex = function(entries, alpha) {
    for (let item = 0; item < entries.length; item++) {
      const entryValue = entries[item].v.LclR;
      if (alpha == 0 && entryValue == null || entryValue != null && entryValue.v == alpha) return item;
    }
    return -1;
  };
  filterEffectBuffer.setChannelAdjustmentEntry = function(adjs, mode, alpha) {
    const selectedAlpha = mode == 0 ? alpha : alpha.adjustmentPresetEntries;
    let objectDescriptor = filterEffectBuffer.buildHueSaturationDescriptor(selectedAlpha);
    if (mode != 0) {
      const entries = alpha.fO;
      objectDescriptor.LclR = {
        t: "long",
        v: mode
      }, objectDescriptor.BgnR = {
        t: "long",
        v: entries[0]
      };
      objectDescriptor.BgnS = {
        t: "long",
        v: entries[1]
      };
      objectDescriptor.EndS = {
        t: "long",
        v: entries[2]
      };
      objectDescriptor.EndR = {
        t: "long",
        v: entries[3]
      };
    }
    objectDescriptor = {
      t: "Objc",
      v: objectDescriptor
    };
    const push = adjs.Adjs.v;
    const existingIndex = filterEffectBuffer.findAdjustmentEntryIndex(push, mode);
    if (existingIndex == -1) push.push(objectDescriptor);
    else push[existingIndex] = objectDescriptor;
  };
  filterEffectBuffer.getChannelAdjustmentEntry = function(adjs, adjustmentIndex) {
    const adjustmentRecords = adjs.Adjs.v;
    const recordIndex = filterEffectBuffer.findAdjustmentEntryIndex(adjustmentRecords, adjustmentIndex);
    if (recordIndex == -1) {
      if (adjustmentIndex == 0) return [0, 0, 0];
      else return [{
        fO: [315, 345, 15, 45],
        adjustmentPresetEntries: [0, 0, 0]
      }, {
        fO: [15, 45, 75, 105],
        adjustmentPresetEntries: [0, 0, 0]
      }, {
        fO: [75, 105, 135, 165],
        adjustmentPresetEntries: [0, 0, 0]
      }, {
        fO: [135, 165, 195, 225],
        adjustmentPresetEntries: [0, 0, 0]
      }, {
        fO: [195, 225, 255, 285],
        adjustmentPresetEntries: [0, 0, 0]
      }, {
        fO: [255, 285, 315, 345],
        adjustmentPresetEntries: [0, 0, 0]
      }][adjustmentIndex - 1];
    }
    const record = adjustmentRecords[recordIndex].v;
    const hslValues = [record.H.v, record.Strt.v, record.Lght.v];
    if (adjustmentIndex == 0) return hslValues;
    return {
      adjustmentPresetEntries: hslValues,
      fO: [record.BgnR.v, record.BgnS.v, record.EndS.v, record.EndR.v]
    };
  };
  filterEffectBuffer.writeAdjustmentBinaryBlock = function(data, xPosition, alpha) {
    const push = {
      Aj: alpha.Clrz ? alpha.Clrz.v : false,
      FI: []
    };
    push.Sv = push.nM = filterEffectBuffer.getChannelAdjustmentEntry(alpha, 0);
    for (var count = 1; count < 7; count++) push.FI.push(filterEffectBuffer.getChannelAdjustmentEntry(alpha, count));
    const addr = 2 + 2 + 12 + 6 * 14;
    const entries = data.data;
    data.ensureCapacity(xPosition, addr);
    readUint162.writeUint16BE(entries, xPosition, 2);
    xPosition += 2;
    entries[xPosition] = push.Aj ? 1 : 0;
    xPosition++;
    xPosition++;
    readUint162.TC(entries, xPosition + 0, push.Sv[0]);
    readUint162.TC(entries, xPosition + 2, push.Sv[1]);
    readUint162.TC(entries, xPosition + 4, push.Sv[2]);
    xPosition += 6;
    readUint162.TC(entries, xPosition + 0, push.nM[0]);
    readUint162.TC(entries, xPosition + 2, push.nM[1]);
    readUint162.TC(entries, xPosition + 4, push.nM[2]);
    xPosition += 6;
    for (var count = 0; count < 6; count++) {
      const record = push.FI[count].fO;
      const frameOffsets = push.FI[count].adjustmentPresetEntries;
      readUint162.TC(entries, xPosition + 0, record[0]);
      readUint162.TC(entries, xPosition + 2, record[1]);
      readUint162.TC(entries, xPosition + 4, record[2]);
      readUint162.TC(entries, xPosition + 6, record[3]);
      xPosition += 8;
      readUint162.TC(entries, xPosition + 0, frameOffsets[0]);
      readUint162.TC(entries, xPosition + 2, frameOffsets[1]);
      readUint162.TC(entries, xPosition + 4, frameOffsets[2]);
      xPosition += 6;
    }
    return addr;
  };
  adjustmentBuilder.parseFormatData = function(sourceBuffer, alpha) {
    const transform = new Uint8Array(sourceBuffer);
    let xPosition = 2;
    const blend = alpha ? readUint162.readUint16LE : readUint162.readUnsignedInt16;
    const entries = [];
    for (var item = 0; item < 29; item++) {
      var push = [];
      entries.push(push);
      for (var offsetBytes = 0; offsetBytes < 5; offsetBytes++) push.push(blend(transform, xPosition + item * 10 + offsetBytes * 2));
    }
    xPosition += 29 * 10;
    if (xPosition < transform.length) {
      const ignoredInput = readUint162.rs(transform, xPosition, alpha);
      xPosition += 4;
      const ignoredValue = blend(transform, xPosition);
      xPosition += 2;
      const blockCount = blend(transform, xPosition);
      xPosition += 2;
      const remainingBlocks = blockCount - 29;
      for (var item = 0; item < remainingBlocks; item++) {
        var push = [];
        entries.push(push);
        for (var offsetBytes = 0; offsetBytes < 5; offsetBytes++) push.push(blend(transform, xPosition + item * 10 + offsetBytes * 2));
      }
    }
    const result = filterCatalog.createDefaultConfig("levl");
    for (var item = 0; item < 4; item++) adjustmentBuilder.setChannelAdjustmentEntry(result, item, entries[item]);
    return result;
  };
  adjustmentBuilder.createChannelAdjustmentHeader = function(classID, channelIndex) {
    const entries = ["Cmps", "Rd", "Grn", "Bl"];
    const channelDescriptor = {
      t: "obj ",
      v: [{
        t: "Enmr",
        v: {
          classID: "Chnl",
          typeID: "Chnl",
          enum: entries[channelIndex]
        }
      }]
    };
    return {
      classID,
      Chnl: channelDescriptor
    };
  };
  adjustmentBuilder.findAdjustmentEntryIndex = function(entries, alpha) {
    const enumIndexMap = {
      Cmps: 0,
      Rd: 1,
      Grn: 2,
      Bl: 3,
      Trgt: 0
    };
    for (let item = 0; item < entries.length; item++) {
      const channelDescriptor = entries[item].v;
      const record = enumIndexMap[channelDescriptor.Chnl.v[0].v.enum];
      if (record == alpha) return item;
    }
    return -1;
  };
  adjustmentBuilder.setChannelAdjustmentEntry = function(adjs, inputId, entries) {
    let levelAdjustment = adjustmentBuilder.createChannelAdjustmentHeader("LvlA", inputId);
    levelAdjustment.Inpt = {
      t: "VlLs",
      v: [{
        t: "long",
        v: entries[0]
      }, {
        t: "long",
        v: entries[1]
      }]
    };
    levelAdjustment.Otpt = {
      t: "VlLs",
      v: [{
        t: "long",
        v: entries[2]
      }, {
        t: "long",
        v: entries[3]
      }]
    };
    levelAdjustment.Gmm = {
      t: "doub",
      v: entries[4] / 100
    };
    levelAdjustment = {
      t: "Objc",
      v: levelAdjustment
    };
    const push = adjs.Adjs.v;
    const adjustmentIndex = adjustmentBuilder.findAdjustmentEntryIndex(push, inputId);
    if (adjustmentIndex == -1) push.push(levelAdjustment);
    else push[adjustmentIndex] = levelAdjustment;
  };
  adjustmentBuilder.getChannelAdjustmentEntry = function(alpha, adjustmentKey) {
    const adjustmentChannels = [0, 255, 0, 255, 100];
    const entries = alpha.Adjs.v;
    const entryIndex = adjustmentBuilder.findAdjustmentEntryIndex(entries, adjustmentKey);
    if (entryIndex == -1) return adjustmentChannels;
    const adjustmentValues = entries[entryIndex].v;
    if (adjustmentValues.Inpt) {
      adjustmentChannels[0] = adjustmentValues.Inpt.v[0].v;
      adjustmentChannels[1] = adjustmentValues.Inpt.v[1].v;
    }
    if (adjustmentValues.Otpt) {
      adjustmentChannels[2] = adjustmentValues.Otpt.v[0].v;
      adjustmentChannels[3] = adjustmentValues.Otpt.v[1].v;
    }
    if (adjustmentValues.Gmm) {
      adjustmentChannels[4] = Math.round(adjustmentValues.Gmm.v * 100);
    }
    return adjustmentChannels;
  };
  adjustmentBuilder.encodeFormatData = function(data, frameIndex) {
    const frameAdjustmentRecords = [];
    let xPosition = 0;
    for (var item = 0; item < 4; item++) frameAdjustmentRecords.push(adjustmentBuilder.getChannelAdjustmentEntry(frameIndex, item));
    while (frameAdjustmentRecords.length < 29) frameAdjustmentRecords.push([0, 255, 0, 255, 100]);
    data.ensureCapacity(0, 2 + 10 * 29);
    readUint162.writeUint16BE(data.data, xPosition, 2);
    xPosition += 2;
    for (var item = 0; item < 29; item++) {
      var entries = frameAdjustmentRecords[item];
      for (var itemIndex = 0; itemIndex < 5; itemIndex++) readUint162.writeUint16BE(data.data, xPosition + item * 10 + itemIndex * 2, entries[itemIndex]);
    }
    xPosition += 29 * 10;
    if (frameAdjustmentRecords.length == 29) return xPosition;
    data.ensureCapacity(xPosition, 8 + 10 * (frameAdjustmentRecords.length - 29));
    readUint162.writeAsciiString(data.data, xPosition, "Lvls");
    xPosition += 4;
    readUint162.writeUint16BE(data.data, xPosition, 3);
    xPosition += 2;
    readUint162.writeUint16BE(data.data, xPosition, frameAdjustmentRecords.length);
    xPosition += 2;
    const bias = frameAdjustmentRecords.length - 29;
    for (var item = 0; item < bias; item++) {
      var entries = frameAdjustmentRecords[29 + item];
      for (var itemIndex = 0; itemIndex < 5; itemIndex++) readUint162.writeUint16BE(data.data, xPosition + item * 10 + itemIndex * 2, entries[itemIndex]);
    }
    xPosition += 10 * bias;
    return xPosition;
  };
  entryCodes.parseFormatData = function(frameBytes, split) {
    const kView = new Uint8Array(frameBytes);
    let xPosition = 2;
    const splitValueValue = split.split("/").pop().split(".")[0];
    const push = {
      Sk: [],
      jA: []
    };
    const shortCode = readUint162.readAsciiString(kView, xPosition, 4);
    xPosition += 4;
    const viewTag = readUint162.readUnsignedInt16(kView, xPosition);
    xPosition += 2;
    const alpha = readUint162.readUnsignedInt32(kView, xPosition);
    xPosition += 4;
    push.Sk = patternEntriesReader.readPatternEntries(kView, xPosition, alpha);
    xPosition += alpha;
    const stringLength = readUint162.readUnsignedInt32(kView, xPosition);
    xPosition += 4;
    for (let item = 0; item < stringLength; item++) {
      const itemIndex = readUint162.readUnsignedInt32(kView, xPosition);
      xPosition += 4;
      const entryOffset = xPosition;
      const lefx = {
        p5: {},
        bq: {}
      };
      push.jA.push(lefx);
      xPosition += 4;
      xPosition += descriptorCodec.readActionDescriptor(kView, lefx.p5, xPosition);
      lefx.p5.Nm.v = splitValueValue + "/" + lefx.p5.Nm.v.split("=").pop();
      xPosition += 4;
      xPosition += descriptorCodec.readActionDescriptor(kView, lefx.bq, xPosition);
      xPosition = entryOffset + itemIndex;
      const bits = lefx.bq.blendOptions;
      const masterFxswitch = lefx.bq.Lefx;
      if (bits && Object.keys(bits.v).length > 1) {
      }
      if (masterFxswitch) {
        if (masterFxswitch.v.masterFXSwitch == null) masterFxswitch.v.masterFXSwitch = {
          t: "bool",
          v: true
        };
        decoder.normalizeLayerEffectsDescriptor(masterFxswitch.v);
      }
    }
    return push;
  };
  entryCodes.setItemName = function(targetObject, assignedValue) {
    targetObject.p5.Nm.v = assignedValue;
  };
  entryCodes.encodeFormatData = function(frame) {
    const bufferView = new ByteBufferWriter();
    let offset = 0;
    readUint162.writeUint16BEToWriter(bufferView, offset, 2);
    offset += 2;
    readUint162.writeAsciiStringToBuffer(bufferView, offset, "8BSL");
    offset += 4;
    readUint162.writeUint16BEToWriter(bufferView, offset, 3);
    offset += 2;
    const payloadStart = offset;
    offset += 4;
    offset = patternEntriesReader.writePatternEntries(bufferView, offset, frame.Sk);
    readUint162.writeUint32BEToByteBuffer(bufferView, payloadStart, offset - payloadStart - 4);
    const itemCount = frame.jA.length;
    readUint162.writeUint32BEToByteBuffer(bufferView, offset, itemCount);
    offset += 4;
    for (let itemOffset = 0; itemOffset < itemCount; itemOffset++) {
      offset += 4;
      const payloadOffset = offset;
      const item = frame.jA[itemOffset];
      readUint162.writeUint32BEToByteBuffer(bufferView, offset, 16);
      offset += 4;
      const itemValueSuffix = item.p5.Nm.v;
      item.p5.Nm.v = item.p5.Nm.v.split("/").pop();
      offset += descriptorCodec.writeActionDescriptor(bufferView, item.p5, offset);
      item.p5.Nm.v = itemValueSuffix;
      const originalLeftField = item.bq.Lefx;
      if (originalLeftField) {
        item.bq.Lefx = util2.C(originalLeftField);
        decoder.compactLayerEffectsDescriptor(item.bq.Lefx.v);
      }
      readUint162.writeUint32BEToByteBuffer(bufferView, offset, 16);
      offset += 4;
      offset += descriptorCodec.writeActionDescriptor(bufferView, item.bq, offset);
      if (originalLeftField) item.bq.Lefx = originalLeftField;
      readUint162.writeUint32BEToByteBuffer(bufferView, payloadOffset - 4, offset - payloadOffset);
    }
    return bufferView.data.slice(0, offset).buffer;
  };
  absoluteColorMethod.Nw = function(frame, xPosition, ignoredInput, alpha) {
    const blend = alpha ? readUint162.readUint16LE : readUint162.readUnsignedInt16;
    const sampleValue = alpha ? readUint162.readInt16LE : readUint162.readInt16BE;
    const ignoredValue = blend(frame, xPosition);
    xPosition += 2;
    const state = {};
    state.aLn = blend(frame, xPosition) == 1;
    xPosition += 2;
    state.iZ = [];
    for (var item = 0; item < 10; item++) {
      const push = [];
      state.iZ.push(push);
      for (let laneIndex = 0; laneIndex < 4; laneIndex++) push.push(sampleValue(frame, xPosition + laneIndex * 2));
      xPosition += 8;
    }
    const selector = filterCatalog.createDefaultConfig("selc");
    selector.Mthd.v.CrcM = state.aLn ? "Absl" : "Rltv";
    for (var item = 1; item < 10; item++) absoluteColorMethod.setChannelAdjustmentEntry(selector, item - 1, state.iZ[item]);
    return selector;
  };
  absoluteColorMethod.uf = "Rds Ylws Grns Cyns Bls Mgnt Whts Ntrl Blks".split(" ");
  absoluteColorMethod.createChannelAdjustmentHeader = function(classId, channelIndex) {
    const channelNames = ["Cmps", "Rd", "Grn", "Bl"];
    const channelDefinition = {
      t: "obj ",
      v: [{
        t: "Enmr",
        v: {
          classID: "Chnl",
          typeID: "Chnl",
          enum: channelNames[channelIndex]
        }
      }]
    };
    return {
      classID: classId,
      Chnl: channelDefinition
    };
  };
  absoluteColorMethod.findAdjustmentEntryIndex = function(entries, alpha) {
    const cursor = absoluteColorMethod.uf;
    for (let item = 0; item < entries.length; item++) {
      const clrsValue = entries[item].v;
      const indexValue = cursor.indexOf(clrsValue.Clrs.v.Clrs);
      if (indexValue == alpha) return item;
    }
    return -1;
  };
  absoluteColorMethod.setChannelAdjustmentEntry = function(alpha, colorMode, entries) {
    const item = ["Cyn", "Mgnt", "Ylw", "Blck"];
    let colorDescriptor = {
      classID: "ClrC",
      Clrs: {
        t: "enum",
        v: {
          Clrs: absoluteColorMethod.uf[colorMode]
        }
      }
    };
    for (let itemIndex = 0; itemIndex < 4; itemIndex++) colorDescriptor[item[itemIndex]] = {
      t: "UntF",
      v: {
        type: "#Prc",
        val: entries[itemIndex]
      }
    };
    colorDescriptor = {
      t: "Objc",
      v: colorDescriptor
    };
    const push = alpha.ClrC.v;
    const matchedIndex = absoluteColorMethod.findAdjustmentEntryIndex(push, colorMode);
    if (matchedIndex == -1) push.push(colorDescriptor);
    else push[matchedIndex] = colorDescriptor;
  };
  absoluteColorMethod.getChannelAdjustmentEntry = function(alpha, entryKey) {
    const channelValues = [0, 0, 0, 0];
    const entries = alpha.ClrC.v;
    const entryIndex = absoluteColorMethod.findAdjustmentEntryIndex(entries, entryKey);
    if (entryIndex == -1) return channelValues;
    const item = ["Cyn", "Mgnt", "Ylw", "Blck"];
    for (let itemIndex = 0; itemIndex < 4; itemIndex++)
      if (entries[entryIndex].v[item[itemIndex]]) channelValues[itemIndex] = entries[entryIndex].v[item[itemIndex]].v.val;
    return channelValues;
  };
  absoluteColorMethod.writeAdjustmentBinaryBlock = function(data, xPosition, alpha) {
    const blend = {
      aLn: alpha.Mthd.v.CrcM == "Absl",
      iZ: [
        [0, 0, 0, 0]
      ]
    };
    for (var item = 0; item < 9; item++) blend.iZ.push(absoluteColorMethod.getChannelAdjustmentEntry(alpha, item));
    data.ensureCapacity(xPosition, 84);
    readUint162.writeUint16BE(data.data, xPosition, 1);
    xPosition += 2;
    readUint162.writeUint16BE(data.data, xPosition, blend.aLn ? 1 : 0);
    xPosition += 2;
    for (var item = 0; item < 10; item++) {
      const entries = blend.iZ[item];
      for (let itemIndex = 0; itemIndex < 4; itemIndex++) readUint162.TC(data.data, xPosition + itemIndex * 2, entries[itemIndex]);
      xPosition += 8;
    }
    return 84;
  };
  binaryResourceCodec.createDefaultConfig = function() {
    return {
      zA: new layoutRect2(0, 0, 50, 50),
      p5: "",
      bx: "play",
      h: util2.l.buildSvgLayerPath.buildPathFromPoints([0.1, 0.1, 0.9, 0.5, 0.1, 0.9], 0)
    };
  };
  binaryResourceCodec.parseFormatData = function(bufferBytes, versionPath) {
    bufferBytes = new Uint8Array(bufferBytes);
    let offset = 0;
    const records = [];
    const versionTag = versionPath.split("/").pop().split(".")[0];
    const ignoredState = Date.now();
    const ignoredValue = readUint162.readAsciiString(bufferBytes, 0, 4);
    offset += 4;
    const ignoredInput = readUint162.readUnsignedInt32(bufferBytes, offset);
    offset += 4;
    const recordCount = readUint162.readUnsignedInt32(bufferBytes, offset);
    offset += 4;
    for (let recordIndex = 0; recordIndex < recordCount; recordIndex++) {
      const record = readUint162.readUtf16BeStringTrimNull(bufferBytes, offset);
      offset += record.length * 2 + 4 + 2;
      if ((record.length & 1) == 0) offset += 2;
      offset = binaryResourceCodec.parseCustomShapeRecord(bufferBytes, offset, record, records);
      records[recordIndex].bx = versionTag + "/" + records[recordIndex].bx;
    }
    return records;
  };
  binaryResourceCodec.parseCustomShapeRecord = function(buffer, result, key, push) {
    const ignoredValue = readUint162.readUnsignedInt32(buffer, result);
    result += 4;
    const alpha = readUint162.readUnsignedInt32(buffer, result);
    result += 4;
    let cursor = result;
    const section = readUint162.readPascalString(buffer, cursor).textStyleFontName;
    cursor += section.length + 1;
    const descriptor = readUint162.readInt32Rect(buffer, cursor);
    cursor += 16;
    const layer = binaryResourceCodec.decodeBinaryPathRecords(buffer, cursor, alpha - (cursor - result));
    const node = util2.l.readPathPoints(layer);
    const dimensions = util2.R.computeBoundingBox(node);
    const bias = 1 / dimensions.width;
    const gain = 1 / dimensions.height;
    util2.l.transformPathPointsByMatrix(layer, new matrixTransform2(bias, 0, 0, gain, -dimensions.x * bias, -dimensions.y * gain));
    push.push({
      bx: key,
      p5: section,
      h: layer,
      zA: descriptor
    });
    result += alpha;
    return result;
  };
  binaryResourceCodec.setItemName = function(targetObject, assignedValue) {
    targetObject.bx = assignedValue;
  };
  binaryResourceCodec.encodeFormatData = function(frames) {
    const sourceIndex = new ByteBufferWriter();
    let writeOffset = 0;
    readUint162.writeAsciiStringToBuffer(sourceIndex, writeOffset, "cush");
    writeOffset += 4;
    readUint162.writeUint32BEToByteBuffer(sourceIndex, writeOffset, 2);
    writeOffset += 4;
    readUint162.writeUint32BEToByteBuffer(sourceIndex, writeOffset, frames.length);
    writeOffset += 4;
    for (let byteLength = 0; byteLength < frames.length; byteLength++) {
      const frame = frames[byteLength];
      const typeToken = frame.bx.split("/").pop() + "\0";
      readUint162.writeLengthPrefixedUtf16Be(sourceIndex, writeOffset, typeToken);
      writeOffset += 4 + typeToken.length * 2;
      if ((typeToken.length & 1) == 1) writeOffset += 2;
      readUint162.writeUint32BEToByteBuffer(sourceIndex, writeOffset, 1);
      writeOffset += 4;
      writeOffset += 4;
      const segmentStartOffset = writeOffset;
      readUint162.writePascalStringToBuffer(sourceIndex, writeOffset, frame.p5);
      writeOffset += frame.p5.length + 1;
      readUint162.writeInt32BERectToBuffer(sourceIndex, writeOffset, frame.zA);
      writeOffset += 16;
      sourceIndex.ensureCapacity(writeOffset, frame.h.length * 26);
      binaryResourceCodec.encodeBinaryPathRecords(sourceIndex.data, writeOffset, frame.h, 1, 1);
      writeOffset += frame.h.length * 26;
      let segmentLength = writeOffset - segmentStartOffset;
      if ((segmentLength & 3) != 0) segmentLength += 4 - (segmentLength & 3);
      readUint162.writeUint32BEToByteBuffer(sourceIndex, segmentStartOffset - 4, segmentLength);
      writeOffset = segmentStartOffset + segmentLength;
    }
    return sourceIndex.data.slice(0, writeOffset).buffer;
  };
  binaryResourceCodec.serializePathRecordsToJson = function(entries) {
    const push = [];
    for (let item = 0; item < entries.length; item++) {
      const entry = entries[item];
      const typeCode = entry.J;
      const normalizedEntry = {
        type: typeCode
      };
      push.push(normalizedEntry);
      if (typeCode == 6) {
      } else if (typeCode == 8) normalizedEntry.all = entry.all;
      else if (typeCode == 0 || typeCode == 3) {
        normalizedEntry.length = entry.length;
        normalizedEntry.boolop = entry.RM;
        normalizedEntry.frule = entry.vectorPathFillRule;
        normalizedEntry.prmA = entry.AP;
        normalizedEntry.prmB = entry.bK;
      } else {
        normalizedEntry.c = [entry.Oc.x, entry.Oc.y, entry.P.x, entry.P.y, entry.r7.x, entry.r7.y];
      }
    }
    return push;
  };
  binaryResourceCodec.deserializePathRecordsFromJson = function(entries) {
    const push = [];
    for (let item = 0; item < entries.length; item++) {
      const entry = entries[item];
      const entryType = entry.type;
      const all = {
        J: entryType
      };
      push.push(all);
      if (entryType == 6) {
      } else if (entryType == 8) all.all = entry.all;
      else if (entryType == 0 || entryType == 3) {
        all.length = entry.length;
        all.RM = entry.boolop;
        all.vectorPathFillRule = entry.frule;
        all.AP = entry.prmA;
        all.bK = entry.prmB;
      } else {
        const items = entry.c;
        all.Oc = new pointVector2(items[0], items[1]);
        all.P = new pointVector2(items[2], items[3]);
        all.r7 = new pointVector2(items[4], items[5]);
      }
    }
    return push;
  };
  binaryResourceCodec.decodeBinaryPathRecords = function(entries, alpha, yPosition, opacityInput, opacityScale, blend) {
    if (opacityInput == null) opacityInput = 1;
    if (opacityScale == null) opacityScale = 1;
    var ayr = blend ? readUint162.readInt32LEAsFixed24 : readUint162.readUnsignedFixed24;
    function scaleRoundedMetric(firstOperand, secondOperand, scaleFactor) {
      const calculatedResult = ayr(firstOperand, secondOperand) * scaleFactor;
      const roundedResult = Math.round(calculatedResult);
      return Math.abs(calculatedResult - roundedResult) < 1e-4 ? roundedResult : calculatedResult;
    }
    const ratio = blend ? readUint162.readInt16LE : readUint162.readInt16BE;
    const xBiasFactor = blend ? readUint162.readUint32LittleEndian : readUint162.readUnsignedInt32;
    const rowIndex = [];
    const rowCount = Math.floor(yPosition / 26);
    for (let item = 0; item < rowCount; item++) {
      let xPosition = alpha + item * 26;
      const all = {};
      let count = 0;
      rowIndex.push(all);
      all.J = ratio(entries, xPosition);
      xPosition += 2;
      if (all.J == 6) {
        count = 24;
      }
      if (all.J == 8) {
        all.all = ratio(entries, xPosition);
        xPosition += 2;
        count = 22;
      }
      if (all.J == 0 || all.J == 3) {
        all.length = ratio(entries, xPosition);
        xPosition += 2;
        all.RM = ratio(entries, xPosition);
        xPosition += 2;
        all.vectorPathFillRule = ratio(entries, xPosition);
        xPosition += 2;
        all.AP = xBiasFactor(entries, xPosition);
        xPosition += 4;
        all.bK = xBiasFactor(entries, xPosition);
        xPosition += 4;
        count = 10;
      }
      if (all.J == 1 || all.J == 2 || all.J == 4 || all.J == 5) {
        var scaledParamA;
        var scaledParamB;
        scaledParamB = scaleRoundedMetric(entries, xPosition, opacityScale);
        xPosition += 4;
        scaledParamA = scaleRoundedMetric(entries, xPosition, opacityInput);
        xPosition += 4;
        all.Oc = new pointVector2(scaledParamA, scaledParamB);
        scaledParamB = scaleRoundedMetric(entries, xPosition, opacityScale);
        xPosition += 4;
        scaledParamA = scaleRoundedMetric(entries, xPosition, opacityInput);
        xPosition += 4;
        all.P = new pointVector2(scaledParamA, scaledParamB);
        scaledParamB = scaleRoundedMetric(entries, xPosition, opacityScale);
        xPosition += 4;
        scaledParamA = scaleRoundedMetric(entries, xPosition, opacityInput);
        xPosition += 4;
        all.r7 = new pointVector2(scaledParamA, scaledParamB);
        count = 0;
      }
      for (let itemIndex = 0; itemIndex < count; itemIndex++)
        if (entries[xPosition + itemIndex] != 0) {
          console.log("Unexpected non-zero byte!", all, itemIndex, entries[xPosition + itemIndex]);
        }
    }
    return rowIndex;
  };
  binaryResourceCodec.encodeBinaryPathRecords = function(source, alpha, entries, scaleFactorY, scaleFactorX) {
    const drawText = readUint162.TC;
    const drawSegment = readUint162.writeFixed24BE;
    const entryCount = entries.length;
    for (let item = 0; item < entryCount; item++) {
      let xPosition = alpha + item * 26;
      const entry = entries[item];
      drawText(source, xPosition, entry.J);
      xPosition += 2;
      if (entry.J == 6) {
      }
      if (entry.J == 8) drawText(source, xPosition, entry.all);
      if (entry.J == 0 || entry.J == 3) {
        drawText(source, xPosition, entry.length);
        xPosition += 2;
        drawText(source, xPosition, entry.RM);
        xPosition += 2;
        drawText(source, xPosition, entry.vectorPathFillRule);
        xPosition += 2;
      }
      if (entry.J == 1 || entry.J == 2 || entry.J == 4 || entry.J == 5) {
        drawSegment(source, xPosition, entry.Oc.y / scaleFactorX);
        xPosition += 4;
        drawSegment(source, xPosition, entry.Oc.x / scaleFactorY);
        xPosition += 4;
        drawSegment(source, xPosition, entry.P.y / scaleFactorX);
        xPosition += 4;
        drawSegment(source, xPosition, entry.P.x / scaleFactorY);
        xPosition += 4;
        drawSegment(source, xPosition, entry.r7.y / scaleFactorX);
        xPosition += 4;
        drawSegment(source, xPosition, entry.r7.x / scaleFactorY);
        xPosition += 4;
      }
    }
  };
}

// src/filters/chunk-09-processor-and-util-part4.js
import { readUint16 as readUint163 } from "./codecs.js";
import { TransformTool as TransformTool2 } from "./codecs.js";
var processorConfig;
function initChunk9() {
  processorConfig = {};
  processorConfig.a9e = {
    x: 0.34567,
    y: 0.3585
  };
  processorConfig.aGP = [{
    o: 0,
    ED: 0.18006,
    vm: 0.26352,
    f3: -0.24341
  }, {
    o: 10,
    ED: 0.18066,
    vm: 0.26589,
    f3: -0.25479
  }, {
    o: 20,
    ED: 0.18133,
    vm: 0.26846,
    f3: -0.26876
  }, {
    o: 30,
    ED: 0.18208,
    vm: 0.27119,
    f3: -0.28539
  }, {
    o: 40,
    ED: 0.18293,
    vm: 0.27407,
    f3: -0.3047
  }, {
    o: 50,
    ED: 0.18388,
    vm: 0.27709,
    f3: -0.32675
  }, {
    o: 60,
    ED: 0.18494,
    vm: 0.28021,
    f3: -0.35156
  }, {
    o: 70,
    ED: 0.18611,
    vm: 0.28342,
    f3: -0.37915
  }, {
    o: 80,
    ED: 0.1874,
    vm: 0.28668,
    f3: -0.40955
  }, {
    o: 90,
    ED: 0.1888,
    vm: 0.28997,
    f3: -0.44278
  }, {
    o: 100,
    ED: 0.19032,
    vm: 0.29326,
    f3: -0.47888
  }, {
    o: 125,
    ED: 0.19462,
    vm: 0.30141,
    f3: -0.58204
  }, {
    o: 150,
    ED: 0.19962,
    vm: 0.30921,
    f3: -0.70471
  }, {
    o: 175,
    ED: 0.20525,
    vm: 0.31647,
    f3: -0.84901
  }, {
    o: 200,
    ED: 0.21142,
    vm: 0.32312,
    f3: -1.0182
  }, {
    o: 225,
    ED: 0.21807,
    vm: 0.32909,
    f3: -1.2168
  }, {
    o: 250,
    ED: 0.22511,
    vm: 0.33439,
    f3: -1.4512
  }, {
    o: 275,
    ED: 0.23247,
    vm: 0.33904,
    f3: -1.7298
  }, {
    o: 300,
    ED: 0.2401,
    vm: 0.34308,
    f3: -2.0637
  }, {
    o: 325,
    ED: 0.24792,
    vm: 0.34655,
    f3: -2.4681
  }, {
    o: 350,
    ED: 0.25591,
    vm: 0.34951,
    f3: -2.9641
  }, {
    o: 375,
    ED: 0.264,
    vm: 0.352,
    f3: -3.5814
  }, {
    o: 400,
    ED: 0.27218,
    vm: 0.35407,
    f3: -4.3633
  }, {
    o: 425,
    ED: 0.28039,
    vm: 0.35577,
    f3: -5.3762
  }, {
    o: 450,
    ED: 0.28863,
    vm: 0.35714,
    f3: -6.7262
  }, {
    o: 475,
    ED: 0.29685,
    vm: 0.35823,
    f3: -8.5955
  }, {
    o: 500,
    ED: 0.30505,
    vm: 0.35907,
    f3: -11.324
  }, {
    o: 525,
    ED: 0.3132,
    vm: 0.35968,
    f3: -15.628
  }, {
    o: 550,
    ED: 0.32129,
    vm: 0.36011,
    f3: -23.325
  }, {
    o: 575,
    ED: 0.32931,
    vm: 0.36038,
    f3: -40.77
  }, {
    o: 600,
    ED: 0.33724,
    vm: 0.36051,
    f3: -116.45
  }];
  processorConfig.chromaticityXYToTemperatureTint = function(coordinate) {
    const sampleSet = processorConfig.aGP;
    const kFactor = 2 * coordinate.x / (1.5 - coordinate.x + 6 * coordinate.y);
    const yFactor = 3 * coordinate.y / (1.5 - coordinate.x + 6 * coordinate.y);
    let currentV = 0;
    let ratioO = 0;
    let index = 0;
    for (; index < 31; index++) {
      currentV = yFactor - sampleSet[index].vm - sampleSet[index].f3 * (kFactor - sampleSet[index].ED);
      if (index > 0 && currentV < 0) {
        break;
      }
      ratioO = currentV;
    }
    while (index >= sampleSet.length) index--;
    currentV /= Math.sqrt(1 + sampleSet[index].f3 * sampleSet[index].f3);
    ratioO /= Math.sqrt(1 + sampleSet[index - 1].f3 * sampleSet[index - 1].f3);
    const elevationRatio = ratioO / (ratioO - currentV);
    const curvatureDenominator = 1e6 / ((sampleSet[index].o - sampleSet[index - 1].o) * elevationRatio + sampleSet[index - 1].o);
    const aOffset = kFactor - ((sampleSet[index].ED - sampleSet[index - 1].ED) * elevationRatio + sampleSet[index - 1].ED);
    const vmOffset = yFactor - ((sampleSet[index].vm - sampleSet[index - 1].vm) * elevationRatio + sampleSet[index - 1].vm);
    const normLength = Math.sqrt(1 + sampleSet[index].f3 * sampleSet[index].f3);
    const invNorm = 1 / normLength;
    const directionScale = sampleSet[index].f3 / normLength;
    const invPrevNorm = Math.sqrt(1 + sampleSet[index - 1].f3 * sampleSet[index - 1].f3);
    const prevF3OverNorm = 1 / invPrevNorm;
    const diffF3OverPrevNorm = sampleSet[index - 1].f3 / invPrevNorm;
    let hComponent = (invNorm - prevF3OverNorm) * elevationRatio + prevF3OverNorm;
    let jComponent = (directionScale - diffF3OverPrevNorm) * elevationRatio + diffF3OverPrevNorm;
    const hypotenuse = Math.sqrt(hComponent * hComponent + jComponent * jComponent);
    hComponent /= hypotenuse;
    jComponent /= hypotenuse;
    const curvature = (aOffset * hComponent + vmOffset * jComponent) * -3e3;
    return {
      Dt: curvatureDenominator,
      B2: curvature
    };
  };
  processorConfig.temperatureTintToChromaticityXY = function(height, zoom) {
    const lookupTable = processorConfig.aGP;
    const reciprocalHeight = 1e6 / height;
    let upperIndex = 1;
    for (; upperIndex < 31; upperIndex++) {
      if (reciprocalHeight < lookupTable[upperIndex].o) {
        break;
      }
    }
    const segmentT = (lookupTable[upperIndex].o - reciprocalHeight) / (lookupTable[upperIndex].o - lookupTable[upperIndex - 1].o);
    let prevLength = (lookupTable[upperIndex - 1].ED - lookupTable[upperIndex].ED) * segmentT + lookupTable[upperIndex].ED;
    let prevValue = (lookupTable[upperIndex - 1].vm - lookupTable[upperIndex].vm) * segmentT + lookupTable[upperIndex].vm;
    const normalization = Math.sqrt(1 + lookupTable[upperIndex].f3 * lookupTable[upperIndex].f3);
    const unitComponent = 1 / normalization;
    const normalizedComponent = lookupTable[upperIndex].f3 / normalization;
    const previousMagnitude = Math.sqrt(1 + lookupTable[upperIndex - 1].f3 * lookupTable[upperIndex - 1].f3);
    const prevInvMagnitude = 1 / previousMagnitude;
    const prevNormalizedComponent = lookupTable[upperIndex - 1].f3 / previousMagnitude;
    let interpolatedXComponent = (prevInvMagnitude - unitComponent) * segmentT + unitComponent;
    let interpolatedYComponent = (prevNormalizedComponent - normalizedComponent) * segmentT + normalizedComponent;
    const vectorMagnitude = Math.sqrt(interpolatedXComponent * interpolatedXComponent + interpolatedYComponent * interpolatedYComponent);
    interpolatedXComponent /= vectorMagnitude;
    interpolatedYComponent /= vectorMagnitude;
    prevLength += interpolatedXComponent * zoom / -3e3;
    prevValue += interpolatedYComponent * zoom / -3e3;
    return {
      x: 1.5 * prevLength / (prevLength - 4 * prevValue + 2),
      y: prevValue / (prevLength - 4 * prevValue + 2)
    };
  };
  processorConfig.xyzToChromaticityXY = function(components) {
    const componentSum = components[0] + components[1] + components[2];
    return {
      x: components[0] / componentSum,
      y: components[1] / componentSum
    };
  };
  processorConfig.convertChromaticityXyToXyz = function(point) {
    return {
      x: point.x / point.y,
      y: 1,
      iU: (1 - point.x - point.y) / point.y
    };
  };
  processorConfig.buildChromaticAdaptationMatrix = function(position, positionScale) {
    const basisMatrix = util3.l8.normalizeRgbTriplet([0.8951, 0.2664, -0.1614, -0.7502, 1.7135, 0.0367, 0.0389, -0.0685, 1.0296]);
    let transformedSource = [position.x, position.y, position.iU, 0];
    let transformedTarget = [positionScale.x, positionScale.y, positionScale.iU, 0];
    transformedSource = util3.l8.multiplyVec4(basisMatrix, transformedSource);
    transformedTarget = util3.l8.multiplyVec4(basisMatrix, transformedTarget);
    const scaleRatioX = transformedTarget[0] / transformedSource[0];
    const scaleRatioY = transformedTarget[1] / transformedSource[1];
    const scaleRatioZ = transformedTarget[2] / transformedSource[2];
    const scaleMatrix = util3.l8.normalizeRgbTriplet([scaleRatioX, 0, 0, 0, scaleRatioY, 0, 0, 0, scaleRatioZ]);
    const inverseBasis = util3.l8.invertTransformOrBuffer(basisMatrix);
    return util3.l8.multiply(util3.l8.multiply(inverseBasis, scaleMatrix), basisMatrix);
  };
  util3.Uj = {};
  util3.Uj.expandMonochromeRegionToRgb = function(sourceBuffer, rowStride, unusedSourceBuffer, destBuffer, columnOffset, rowOffset, rowCount, sourceColumnCount, ignoredEvent, unusedDestinationBuffer) {
    for (let rowIndex = 0; rowIndex < sourceColumnCount; rowIndex++)
      for (let colIndex = 0; colIndex < rowCount; colIndex++) {
        const destPixelBaseIndex = 3 * (rowIndex * rowCount + colIndex);
        const sourceRowIndex = rowIndex + rowOffset;
        const sourceColIndex = colIndex + columnOffset;
        const pixelValue = sourceBuffer[sourceRowIndex * rowStride + sourceColIndex];
        destBuffer[destPixelBaseIndex] = pixelValue;
        destBuffer[destPixelBaseIndex + 1] = pixelValue;
        destBuffer[destPixelBaseIndex + 2] = pixelValue;
      }
  };
  util3.Uj.demosaicNonTwoByTwoCfaRepeat = function(sourceCoeffRow, sourceRowStride, unusedParam, destinationBuffer, columnIndexOffset, rowOffset, columnsToProcess, iterationsCount, normalizationDenominator, destinationIndexBase) {
    const sourceColumnIndex = [0, 1, 1 / 2, 1 / 3, 1 / 4, 1 / 5, 1 / 6, 1 / 7, 1 / 8, 1 / 9];
    const coefficientRowIndex = 1 / normalizationDenominator;
    const offsetLookup = [-1, -1, 0, -1, 1, -1, -1, 0, 1, 0, -1, 1, 0, 1, 1, 1];
    const normalizedIndices = new Uint32Array(6);
    for (let destinationCellIndex = 0; destinationCellIndex < iterationsCount; destinationCellIndex++) {
      for (let destinationCell = 0; destinationCell < columnsToProcess; destinationCell++) {
        const arrayLookupIndex = 3 * (destinationCellIndex * columnsToProcess + destinationCell);
        const sourceRowScaledIndex = destinationCellIndex + rowOffset;
        const sourceOffsetIndex = destinationCell + columnIndexOffset;
        normalizedIndices[0] = 0;
        normalizedIndices[1] = 0;
        normalizedIndices[2] = 0;
        normalizedIndices[3] = 0;
        normalizedIndices[4] = 0;
        normalizedIndices[5] = 0;
        for (let iterationDestIndex = 0; iterationDestIndex < 16; iterationDestIndex += 2) {
          var computedRow = sourceOffsetIndex + offsetLookup[iterationDestIndex];
          var computedColumn = sourceRowScaledIndex + offsetLookup[iterationDestIndex + 1];
          var sourceIndexA = computedRow - normalizationDenominator * ~~(computedRow * coefficientRowIndex);
          var sourceIndexB = computedColumn - normalizationDenominator * ~~(computedColumn * coefficientRowIndex);
          var destinationIndex = destinationIndexBase[sourceIndexB * normalizationDenominator + sourceIndexA];
          normalizedIndices[destinationIndex] += sourceCoeffRow[computedColumn * sourceRowStride + computedRow];
          normalizedIndices[destinationIndex + 3]++;
        }
        var computedRow = sourceOffsetIndex;
        var computedColumn = sourceRowScaledIndex;
        var sourceIndexA = computedRow - normalizationDenominator * ~~(computedRow * coefficientRowIndex);
        var sourceIndexB = computedColumn - normalizationDenominator * ~~(computedColumn * coefficientRowIndex);
        var destinationIndex = destinationIndexBase[sourceIndexB * normalizationDenominator + sourceIndexA];
        normalizedIndices[destinationIndex] = sourceCoeffRow[sourceRowScaledIndex * sourceRowStride + sourceOffsetIndex];
        normalizedIndices[destinationIndex + 3] = 1;
        destinationBuffer[arrayLookupIndex] = normalizedIndices[0] * sourceColumnIndex[normalizedIndices[3]];
        destinationBuffer[arrayLookupIndex + 1] = normalizedIndices[1] * sourceColumnIndex[normalizedIndices[4]];
        destinationBuffer[arrayLookupIndex + 2] = normalizedIndices[2] * sourceColumnIndex[normalizedIndices[5]];
      }
    }
  };
  util3.Uj.demosaicCfaBorder = function(widthPixels, heightPixels, edgeRadius, borderOffset, neighborIndexMap, outputBuffer, rowStride, unusedParam, channelOffset, inputChannelBase) {
    let currentX;
    let currentY;
    let neighborX;
    let neighborY;
    let neighborIndex;
    var accumulatedSumIndex;
    const inputBuffer = new Float32Array(8);
    function getBayerParityIndex(firstBit, secondBit) {
      return (firstBit & 1) * 2 + (secondBit & 1);
    }
    for (currentX = 0; currentX < edgeRadius; currentX++)
      for (currentY = 0; currentY < heightPixels; currentY++) {
        if (currentY == borderOffset && currentX >= borderOffset && currentX < edgeRadius - borderOffset) currentY = heightPixels - borderOffset;
        inputBuffer.fill(0);
        for (neighborX = currentX - 1; neighborX != currentX + 2; neighborX++)
          for (neighborY = currentY - 1; neighborY != currentY + 2; neighborY++)
            if (0 <= neighborY && 0 <= neighborX && neighborX < edgeRadius && neighborY < heightPixels) {
              neighborIndex = neighborIndexMap[getBayerParityIndex(neighborX, neighborY)];
              const computedChannelValue = widthPixels[(neighborX * heightPixels + neighborY) * 3 + neighborIndex] = outputBuffer[(neighborX + inputChannelBase) * rowStride + neighborY + channelOffset];
              inputBuffer[neighborIndex] += computedChannelValue;
              inputBuffer[neighborIndex + 4]++;
            }
        neighborIndex = neighborIndexMap[getBayerParityIndex(currentX, currentY)];
        for (var accumulatedSumIndex = 0; accumulatedSumIndex < 3; accumulatedSumIndex++)
          if (accumulatedSumIndex != neighborIndex && inputBuffer[accumulatedSumIndex + 4]) widthPixels[(currentX * heightPixels + currentY) * 3 + accumulatedSumIndex] = inputBuffer[accumulatedSumIndex] / inputBuffer[accumulatedSumIndex + 4];
      }
  };
  util3.Uj.sampleBilinearPixel = /* @__PURE__ */ (function() {
    var entries;
    var alpha;
    var bits;
    function computeChannel1CellRow(entryIndex, sourceIndex) {
      entries[entryIndex] = alpha[sourceIndex];
      entries[entryIndex + 1] = alpha[sourceIndex - bits] + alpha[sourceIndex - 1] + alpha[sourceIndex + 1] + alpha[sourceIndex + bits] >>> 2;
      entries[entryIndex + 2] = alpha[sourceIndex - bits - 1] + alpha[sourceIndex - bits + 1] + alpha[sourceIndex + bits - 1] + alpha[sourceIndex + bits + 1] >>> 2;
    }
    function computeChannel0CellRow(destinationIndex, sourceIndex) {
      entries[destinationIndex] = alpha[sourceIndex - 1] + alpha[sourceIndex + 1] >>> 1;
      entries[destinationIndex + 1] = alpha[sourceIndex];
      entries[destinationIndex + 2] = alpha[sourceIndex - bits] + alpha[sourceIndex + bits] >>> 1;
    }
    function computeChannel3CellRow(destinationIndex, sourceIndex) {
      entries[destinationIndex] = alpha[sourceIndex - bits] + alpha[sourceIndex + bits] >>> 1;
      entries[destinationIndex + 1] = alpha[sourceIndex];
      entries[destinationIndex + 2] = alpha[sourceIndex - 1] + alpha[sourceIndex + 1] >>> 1;
    }
    function computeChannel2CellRow(destinationIndex, sourceIndex) {
      entries[destinationIndex] = alpha[sourceIndex - bits - 1] + alpha[sourceIndex - bits + 1] + alpha[sourceIndex + bits - 1] + alpha[sourceIndex + bits + 1] >>> 2;
      entries[destinationIndex + 1] = alpha[sourceIndex - bits] + alpha[sourceIndex - 1] + alpha[sourceIndex + 1] + alpha[sourceIndex + bits] >>> 2;
      entries[destinationIndex + 2] = alpha[sourceIndex];
    }
    function result(osphotoRepairBinding017, bitsPerEntry, indexStart, entryCount, width, rowStride, entryStride, maxAlpha, channelIndex) {
      entries = entryCount;
      alpha = osphotoRepairBinding017;
      bits = bitsPerEntry;
      let conditionMatrix = 0;
      let upperRowBound = entryStride;
      let initialRow = 0;
      let iterationOffset = maxAlpha;
      const flipFlag = width > 0 && rowStride > 0 && bits - width > entryStride && indexStart - rowStride > maxAlpha;
      const entryMetadataIndex = [
        [0, 1, 1, 2],
        [1, 0, 2, 1],
        [2, 1, 1, 0],
        [1, 2, 0, 1]
      ][channelIndex];
      if (!flipFlag) {
        conditionMatrix++;
        upperRowBound--;
        initialRow++;
        iterationOffset--;
        channelIndex = [2, 3, 0, 1][channelIndex];
      }
      let loopSelector = Date.now();
      for (let groupOffset = initialRow; groupOffset < iterationOffset; groupOffset += 2) {
        const subOffset = (groupOffset + rowStride) * bits + width;
        if (channelIndex == 0)
          for (var dynamicRowIndex = conditionMatrix; dynamicRowIndex < upperRowBound; dynamicRowIndex += 2) {
            var rowStart = subOffset + dynamicRowIndex;
            var cellBaseIndex = (groupOffset * entryStride + dynamicRowIndex) * 3;
            computeChannel1CellRow(cellBaseIndex, rowStart);
            computeChannel0CellRow(cellBaseIndex + 3, rowStart + 1);
            computeChannel3CellRow(cellBaseIndex + 3 * entryStride, rowStart + bits);
            computeChannel2CellRow(cellBaseIndex + 3 * entryStride + 3, rowStart + bits + 1);
          }
        else if (channelIndex == 1)
          for (var dynamicRowIndex = conditionMatrix; dynamicRowIndex < upperRowBound; dynamicRowIndex += 2) {
            var rowStart = subOffset + dynamicRowIndex;
            var cellBaseIndex = (groupOffset * entryStride + dynamicRowIndex) * 3;
            computeChannel0CellRow(cellBaseIndex, rowStart);
            computeChannel1CellRow(cellBaseIndex + 3, rowStart + 1);
            computeChannel2CellRow(cellBaseIndex + 3 * entryStride, rowStart + bits);
            computeChannel3CellRow(cellBaseIndex + 3 * entryStride + 3, rowStart + bits + 1);
          }
        else if (channelIndex == 2)
          for (var dynamicRowIndex = conditionMatrix; dynamicRowIndex < upperRowBound; dynamicRowIndex += 2) {
            var rowStart = subOffset + dynamicRowIndex;
            var cellBaseIndex = (groupOffset * entryStride + dynamicRowIndex) * 3;
            computeChannel2CellRow(cellBaseIndex, rowStart);
            computeChannel3CellRow(cellBaseIndex + 3, rowStart + 1);
            computeChannel0CellRow(cellBaseIndex + 3 * entryStride, rowStart + bits);
            computeChannel1CellRow(cellBaseIndex + 3 * entryStride + 3, rowStart + bits + 1);
          }
        else if (channelIndex == 3)
          for (var dynamicRowIndex = conditionMatrix; dynamicRowIndex < upperRowBound; dynamicRowIndex += 2) {
            var rowStart = subOffset + dynamicRowIndex;
            var cellBaseIndex = (groupOffset * entryStride + dynamicRowIndex) * 3;
            computeChannel3CellRow(cellBaseIndex, rowStart);
            computeChannel2CellRow(cellBaseIndex + 3, rowStart + 1);
            computeChannel1CellRow(cellBaseIndex + 3 * entryStride, rowStart + bits);
            computeChannel0CellRow(cellBaseIndex + 3 * entryStride + 3, rowStart + bits + 1);
          }
      }
      if (!flipFlag) util3.Uj.demosaicCfaBorder(entries, entryStride, maxAlpha, 1, entryMetadataIndex, osphotoRepairBinding017, bits, indexStart, width, rowStride);
      console.log(Date.now() - loopSelector);
      loopSelector = Date.now();
    }
    return result;
  })();
  util3.Uj.aGn = /* @__PURE__ */ (function() {
    function pixelNeighborhoodContribution(text, index, offset) {
      return text[index - offset - offset] + text[index - 2] + text[index + 2] + text[index + offset + offset];
    }
    function neighborhoodWeightedSum(buffer, offset, stride) {
      return 2 * (2 * buffer[offset - stride] + 2 * buffer[offset - 1] + 4 * buffer[offset] + 2 * buffer[offset + 1] + 2 * buffer[offset + stride] - pixelNeighborhoodContribution(buffer, offset, stride));
    }
    function bias(array, index, offset) {
      return array[index - offset - 1] + array[index - offset + 1] + array[index + offset - 1] + array[index + offset + 1];
    }
    function centeredDifferenceSum(samples, centerIndex, stride) {
      return samples[centerIndex - stride - stride] + samples[centerIndex + stride + stride] - 2 * (samples[centerIndex - 2] + samples[centerIndex + 2]) + 8 * (samples[centerIndex - 1] + samples[centerIndex + 1]);
    }
    function offsetNeighborhoodSum(samples, sampleIndex, offset) {
      return samples[sampleIndex - 1 - 1] + samples[sampleIndex + 1 + 1] - 2 * (samples[sampleIndex - 2 * offset] + samples[sampleIndex + 2 * offset]) + 8 * (samples[sampleIndex - offset] + samples[sampleIndex + offset]);
    }
    function alpha(pixelData, pixelIndex, rowStride) {
      return -3 * (pixelData[pixelIndex - rowStride - rowStride] + pixelData[pixelIndex - 2] + pixelData[pixelIndex + 2] + pixelData[pixelIndex + rowStride + rowStride]) + 4 * (pixelData[pixelIndex - rowStride - 1] + pixelData[pixelIndex - rowStride + 1] + pixelData[pixelIndex + rowStride - 1] + pixelData[pixelIndex + rowStride + 1]) + 12 * pixelData[pixelIndex];
    }
    function result(sourceBuffer, sourceStride, outputBaseIndex, sourceRowOffset, sourceColumnOffset, sourceRowAddend, planeIndex, paddingOrStep, roiSelector) {
      let outerStep = 2;
      let outerLimit = planeIndex - 2;
      let innerStart = 2;
      let innerLimit = paddingOrStep - 2;
      const singleRowSelector = [
        [0, 1, 1, 2],
        [1, 0, 2, 1],
        [2, 1, 1, 0],
        [1, 2, 0, 1]
      ][roiSelector];
      let rowValue = 0;
      if (roiSelector == 1) {
        outerStep++;
        outerLimit--;
      }
      if (roiSelector == 2) {
        outerStep++;
        innerStart++;
        outerLimit--;
        innerLimit--;
      }
      if (roiSelector == 3) {
        innerStart++;
        innerLimit--;
      }
      for (let chromaOrMixValue = innerStart; chromaOrMixValue < innerLimit; chromaOrMixValue += 2) {
        for (let mixedValue = outerStep; mixedValue < outerLimit; mixedValue += 2) {
          let lumaIndexOffset = 3 * (chromaOrMixValue * planeIndex + mixedValue);
          let yCoord = (chromaOrMixValue + sourceRowAddend) * sourceStride + mixedValue + sourceColumnOffset;
          sourceRowOffset[lumaIndexOffset + 0] = sourceBuffer[yCoord];
          sourceRowOffset[lumaIndexOffset + 1] = neighborhoodWeightedSum(sourceBuffer, yCoord, sourceStride) >> 4;
          sourceRowOffset[lumaIndexOffset + 2] = alpha(sourceBuffer, yCoord, sourceStride) >> 4;
          sourceRowOffset[lumaIndexOffset + 3 + 1] = sourceBuffer[yCoord + 1];
          rowValue = 10 * sourceBuffer[yCoord + 1] - 2 * bias(sourceBuffer, yCoord + 1, sourceStride);
          sourceRowOffset[lumaIndexOffset + 3 + 0] = rowValue + centeredDifferenceSum(sourceBuffer, yCoord + 1, sourceStride) >> 4;
          sourceRowOffset[lumaIndexOffset + 3 + 2] = rowValue + offsetNeighborhoodSum(sourceBuffer, yCoord + 1, sourceStride) >> 4;
          lumaIndexOffset += 3 * planeIndex;
          yCoord += sourceStride;
          sourceRowOffset[lumaIndexOffset + 1] = sourceBuffer[yCoord];
          rowValue = 10 * sourceBuffer[yCoord] - 2 * bias(sourceBuffer, yCoord, sourceStride);
          sourceRowOffset[lumaIndexOffset + 0] = rowValue + offsetNeighborhoodSum(sourceBuffer, yCoord, sourceStride) >> 4;
          sourceRowOffset[lumaIndexOffset + 2] = rowValue + centeredDifferenceSum(sourceBuffer, yCoord, sourceStride) >> 4;
          sourceRowOffset[lumaIndexOffset + 3 + 0] = alpha(sourceBuffer, yCoord + 1, sourceStride) >> 4;
          sourceRowOffset[lumaIndexOffset + 3 + 1] = neighborhoodWeightedSum(sourceBuffer, yCoord + 1, sourceStride) >> 4;
          sourceRowOffset[lumaIndexOffset + 3 + 2] = sourceBuffer[yCoord + 1];
        }
      }
      util3.Uj.demosaicCfaBorder(sourceRowOffset, planeIndex, paddingOrStep, Math.max(outerStep, innerStart), singleRowSelector, sourceBuffer, sourceStride, outputBaseIndex, sourceColumnOffset, sourceRowAddend);
    }
    return result;
  })();
  util3.raw = {};
  util3.raw.computeActiveAreaAndCfaPattern = function(dimensions) {
    const width = dimensions.width;
    const height = dimensions.height;
    let offsetX = 0;
    let offsetY = 0;
    let maxX = width;
    let maxY = height;
    if (dimensions.t50829) {
      const variant = dimensions.t50829;
      offsetX = variant[1];
      offsetY = variant[0];
      maxX = variant[3];
      maxY = variant[2];
    }
    if (dimensions.t50720 && dimensions.t50720[0] * 1.55 > width) {
      if (dimensions.t50719) {
        const dataOffset = dimensions.t50719;
        offsetX += dataOffset[0] >> 1 << 1;
        offsetY += dataOffset[1] >> 1 << 1;
      }
      if (dimensions.t50720) {
        var sourceRegion = dimensions.t50720;
        maxX = offsetX + (sourceRegion[0] & 65534);
        maxY = offsetY + (sourceRegion[1] & 65534);
      }
    }
    const xSize = maxX - offsetX;
    const ySize = maxY - offsetY;
    let bufferSize = dimensions.t33422;
    const rowCount = dimensions.t33421;
    if (rowCount) {
      var sourceRegion = rowCount[0];
      const buffer = bufferSize.slice(0);
      for (let stepIndex = 0; stepIndex < sourceRegion; stepIndex++)
        for (let rowIndex = 0; rowIndex < sourceRegion; rowIndex++) {
          const heightOffset = (rowIndex + (offsetX & 1)) % sourceRegion;
          const secondIndex = (stepIndex + (offsetY & 1)) % sourceRegion;
          buffer[stepIndex * sourceRegion + rowIndex] = bufferSize[secondIndex * sourceRegion + heightOffset];
        }
      bufferSize = buffer;
    }
    return [new layoutRect3(offsetX, offsetY, xSize, ySize), bufferSize, rowCount];
  };
  util3.raw.developRawImage = function(source) {
    var cfaWeightInitStartTime = Date.now();
    const patternSize = util3.raw.computeActiveAreaAndCfaPattern(source);
    const cfaDenominator = patternSize[0];
    const channelMapping = patternSize[1];
    const cfaPatternValue = patternSize[2];
    const cfaOffsetX = cfaDenominator.x;
    const cfaOffsetY = cfaDenominator.y;
    const channelCount = cfaDenominator.width;
    const maxDistance = cfaDenominator.height;
    const width = source.width;
    const height = source.height;
    const sourceTensor = util3.raw.unpackAndLinearizeRawSamples(source);
    if (source.t277[0] == 1 && channelMapping) util3.raw.recoverCfaHighlights(sourceTensor, width, height, source, channelMapping);
    util3.raw.applyDngOpcodeListToPixels(2, source, sourceTensor, width, height);
    const scaledBuffer = new Float32Array(channelCount * maxDistance * 3);
    if (source.t277[0] == 1) {
      if (cfaPatternValue == null) {
        util3.Uj.expandMonochromeRegionToRgb(sourceTensor, width, height, scaledBuffer, cfaOffsetX, cfaOffsetY, channelCount, maxDistance);
      } else if (cfaPatternValue.length != 2 || cfaPatternValue[0] != 2 || cfaPatternValue[1] != 2) {
        console.log("Unknown CFA pattern size", cfaPatternValue);
        util3.Uj.demosaicNonTwoByTwoCfaRepeat(sourceTensor, width, height, scaledBuffer, cfaOffsetX, cfaOffsetY, channelCount, maxDistance, cfaPatternValue[0], channelMapping);
      } else {
        const patternIndex = source.t33422.join(",");
        let cfaPatternShift = 0;
        if (patternIndex == "0,1,1,2") cfaPatternShift = 0;
        else if (patternIndex == "1,0,2,1") cfaPatternShift = 1;
        else if (patternIndex == "2,1,1,0") cfaPatternShift = 2;
        else if (patternIndex == "1,2,0,1") cfaPatternShift = 3;
        else throw "Unknown CFA pattern " + patternIndex;
        if ((channelCount & 1) != 0 || (maxDistance & 1) != 0) throw "e";
        var cfaWeightInitStartTime = Date.now();
        let channelWeights = source.t50728;
        if (channelWeights == null) channelWeights = [1, 1, 1];
        channelWeights = channelWeights.slice(0);
        for (var inputChannelWeights = 0; inputChannelWeights < 3; inputChannelWeights++) channelWeights[inputChannelWeights] = Math.max(channelWeights[inputChannelWeights], 0.5);
        const rowOffset = 1 / channelWeights[channelMapping[0]];
        const colOffset = 1 / channelWeights[channelMapping[1]];
        const heightDivisor = 1 / channelWeights[channelMapping[2]];
        const channelScale = 1 / channelWeights[channelMapping[3]];
        for (var rowIndex = 0; rowIndex < height; rowIndex += 2)
          for (var colIndex = 0; colIndex < width; colIndex += 2) {
            var inputChannelWeights = rowIndex * width + colIndex;
            sourceTensor[inputChannelWeights] *= rowOffset;
            sourceTensor[inputChannelWeights + 1] *= colOffset;
            sourceTensor[inputChannelWeights + width] *= heightDivisor;
            sourceTensor[inputChannelWeights + width + 1] *= channelScale;
          }
        util3.Uj.aGn(sourceTensor, width, height, scaledBuffer, cfaOffsetX, cfaOffsetY, channelCount, maxDistance, cfaPatternShift);
        for (var rowIndex = 0; rowIndex < maxDistance; rowIndex++)
          for (var colIndex = 0; colIndex < channelCount; colIndex++) {
            var baseChannelIndex = 3 * (rowIndex * channelCount + colIndex);
            scaledBuffer[baseChannelIndex] *= channelWeights[0];
            scaledBuffer[baseChannelIndex + 1] *= channelWeights[1];
            scaledBuffer[baseChannelIndex + 2] *= channelWeights[2];
          }
      }
    } else {
      for (var rowIndex = 0; rowIndex < maxDistance; rowIndex++)
        for (var colIndex = 0; colIndex < channelCount; colIndex++) {
          var normalizationDenominator = ((rowIndex + cfaOffsetY) * width + colIndex + cfaOffsetX) * 3;
          var baseChannelIndex = (rowIndex * channelCount + colIndex) * 3;
          scaledBuffer[baseChannelIndex + 0] = sourceTensor[normalizationDenominator + 0];
          scaledBuffer[baseChannelIndex + 1] = sourceTensor[normalizationDenominator + 1];
          scaledBuffer[baseChannelIndex + 2] = sourceTensor[normalizationDenominator + 2];
        }
    }
    const pixelIndex = scaledBuffer;
    const stride = scaledBuffer.length;
    const strideComponent = util3.raw.getRawDynamicRange(source);
    const packedComponentCount = 1 / strideComponent;
    for (var inputChannelWeights = 0; inputChannelWeights < stride; inputChannelWeights += 3) {
      scaledBuffer[inputChannelWeights] = pixelIndex[inputChannelWeights] * packedComponentCount;
      scaledBuffer[inputChannelWeights + 1] = pixelIndex[inputChannelWeights + 1] * packedComponentCount;
      scaledBuffer[inputChannelWeights + 2] = pixelIndex[inputChannelWeights + 2] * packedComponentCount;
    }
    util3.raw.applyDngOpcodeListToPixels(3, source, scaledBuffer, channelCount, maxDistance);
    const cfaRowStart = source.Uq;
    let patternLength = channelCount;
    let sliceLength = maxDistance;
    if (cfaRowStart == 1 || cfaRowStart == 9) {
    } else {
      const matrixParams = util3.raw.getOrientationTransform(cfaRowStart, channelCount, maxDistance);
      var baseChannelIndex = 0;
      patternLength = matrixParams[0];
      sliceLength = matrixParams[1];
      const xOffset = scaledBuffer.slice(0);
      for (var rowIndex = 0; rowIndex < sliceLength; rowIndex++)
        for (var colIndex = 0; colIndex < patternLength; colIndex++) {
          const rowContribution = matrixParams[2] * colIndex + matrixParams[3] * rowIndex + matrixParams[4];
          const yOffset = matrixParams[5] * colIndex + matrixParams[6] * rowIndex + matrixParams[7];
          var normalizationDenominator = (yOffset * channelCount + rowContribution) * 3;
          scaledBuffer[baseChannelIndex] = xOffset[normalizationDenominator];
          scaledBuffer[baseChannelIndex + 1] = xOffset[normalizationDenominator + 1];
          scaledBuffer[baseChannelIndex + 2] = xOffset[normalizationDenominator + 2];
          baseChannelIndex += 3;
        }
    }
    return {
      BY: scaledBuffer,
      atc: patternLength,
      aMl: sliceLength
    };
  };
  util3.raw.getOrientationTransform = function(kind, alpha, blend) {
    const firstValue = alpha;
    const secondValue = blend;
    if (false) {
    } else if (kind == 0) return [blend, alpha, 0, -1, alpha - 1, 1, 0, 0];
    else if (kind == 2) return [alpha, blend, -1, 0, alpha - 1, 0, 1, 0];
    else if (kind == 3) return [alpha, blend, -1, 0, alpha - 1, 0, -1, blend - 1];
    else if (kind == 4) return [alpha, blend, 1, 0, 0, 0, -1, blend - 1];
    else if (kind == 5) return [blend, alpha, 0, 1, 0, 1, 0, 0];
    else if (kind == 6) return [blend, alpha, 0, 1, 0, -1, 0, blend - 1];
    else if (kind == 7) return [blend, alpha, 0, -1, alpha - 1, -1, 0, blend - 1];
    else if (kind == 8) return [blend, alpha, 0, -1, alpha - 1, 1, 0, 0];
    else throw "unknown orientation " + kind;
  };
  util3.raw.recoverCfaHighlights = function(sourcePixels, widthMinusOne, heightMinusOne, channelMaps, lookupTable) {
    var debugTimestamp = Date.now();
    let maxSeenValue = 0;
    if (util3.raw.getRawDynamicRange(channelMaps) > 4e4) {
      for (var selectedIndex = 0; selectedIndex < sourcePixels.length; selectedIndex++) sourcePixels[selectedIndex] >>= 1;
      const columnIndex = ["t50714", "t50715", "t50712", "t50717"];
      for (var selectedIndex = 0; selectedIndex < columnIndex.length; selectedIndex++) {
        const scaleState = channelMaps[columnIndex[selectedIndex]];
        if (scaleState)
          for (var bitShift = 0; bitShift < scaleState.length; bitShift++) scaleState[bitShift] >>>= 1;
      }
      console.log("remapping to lower bit depth");
    }
    const sideLength = ~~Math.sqrt(lookupTable.length);
    const candidateStartIndex = ~~(0.987 * util3.raw.getRawDynamicRange(channelMaps));
    let channelValues = channelMaps.t50728;
    if (channelValues == null || channelValues[0] == 0) channelValues = [1, 1, 1];
    var debugTimestamp = Date.now();
    const saturationRow = [];
    for (var rowIndex = 1; rowIndex < heightMinusOne - 1; rowIndex++)
      for (var colIndex = 1; colIndex < widthMinusOne - 1; colIndex++) {
        var selectedIndex = rowIndex * widthMinusOne + colIndex;
        if (candidateStartIndex < sourcePixels[selectedIndex]) saturationRow.push(selectedIndex);
        maxSeenValue = Math.max(maxSeenValue, sourcePixels[selectedIndex]);
      }
    if (saturationRow.length == 0) return;
    const neighborIndex = [-1, -1, 0, -1, 0, 1, -1, 0, 0, 0, 1, 0, -1, 1, 0, 1, 1, 1];
    const matrixValue = [];
    for (var rowIndex = 0; rowIndex < sideLength; rowIndex++)
      for (var colIndex = 0; colIndex < sideLength; colIndex++) {
        var selectedIndex = rowIndex * sideLength + colIndex;
        const entryIndex = matrixValue[rowIndex * sideLength + colIndex] = [0, 0, 0];
        for (var bitShift = 0; bitShift < 18; bitShift += 2) {
          const computedIndex = (sideLength + colIndex + neighborIndex[bitShift]) % sideLength;
          const candidateValue = (sideLength + rowIndex + neighborIndex[bitShift + 1]) % sideLength;
          const tableValue = lookupTable[candidateValue * sideLength + computedIndex];
          entryIndex[tableValue] = neighborIndex[bitShift + 1] * widthMinusOne + neighborIndex[bitShift];
        }
      }
    const initialChannelCount = channelValues[1] / channelValues[0];
    const valueScale = channelValues[1] / channelValues[2];
    const curvedLookup = new Float32Array(131072);
    for (var selectedIndex = 0; selectedIndex < 131072; selectedIndex++) curvedLookup[selectedIndex] = Math.pow(selectedIndex, 1 / 3);
    const clonedPixels = sourcePixels.slice(0);
    for (let workIndex = 0; workIndex < saturationRow.length; workIndex++) {
      var selectedIndex = saturationRow[workIndex];
      var rowIndex = ~~(selectedIndex / widthMinusOne);
      var colIndex = selectedIndex - rowIndex * widthMinusOne;
      const lookupOffset = rowIndex % sideLength * sideLength + colIndex % sideLength;
      const rightNeighborValue = lookupTable[lookupOffset];
      if (rightNeighborValue == 1) {
        const leftNeighborValue = curvedLookup[~~(sourcePixels[selectedIndex + matrixValue[lookupOffset][0]] * initialChannelCount + 0.5)];
        const averageValue = curvedLookup[~~(sourcePixels[selectedIndex + matrixValue[lookupOffset][2]] * valueScale + 0.5)];
        const cubicRootAverage = (leftNeighborValue + averageValue) * 0.5;
        const clampedChannel = Math.min(65535, ~~(cubicRootAverage * cubicRootAverage * cubicRootAverage));
        if (clampedChannel > clonedPixels[selectedIndex]) clonedPixels[selectedIndex] = clampedChannel;
      }
    }
    sourcePixels.set(clonedPixels);
  };
  util3.raw.reconstructClippedBayerHighlights = function(frameData, rowCount, colCount, unusedArg, rowStride, dimensions, columnStride) {
    const maxDimension = Math.max(dimensions[0], dimensions[1], dimensions[2]);
    dimensions = [dimensions[0] / maxDimension, dimensions[1] / maxDimension, dimensions[2] / maxDimension];
    console.log(dimensions);
    const outputBuffer = new Uint32Array(frameData.length);
    for (let rowOffset = 0; rowOffset < colCount; rowOffset++) {
    }
    for (let colIndex = 0; colIndex < rowCount; colIndex++) {
      util3.raw.reconstructClippedBayerScanline(frameData, outputBuffer, rowCount, colCount, 1, 1, colIndex, rowStride, columnStride, dimensions, 0);
      util3.raw.reconstructClippedBayerScanline(frameData, outputBuffer, rowCount, colCount, 1, -1, colIndex, rowStride, columnStride, dimensions, 1);
    }
    frameData.set(outputBuffer);
  };
  util3.raw.reconstructClippedBayerScanline = function(channelDataA, outputArray, strideOrStep, altStartOffset, modeFlag, rowOrIndexStride, contrastScale, edgeCaseFlag, rowIndex, elementIndexShadow, elementIndex) {
    let blendStrength = 1;
    let loopStart = 1;
    let loopEnd = (modeFlag == 0 ? strideOrStep : altStartOffset) - 1;
    if (rowOrIndexStride == -1) {
      loopStart = loopEnd - 1;
      loopEnd = 0;
    }
    for (let currentIndex = loopStart; currentIndex != loopEnd; currentIndex += rowOrIndexStride) {
      let baseIndex = currentIndex;
      let otherIndex = contrastScale;
      if (modeFlag == 1) {
        baseIndex = contrastScale;
        otherIndex = currentIndex;
      }
      const pixelA = otherIndex * strideOrStep + baseIndex;
      const pixelB = rowIndex;
      const neighborA = rowIndex;
      const comparisonNeighbor = modeFlag == 0 ? 1 : strideOrStep;
      const unusedBlendParam = modeFlag == 0 ? strideOrStep : 1;
      const startIndex = channelDataA[pixelA];
      const outputRowOrFlag = channelDataA[pixelA + rowOrIndexStride * comparisonNeighbor];
      if (startIndex < pixelB && outputRowOrFlag < neighborA && 3 < startIndex && 3 < outputRowOrFlag) {
        let deltaValue = 1;
        if (currentIndex & 1) deltaValue = startIndex / outputRowOrFlag;
        else deltaValue = outputRowOrFlag / startIndex;
        blendStrength = (3 * blendStrength + deltaValue) * 0.25;
      }
      if (pixelB <= startIndex && edgeCaseFlag[(otherIndex & 1) * 2 + (baseIndex & 1)] == 1) {
        let computedDelta = 0;
        if (outputRowOrFlag < neighborA) {
          if (currentIndex & 1) computedDelta = outputRowOrFlag * blendStrength;
          else computedDelta = outputRowOrFlag / blendStrength;
        } else {
          if (blendStrength < 1) {
            if (currentIndex & 1) computedDelta = startIndex;
            else computedDelta = outputRowOrFlag / blendStrength;
          } else {
            if (currentIndex & 1) computedDelta = outputRowOrFlag * blendStrength;
            else computedDelta = startIndex;
          }
        }
        if (elementIndex == 0) outputArray[pixelA] = computedDelta;
        else if (elementIndex == 1) outputArray[pixelA] = Math.min(65535, (outputArray[pixelA] + computedDelta) / 2);
        else outputArray[pixelA] += computedDelta;
      } else outputArray[pixelA] = startIndex;
    }
  };
  util3.raw.evaluateRawFilterKernel = function(sourceBuffer, dimensionParams, weights, index, variantCount) {
    const sourceOffset = processorConfig.temperatureTintToChromaticityXY(index[0], index[1]);
    const interpolatedFactor = util3.raw.buildIlluminantAdaptedColorMatrix(weights, sourceOffset);
    const kernelRow = [util3.l8._j, util3.l8.ab8, util3.l8.aG0, util3.l8.aLW][variantCount];
    let transformMatrix = util3.l8.multiply(kernelRow, interpolatedFactor);
    const exponent = Math.pow(2, index[2] + (weights.t50730 ? weights.t50730[0] : 0));
    transformMatrix = util3.l8.multiply(transformMatrix, util3.l8.createScaleMatrix(exponent, exponent, exponent));
    let iGammaExponent = util3.raw.evaluateRawFilterKernel.a3R[variantCount];
    if (iGammaExponent == null) {
      iGammaExponent = util3.raw.evaluateRawFilterKernel.a3R[variantCount] = new Float32Array(5e3);
      const invRange = 1 / [2.4, 2.1992, 1.8, 2.4][variantCount];
      if (variantCount == 0 || variantCount == 3)
        for (var srcIndex = 0; srcIndex < 5e3; srcIndex++) iGammaExponent[srcIndex] = util3.linearToSrgb(srcIndex * (1 / 4e3));
      else
        for (var srcIndex = 0; srcIndex < 5e3; srcIndex++) iGammaExponent[srcIndex] = Math.pow(srcIndex * (1 / 4e3), invRange);
    }
    const rowLength = sourceBuffer.length;
    for (var srcIndex = 0; srcIndex < rowLength; srcIndex += 4) {
      const red = sourceBuffer[srcIndex];
      const green = sourceBuffer[srcIndex + 1];
      const clampedRed = sourceBuffer[srcIndex + 2];
      let clampedGreen = transformMatrix[0] * red + transformMatrix[1] * green + transformMatrix[2] * clampedRed;
      let clampedBlue = transformMatrix[4] * red + transformMatrix[5] * green + transformMatrix[6] * clampedRed;
      let dstIndex = transformMatrix[8] * red + transformMatrix[9] * green + transformMatrix[10] * clampedRed;
      if (clampedGreen < 0) clampedGreen = 0;
      else if (clampedGreen > 1) clampedGreen = 1;
      if (clampedBlue < 0) clampedBlue = 0;
      else if (clampedBlue > 1) clampedBlue = 1;
      if (dstIndex < 0) dstIndex = 0;
      else if (dstIndex > 1) dstIndex = 1;
      dimensionParams[srcIndex] = iGammaExponent[~~(clampedGreen * 4e3)];
      dimensionParams[srcIndex + 1] = iGammaExponent[~~(clampedBlue * 4e3)];
      dimensionParams[srcIndex + 2] = iGammaExponent[~~(dstIndex * 4e3)];
    }
  };
  util3.raw.evaluateRawFilterKernel.a3R = [];
  util3.raw.unpackAndLinearizeRawSamples = function(sourceConfig) {
    const width = sourceConfig.width;
    const height = sourceConfig.height;
    const pixelCount = width * height * sourceConfig.t277;
    const pixelBuffer = new Uint16Array(pixelCount);
    let paletteBase = null;
    let lastIndex = 0;
    util3.raw.unpackRawSamples(sourceConfig, pixelBuffer);
    util3.raw.removeChromaticAberration(pixelBuffer, width, height, sourceConfig);
    util3.raw.applyDngOpcodeListToPixels(1, sourceConfig, pixelBuffer, width, height);
    if (sourceConfig.t50712) {
      paletteBase = sourceConfig.t50712;
      lastIndex = paletteBase.length - 1;
      if (paletteBase[lastIndex] > 65535) throw "too big values";
    }
    const offset = util3.raw.computeBlackLevel(sourceConfig);
    const colorMap = util3.raw.getRawWhiteLevel(sourceConfig);
    if (paletteBase == null)
      for (var index = 0; index < pixelCount; index++) pixelBuffer[index] = Math.max(0, pixelBuffer[index] - offset);
    else
      for (var index = 0; index < pixelCount; index++) {
        let currentValue = pixelBuffer[index];
        if (currentValue > lastIndex) currentValue = lastIndex;
        currentValue = paletteBase[currentValue];
        pixelBuffer[index] = Math.max(0, currentValue - offset);
      }
    return pixelBuffer;
  };
  util3.raw.computeBlackLevel = function(ratioInputs) {
    const primaryRatioSeries = ratioInputs.t50714;
    let ratioTotal = primaryRatioSeries ? primaryRatioSeries[0] : 0;
    const secondaryRatioSeries = ratioInputs.t50715;
    const tertiaryRatioSeries = ratioInputs.t50716;
    if (secondaryRatioSeries) ratioTotal += secondaryRatioSeries[0][0] / secondaryRatioSeries[0][1];
    if (tertiaryRatioSeries) ratioTotal += tertiaryRatioSeries[0][0] / tertiaryRatioSeries[0][1];
    return Math.round(ratioTotal);
  };
  util3.raw.getRawWhiteLevel = function(sourceObject) {
    let items = null;
    let lastIndex = 0;
    if (sourceObject.t50712) {
      items = sourceObject.t50712;
      lastIndex = items.length - 1;
    }
    let maximumAllowed = sourceObject.t50717 ? sourceObject.t50717[0] : (1 << sourceObject.t258[0]) - 1;
    if (items) maximumAllowed = Math.min(maximumAllowed, items[lastIndex]);
    if (maximumAllowed == 1) maximumAllowed = 32767;
    return maximumAllowed;
  };
  util3.raw.getRawDynamicRange = function(sourceInput) {
    const firstResult = util3.raw.computeBlackLevel(sourceInput);
    const secondResult = util3.raw.getRawWhiteLevel(sourceInput);
    return secondResult - firstResult;
  };
  util3.raw.unpackRawSamples = function(audioBuffer, dataView) {
    const sampleCount = dataView.length;
    const byteBuffer = audioBuffer.data;
    let bitsPerSample = audioBuffer.t258[0];
    let inputFloat32Buffer = null;
    if (bitsPerSample != 32 && bitsPerSample != 16 && bitsPerSample != 14 && bitsPerSample != 12 && bitsPerSample != 10 && bitsPerSample != 8) throw "Unsupported Bits Per Sample:" + bitsPerSample;
    bitsPerSample = Math.round(byteBuffer.length * 8 / sampleCount);
    if (audioBuffer.t272 && audioBuffer.t272[0] == "COOLPIX B700")
      for (var byteSampleValue = 0; byteSampleValue < byteBuffer.length; byteSampleValue += 4) {
        var byteSwappedA = byteBuffer[byteSampleValue];
        byteBuffer[byteSampleValue] = byteBuffer[byteSampleValue + 3];
        byteBuffer[byteSampleValue + 3] = byteSwappedA;
        var byteSwappedA = byteBuffer[byteSampleValue + 1];
        byteBuffer[byteSampleValue + 1] = byteBuffer[byteSampleValue + 2];
        byteBuffer[byteSampleValue + 2] = byteSwappedA;
      }
    if (bitsPerSample == 16 && audioBuffer.isLE) {
      util3.copyBufferElements(byteBuffer, dataView);
      return;
    }
    for (var byteSampleValue = 0; byteSampleValue < sampleCount; byteSampleValue += 2) {
      let leftSample = 0;
      let rightSample = 0;
      let tempLeftoverValue = 0;
      if (bitsPerSample == 32) {
        if (inputFloat32Buffer == null) inputFloat32Buffer = new Float32Array(byteBuffer.buffer);
        rightSample = ~~(inputFloat32Buffer[byteSampleValue] * 32767);
        tempLeftoverValue = ~~(inputFloat32Buffer[byteSampleValue + 1] * 32767);
      } else if (bitsPerSample == 16) {
        leftSample = byteSampleValue << 1;
        rightSample = byteBuffer[leftSample] << 8 | byteBuffer[leftSample + 1];
        tempLeftoverValue = byteBuffer[leftSample + 2] << 8 | byteBuffer[leftSample + 3];
      } else if (bitsPerSample == 14) {
        var bitPackIndex = byteSampleValue * 14;
        var packedWord = bitPackIndex >>> 3;
        const packedDWord = byteBuffer[packedWord] << 24 | byteBuffer[packedWord + 1] << 16 | byteBuffer[packedWord + 2] << 8 | byteBuffer[packedWord + 3];
        if ((bitPackIndex & 7) == 0) {
          rightSample = packedDWord >>> 18;
          tempLeftoverValue = packedDWord >>> 4 & 16383;
        } else {
          rightSample = packedDWord >>> 14 & 16383;
          tempLeftoverValue = packedDWord & 16383;
        }
      } else if (bitsPerSample == 12) {
        leftSample = byteSampleValue + (byteSampleValue >>> 1);
        rightSample = byteBuffer[leftSample] << 4 | byteBuffer[leftSample + 1] >> 4;
        tempLeftoverValue = (byteBuffer[leftSample + 1] & 15) << 8 | byteBuffer[leftSample + 2];
      } else if (bitsPerSample == 10) {
        var bitPackIndex = byteSampleValue * 10;
        var packedWord = bitPackIndex >>> 3;
        if ((bitPackIndex & 7) == 0) {
          rightSample = (byteBuffer[packedWord] << 2 | byteBuffer[packedWord + 1] >> 6) & 1023;
          tempLeftoverValue = (byteBuffer[packedWord + 1] << 4 | byteBuffer[packedWord + 2] >> 4) & 1023;
        } else {
          rightSample = (byteBuffer[packedWord] << 6 | byteBuffer[packedWord + 1] >> 2) & 1023;
          tempLeftoverValue = (byteBuffer[packedWord + 1] << 8 | byteBuffer[packedWord + 2] >> 0) & 1023;
        }
      } else if (bitsPerSample == 8) {
        leftSample = byteSampleValue;
        rightSample = byteBuffer[leftSample];
        tempLeftoverValue = byteBuffer[leftSample + 1];
      }
      dataView[byteSampleValue] = rightSample;
      dataView[byteSampleValue + 1] = tempLeftoverValue;
    }
  };
  util3.raw.sampleBilinearRgbTriplet = function(x, y, kernel, stride, unusedParam, outBuffer, outIndex) {
    const xBase = x - 0.499999;
    const yBase = y - 0.499999;
    const xIndex = ~~xBase;
    const yIndex = ~~yBase;
    const xFrac = xBase - xIndex;
    const yFrac = yBase - yIndex;
    const localState = (1 - yFrac) * (1 - xFrac);
    const localStateAlt = (1 - yFrac) * xFrac;
    const localStateNext = yFrac * (1 - xFrac);
    const temporaryState = yFrac * xFrac;
    const resultState = (yIndex * stride + xIndex) * 3;
    const sourceState = ((yIndex + 1) * stride + xIndex) * 3;
    const topLeft = localState * kernel[resultState] + localStateAlt * kernel[resultState + 3] + localStateNext * kernel[sourceState] + temporaryState * kernel[sourceState + 3];
    const topRight = localState * kernel[resultState + 1] + localStateAlt * kernel[resultState + 4] + localStateNext * kernel[sourceState + 1] + temporaryState * kernel[sourceState + 4];
    const bottomRight = localState * kernel[resultState + 2] + localStateAlt * kernel[resultState + 5] + localStateNext * kernel[sourceState + 2] + temporaryState * kernel[sourceState + 5];
    outBuffer[outIndex] = topLeft;
    outBuffer[outIndex + 1] = topRight;
    outBuffer[outIndex + 2] = bottomRight;
  };
  util3.raw.sampleBilinearRgbChannel = function(localValueAlt, localValueAltValue, permTable, seed, unusedParam, tableOffset) {
    const x0Floor = localValueAlt - 0.499999;
    const x1Floor = localValueAltValue - 0.499999;
    const x0Frac = ~~x0Floor;
    const x1Frac = ~~x1Floor;
    const t0Frac = x0Floor - x0Frac;
    const x1MinusFloorFrac = x1Floor - x1Frac;
    const localValueAltChannel = (1 - x1MinusFloorFrac) * (1 - t0Frac);
    const localValueAltFactor = (1 - x1MinusFloorFrac) * t0Frac;
    const localValueAltAmount = x1MinusFloorFrac * (1 - t0Frac);
    const localValueAltLevel = x1MinusFloorFrac * t0Frac;
    const localValueAltParam = (x1Frac * seed + x0Frac) * 3;
    const localValueAltInput = ((x1Frac + 1) * seed + x0Frac) * 3;
    return localValueAltChannel * permTable[localValueAltParam + tableOffset] + localValueAltFactor * permTable[localValueAltParam + 3 + tableOffset] + localValueAltAmount * permTable[localValueAltInput + tableOffset] + localValueAltLevel * permTable[localValueAltInput + 3 + tableOffset];
  };
  util3.raw.resolveColorValue = function(realPartA, imagPartA, kOffset, xBase, scale, coeffs, minX, yMax, xMax, yBase) {
    const radiusSquared = realPartA * realPartA + imagPartA * imagPartA;
    const hTerm = coeffs[0] + coeffs[1] * radiusSquared + coeffs[2] * (radiusSquared * radiusSquared) + coeffs[3] * (radiusSquared * radiusSquared) * radiusSquared;
    const wTerm = coeffs[4] * (2 * realPartA * imagPartA) + coeffs[5] * (radiusSquared + 2 * realPartA * realPartA);
    const dTerm = coeffs[5] * (2 * realPartA * imagPartA) + coeffs[4] * (radiusSquared + 2 * imagPartA * imagPartA);
    const nClamped = Math.min(kOffset + scale * (hTerm * realPartA + wTerm), yMax - 1);
    const eClamped = Math.min(xBase + scale * (hTerm * imagPartA + dTerm), xMax - 1);
    return util3.raw.sampleBilinearRgbChannel(nClamped, eClamped, minX, yMax, xMax, yBase);
  };
  util3.raw.applyDngOpcodeListToPixels = function(listVersion, tables, pixels, width, height) {
    const bufferLength = tables["t" + [51008, 51009, 51022][listVersion - 1]];
    let cursor = 0;
    if (bufferLength == null) return;
    const pixelCount = width * height;
    const uint32Reader = readUint163.readUnsignedInt32;
    const float64Reader = readUint163.readFloat64BE;
    const bytes = new Uint8Array(bufferLength);
    const opcodeCount = readUint163.readUnsignedInt32(bytes, cursor);
    cursor += 4;
    for (let opcodeIndex = 0; opcodeIndex < opcodeCount; opcodeIndex++) {
      const opcode = uint32Reader(bytes, cursor);
      cursor += 4;
      const opcodeParam = uint32Reader(bytes, cursor);
      cursor += 4;
      const controlWord = uint32Reader(bytes, cursor);
      cursor += 4;
      const payloadLength = uint32Reader(bytes, cursor);
      cursor += 4;
      if (false) {
      } else if (opcode == 1 && listVersion == 3) {
        var offset = cursor;
        const entryCount = uint32Reader(bytes, offset);
        offset += 4;
        const entries = [];
        for (var loopCounter = 0; loopCounter < entryCount; loopCounter++) {
          const firstEntry = float64Reader(bytes, offset);
          offset += 8;
          const secondEntry = float64Reader(bytes, offset);
          offset += 8;
          const thirdEntry = float64Reader(bytes, offset);
          offset += 8;
          const fourthEntry = float64Reader(bytes, offset);
          offset += 8;
          const fifthEntry = float64Reader(bytes, offset);
          offset += 8;
          const sixthEntry = float64Reader(bytes, offset);
          offset += 8;
          entries.push([firstEntry, secondEntry, thirdEntry, fourthEntry, fifthEntry, sixthEntry]);
        }
        if (entryCount == 1) entries.push(entries[0], entries[0]);
        var centerX = float64Reader(bytes, offset);
        offset += 8;
        var centerY = float64Reader(bytes, offset);
        offset += 8;
        var centerPixelX = centerX * width;
        var centerPixelY = centerY * height;
        var maxDistanceX = Math.max(centerPixelX, width - centerPixelX);
        var maxDistanceY = Math.max(centerPixelY, height - centerPixelY);
        var maxRadius = Math.sqrt(maxDistanceX * maxDistanceX + maxDistanceY * maxDistanceY);
        var invRadius = 1 / maxRadius;
        const pixelsCopy = pixels.slice(0);
        for (var rowIndex = 0; rowIndex < height; rowIndex++)
          for (var colIndex = 0; colIndex < width; colIndex++) {
            var sampleX = (colIndex + 0.5 - centerPixelX) * invRadius;
            var sampleY = (rowIndex + 0.5 - centerPixelY) * invRadius;
            var pixelOffset = (rowIndex * width + colIndex) * 3;
            pixels[pixelOffset] = util3.raw.resolveColorValue(sampleX, sampleY, centerPixelX, centerPixelY, maxRadius, entries[0], pixelsCopy, width, height, 0);
            pixels[pixelOffset + 1] = util3.raw.resolveColorValue(sampleX, sampleY, centerPixelX, centerPixelY, maxRadius, entries[1], pixelsCopy, width, height, 1);
            pixels[pixelOffset + 2] = util3.raw.resolveColorValue(sampleX, sampleY, centerPixelX, centerPixelY, maxRadius, entries[2], pixelsCopy, width, height, 2);
          }
      } else if (opcode == 3 && listVersion == 3) {
        var offset = cursor;
        const coeffA = float64Reader(bytes, offset);
        offset += 8;
        const coeffB = float64Reader(bytes, offset);
        offset += 8;
        const coeffC = float64Reader(bytes, offset);
        offset += 8;
        const coeffD = float64Reader(bytes, offset);
        offset += 8;
        const coeffE = float64Reader(bytes, offset);
        offset += 8;
        var centerX = float64Reader(bytes, offset);
        offset += 8;
        var centerY = float64Reader(bytes, offset);
        offset += 8;
        var centerPixelX = centerX * width;
        var centerPixelY = centerY * height;
        var maxDistanceX = Math.max(centerPixelX, width - centerPixelX);
        var maxDistanceY = Math.max(centerPixelY, height - centerPixelY);
        var maxRadius = Math.sqrt(maxDistanceX * maxDistanceX + maxDistanceY * maxDistanceY);
        var invRadius = 1 / maxRadius;
        for (var rowIndex = 0; rowIndex < height; rowIndex++)
          for (var colIndex = 0; colIndex < width; colIndex++) {
            var sampleX = (colIndex + 0.5 - centerPixelX) * invRadius;
            var sampleY = (rowIndex + 0.5 - centerPixelY) * invRadius;
            const radiusSquared = sampleX * sampleX + sampleY * sampleY;
            const radialGain = 1 + (coeffA + (coeffB + (coeffC + (coeffD + coeffE * radiusSquared) * radiusSquared) * radiusSquared) * radiusSquared) * radiusSquared;
            var pixelOffset = (rowIndex * width + colIndex) * 3;
            pixels[pixelOffset] = radialGain * pixels[pixelOffset];
            pixels[pixelOffset + 1] = radialGain * pixels[pixelOffset + 1];
            pixels[pixelOffset + 2] = radialGain * pixels[pixelOffset + 2];
          }
      } else if (opcode == 4 && listVersion == 1) {
        var offset = cursor;
        const targetValue = uint32Reader(bytes, offset);
        offset += 4;
        const value = uint32Reader(bytes, offset);
        offset += 4;
        for (var loopCounter = 0; loopCounter < pixelCount; loopCounter++)
          if (pixels[loopCounter] == targetValue) pixels[loopCounter] = pixels[loopCounter - 2] + pixels[loopCounter + 2] >> 1;
      } else if (opcode == 5 && listVersion == 1) {
        var offset = cursor;
        const item = uint32Reader(bytes, offset);
        offset += 4;
        const patchCount = uint32Reader(bytes, offset);
        offset += 4;
        const entry = uint32Reader(bytes, offset);
        offset += 4;
        for (var loopCounter = 0; loopCounter < patchCount; loopCounter++) {
          const patchX = uint32Reader(bytes, offset);
          offset += 4;
          const patchY = uint32Reader(bytes, offset);
          offset += 4;
          var loopCounter = patchX * width + patchY;
          pixels[loopCounter] = pixels[loopCounter - 2] + pixels[loopCounter + 2] >> 1;
        }
      } else if (opcode == 7 && listVersion == 1) {
        var offset = cursor;
        var regionRect = readUint163.readInt32Rect(bytes, offset);
        offset += 16;
        var channelOffset = uint32Reader(bytes, offset);
        offset += 4;
        var channelCount = uint32Reader(bytes, offset);
        offset += 4;
        var rowStep = uint32Reader(bytes, offset);
        var columnStep = uint32Reader(bytes, offset + 4);
        offset += 8;
        const lookupTableSize = uint32Reader(bytes, offset);
        offset += 4;
        const pixelValueLookupTable = new Uint16Array(lookupTableSize);
        for (var loopCounter = 0; loopCounter < lookupTableSize; loopCounter++) pixelValueLookupTable[loopCounter] = readUint163.readUnsignedInt16(bytes, offset + 2 * loopCounter);
        var regionWidth = regionRect.width;
        var regionHeight = regionRect.height;
        for (var rowIndex = 0; rowIndex < regionHeight; rowIndex += rowStep)
          for (var colIndex = 0; colIndex < regionWidth; colIndex += columnStep) {
            var loopCounter = (regionRect.y + rowIndex) * width + (regionRect.x + colIndex);
            pixels[loopCounter] = pixelValueLookupTable[pixels[loopCounter]];
          }
      } else if (opcode == 8 && listVersion == 2) {
        var offset = cursor;
        var regionRect = readUint163.readInt32Rect(bytes, offset);
        offset += 16;
        var channelOffset = uint32Reader(bytes, offset);
        offset += 4;
        var channelCount = uint32Reader(bytes, offset);
        offset += 4;
        var rowStep = uint32Reader(bytes, offset);
        var columnStep = uint32Reader(bytes, offset + 4);
        offset += 8;
        const curveDegree = uint32Reader(bytes, offset);
        offset += 4;
        const curveCoefficients = [];
        for (var loopCounter = 0; loopCounter <= curveDegree; loopCounter++) curveCoefficients[loopCounter] = readUint163.readFloat64BE(bytes, offset + loopCounter * 8);
        const regionStartX = regionRect.x;
        const regionEndX = regionRect.x + regionRect.width;
        const regionStartY = regionRect.y;
        const regionEndY = regionRect.y + regionRect.height;
        const pixelValueScale = tables.t50717[0];
        const inversePixelScale = 1 / pixelValueScale;
        for (let channelIndex = 0; channelIndex < channelCount; channelIndex++)
          for (var rowIndex = regionStartY; rowIndex < regionEndY; rowIndex += rowStep) {
            var pixelOffset = 3 * rowIndex * width + channelOffset + channelIndex;
            for (var colIndex = regionStartX; colIndex < regionEndX; colIndex += columnStep) {
              var loopCounter = pixelOffset + 3 * colIndex;
              const normalizedPixelValue = pixels[loopCounter] * inversePixelScale;
              let curveValue = curveCoefficients[curveDegree];
              for (var loopIndex = curveDegree; loopIndex > 0; loopIndex--) curveValue = curveValue * normalizedPixelValue + curveCoefficients[loopIndex - 1];
              pixels[loopCounter] = Math.max(0, Math.min(65535, ~~(curveValue * pixelValueScale)));
            }
          }
      } else if (opcode == 9 && (listVersion == 2 || listVersion == 3)) {
        var offset = cursor;
        var regionRect = readUint163.readInt32Rect(bytes, offset);
        let isIdentityMultiplierGrid = true;
        offset += 16;
        var channelOffset = uint32Reader(bytes, offset);
        offset += 4;
        var channelCount = uint32Reader(bytes, offset);
        offset += 4;
        var rowStep = uint32Reader(bytes, offset);
        var columnStep = uint32Reader(bytes, offset + 4);
        offset += 8;
        const multiplierGridHeight = uint32Reader(bytes, offset);
        const multiplierGridWidth = uint32Reader(bytes, offset + 4);
        offset += 8;
        const result = float64Reader(bytes, offset);
        const object = float64Reader(bytes, offset + 8);
        offset += 16;
        const buffer = float64Reader(bytes, offset);
        const element = float64Reader(bytes, offset + 8);
        offset += 16;
        const multiplierGridChannels = uint32Reader(bytes, offset);
        offset += 4;
        const multiplierGridValueCount = multiplierGridHeight * multiplierGridWidth * multiplierGridChannels;
        const pixelMultiplierGrid = new Float32Array(multiplierGridValueCount);
        for (var loopIndex = 0; loopIndex < multiplierGridValueCount; loopIndex++) pixelMultiplierGrid[loopIndex] = readUint163.readFloat32BigEndian(bytes, offset + loopIndex * 4);
        for (var loopIndex = 0; loopIndex < multiplierGridValueCount; loopIndex++)
          if (pixelMultiplierGrid[loopIndex] != 1) isIdentityMultiplierGrid = false;
        if (listVersion == 2 && multiplierGridChannels != 1) throw "e";
        if (listVersion == 3 && multiplierGridChannels != 3) throw "e";
        if (!isIdentityMultiplierGrid) {
          var regionWidth = Math.min(regionRect.width, width - regionRect.x);
          var regionHeight = Math.min(regionRect.height, height - regionRect.y);
          const gridColumnScale = 0.9999 * (multiplierGridWidth - 1) / regionWidth;
          const multiplierGridRowScale = 0.9999 * (multiplierGridHeight - 1) / regionHeight;
          for (var rowIndex = 0; rowIndex < regionHeight; rowIndex += rowStep)
            for (var colIndex = 0; colIndex < regionWidth; colIndex += columnStep) {
              var loopCounter = (regionRect.y + rowIndex) * width + (regionRect.x + colIndex);
              const gridColumnPosition = colIndex * gridColumnScale;
              const gridRowPosition = rowIndex * multiplierGridRowScale;
              const gridColumnFloor = Math.floor(gridColumnPosition);
              const rowFloor = Math.floor(gridRowPosition);
              const horizontalInterpolationFraction = gridColumnPosition - gridColumnFloor;
              const verticalInterpolationFraction = gridRowPosition - rowFloor;
              var pixelOffset = rowFloor * multiplierGridWidth + gridColumnFloor;
              if (listVersion == 2) {
                var topRowMultiplier = pixelMultiplierGrid[pixelOffset] * (1 - horizontalInterpolationFraction) + pixelMultiplierGrid[pixelOffset + 1] * horizontalInterpolationFraction;
                var nextGridRowMultiplier = pixelMultiplierGrid[pixelOffset + multiplierGridWidth] * (1 - horizontalInterpolationFraction) + pixelMultiplierGrid[pixelOffset + 1 + multiplierGridWidth] * horizontalInterpolationFraction;
                var interpolatedMultiplier = topRowMultiplier * (1 - verticalInterpolationFraction) + nextGridRowMultiplier * verticalInterpolationFraction;
                pixels[loopCounter] = Math.max(0, Math.min(65535, ~~(pixels[loopCounter] * interpolatedMultiplier + 0.5)));
              }
              if (listVersion == 3) {
                for (let pixelChannelIndex = 0; pixelChannelIndex < 3; pixelChannelIndex++) {
                  const pixelMultiplierIndex = pixelOffset * 3 + pixelChannelIndex;
                  var topRowMultiplier = pixelMultiplierGrid[pixelMultiplierIndex] * (1 - horizontalInterpolationFraction) + pixelMultiplierGrid[pixelMultiplierIndex + 3] * horizontalInterpolationFraction;
                  var nextGridRowMultiplier = pixelMultiplierGrid[pixelMultiplierIndex + multiplierGridWidth * 3] * (1 - horizontalInterpolationFraction) + pixelMultiplierGrid[pixelMultiplierIndex + 3 + multiplierGridWidth * 3] * horizontalInterpolationFraction;
                  var interpolatedMultiplier = topRowMultiplier * (1 - verticalInterpolationFraction) + nextGridRowMultiplier * verticalInterpolationFraction;
                  pixels[3 * loopCounter + pixelChannelIndex] = pixels[3 * loopCounter + pixelChannelIndex] * interpolatedMultiplier;
                }
              }
            }
        }
      } else console.log("Unknown opcode " + opcode + " in OpcodeList" + listVersion + ". Length: " + payloadLength);
      cursor += payloadLength;
    }
  };
  util3.raw.buildIlluminantAdaptedColorMatrix = function(frame, selector) {
    const base = processorConfig.convertChromaticityXyToXyz(selector);
    const rawData = util3.raw.buildRawCameraColorMatrix(frame, selector);
    const processedData = util3.l8.invertTransformOrBuffer(rawData);
    const multiplier = processorConfig.buildChromaticAdaptationMatrix(base, processorConfig.convertChromaticityXyToXyz(processorConfig.a9e));
    const result = util3.l8.multiply(multiplier, processedData);
    return result;
  };
  util3.raw.computeAsShotWhitePointXY = function(matrix) {
    let weights = matrix.t50728;
    const iterations = matrix.t50729;
    let error = 1;
    let iterationCount = 0;
    if (iterations) return {
      x: iterations[0][0] / iterations[0][1],
      y: iterations[1][0] / iterations[1][1]
    };
    if (weights == null || weights[0] == 0) weights = [1, 1, 1];
    const points = weights.slice(0);
    points.push(0);
    let currentPoint = {
      x: 0.34567,
      y: 0.3585
    };
    do {
      const computedValue = util3.l8.invertTransformOrBuffer(util3.raw.buildRawCameraColorMatrix(matrix, currentPoint));
      const mappedValue = util3.l8.multiplyVec4(computedValue, points);
      const nextPoint = processorConfig.xyzToChromaticityXY(mappedValue);
      error = Math.abs(currentPoint.x - nextPoint.x) + Math.abs(currentPoint.y - nextPoint.y);
      iterationCount++;
      if (iterationCount > 100) break;
      currentPoint = nextPoint;
    } while (error > 1e-7);
    return currentPoint;
  };
  util3.raw.buildRawCameraColorMatrix = function(frame, baseOrder) {
    const matrixElements = processorConfig.chromaticityXYToTemperatureTint(baseOrder);
    const matrixOp = util3.raw.interpolateColorMatrixForTemperature;
    const xScale = frame.t50778 ? frame.t50778[0] : 0;
    const yScale = frame.t50779 ? frame.t50779[0] : 0;
    let leftVec = frame.t50723;
    let rightVec = frame.t50724;
    if (leftVec && leftVec.length == 3) leftVec = null;
    if (rightVec && rightVec.length == 3) rightVec = null;
    let matrixA = matrixOp(frame.t50721, frame.t50722, xScale, yScale, matrixElements.Dt);
    let matrixB = matrixOp(leftVec, rightVec, xScale, yScale, matrixElements.Dt);
    matrixA = matrixA || [1, 0, 0, 0, 1, 0, 0, 0, 1];
    matrixB = matrixB || [1, 0, 0, 0, 1, 0, 0, 0, 1];
    const normalMatrix = frame.t50727 ? [frame.t50727[0], 0, 0, 0, frame.t50727[1], 0, 0, 0, frame.t50727[2]] : [1, 0, 0, 0, 1, 0, 0, 0, 1];
    return util3.l8.multiply(util3.l8.normalizeRgbTriplet(normalMatrix), util3.l8.multiply(util3.l8.normalizeRgbTriplet(matrixB), util3.l8.normalizeRgbTriplet(matrixA)));
  };
  util3.raw.interpolateColorMatrixForTemperature = function(startVector, endVector, lowerBound, upperBound, currentValue) {
    if (!startVector && !endVector) {
      return null;
    } else if (startVector && !endVector) {
      return startVector;
    } else if (currentValue < lowerBound) {
      return startVector;
    } else if (currentValue > upperBound) {
      return endVector;
    } else {
      const ratio = (1 / currentValue - 1 / upperBound) / (1 / lowerBound - 1 / upperBound);
      const complementRatio = 1 - ratio;
      const resultVector = [];
      for (let index = 0; index < 9; index++) resultVector[index] = startVector[index] * ratio + endVector[index] * complementRatio;
      return resultVector;
    }
  };
  util3.raw.evalBayerCornerSelfChannel = function(array, upperIndex, lowerIndex) {
    const leftValue = array[upperIndex - lowerIndex - lowerIndex];
    const centerValue = array[upperIndex - 2];
    const rightValue = array[upperIndex];
    const upperRightValue = array[upperIndex + 2];
    const lowerRightValue = array[upperIndex + lowerIndex + lowerIndex];
    return Math.max(leftValue, centerValue, rightValue, upperRightValue, lowerRightValue) - Math.min(leftValue, centerValue, rightValue, upperRightValue, lowerRightValue);
  };
  util3.raw.evalBayerCornerGreenChannel = function(sourceArray, startIndex, offset) {
    const leftValue = sourceArray[startIndex - offset];
    const centerValue = sourceArray[startIndex - 1];
    const rightValue = sourceArray[startIndex + 1];
    const topValue = sourceArray[startIndex + offset];
    return Math.max(leftValue, centerValue, rightValue, topValue) - Math.min(leftValue, centerValue, rightValue, topValue);
  };
  util3.raw.evalBayerCornerOppositeChannel = function(startIndex, offsetA, offsetB) {
    const lowValue = startIndex[offsetA - offsetB - 1];
    const midLowValue = startIndex[offsetA - offsetB + 1];
    const midHighValue = startIndex[offsetA + offsetB - 1];
    const highValue = startIndex[offsetA + offsetB + 1];
    return Math.max(lowValue, midLowValue, midHighValue, highValue) - Math.min(lowValue, midLowValue, midHighValue, highValue);
  };
  util3.raw.evalBayerGreenVerticalChannel = function(frame, offsetLeft, offsetRight) {
    const leftValueMinus = frame[offsetLeft - offsetRight - 2];
    const leftValue = frame[offsetLeft - offsetRight];
    const rightValue = frame[offsetLeft - offsetRight + 2];
    const upperLeftValue = frame[offsetLeft + offsetRight - 2];
    const upperValue = frame[offsetLeft + offsetRight];
    const upperRightValue = frame[offsetLeft + offsetRight + 2];
    return Math.max(leftValueMinus, leftValue, rightValue, upperLeftValue, upperValue, upperRightValue) - Math.min(leftValueMinus, leftValue, rightValue, upperLeftValue, upperValue, upperRightValue);
  };
  util3.raw.evalBayerGreenSelfChannel = function(sourceArray, centerIndex, radius) {
    const leftMinusValue = sourceArray[centerIndex - radius - 1];
    const rightPlusValue = sourceArray[centerIndex - radius + 1];
    const leftPlusValue = sourceArray[centerIndex + radius - 1];
    const rightPlusOuterValue = sourceArray[centerIndex + radius + 1];
    const centerValue = sourceArray[centerIndex];
    return Math.max(leftMinusValue, rightPlusValue, leftPlusValue, rightPlusOuterValue, centerValue) - Math.min(leftMinusValue, rightPlusValue, leftPlusValue, rightPlusOuterValue, centerValue);
  };
  util3.raw.evalBayerGreenHorizontalChannel = function(startIndex, offsetLeft, offsetRight) {
    const minSample = startIndex[offsetLeft - offsetRight - offsetRight - 1];
    const sampleMid = startIndex[offsetLeft - offsetRight - offsetRight + 1];
    const leftNeighborValue = startIndex[offsetLeft - 1];
    const rightNeighborValue = startIndex[offsetLeft + 1];
    const upperNeighborValue = startIndex[offsetLeft + offsetRight + offsetRight - 1];
    const lowerNeighborValue = startIndex[offsetLeft + offsetRight + offsetRight + 1];
    return Math.max(minSample, sampleMid, leftNeighborValue, rightNeighborValue, upperNeighborValue, lowerNeighborValue) - Math.min(minSample, sampleMid, leftNeighborValue, rightNeighborValue, upperNeighborValue, lowerNeighborValue);
  };
  util3.raw.afd = {
    Kb: {
      evalBayerCornerSelfChannel: function(sourceArray, offsetLeft, offsetRight) {
        const scratchValue = sourceArray[offsetLeft - offsetRight - offsetRight];
        const leftValue = sourceArray[offsetLeft - 2];
        const indexedTemp = sourceArray[offsetLeft];
        const rightValue = sourceArray[offsetLeft + 2];
        const tempValue = sourceArray[offsetLeft + offsetRight + offsetRight];
        return (rightValue - leftValue) * (1 / 4);
      },
      evalBayerCornerGreenChannel: function(buffer, offset, stride) {
        const topLeft = buffer[offset - stride - stride - 1];
        const topRight = buffer[offset - stride - stride + 1];
        const centerBottom = buffer[offset - 1];
        const rightTop = buffer[offset + 1];
        const bottomLeft = buffer[offset + stride + stride - 1];
        const bottomRight = buffer[offset + stride + stride + 1];
        return (topRight + rightTop + bottomRight - topLeft - centerBottom - bottomLeft) * (1 / (2 * 3));
      },
      evalBayerCornerOppositeChannel: function(matrix, offset, stride) {
        const lowerLeft = matrix[offset - stride - 1];
        const upperRight = matrix[offset - stride + 1];
        const upperLeft = matrix[offset + stride - 1];
        const lowerRight = matrix[offset + stride + 1];
        return (upperRight + lowerRight - lowerLeft - upperLeft) * (1 / (2 * 2));
      },
      evalBayerGreenVerticalChannel: function(baseArray, offset, radius) {
        const leftValue = baseArray[offset - radius - 2];
        const oppositeNeighborValue = baseArray[offset - radius];
        const rightValue = baseArray[offset - radius + 2];
        const oppositeValue = baseArray[offset + radius - 2];
        const centerValue = baseArray[offset + radius];
        const farValue = baseArray[offset + radius + 2];
        return (rightValue + farValue - leftValue - oppositeValue) * (1 / (4 * 2));
      },
      evalBayerGreenSelfChannel: function(buffer, leftIndex, rightIndex) {
        const nearLeft = buffer[leftIndex - rightIndex - 1];
        const nearRight = buffer[leftIndex - rightIndex + 1];
        const centerValue = buffer[leftIndex];
        const farRight = buffer[leftIndex + rightIndex - 1];
        const farLeft = buffer[leftIndex + rightIndex + 1];
        return (nearRight + farLeft - nearLeft - farRight) * (1 / (2 * 2));
      },
      evalBayerGreenHorizontalChannel: function(baseArray, centerIndexOffset, halfWindowOffset) {
        const minusLeft = baseArray[centerIndexOffset - halfWindowOffset - halfWindowOffset - 1];
        const plusLeft = baseArray[centerIndexOffset - halfWindowOffset - halfWindowOffset + 1];
        const centerValue = baseArray[centerIndexOffset - 1];
        const plusRight = baseArray[centerIndexOffset + 1];
        const minusRight = baseArray[centerIndexOffset + halfWindowOffset + halfWindowOffset - 1];
        const farRightValue = baseArray[centerIndexOffset + halfWindowOffset + halfWindowOffset + 1];
        return (plusLeft + plusRight + farRightValue - minusLeft - centerValue - minusRight) * (1 / (2 * 3));
      }
    },
    Qf: {
      evalBayerCornerSelfChannel: function(sourceArray, leftIndex, rightIndex) {
        const centerValue = sourceArray[leftIndex - rightIndex - rightIndex];
        const leftSample = sourceArray[leftIndex - 2];
        const centerSample = sourceArray[leftIndex];
        const sampleRight = sourceArray[leftIndex + 2];
        const rightSample = sourceArray[leftIndex + rightIndex + rightIndex];
        return (rightSample - centerValue) * (1 / 4);
      },
      evalBayerCornerGreenChannel: function(array, offset, radius) {
        const leftValue = array[offset - radius - 2];
        const leftCenterValue = array[offset - radius];
        const rightCenterValue = array[offset - radius + 2];
        const rightValue = array[offset + radius - 2];
        const upperValue = array[offset + radius];
        const lowerValue = array[offset + radius + 2];
        return (rightValue + upperValue + lowerValue - leftValue - leftCenterValue - rightCenterValue) * (1 / (3 * 2));
      },
      evalBayerCornerOppositeChannel: function(buffer, leftIndex, rightIndex) {
        const topLeftNeighbor = buffer[leftIndex - rightIndex - 1];
        const topRightNeighbor = buffer[leftIndex - rightIndex + 1];
        const bottomLeftNeighbor = buffer[leftIndex + rightIndex - 1];
        const bottomRightNeighbor = buffer[leftIndex + rightIndex + 1];
        return (bottomLeftNeighbor + bottomRightNeighbor - topLeftNeighbor - topRightNeighbor) * (1 / (2 * 2));
      },
      evalBayerGreenVerticalChannel: function(baseIndex, stride, offset) {
        const topLeftValue = baseIndex[stride - offset - 2];
        const topValue = baseIndex[stride - offset];
        const topRightValue = baseIndex[stride - offset + 2];
        const bottomLeftValue = baseIndex[stride + offset - 2];
        const bottomMiddleValue = baseIndex[stride + offset];
        const bottomRightValue = baseIndex[stride + offset + 2];
        return (bottomLeftValue + bottomMiddleValue + bottomRightValue - topLeftValue - topValue - topRightValue) * (1 / (3 * 2));
      },
      evalBayerGreenSelfChannel: function(array, startOffset, endOffset) {
        const lower = array[startOffset - endOffset - 1];
        const upper = array[startOffset - endOffset + 1];
        const pivot = array[startOffset];
        const middlePlusOffset = array[startOffset + endOffset - 1];
        const localState = array[startOffset + endOffset + 1];
        return (middlePlusOffset + localState - lower - upper) * (1 / (2 * 2));
      },
      evalBayerGreenHorizontalChannel: function(sourceArray, offsetA, offsetB) {
        const topLeftNeighbor = sourceArray[offsetA - offsetB - offsetB - 1];
        const topRightNeighbor = sourceArray[offsetA - offsetB - offsetB + 1];
        const rightNeighbor = sourceArray[offsetA - 1];
        const topNeighbor = sourceArray[offsetA + 1];
        const bottomLeftNeighbor = sourceArray[offsetA + offsetB + offsetB - 1];
        const bottomRightNeighbor = sourceArray[offsetA + offsetB + offsetB + 1];
        return (bottomLeftNeighbor + bottomRightNeighbor - topLeftNeighbor - topRightNeighbor) * (1 / (2 * 4));
      }
    }
  };
  util3.raw.extractBayerStripGradients = function(bufferA, height, width, scale, axis, resultList, queue, entity, dimensions) {
    const stride = axis == 0 ? height : width;
    const offsetIndex = (axis == 0 ? dimensions.x : dimensions.y) + 4;
    const endOffset = (axis == 0 ? dimensions.x + dimensions.width : dimensions.y + dimensions.height) - 4;
    const mappedWidth = Math.round((height + width - stride) * scale);
    const intBuffer = new Int32Array(stride * 4);
    resultList.push(intBuffer);
    for (let rowIndex = offsetIndex; rowIndex < endOffset; rowIndex++) {
      if (stride * 0.33 < rowIndex && rowIndex < 0.67 * stride) continue;
      let xCoord = rowIndex;
      let yCoord = mappedWidth;
      var offset;
      var leftValue;
      var rightValue;
      if (axis == 1) {
        xCoord = mappedWidth;
        yCoord = rowIndex;
      }
      const computedVertices = yCoord * height + xCoord;
      const cellType = entity[(yCoord & 1) * 2 + (xCoord & 1)];
      const field = axis == 0 ? util3.raw.afd.Kb : util3.raw.afd.Qf;
      if (cellType == 3) {
        offset = field.evalBayerGreenVerticalChannel(bufferA, computedVertices, height);
        leftValue = field.evalBayerGreenSelfChannel(bufferA, computedVertices, height);
        rightValue = field.evalBayerGreenHorizontalChannel(bufferA, computedVertices, height);
      } else if (cellType == 0) {
        offset = field.evalBayerCornerSelfChannel(bufferA, computedVertices, height);
        leftValue = field.evalBayerCornerGreenChannel(bufferA, computedVertices, height);
        rightValue = field.evalBayerCornerOppositeChannel(bufferA, computedVertices, height);
      } else if (cellType == 1) {
        offset = field.evalBayerGreenHorizontalChannel(bufferA, computedVertices, height);
        leftValue = field.evalBayerGreenSelfChannel(bufferA, computedVertices, height);
        rightValue = field.evalBayerGreenVerticalChannel(bufferA, computedVertices, height);
      } else if (cellType == 2) {
        offset = field.evalBayerCornerOppositeChannel(bufferA, computedVertices, height);
        leftValue = field.evalBayerCornerGreenChannel(bufferA, computedVertices, height);
        rightValue = field.evalBayerCornerSelfChannel(bufferA, computedVertices, height);
      }
      intBuffer[4 * rowIndex] = offset;
      intBuffer[4 * rowIndex + 1] = leftValue;
      intBuffer[4 * rowIndex + 2] = rightValue;
      const lastEntry = queue[queue.length - 1];
      if (lastEntry && Math.abs(rowIndex - lastEntry[1]) < 16) {
        if (lastEntry[0] * lastEntry[0] < leftValue * leftValue) queue.pop();
        else continue;
      }
      queue.push([leftValue, rowIndex, resultList.length - 1, xCoord, yCoord]);
    }
  };
  util3.raw.fitChromaticAberrationScaleFromGradients = function(weightScale, samples, stepWeight, unusedParam, unusedWeightParam, controlGridRaw, enableDebugLog) {
    samples.sort(function(subtrahend, minuend) {
      return minuend[0] * minuend[0] - subtrahend[0] * subtrahend[0];
    });
    const firstMoment = util3.raw.computeBlackLevel(controlGridRaw);
    const secondMoment = util3.raw.getRawWhiteLevel(controlGridRaw);
    let xIndex = 1;
    let yIndex = 0.5;
    let maxErrorMagnitude = 0;
    let currentStepRatio = 1;
    let currentHalfOffset = 0.5;
    let momentThreshold = 0;
    while (samples.length != 0 && Math.abs(samples[samples.length - 1][0]) / (secondMoment - firstMoment) < 0.01) samples.pop();
    if (samples.length < 5) return null;
    samples = samples.slice(1, 60);
    const lastSampleMagnitude = Math.abs(samples[samples.length - 1][0]) / (secondMoment - firstMoment);
    if (enableDebugLog) console.log(lastSampleMagnitude, samples.length);
    for (let rFractional = 0; rFractional < 1; rFractional++) {
      const accumulatedErrorPlus = 0.5 + rFractional * 1e-3;
      const jValue = accumulatedErrorPlus * stepWeight;
      for (let scaleMultiplier = 0.994; scaleMultiplier < 1.006; scaleMultiplier += 1e-4) {
        let valueResidualA = 0;
        let floorIndex = 0;
        for (let nextGridIndex = 0; nextGridIndex < samples.length; nextGridIndex++) {
          const lutOffset = samples[nextGridIndex];
          const gridNodeWeight = weightScale[lutOffset[2]];
          const gridValuePlus = (lutOffset[1] - jValue) * scaleMultiplier + jValue;
          const gridValueMinus = Math.floor(gridValuePlus);
          const fractionalPart = gridValuePlus - gridValueMinus;
          valueResidualA += ((1 - fractionalPart) * gridNodeWeight[4 * gridValueMinus + 0] + fractionalPart * gridNodeWeight[4 * gridValueMinus + 0 + 4]) * lutOffset[0];
          floorIndex += ((1 - fractionalPart) * gridNodeWeight[4 * gridValueMinus + 2] + fractionalPart * gridNodeWeight[4 * gridValueMinus + 2 + 4]) * lutOffset[0];
        }
        if (valueResidualA > maxErrorMagnitude) {
          maxErrorMagnitude = valueResidualA;
          xIndex = scaleMultiplier;
          yIndex = accumulatedErrorPlus;
        }
        if (floorIndex > momentThreshold) {
          momentThreshold = floorIndex;
          currentStepRatio = scaleMultiplier;
          currentHalfOffset = accumulatedErrorPlus;
        }
      }
    }
    return [
      [xIndex, yIndex],
      [currentStepRatio, currentHalfOffset]
    ];
  };
  util3.raw.removeChromaticAberration = function(widthBuffer, stride, height, config) {
    const debugEnabled = false;
    const bayerOffsets = util3.raw.computeActiveAreaAndCfaPattern(config);
    const bayerHeightSubstitutions = bayerOffsets[0];
    const bayerPattern = bayerOffsets[1];
    let remappedBayerOrder;
    if (bayerPattern == null || bayerPattern.length != 4) {
      if (debugEnabled) console.log("no Bayer pattern");
      return;
    }
    const hasT51008Opcode = config.t51008;
    const hasT51009Opcode = config.t51009;
    const localState = config.t51022;
    if (hasT51008Opcode || hasT51009Opcode || localState) {
      if (debugEnabled) alert("Opcodes available");
      return;
    }
    if (bayerPattern[0] == 0) remappedBayerOrder = [0, 1, 3, 2];
    if (bayerPattern[1] == 0) remappedBayerOrder = [1, 0, 2, 3];
    if (bayerPattern[2] == 0) remappedBayerOrder = [3, 2, 0, 1];
    if (bayerPattern[3] == 0) remappedBayerOrder = [2, 3, 1, 0];
    if (remappedBayerOrder == null) return;
    const scratchPad = [1 / 1.003, 1 / 0.996];
    const unusedVariable = [1 / 1.0035, 1 / 0.995];
    let currentIndex = Date.now();
    const hasAoBTransformOpcode = [];
    const localStateAlt = [];
    const opResultListH = [];
    const workingList = [];
    for (let roiOffsets = 0.47; roiOffsets < 0.53; roiOffsets += 0.01) {
      util3.raw.extractBayerStripGradients(widthBuffer, stride, height, roiOffsets, 0, hasAoBTransformOpcode, opResultListH, remappedBayerOrder, bayerHeightSubstitutions);
      util3.raw.extractBayerStripGradients(widthBuffer, stride, height, roiOffsets, 1, localStateAlt, workingList, remappedBayerOrder, bayerHeightSubstitutions);
    }
    if (debugEnabled) console.log(Date.now() - currentIndex, "strips");
    currentIndex = Date.now();
    const offsetLookupR = util3.raw.fitChromaticAberrationScaleFromGradients(hasAoBTransformOpcode, opResultListH, stride, stride, widthBuffer, config, debugEnabled);
    const offsetLookupG = util3.raw.fitChromaticAberrationScaleFromGradients(localStateAlt, workingList, height, stride, widthBuffer, config, debugEnabled);
    if (offsetLookupR == null || offsetLookupG == null) {
      alert("grads not fouond");
      return;
    }
    if (debugEnabled) console.log(Date.now() - currentIndex, "scales");
    currentIndex = Date.now();
    if (debugEnabled) {
      console.log(offsetLookupR.join(","));
      console.log(offsetLookupG.join(","));
    }
    const scaleX = (offsetLookupR[0][0] + offsetLookupG[0][0]) / 2;
    const scaleY = (offsetLookupR[1][0] + offsetLookupG[1][0]) / 2;
    const minCharge = (offsetLookupR[0][1] + offsetLookupR[1][1]) / 2;
    const maxCharge = (offsetLookupG[0][1] + offsetLookupG[1][1]) / 2;
    if (0.9985 < Math.min(scaleX, scaleY) && Math.max(scaleX, scaleY) < 1.0015) {
      if (debugEnabled) console.log("no crab");
      return;
    }
    console.log("removing chromatic aberration");
    const redChannelScale = widthBuffer.slice(0);
    const chromaThresholdA = stride * minCharge;
    const chromaThresholdB = height * maxCharge;
    const debugScratch = Math.sqrt(chromaThresholdA * chromaThresholdA + chromaThresholdB * chromaThresholdB);
    for (let rowIndex = 0; rowIndex < height; rowIndex++)
      for (let colIndex = 0; colIndex < stride; colIndex++) {
        const patternVariant = bayerPattern[(rowIndex & 1) * 2 + (colIndex & 1)];
        const pixelIndex = rowIndex * stride + colIndex;
        if (patternVariant == 0) {
          var localStateNext = Math.floor((colIndex - chromaThresholdA) * scaleX + chromaThresholdA);
          if ((localStateNext - colIndex & 1) == 1) localStateNext++;
          var temporaryState = Math.floor((rowIndex - chromaThresholdB) * scaleX + chromaThresholdB);
          if ((temporaryState - rowIndex & 1) == 1) temporaryState++;
          if (bayerHeightSubstitutions.x <= localStateNext && localStateNext < stride && bayerHeightSubstitutions.y <= temporaryState && temporaryState < height) widthBuffer[pixelIndex] = redChannelScale[temporaryState * stride + localStateNext];
        } else if (patternVariant == 2) {
          var localStateNext = Math.floor((colIndex - chromaThresholdA) * scaleY + chromaThresholdA);
          if ((localStateNext - colIndex & 1) == 1) localStateNext++;
          var temporaryState = Math.floor((rowIndex - chromaThresholdB) * scaleY + chromaThresholdB);
          if ((temporaryState - rowIndex & 1) == 1) temporaryState++;
          if (bayerHeightSubstitutions.x <= localStateNext && localStateNext < stride && bayerHeightSubstitutions.y <= temporaryState && temporaryState < height) widthBuffer[pixelIndex] = redChannelScale[temporaryState * stride + localStateNext];
        }
      }
    if (debugEnabled) console.log(Date.now() - currentIndex, "remap");
    currentIndex = Date.now();
  };
  util3.raw.updateStrokePreviewChannel = {};
  util3.raw.matchRawDimensions = function(alpha) {
    alpha *= 8;
    const entries = [8, 10, 12, 14, 16];
    for (const cameraKey in CAMS) {
      var record = CAMS[cameraKey];
      if (record.length == 4) continue;
      var item = record[4];
      var pixel = record[5];
      for (var itemIndex = 0; itemIndex < entries.length; itemIndex++)
        if (item * pixel * entries[itemIndex] == alpha) return [cameraKey, entries[itemIndex]];
    }
    const blend = [
      [4e3, 3e3]
    ];
    for (var itemIndex = 0; itemIndex < blend.length; itemIndex++) {
      var record = blend[itemIndex];
      var item = record[0];
      var pixel = record[1];
      for (var itemIndex = 0; itemIndex < entries.length; itemIndex++)
        if (item * pixel * entries[itemIndex] == alpha) return [record, entries[itemIndex]];
    }
    return null;
  };
  util3.raw.decodeHeaderlessRaw = function(byteBuffer) {
    var byteBuffer = new Uint8Array(byteBuffer);
    for (var index = 0; index < byteBuffer.length; index += 2) {
      const byte = byteBuffer[index];
      byteBuffer[index] = byteBuffer[index + 1];
      byteBuffer[index + 1] = byte;
    }
    const dimensions = util3.raw.matchRawDimensions(byteBuffer.length);
    let colorTable = CAMS[dimensions[0]];
    if (colorTable == null) colorTable = [
      [8489, -2583, -1036, -8051, 15583, 2643, -1307, 1407, 7354],
      0,
      1e3,
      64383,
      dimensions[0][0],
      dimensions[0][1]
    ];
    const width = colorTable[4];
    const height = colorTable[5];
    const maxLength = Math.max(colorTable[2], 116);
    const imageDescriptor = {
      data: byteBuffer,
      Uq: 1,
      width,
      height,
      t256: [width],
      t257: [height],
      t258: [dimensions[1]],
      t277: [1],
      t33421: [2, 2],
      t33422: util3.raw.Pw[colorTable[1]],
      t50706: [1, 2, 0, 0],
      t50714: [maxLength, maxLength, maxLength, maxLength],
      t50717: [colorTable[3]],
      t50721: colorTable[0].slice(0),
      t50723: [1, 0, 0, 0, 1, 0, 0, 0, 1],
      t50728: [0.64, 1, 0.46],
      t50778: [17]
    };
    for (var index = 0; index < 9; index++) imageDescriptor.t50721[index] /= 1e4;
    return imageDescriptor;
  };
  util3.raw.decodeRationals = function(entries) {
    if (entries == null || entries.length == 0 || typeof entries[0] == "number") return entries;
    const result = [];
    for (let item = 0; item < entries.length; item++) result[item] = entries[item][1] == 0 ? 0 : entries[item][0] / entries[item][1];
    return result;
  };
  util3.raw.Pw = [
    [2, 1, 1, 0],
    [0, 1, 1, 2],
    [1, 0, 2, 1],
    [1, 2, 0, 1]
  ];
  util3.raw.normalize = function(entries, slice) {
    if (entries.t50706 != null || entries.t271[0].startsWith("Hasselblad")) {
      const cameraTypeCurveCandidates = [50714, 50718, 50719, 50720, 50721, 50722, 50723, 50724, 50727, 50728, 50730, 50731, 50732, 50734, 50736, 50738, 50739, 50780, 50964, 50965];
      for (var xPosition = 0; xPosition < cameraTypeCurveCandidates.length; xPosition++)
        if (entries["t" + cameraTypeCurveCandidates[xPosition]] != null) entries["t" + cameraTypeCurveCandidates[xPosition]] = util3.raw.decodeRationals(entries["t" + cameraTypeCurveCandidates[xPosition]]);
      if (entries.t271 && entries.t271[0].startsWith("Hasselblad")) {
        entries.t50706 = [1, 2, 0, 0];
        entries.t33422 = util3.raw.Pw[1];
        entries.t50723 = [1, 0, 0, 0, 1, 0, 0, 0, 1];
        entries.t50778 = [17];
        if (!entries.isLE)
          for (var xPosition = 0; xPosition < entries.data.length; xPosition += 2) {
            var record = entries.data[xPosition];
            entries.data[xPosition] = entries.data[xPosition + 1];
            entries.data[xPosition + 1] = record;
          }
      }
      if (entries.t272 && entries.t272[0] == "HERO10 Black") {
        entries.t50728 = [0.469725, 1, 0.739884];
        if (!entries.t305[0].startsWith("Adobe")) {
          const sampleUint16 = new Uint16Array(entries.data.buffer);
          for (var xPosition = 0; xPosition < sampleUint16.length; xPosition++) sampleUint16[xPosition] >>>= 2;
        }
      }
      return;
    }
    const bits = entries.t258[0];
    const makerNoteValue = entries.exifIFD;
    var slice = new Uint8Array(slice);
    entries.t50706 = [1, 2, 0, 0];
    const exposureKey = entries.t271[0].trim();
    var item = entries.t272[0].trim();
    if (entries.t50708 == null) entries.t50708 = [exposureKey + " " + item];
    const cameraModelKey = (exposureKey + ":" + item).toLowerCase().trim();
    let cameraLookupIndex = CAMS[cameraModelKey];
    if (cameraModelKey == "panasonic:dmc-lx2" || cameraModelKey == "panasonic:dmc-fz50") cameraLookupIndex[3] = 1 << 16;
    if (cameraLookupIndex == null) {
      alert("Unknown camera:" + cameraModelKey);
      if (cameraModelKey.startsWith("canon")) cameraLookupIndex = [
        [8532, -701, -1167, -4095, 11879, 2508, -797, 2424, 7010],
        1,
        512,
        16e3
      ];
    }
    if (cameraLookupIndex != null) {
      var previewChannelCounts = cameraLookupIndex[2];
      const pixel = cameraLookupIndex[3];
      if (previewChannelCounts != 0) entries.t50714 = [previewChannelCounts, previewChannelCounts, previewChannelCounts, previewChannelCounts];
      if (pixel != 0) entries.t50717 = [pixel];
      entries.t50721 = cameraLookupIndex[0].slice(0);
      for (var xPosition = 0; xPosition < 9; xPosition++) entries.t50721[xPosition] = entries.t50721[xPosition] * (1 / 1e4);
    }
    entries.t50723 = [1, 0, 0, 0, 1, 0, 0, 0, 1];
    if (entries.t50728 == null) entries.t50728 = [0.35, 1, 0.6];
    entries.t50778 = [17];
    if (exposureKey.startsWith("OLYMPUS") || exposureKey.startsWith("OM Digital Solutions")) {
      entries.t33422 = [2, 1, 1, 0];
      const items = makerNoteValue.t41730;
      let map;
      if (items) entries.t33422 = [items[4], items[5], items[6], items[7]];
      let recordSlice = entries.t50341;
      if (recordSlice == null) recordSlice = makerNoteValue.t36864;
      const bufferValueValue = util3.raw.decodeOlympusRawSamples(recordSlice.buffer, entries);
      entries.data = new Uint8Array(bufferValueValue.buffer);
      if ((entries.height & 1) == 1) entries.t50829 = [0, 0, entries.height - 1, entries.width];
      const alpha = makerNoteValue.makerNote;
      const guardFlagIndex = alpha.t8256;
      if (guardFlagIndex) map = guardFlagIndex.t256;
      else map = alpha.t12288.t256;
      if (map) entries.t50728 = [256 / map[0], 1, 256 / map[1]];
    } else if (entries.t271[0].startsWith("SONY")) {
      const separator = UTIF["_bin" + (entries.isLE ? "LE" : "BE")];
      const curveParams = entries.t28688;
      var whiteBalanceCurveTable;
      if (JSON.stringify(curveParams) != "[8000,10400,12900,14100]") console.log(curveParams);
      if (curveParams && curveParams.join("") != "0000") {
        const entry = [0, 0, 0, 0, 0, 4095];
        var curveIndexLookupTable = new Uint16Array(16385);
        for (var xPosition = 0; xPosition < 4; xPosition++) {
          const word = curveParams[xPosition] >>> 2;
          entry[xPosition + 1] = word;
          if (word > 4095) throw "e";
        }
        for (var xPosition = 0; xPosition < 16385; xPosition++) curveIndexLookupTable[xPosition] = xPosition;
        for (var xPosition = 0; xPosition < 5; xPosition++)
          for (let cell = entry[xPosition] + 1; cell <= entry[xPosition + 1]; cell++) curveIndexLookupTable[cell] = curveIndexLookupTable[cell - 1] + (1 << xPosition);
        const dngNormalizeThresholds = slice.length * 8 < entries.width * entries.height * bits;
        if (dngNormalizeThresholds) entries.t50712 = curveIndexLookupTable;
      } else console.log("no curve");
      const dngMakerNoteParts = entries.dngPrvt;
      if (dngMakerNoteParts) {
        var part = dngMakerNoteParts.t29184[0];
        const flag = dngMakerNoteParts.t29185[0];
        const endiannessNormalizedCount = (entries.isLE ? readUint163.readUint32LittleEndian : readUint163.readUnsignedInt32)(dngMakerNoteParts.t29217, 0);
        const bytes = new Uint32Array(slice.slice(part, part + (flag & 4294967292)).buffer);
        const makerNoteWordBuffer = new Uint32Array(flag >>> 2);
        util3.raw.decryptSonyDngPrivateWords(bytes, makerNoteWordBuffer, flag >>> 2, endiannessNormalizedCount);
        const set = new Uint8Array(part + flag);
        set.set(new Uint8Array(makerNoteWordBuffer.buffer), part);
        const intermediateSlice = [];
        UTIF._readIFD(separator, set, part, intermediateSlice, 0, false);
        const popValue = intermediateSlice.pop();
        var push = popValue.t29458;
        entries.t50728 = [push[1] / push[0], 1, push[1] / push[3]];
        entries.t50730 = [0.5];
        const gChannelMixParams = popValue.t29891;
        entries.t50829 = [gChannelMixParams[1], gChannelMixParams[0], gChannelMixParams[3], gChannelMixParams[2]];
        if (popValue.t29456) entries.t50714 = popValue.t29456;
      } else if (makerNoteValue.makerNote && makerNoteValue.makerNote.t8208) {
        var whiteBalanceCurveTable = makerNoteValue.makerNote;
        const blend = whiteBalanceCurveTable.t8208;
        const gammaLookupTable = blend.length;
        var whiteBalanceMapIndex = 0;
        const data = new Uint8Array(256);
        for (var xPosition = 249; xPosition < 256; xPosition++) data[xPosition] = xPosition;
        for (var xPosition = 0; xPosition < 249; xPosition++) data[xPosition * xPosition * xPosition % 249] = xPosition;
        for (var xPosition = 0; xPosition < gammaLookupTable; xPosition++) blend[xPosition] = data[blend[xPosition]];
        if (gammaLookupTable == 6604) whiteBalanceMapIndex = 612;
        else throw "e";
        var push = [];
        for (var xPosition = 0; xPosition < 3; xPosition++) push.push(readUint163.readInt16LE(blend, whiteBalanceMapIndex + xPosition * 2));
        console.log(push);
        entries.t50728 = [push[1] / push[0], 1, push[1] / push[2]];
      } else console.log("no white balance");
      if (entries.width * entries.height * 1.5 == entries.t279[0]) {
        previewChannelCounts = previewChannelCounts >>> 2;
        entries.t50714 = [previewChannelCounts, previewChannelCounts, previewChannelCounts, previewChannelCounts];
        entries.t50717 = [cameraLookupIndex[3] >>> 2];
      }
    } else if (entries.t271[0].startsWith("Canon")) {
      var slice = entries.data;
      const canonColumnSliceSource = slice.slice(0);
      const mask = entries.t50752;
      const columnOffsets = [];
      let canonNormalizationOffset = 0;
      if (mask == null || mask[0] == 0 && mask[1] == 0) columnOffsets.push(entries.width);
      else {
        for (var xPosition = 0; xPosition < mask[0]; xPosition++) columnOffsets.push(mask[1]);
        columnOffsets.push(mask[2]);
      }
      const bias = entries.width * 2;
      const slot = entries.t50885 && entries.t50885[0] == 4;
      if (!slot)
        for (var itemIndex = 0; itemIndex < columnOffsets.length; itemIndex++) {
          var gain = columnOffsets[itemIndex];
          const rate = 2 * canonNormalizationOffset;
          const scale = 2 * gain;
          for (var luminanceAccumulator = 0; luminanceAccumulator < entries.height; luminanceAccumulator += 2) {
            const addr = luminanceAccumulator * bias + rate;
            const base = entries.height * rate + luminanceAccumulator * scale;
            for (var xPosition = 0; xPosition < scale; xPosition++) {
              slice[addr + xPosition] = canonColumnSliceSource[base + xPosition];
              slice[addr + xPosition + bias] = canonColumnSliceSource[base + xPosition + scale];
            }
          }
          canonNormalizationOffset += gain;
        }
      else {
        let normalize4BlockCopy = function(il, blockIndex) {
          value[blockIndex * 3 + 0] = view[il * 3 + 0];
          value[blockIndex * 3 + 1] = view[il * 3 + 1];
          value[blockIndex * 3 + 2] = view[il * 3 + 2];
        };
        var view = new Uint16Array(canonColumnSliceSource.buffer);
        var value = new Uint16Array(slice.buffer);
        const width = (mask[0] * mask[1] + mask[2]) / entries.width;
        for (var itemIndex = 0; itemIndex < columnOffsets.length; itemIndex++) {
          var gain = Math.round(columnOffsets[itemIndex] / width);
          for (var luminanceAccumulator = 0; luminanceAccumulator < entries.height; luminanceAccumulator++) {
            var byte = entries.height * canonNormalizationOffset + (width == 3 ? (luminanceAccumulator >>> 3) * 8 + [0, 4, 1, 5, 2, 6, 3, 7][luminanceAccumulator & 7] : luminanceAccumulator) * gain;
            const index = luminanceAccumulator * entries.width + canonNormalizationOffset;
            for (var normalize = 0; normalize < gain; normalize++) normalize4BlockCopy(byte + normalize, index + normalize);
          }
          canonNormalizationOffset += gain;
        }
        const uint16GammaCurve = new Uint16Array(slice.buffer);
        const buffer = new Uint16Array(1);
        const int16GammaCurve = new Int16Array(buffer.buffer);
        for (var xPosition = 0; xPosition < uint16GammaCurve.length; xPosition += 3) {
          const text = uint16GammaCurve[xPosition];
          let ratio = uint16GammaCurve[xPosition + 1];
          let unit = uint16GammaCurve[xPosition + 2];
          buffer[0] = ratio << 2;
          ratio = int16GammaCurve[0] >> 2;
          buffer[0] = unit << 2;
          unit = int16GammaCurve[0] >> 2;
          uint16GammaCurve[xPosition + 0] = Math.max(0, unit + text);
          uint16GammaCurve[xPosition + 1] = Math.max(0, (text << 12) - ratio * 778 - (unit << 11) >> 12);
          uint16GammaCurve[xPosition + 2] = Math.max(0, ratio + text);
        }
      }
      var whiteBalanceCurveTable = makerNoteValue.makerNote;
      var byte = whiteBalanceCurveTable.t224;
      if (byte) {
        var part = entries.t50719 = [byte[5], byte[6]];
        var whiteBalancePushOffsets = entries.t50720 = [byte[7] + 1 - byte[5], byte[8] + 1 - byte[6]];
        const whiteBalanceNormalizeOffset = whiteBalanceCurveTable.t154;
        if (whiteBalanceNormalizeOffset) {
          part[0] += whiteBalanceNormalizeOffset[3];
          part[1] += whiteBalanceNormalizeOffset[4];
          whiteBalancePushOffsets[0] = whiteBalanceNormalizeOffset[1];
          whiteBalancePushOffsets[1] = whiteBalanceNormalizeOffset[2];
        }
      }
      if (whiteBalanceCurveTable.t16385) {
        let makerNoteSlice = whiteBalanceCurveTable.t16385;
        const curveLengthValue = makerNoteSlice.length;
        let count = 1;
        if (makerNoteSlice instanceof Array) makerNoteSlice = new Uint16Array(makerNoteSlice);
        if (makerNoteSlice instanceof Uint8Array) makerNoteSlice = new Int16Array(makerNoteSlice.slice(0).buffer);
        let curveFormatSize = makerNoteSlice[0];
        if (curveLengthValue == 1273 || curveLengthValue == 1275) curveFormatSize = 66;
        const curveTableEntries = [
          [null, null, null],
          [63, 196, null],
          [63, 231, null],
          [63, 231, null],
          [63, 231, 696],
          [63, 231, 696],
          [63, 231, 719],
          [63, 231, 719],
          [null, null, null],
          [63, 231, 723],
          [63, 504, 508],
          [63, 728, 732],
          [63, 326, 782],
          [63, 326, 782],
          [63, 326, 560],
          [63, 326, 782],
          [71, 329, 796],
          [71, 329, 796],
          [71, 329, 796],
          [71, 329, 796]
        ];
        curveTableEntries[-3] = [71, 264, 662];
        curveTableEntries[-4] = [71, 333, 1385];
        curveTableEntries[66] = [63, 251, 483];
        curveTableEntries[32] = [85, 343, 810];
        curveTableEntries[33] = [85, 343, 810];
        curveTableEntries[34] = [105, 363, 640];
        curveTableEntries[48] = [105, 363, 640];
        let curveConfigTriplet = curveTableEntries[curveFormatSize];
        if (curveConfigTriplet == null) {
          if (curveLengthValue == 582) curveConfigTriplet = [25, 166, null];
          if (curveLengthValue == 653) curveConfigTriplet = [34, 286, null];
        }
        const curveLookupTriplet = entries.t272 ? entries.t272[0] : "";
        if (curveLookupTriplet == "Canon EOS DIGITAL REBEL XS" || curveLookupTriplet == "Canon EOS 1000D") count = 0.25;
        var whiteBalanceMapIndex = curveConfigTriplet[0];
        const curveIndexLookup = curveConfigTriplet[1];
        const whiteBalanceCurveIndexScale = curveConfigTriplet[2];
        if (whiteBalanceMapIndex) entries.t50728 = [makerNoteSlice[whiteBalanceMapIndex + 1] / makerNoteSlice[whiteBalanceMapIndex], 1, makerNoteSlice[whiteBalanceMapIndex + 1] / makerNoteSlice[whiteBalanceMapIndex + 3]];
        if (curveIndexLookup) entries.t50714 = [makerNoteSlice[curveIndexLookup] * count, makerNoteSlice[curveIndexLookup] * count, makerNoteSlice[curveIndexLookup] * count, makerNoteSlice[curveIndexLookup] * count];
        if (whiteBalanceCurveIndexScale) entries.t50717 = [makerNoteSlice[whiteBalanceCurveIndexScale] * count];
        if (curveLookupTriplet == "Canon PowerShot SX50 HS") entries.t50717 = [3965];
      } else {
        entries.t50728 = [0.4, 1, 0.6];
      }
      if (slot) {
        entries.t277 = [3];
        entries.t50728 = [1, 1, 1];
        entries.t50714 = [0, 0, 0, 0];
      }
    } else if (entries.t271[0].startsWith("NIKON")) {
      var whiteBalanceCurveTable = makerNoteValue.makerNote;
      const narrowWhiteBalanceCurve = entries.isLE ? readUint163.readInt16LE : readUint163.readInt16BE;
      let curveStartIndex = 0;
      let normalizeValue = 0;
      let whiteBalanceScaleTriplet;
      let whiteBalanceState = 0;
      if (whiteBalanceCurveTable.t61) {
        const normalizedCurveFlag = whiteBalanceCurveTable.t61;
        const quantizedItems = [];
        for (var xPosition = 0; xPosition < 4; xPosition++) quantizedItems[xPosition] = normalizedCurveFlag[xPosition] / Math.pow(2, 14 - bits);
        entries.t50714 = quantizedItems;
      }
      if (whiteBalanceCurveTable.t3585) {
        const curveLookupEntry = whiteBalanceCurveTable.t3585;
        var xPosition = 0;
        var part = 22;
        while (part < curveLookupEntry.length && xPosition != -4) {
          const curveSegmentValue = readUint163.readUint32LittleEndian(curveLookupEntry, part);
          part += 4;
          part += 14;
          xPosition = readUint163.readUint32LittleEndian(curveLookupEntry, part) - 4;
          part += 4;
          if (curveSegmentValue == 1990472198) {
            if (curveLookupEntry[part] != 0) throw "Flip";
          }
          if (curveSegmentValue == 1990472199) {
            const kind = readUint163.readInt16LE(curveLookupEntry, part);
            if (kind == 0) entries.Uq = 1;
            else if (kind == 270) entries.Uq = 8;
            else throw "e " + kind;
          }
          part += xPosition;
        }
      }
      if (whiteBalanceCurveTable.t183) {
        const curveFunctionInput = whiteBalanceCurveTable.t183;
        var whiteBalancePushOffsets = [];
        for (var xPosition = 0; xPosition < 6; xPosition++) whiteBalancePushOffsets.push(narrowWhiteBalanceCurve(curveFunctionInput, 16 + xPosition * 2));
        curveStartIndex = whiteBalancePushOffsets[0];
        normalizeValue = whiteBalancePushOffsets[1];
      }
      if (whiteBalanceCurveTable.t3614) {
        const curveStartValue = whiteBalanceCurveTable.t3614;
        curveStartIndex = readUint163.readUint32LittleEndian(curveStartValue, 8);
        normalizeValue = readUint163.readUint32LittleEndian(curveStartValue, 12);
      }
      if (curveStartIndex != 0 && Math.max(curveStartIndex, normalizeValue) < Math.max(entries.width, entries.height)) {
        if (curveStartIndex < normalizeValue) {
          var record = curveStartIndex;
          curveStartIndex = normalizeValue;
          normalizeValue = record;
        }
        var normalize = entries.width - curveStartIndex >>> 1;
        var luminanceAccumulator = entries.height - normalizeValue >>> 1;
        entries.t50829 = [luminanceAccumulator, normalize, luminanceAccumulator + normalizeValue, normalize + curveStartIndex];
      } else entries.t50829 = [8, 8, entries.height - 8, entries.width - 56];
      const dngApertureFlags = whiteBalanceCurveTable.t69;
      if (dngApertureFlags) {
        let dngApertureAdjustment = dngApertureFlags[1];
        if ((dngApertureAdjustment & 1) == 1) dngApertureAdjustment--;
        let dngSizeParameter = dngApertureFlags[0];
        if ((dngSizeParameter & 1) == 1) dngSizeParameter--;
        entries.t50829 = [dngApertureAdjustment, dngSizeParameter, dngApertureAdjustment + dngApertureFlags[3], dngSizeParameter + dngApertureFlags[2]];
      }
      if (whiteBalanceCurveTable.t12) {
        const curveNormalizationTableIndex = util3.raw.decodeRationals(whiteBalanceCurveTable.t12);
        whiteBalanceScaleTriplet = [1 / curveNormalizationTableIndex[0], 1, 1 / curveNormalizationTableIndex[1]];
      } else if (whiteBalanceCurveTable.t151) {
        const normalize8BitLookup = util3.raw.decodeNikonMakerNoteTag(whiteBalanceCurveTable, 151);
        const whiteBalanceNormalize12Code = normalize8BitLookup[0];
        const colorAdjustmentValueSet = normalize8BitLookup[1];
        const curveNormalizeLookup = normalize8BitLookup[2];
        if (whiteBalanceNormalize12Code == "0100" && colorAdjustmentValueSet >= 80) {
          var whiteBalancePushOffsetsValue = [];
          for (var xPosition = 0; xPosition < 4; xPosition++) whiteBalancePushOffsetsValue.push(narrowWhiteBalanceCurve(curveNormalizeLookup, 68 + xPosition * 2));
          whiteBalanceScaleTriplet = [whiteBalancePushOffsetsValue[3] / whiteBalancePushOffsetsValue[0], 1, whiteBalancePushOffsetsValue[3] / whiteBalancePushOffsetsValue[1]];
        } else if (whiteBalanceNormalize12Code == "0102") {
          var whiteBalancePushOffsetsValue = [];
          for (var xPosition = 0; xPosition < 4; xPosition++) whiteBalancePushOffsetsValue.push(narrowWhiteBalanceCurve(curveNormalizeLookup, 6 + xPosition * 2));
          whiteBalanceScaleTriplet = [whiteBalancePushOffsetsValue[1] / whiteBalancePushOffsetsValue[0], 1, whiteBalancePushOffsetsValue[1] / whiteBalancePushOffsetsValue[3]];
        } else if (whiteBalanceNormalize12Code == "0103" && colorAdjustmentValueSet >= 26) {
          var whiteBalancePushOffsetsValue = [];
          for (var xPosition = 0; xPosition < 4; xPosition++) whiteBalancePushOffsetsValue.push(narrowWhiteBalanceCurve(curveNormalizeLookup, 16 + xPosition * 2));
          whiteBalanceScaleTriplet = [whiteBalancePushOffsetsValue[1] / whiteBalancePushOffsetsValue[0], 1, whiteBalancePushOffsetsValue[3] / whiteBalancePushOffsetsValue[2]];
        } else if (whiteBalanceNormalize12Code == "0204" && colorAdjustmentValueSet >= 564 || whiteBalanceNormalize12Code == "0205" && colorAdjustmentValueSet >= 284) {
          var part = whiteBalanceNormalize12Code == "0204" ? 6 : 14;
          var whiteBalancePushOffsetsValue = [];
          for (var xPosition = 0; xPosition < 4; xPosition++) whiteBalancePushOffsetsValue.push(narrowWhiteBalanceCurve(curveNormalizeLookup, part + xPosition * 2));
          whiteBalanceScaleTriplet = [whiteBalancePushOffsetsValue[1] / whiteBalancePushOffsetsValue[0], 1, whiteBalancePushOffsetsValue[1] / whiteBalancePushOffsetsValue[3]];
        } else throw "e";
      } else console.log("no white balance info");
      if (item == "NIKON D1") whiteBalanceScaleTriplet = [1, 1, 1];
      if (whiteBalanceScaleTriplet) entries.t50728 = whiteBalanceScaleTriplet;
      const whiteBalanceCandidateThresholds = whiteBalanceCurveTable.t150 ? whiteBalanceCurveTable.t150 : whiteBalanceCurveTable.t140;
      if (whiteBalanceCandidateThresholds) {
        const curveShiftAccumulator = whiteBalanceCandidateThresholds[whiteBalanceState++];
        const curveScaleFactor = whiteBalanceCandidateThresholds[whiteBalanceState++];
        let curveIndexRangeEnd;
        if (curveShiftAccumulator == 73 || curveScaleFactor == 88) whiteBalanceState += 2110;
        whiteBalanceState += 8;
        let yPosition = 1 << bits & 32767;
        const selectedCurveFactor = narrowWhiteBalanceCurve(whiteBalanceCandidateThresholds, whiteBalanceState);
        whiteBalanceState += 2;
        var curveIndexLookupTable = [];
        if (selectedCurveFactor > 1) curveIndexRangeEnd = Math.floor(yPosition / (selectedCurveFactor - 1));
        if (curveShiftAccumulator == 68 && curveScaleFactor == 32 && curveIndexRangeEnd > 0) {
          for (xPosition = 0; xPosition < selectedCurveFactor; xPosition++) {
            curveIndexLookupTable[xPosition * curveIndexRangeEnd] = narrowWhiteBalanceCurve(whiteBalanceCandidateThresholds, whiteBalanceState);
            whiteBalanceState += 2;
          }
          for (xPosition = 0; xPosition < yPosition; xPosition++) curveIndexLookupTable[xPosition] = Math.floor((curveIndexLookupTable[xPosition - xPosition % curveIndexRangeEnd] * (curveIndexRangeEnd - xPosition % curveIndexRangeEnd) + curveIndexLookupTable[xPosition - xPosition % curveIndexRangeEnd + curveIndexRangeEnd] * (xPosition % curveIndexRangeEnd)) / curveIndexRangeEnd);
        } else if (curveShiftAccumulator != 70 && selectedCurveFactor <= 16385) {
          yPosition = selectedCurveFactor;
          for (var xPosition = 0; xPosition < selectedCurveFactor; xPosition++) curveIndexLookupTable[xPosition] = narrowWhiteBalanceCurve(whiteBalanceCandidateThresholds, whiteBalanceState + 2 * xPosition);
          whiteBalanceState += 2 * selectedCurveFactor;
        }
        var item = entries.t272[0];
        if (curveIndexLookupTable.length != 0) entries.t50712 = new Uint16Array(curveIndexLookupTable);
        if (entries.t258[0] == 14 && entries.t50717 && entries.t50717[0] < 1e4) {
          console.log("fixing white");
          entries.t50717[0] *= 4;
        }
      }
    } else if (exposureKey.startsWith("FujiFilm")) {
    } else if (exposureKey.startsWith("Panasonic")) {
      if (entries.t277 == null) entries.t277 = [1];
      if (cameraModelKey == "panasonic:dmc-fz8") entries.t33422 = util3.raw.Pw[0];
    } else alert("Unknown camera " + exposureKey);
  };
  util3.raw.decryptSonyDngPrivateWords = function(blend, entries, ratio, alpha) {
    if (0 == ratio) return;
    const buffer = new Uint32Array(128);
    const bytes = new Uint8Array(buffer.buffer);
    var bits = 127;
    let blendIndex = 0;
    let count = 0;
    for (var bits = 0; bits < 4; bits++) buffer[bits] = alpha = (alpha * 15625 >>> 0) * 3125 + 1 >>> 0;
    buffer[3] = buffer[3] << 1 | (buffer[0] ^ buffer[2]) >>> 31;
    for (var bits = 4; bits < 127; bits++) buffer[bits] = (buffer[bits - 4] ^ buffer[bits - 2]) << 1 | (buffer[bits - 3] ^ buffer[bits - 1]) >>> 31;
    for (var bits = 0; bits < 127; bits++) buffer[bits] = readUint163.readUnsignedInt32(bytes, bits * 4);
    for (; ratio > 0; ratio--) {
      buffer[bits & 127] = buffer[bits + 1 & 127] ^ buffer[bits + 1 + 64 & 127];
      const generatedWord = buffer[bits & 127];
      let mixedEntry = blend[blendIndex];
      mixedEntry ^= generatedWord;
      entries[count] = mixedEntry;
      blendIndex++;
      count++;
      bits++;
    }
  };
  util3.raw.lookupNikonMakerNoteDecodeEntry = function(bits, entries) {
    const prefix = readUint163.readAsciiString(entries, 0, 4);
    const acp = util3.raw.a8M;
    for (let item = 0; item < acp.length; item++)
      if (acp[item][0] == bits && prefix.startsWith(acp[item][1]) && (acp[item][2] == 0 || acp[item][2] == entries.length)) return acp[item];
    throw "e";
  };
  util3.raw.getNikonMakerNoteXorDecodeParams = function(alpha) {
    if (alpha.t29 == null) return [];
    const entries = util3.raw.aa9;
    const keyTable = util3.raw.abK;
    const record = alpha.t29[0];
    let bits = 0;
    let flag = 0;
    for (var item = 0; item < record.length; item++) {
      const mask = record.charCodeAt(item);
      bits = bits * 10 + (48 <= mask && mask <= 57 ? mask - 48 : mask % 10);
    }
    const apf = alpha.t167[0];
    for (var item = 0; item < 4; item++) flag ^= apf >>> (item << 3) & 255;
    const entry = entries[bits & 255];
    const apfValue = keyTable[flag & 255];
    return [entry, apfValue, 96];
  };
  util3.raw.decodeNikonMakerNoteTag = function(entries, kind) {
    const encodedBytes = entries["t" + kind];
    const encodedBytesLength = encodedBytes.length;
    const a8g = util3.raw.lookupNikonMakerNoteDecodeEntry(kind, encodedBytes);
    const prefixBytes = readUint163.readAsciiString(encodedBytes, 0, 4);
    let items;
    let record = a8g[4];
    if (record == null) items = encodedBytes.slice(4);
    else {
      items = new Uint8Array(encodedBytesLength - record);
      const decodeParameters = util3.raw.getNikonMakerNoteXorDecodeParams(entries);
      const item = decodeParameters[0];
      let mask = decodeParameters[1];
      let step = decodeParameters[2];
      for (let itemIndex = 0; itemIndex < items.length; itemIndex++) {
        mask = mask + item * step++ & 255;
        items[itemIndex] = encodedBytes[record++] ^ mask;
      }
    }
    return [prefixBytes, encodedBytesLength, items];
  };
  util3.raw.decodeOlympusRawSamples = function(sourceBytes, buffer) {
    var value = buffer.t271[0];
    var item = buffer.t272[0];
    var entry = buffer.t256[0];
    var gain = buffer.t257[0];
    var offsetValue = buffer.t258[0];
    var state = buffer.t273[0];
    var byteOffset = state;
    var context = new Uint8Array(sourceBytes);
    var decodedSamples;
    var result = entry - 4;
    var bias = gain;
    var bits = context.length - state;
    var bitAccumulator = 0;
    var availableBits = 0;
    function object() {
      const lookupTable = new Uint16Array(4096);
      let tableIndex = 0;
      lookupTable[tableIndex] = 3084;
      for (let bitWidth = 12; bitWidth--; )
        for (let entryIndex = 0; entryIndex < 2048 >> bitWidth; entryIndex++) lookupTable[++tableIndex] = bitWidth + 1 << 8 | bitWidth;
      return lookupTable;
    }
    function localValue() {
      return context[byteOffset++];
    }
    function localResult(bitCount, decodeTable) {
      let decodedCode;
      if (bitCount > 25) return 0;
      if (bitCount == 0 || availableBits < 0) return 0;
      if (bitCount < 0) {
        bitAccumulator = 0;
        availableBits = 0;
        return 0;
      }
      while (availableBits < bitCount) {
        decodedCode = localValue();
        if (decodedCode == null) break;
        bitAccumulator = (bitAccumulator << 8) + (255 & decodedCode);
        availableBits += 8;
      }
      decodedCode = availableBits == 0 ? 0 : bitAccumulator << 32 - availableBits >>> 32 - bitCount;
      if (decodeTable) {
        availableBits -= decodeTable[decodedCode] >> 8;
        decodedCode = 255 & decodeTable[decodedCode];
      } else availableBits -= bitCount;
      return decodedCode;
    }
    function decodeSeededEdges() {
      const initialSeed = object();
      byteOffset += 7;
      localResult(-1);
      for (let loopIndexU = 0; loopIndexU < bias; loopIndexU++) {
        const framePair = [new Int32Array(3), new Int32Array(3)];
        for (let loopIndexS = 0; loopIndexS < entry; loopIndexS++) {
          const edgeWord = framePair[loopIndexS & 1];
          const offsetBit = 2 * (edgeWord[2] < 3);
          var shiftAmount;
          for (shiftAmount = 2 + offsetBit; (65535 & edgeWord[0]) >> shiftAmount + offsetBit; shiftAmount++) ;
          let rngState = localResult(3);
          const scaledMask = rngState & 3;
          rngState = rngState << 29 >> 31;
          let randomSelector = localResult(12, initialSeed);
          if (randomSelector == 12) randomSelector = localResult(16 - shiftAmount) >>> 1;
          const tempWord = localResult(shiftAmount);
          edgeWord[0] = randomSelector << shiftAmount | tempWord;
          const mixedValue = (edgeWord[0] ^ rngState) + edgeWord[1];
          edgeWord[1] = mixedValue * 3 + edgeWord[1] >> 5;
          edgeWord[2] = edgeWord[0] > 16 ? 0 : edgeWord[2] + 1;
          if (loopIndexS >= result) continue;
          const currentSample = decodedSamples[loopIndexU * entry + loopIndexS - 2];
          const neighborSample = decodedSamples[(loopIndexU - 2) * entry + loopIndexS];
          const comparisonSample = decodedSamples[(loopIndexU - 2) * entry + loopIndexS - 2];
          decodedSamples[loopIndexU * entry + loopIndexS] = (loopIndexU < 2 && loopIndexS < 2 ? 0 : loopIndexU < 2 ? currentSample : loopIndexS < 2 ? neighborSample : currentSample < comparisonSample && comparisonSample < neighborSample || neighborSample < comparisonSample && comparisonSample < currentSample ? Math.abs(currentSample - comparisonSample) > 32 || Math.abs(neighborSample - comparisonSample) > 32 ? currentSample + neighborSample - comparisonSample : currentSample + neighborSample >> 1 : Math.abs(currentSample - comparisonSample) > Math.abs(neighborSample - comparisonSample) ? currentSample : neighborSample) + (mixedValue << 2 | scaledMask);
        }
      }
    }
    function decodeOlympusBitBlock() {
      let blockSizeBytes = entry * offsetValue / 8;
      const halfBlockStride = gain + 1 >> 1;
      let offset = 0;
      let bitBuffer = 0;
      blockSizeBytes += blockSizeBytes & 6 >> 7;
      const startByteLimit = blockSizeBytes * 8 - entry * offsetValue;
      for (let rowIndex = 0; rowIndex < gain; rowIndex++) {
        const innerIndex = rowIndex % halfBlockStride * 2 + ~~(rowIndex / halfBlockStride);
        if (innerIndex == 1) {
          offset = 0;
          byteOffset = state - (-halfBlockStride * blockSizeBytes & -2048);
        }
        for (let xIndex = 0; xIndex < entry; xIndex++) {
          for (offset -= offsetValue; offset < 0; offset += 8) {
            bitBuffer <<= 8;
            for (let bitOffset = 0; bitOffset < 8; bitOffset += 8) bitBuffer |= localValue() << bitOffset;
          }
          const packedWord = bitBuffer << 64 - offsetValue - offset >>> 64 - offsetValue;
          decodedSamples[innerIndex * entry + xIndex] = packedWord;
        }
        offset -= startByteLimit;
      }
    }
    function isValidReleaseBlock() {
      const isValidRelease = !value.startsWith("OLYMPUS") || !value.startsWith("OM Digi") || !value.toLowerCase().startsWith("clauss") && !item.toLowerCase().startsWith("pix 5oo");
      return isValidRelease && bits < entry * gain * (offsetValue / 8);
    }
    if (isValidReleaseBlock()) {
      decodedSamples = new Uint16Array(result * bias);
      decodeSeededEdges();
    } else if (entry * gain * 2 == buffer.data.length) {
      decodedSamples = new Uint16Array(buffer.data.buffer);
    } else {
      decodedSamples = new Uint16Array(entry * gain);
      decodeOlympusBitBlock();
    }
    return decodedSamples;
  };
  util3.raw.a8M = [
    [145, "0208", 0, 0, 4],
    [145, "0209", 0, 1, 4],
    [145, "0210", 5291, 2, 4],
    [145, "0210", 5303, 3, 4],
    [145, "02", 0, 4, 4],
    [145, "01", 0, 5, null],
    [151, "0100", 0, 0, null],
    [151, "0102", 0, 1, null],
    [151, "0103", 0, 4, null],
    [151, "0204", 0, 3, 284],
    [151, "0205", 0, 2, 4],
    [151, "0206", 0, 3, 284],
    [151, "0207", 0, 3, 284],
    [151, "0208", 0, 3, 284],
    [151, "0209", 0, 5, 284],
    [151, "02", 0, 3, 284],
    [152, "0100", 0, 0, null],
    [152, "0101", 0, 1, null],
    [152, "0201", 0, 1, 4],
    [152, "0202", 0, 1, 4],
    [152, "0203", 0, 1, 4],
    [152, "0204", 0, 2, 4],
    [168, "0100", 0, 0, null],
    [168, "0101", 0, 0, null],
    [168, "0102", 0, 1, null],
    [168, "0103", 0, 2, null]
  ];
  util3.raw.aa9 = [193, 191, 109, 13, 89, 197, 19, 157, 131, 97, 107, 79, 199, 127, 61, 61, 83, 89, 227, 199, 233, 47, 149, 167, 149, 31, 223, 127, 43, 41, 199, 13, 223, 7, 239, 113, 137, 61, 19, 61, 59, 19, 251, 13, 137, 193, 101, 31, 179, 13, 107, 41, 227, 251, 239, 163, 107, 71, 127, 149, 53, 167, 71, 79, 199, 241, 89, 149, 53, 17, 41, 97, 241, 61, 179, 43, 13, 67, 137, 193, 157, 157, 137, 101, 241, 233, 223, 191, 61, 127, 83, 151, 229, 233, 149, 23, 29, 61, 139, 251, 199, 227, 103, 167, 7, 241, 113, 167, 83, 181, 41, 137, 229, 43, 167, 23, 41, 233, 79, 197, 101, 109, 107, 239, 13, 137, 73, 47, 179, 67, 83, 101, 29, 73, 163, 19, 137, 89, 239, 107, 239, 101, 29, 11, 89, 19, 227, 79, 157, 179, 41, 67, 43, 7, 29, 149, 89, 89, 71, 251, 229, 233, 97, 71, 47, 53, 127, 23, 127, 239, 127, 149, 149, 113, 211, 163, 11, 113, 163, 173, 11, 59, 181, 251, 163, 191, 79, 131, 29, 173, 233, 47, 113, 101, 163, 229, 7, 53, 61, 13, 181, 233, 229, 71, 59, 157, 239, 53, 163, 191, 179, 223, 83, 211, 151, 83, 73, 113, 7, 53, 97, 113, 47, 67, 47, 17, 223, 23, 151, 251, 149, 59, 127, 107, 211, 37, 191, 173, 199, 197, 197, 181, 139, 239, 47, 211, 7, 107, 37, 73, 149, 37, 73, 109, 113, 199];
  util3.raw.abK = [167, 188, 201, 173, 145, 223, 133, 229, 212, 120, 213, 23, 70, 124, 41, 76, 77, 3, 233, 37, 104, 17, 134, 179, 189, 247, 111, 97, 34, 162, 38, 52, 42, 190, 30, 70, 20, 104, 157, 68, 24, 194, 64, 244, 126, 95, 27, 173, 11, 148, 182, 103, 180, 11, 225, 234, 149, 156, 102, 220, 231, 93, 108, 5, 218, 213, 223, 122, 239, 246, 219, 31, 130, 76, 192, 104, 71, 161, 189, 238, 57, 80, 86, 74, 221, 223, 165, 248, 198, 218, 202, 144, 202, 1, 66, 157, 139, 12, 115, 67, 117, 5, 148, 222, 36, 179, 128, 52, 229, 44, 220, 155, 63, 202, 51, 69, 208, 219, 95, 245, 82, 195, 33, 218, 226, 34, 114, 107, 62, 208, 91, 168, 135, 140, 6, 93, 15, 221, 9, 25, 147, 208, 185, 252, 139, 15, 132, 96, 51, 28, 155, 69, 241, 240, 163, 148, 58, 18, 119, 51, 77, 68, 120, 40, 60, 158, 253, 101, 87, 22, 148, 107, 251, 89, 208, 200, 34, 54, 219, 210, 99, 152, 67, 161, 4, 135, 134, 247, 166, 38, 187, 214, 89, 77, 191, 106, 46, 170, 43, 239, 230, 120, 182, 78, 224, 47, 220, 124, 190, 87, 25, 50, 126, 42, 208, 184, 186, 41, 0, 60, 82, 125, 168, 73, 59, 45, 235, 37, 73, 250, 163, 170, 57, 167, 197, 167, 80, 17, 54, 251, 198, 103, 74, 245, 165, 18, 101, 126, 176, 223, 175, 78, 179, 97, 127, 47];
  util3.aV = {};
  util3.aV.extractAlphaMatte = function(dimensions, value, mask, refinementPasses, preserveEdges) {
    if (refinementPasses == null) refinementPasses = 3;
    if (preserveEdges == null) preserveEdges = true;
    const width = dimensions.width;
    const height = dimensions.height;
    const inverseWidth = 1 / width;
    const pixelCount = width * height;
    let startTime = Date.now();
    const debugEnabled = false;
    const foregroundSamples = util3.aV.extractContourIndices(mask, width, height, 255, 128);
    const backgroundSamples = util3.aV.extractContourIndices(mask, width, height, 0, 128);
    let searchLevelCount = 0;
    if (debugEnabled) console.log("extract contours", Date.now() - startTime);
    startTime = Date.now();
    const sampleComparator = function(kG, ge) {
      const leftValueOffset = kG << 2;
      const rightValueOffset = ge << 2;
      return value[leftValueOffset] + value[leftValueOffset + 1] + value[leftValueOffset + 2] - (value[rightValueOffset] + value[rightValueOffset + 1] + value[rightValueOffset + 2]);
    };
    foregroundSamples.sort(sampleComparator);
    backgroundSamples.sort(sampleComparator);
    const foregroundMask = util3.allocatePixelBuffer(pixelCount);
    const backgroundMask = util3.allocatePixelBuffer(pixelCount);
    const unknownIndices = [];
    const indexToUnknownMap = new Uint32Array(width * height);
    indexToUnknownMap.fill(4294967295);
    for (var pixelOffset = 0; pixelOffset < pixelCount; pixelOffset++)
      if (mask[pixelOffset] == 0) backgroundMask[pixelOffset] = 255;
      else if (mask[pixelOffset] == 255) foregroundMask[pixelOffset] = 255;
      else {
        indexToUnknownMap[pixelOffset] = unknownIndices.length;
        unknownIndices.push(pixelOffset);
      }
    const foregroundCount = foregroundSamples.length;
    const backgroundCount = backgroundSamples.length;
    const unknownCount = unknownIndices.length;
    function packMatteCoordinates(kG, ge, kZ, ks) {
      const entryCount = kG.length;
      const packedOutput = new Array(entryCount * 2);
      for (let entryIndex = 0; entryIndex < entryCount; entryIndex++) {
        const entryValue = kG[entryIndex];
        const quotient = ~~(entryValue * ks);
        const remainder = entryValue - quotient * kZ;
        const entryByteOffset = entryValue << 2;
        packedOutput[entryIndex * 2] = remainder << 16 | quotient;
        packedOutput[entryIndex * 2 + 1] = ge[entryByteOffset] << 16 | ge[entryByteOffset + 1] << 8 | ge[entryByteOffset + 2];
      }
      return packedOutput;
    }
    const encodedForeground = packMatteCoordinates(foregroundSamples, value, width, inverseWidth);
    const encodedBackground = packMatteCoordinates(backgroundSamples, value, width, inverseWidth);
    const encodedUnknown = packMatteCoordinates(unknownIndices, value, width, inverseWidth);
    if (debugEnabled) console.log("Itemize", Date.now() - startTime, "Unknown:", unknownCount, foregroundCount, backgroundCount);
    startTime = Date.now();
    const foregroundDistance = util3.style.computeDistanceOffsetField(foregroundMask, width, height, true);
    const backgroundDistance = util3.style.computeDistanceOffsetField(backgroundMask, width, height, true);
    const foregroundWeights = new Array(unknownCount);
    const backgroundWeights = new Array(unknownCount);
    const foregroundSampleIndices = new Array(unknownCount);
    const backgroundSampleIndices = new Array(unknownCount);
    const bestCosts = new Array(unknownCount);
    if (debugEnabled) console.log("Dist transform", Date.now() - startTime);
    startTime = Date.now();
    const costFunction = util3.aV.computePackedPairDistance;
    for (var pixelOffset = 0; pixelOffset < unknownCount; pixelOffset++) {
      var pixelIndex = unknownIndices[pixelOffset];
      var rowIndex = ~~(pixelIndex * inverseWidth);
      var columnIndex = pixelIndex - rowIndex * width;
      const foregroundGradientX = foregroundDistance[pixelIndex << 1];
      const foregroundGradientY = foregroundDistance[(pixelIndex << 1) + 1];
      const foregroundGradientMagnitude = Math.sqrt(foregroundGradientX * foregroundGradientX + foregroundGradientY * foregroundGradientY);
      const backgroundGradientX = backgroundDistance[pixelIndex << 1];
      const backgroundGradientY = backgroundDistance[(pixelIndex << 1) + 1];
      const backgroundGradientMagnitude = Math.sqrt(backgroundGradientX * backgroundGradientX + backgroundGradientY * backgroundGradientY);
      foregroundWeights[pixelOffset] = 1 / foregroundGradientMagnitude;
      backgroundWeights[pixelOffset] = 1 / backgroundGradientMagnitude;
      var chosenForegroundIndex = Math.floor(util3.v.hashIntegerBits(pixelIndex * 17) * foregroundCount);
      var chosenBackgroundIndex = Math.floor(util3.v.hashIntegerBits(pixelIndex * 19) * backgroundCount);
      foregroundSampleIndices[pixelOffset] = chosenForegroundIndex;
      backgroundSampleIndices[pixelOffset] = chosenBackgroundIndex;
      bestCosts[pixelOffset] = costFunction(encodedUnknown[pixelOffset * 2], encodedUnknown[pixelOffset * 2 + 1], encodedForeground[chosenForegroundIndex * 2], encodedForeground[chosenForegroundIndex * 2 + 1], encodedBackground[chosenBackgroundIndex * 2], encodedBackground[chosenBackgroundIndex * 2 + 1], foregroundWeights[pixelOffset], backgroundWeights[pixelOffset], 1e9);
    }
    const neighborOffsets = [-width - 1, -width, -width + 1, -1, 1, width - 1, width, width + 1];
    while (Math.floor(Math.max(foregroundCount, backgroundCount) * Math.pow(0.5, searchLevelCount)) > 1) searchLevelCount++;
    for (let passIndex = 0; passIndex < refinementPasses; passIndex++) {
      var lastPassCostSum = 0;
      for (var pixelOffset = 0; pixelOffset < unknownCount; pixelOffset++) {
        var pixelIndex = unknownIndices[pixelOffset];
        var rowIndex = ~~(pixelIndex * inverseWidth);
        var columnIndex = pixelIndex - rowIndex * width;
        const foregroundSampleWeight = foregroundWeights[pixelOffset];
        const backgroundWeight = backgroundWeights[pixelOffset];
        const unknownPixelPosition = encodedUnknown[pixelOffset * 2];
        const unknownPackedColor = encodedUnknown[pixelOffset * 2 + 1];
        var currentCost = bestCosts[pixelOffset];
        var chosenForegroundIndex = foregroundSampleIndices[pixelOffset];
        var chosenBackgroundIndex = backgroundSampleIndices[pixelOffset];
        let searchRadiusScale = 1;
        if (rowIndex != 0 && columnIndex != 0 && columnIndex != width - 1 && rowIndex != height - 1)
          for (let neighborIndex = 0; neighborIndex < 8; neighborIndex++) {
            const neighborUnknownId = indexToUnknownMap[pixelIndex + neighborOffsets[neighborIndex]];
            if (neighborUnknownId == 4294967295) continue;
            var candidateForegroundIndex = foregroundSampleIndices[neighborUnknownId];
            var candidateBackgroundIndex = backgroundSampleIndices[neighborUnknownId];
            if (candidateForegroundIndex == chosenForegroundIndex && candidateBackgroundIndex == chosenBackgroundIndex) continue;
            var candidateCost = costFunction(unknownPixelPosition, unknownPackedColor, encodedForeground[candidateForegroundIndex * 2], encodedForeground[candidateForegroundIndex * 2 + 1], encodedBackground[candidateBackgroundIndex * 2], encodedBackground[candidateBackgroundIndex * 2 + 1], foregroundSampleWeight, backgroundWeight, currentCost);
            if (candidateCost < currentCost) {
              currentCost = candidateCost;
              chosenForegroundIndex = candidateForegroundIndex;
              chosenBackgroundIndex = candidateBackgroundIndex;
            }
          }
        for (let searchLevel = 0; searchLevel < searchLevelCount; searchLevel++) {
          const foregroundRadius = ~~(foregroundCount * searchRadiusScale);
          const backgroundSearchRadius = ~~(backgroundCount * searchRadiusScale);
          searchRadiusScale *= 0.5;
          const randomValue = util3.v.hashIntegerBits(pixelIndex + passIndex * 17 + searchLevel * 31);
          const backgroundSearchRandom = util3.v.hashIntegerBits(pixelIndex + passIndex * 29 + searchLevel * 63);
          const foregroundSearchLowerBound = Math.max(0, chosenForegroundIndex - foregroundRadius);
          const foregroundSearchUpperBound = Math.min(chosenForegroundIndex + foregroundRadius, foregroundCount - 1);
          const backgroundSearchLowerBound = Math.max(0, chosenBackgroundIndex - backgroundSearchRadius);
          const backgroundSearchUpperBound = Math.min(chosenBackgroundIndex + backgroundSearchRadius, backgroundCount - 1);
          var candidateForegroundIndex = foregroundSearchLowerBound + ~~(randomValue * (foregroundSearchUpperBound - foregroundSearchLowerBound));
          var candidateBackgroundIndex = backgroundSearchLowerBound + ~~(backgroundSearchRandom * (backgroundSearchUpperBound - backgroundSearchLowerBound));
          var candidateCost = costFunction(unknownPixelPosition, unknownPackedColor, encodedForeground[candidateForegroundIndex * 2], encodedForeground[candidateForegroundIndex * 2 + 1], encodedBackground[candidateBackgroundIndex * 2], encodedBackground[candidateBackgroundIndex * 2 + 1], foregroundSampleWeight, backgroundWeight, currentCost);
          if (candidateCost < currentCost) {
            currentCost = candidateCost;
            chosenForegroundIndex = candidateForegroundIndex;
            chosenBackgroundIndex = candidateBackgroundIndex;
          }
        }
        bestCosts[pixelOffset] = currentCost;
        foregroundSampleIndices[pixelOffset] = chosenForegroundIndex;
        backgroundSampleIndices[pixelOffset] = chosenBackgroundIndex;
        lastPassCostSum += currentCost;
      }
    }
    if (debugEnabled) console.log(lastPassCostSum);
    if (debugEnabled) console.log("iterations", Date.now() - startTime);
    startTime = Date.now();
    let refinedAlphaMask = mask.slice(0);
    for (var pixelOffset = 0; pixelOffset < unknownCount; pixelOffset++) {
      const estimatedAlpha = util3.aV.alpha(encodedUnknown[pixelOffset * 2 + 1], encodedForeground[foregroundSampleIndices[pixelOffset] * 2 + 1], encodedBackground[backgroundSampleIndices[pixelOffset] * 2 + 1]);
      refinedAlphaMask[unknownIndices[pixelOffset]] = ~~(0.5 + 255 * estimatedAlpha);
    }
    refinedAlphaMask = util3.Ou.applyColorGuidedFilter(refinedAlphaMask, value, new layoutRect3(0, 0, width, height), 16, 0.01 * 0.01);
    if (debugEnabled) console.log("guided filter", Date.now() - startTime);
    startTime = Date.now();
    if (preserveEdges) {
      for (var pixelOffset = 0; pixelOffset < pixelCount; pixelOffset++)
        if (mask[pixelOffset] == 255 || mask[pixelOffset] == 0) refinedAlphaMask[pixelOffset] = mask[pixelOffset];
    }
    const outputPixels = value.slice(0);
    for (var pixelOffset = 0; pixelOffset < unknownCount; pixelOffset++) {
      const unknownPixelIndex = unknownIndices[pixelOffset];
      var chosenForegroundIndex = foregroundSamples[foregroundSampleIndices[pixelOffset]];
      var currentCost = bestCosts[pixelOffset];
      const outputRgbByteOffset = unknownPixelIndex << 2;
      const refinedAlpha = refinedAlphaMask[unknownPixelIndex];
      const sourceRgbByteOffset = (refinedAlpha >= 250 ? unknownPixelIndex : chosenForegroundIndex) << 2;
      outputPixels[outputRgbByteOffset] = value[sourceRgbByteOffset];
      outputPixels[outputRgbByteOffset + 1] = value[sourceRgbByteOffset + 1];
      outputPixels[outputRgbByteOffset + 2] = value[sourceRgbByteOffset + 2];
    }
    util3.copyChannelToRgbaBuffer(refinedAlphaMask, outputPixels, 3);
    if (debugEnabled) console.log(Date.now() - startTime);
    startTime = Date.now();
    return outputPixels;
  };
  util3.aV.computePackedPairDistance = function(depthDistanceCodepoint, selector, otherDepthDistanceCodepoint, rangeStart, rangeEnd, otherRange, multiplierLeft, multiplierRight, threshold) {
    const distanceHigh = depthDistanceCodepoint >>> 16;
    const distanceLowA = depthDistanceCodepoint & 65535;
    const deltaHighToOther = distanceHigh - (otherDepthDistanceCodepoint >>> 16);
    const deltaLowToOther = distanceLowA - (otherDepthDistanceCodepoint & 65535);
    const deltaHighFromOther = distanceHigh - (rangeEnd >>> 16);
    const deltaLowFromOther = distanceLowA - (rangeEnd & 65535);
    const weightedDistanceA = Math.sqrt(deltaHighToOther * deltaHighToOther + deltaLowToOther * deltaLowToOther) * multiplierLeft;
    const weightedDistanceB = Math.sqrt(deltaHighFromOther * deltaHighFromOther + deltaLowFromOther * deltaLowFromOther) * multiplierRight;
    if (weightedDistanceA + weightedDistanceB >= threshold) return 1e9;
    const baseline = util3.aV.colorSegmentResidualDistance(selector, rangeStart, otherRange);
    return baseline + weightedDistanceA + weightedDistanceB;
  };
  util3.aV.colorSegmentResidualDistance = function(colorValue, colorStart, colorEnd) {
    const redByte = colorValue >>> 16;
    const greenByte = colorValue >>> 8 & 255;
    const blueByte = colorValue & 255;
    const startRedByte = colorStart >>> 16;
    const startGreenByte = colorStart >>> 8 & 255;
    const startBlueByte = colorStart & 255;
    const endRedByte = colorEnd >>> 16;
    const endGreenByte = colorEnd >>> 8 & 255;
    const endBlueByte = colorEnd & 255;
    const alpha = util3.aV.alpha(colorValue, colorStart, colorEnd);
    const redDiff = redByte - (alpha * startRedByte + (1 - alpha) * endRedByte);
    const greenDiff = greenByte - (alpha * startGreenByte + (1 - alpha) * endGreenByte);
    const blueDiff = blueByte - (alpha * startBlueByte + (1 - alpha) * endBlueByte);
    return Math.sqrt(redDiff * redDiff + greenDiff * greenDiff + blueDiff * blueDiff);
  };
  util3.aV.alpha = function(colorA, colorB, colorC) {
    const redA = colorA >>> 16;
    const greenA = colorA >>> 8 & 255;
    const blueA = colorA & 255;
    const redB = colorB >>> 16;
    const greenB = colorB >>> 8 & 255;
    const blueB = colorB & 255;
    const redC = colorC >>> 16;
    const greenC = colorC >>> 8 & 255;
    const blueC = colorC & 255;
    const deltaRedBC = redB - redC;
    const deltaGreenBC = greenB - greenC;
    const deltaBlueBC = blueB - blueC;
    const deltaRedA = redA - redC;
    const deltaGreenA = greenA - greenC;
    const deltaBlueA = blueA - blueC;
    const distanceSquared = deltaRedBC * deltaRedBC + deltaGreenBC * deltaGreenBC + deltaBlueBC * deltaBlueBC;
    const projectionFactor = distanceSquared == 0 ? 0.5 : (deltaRedA * deltaRedBC + deltaGreenA * deltaGreenBC + deltaBlueA * deltaBlueBC) / distanceSquared;
    return Math.max(0, Math.min(1, projectionFactor));
  };
  util3.aV.noopMattingStub = function(ignoredParam) {
  };
  util3.aV.extractContourIndices = function(grid, rowLength, rowCount, targetValue, neighborValue) {
    const matches = [];
    const maxRowIndex = rowLength - 1;
    const maxColIndex = rowCount - 1;
    for (let row = 1; row < maxColIndex; row++)
      for (let col = 1; col < maxRowIndex; col++) {
        const matchIndex = row * rowLength + col;
        if (grid[matchIndex] == targetValue && (grid[matchIndex - rowLength - 1] == neighborValue || grid[matchIndex - rowLength] == neighborValue || grid[matchIndex - rowLength + 1] == neighborValue || (grid[matchIndex - 1] == neighborValue || grid[matchIndex + 1] == neighborValue) || (grid[matchIndex + rowLength - 1] == neighborValue || grid[matchIndex + rowLength] == neighborValue || grid[matchIndex + rowLength + 1] == neighborValue))) matches.push(matchIndex);
      }
    return matches;
  };
  util3.Ou = {};
  util3.Ou.createDehazeMask = function(sourceBuffer, sourceScale, frame, offset, blendFactor) {
    const frameWidth = frame.width;
    const frameHeight = frame.height;
    const byteStride = frameWidth * frameHeight;
    const processor = util3.Ou.upsampleChannel2x;
    const tempBuffer = util3.allocatePixelBuffer(byteStride * 4);
    let sourceIndex;
    tempBuffer.fill(255);
    let leftValue = frame;
    let tempLookup = sourceBuffer;
    let rightValue = sourceScale;
    let sampleIndex = offset;
    util3.copyChannelToRgbaBuffer(sourceBuffer, tempBuffer, 0);
    sourceIndex = util3.downsampleRgbaBufferHalf(tempBuffer, frame);
    sourceIndex = util3.downsampleRgbaBufferHalf(sourceIndex.BY, sourceIndex.V);
    leftValue = sourceIndex.V;
    sampleIndex = offset >>> 2;
    console.log(leftValue, sampleIndex);
    tempLookup = util3.allocatePixelBuffer(leftValue.getArea());
    util3.extractInterleavedChannel(sourceIndex.BY, tempLookup, 0);
    util3.copyChannelToRgbaBuffer(sourceScale, tempBuffer, 0);
    sourceIndex = util3.downsampleRgbaBufferHalf(tempBuffer, frame);
    sourceIndex = util3.downsampleRgbaBufferHalf(sourceIndex.BY, sourceIndex.V);
    rightValue = util3.allocatePixelBuffer(leftValue.getArea());
    util3.extractInterleavedChannel(sourceIndex.BY, rightValue, 0);
    const outputChannels = util3.Ou.computeGuidedFilterLinearCoefficients(tempLookup, rightValue, leftValue, sampleIndex, blendFactor);
    let redChannel = outputChannels[0];
    let blueChannel = outputChannels[1];
    const quadRect = new layoutRect3(0, 0, leftValue.width * 2, leftValue.height * 2);
    redChannel = processor(redChannel, leftValue, quadRect, true);
    redChannel = processor(redChannel, quadRect, frame, true);
    blueChannel = processor(blueChannel, leftValue, quadRect, true);
    blueChannel = processor(blueChannel, quadRect, frame, true);
    const outputBuffer = util3.allocatePixelBuffer(byteStride);
    for (let pixelOffset = 0; pixelOffset < byteStride; pixelOffset++) outputBuffer[pixelOffset] = Math.max(0, Math.min(255, Math.floor(0.5 + (redChannel[pixelOffset] * sourceScale[pixelOffset] + 255 * blueChannel[pixelOffset]))));
    return outputBuffer;
  };
  util3.Ou.copyAndBlurPixelBuffer = function(B, s, k, $) {
    s.set(B);
    util3.jF.applySinglePassBoxBlur(s, k, $);
  };
  util3.Ou.upsampleChannel2x = function(inputGrid, inputWidth, interpolator, interpolatorContext) {
    const outputPixels = interpolator.width;
    const transformFn = interpolator.height;
    const outputWidth = inputWidth.width;
    const outputHeight = inputWidth.height;
    const stride = util3.Ou.sampleBilinearPixel;
    const outputBuffer = new Float32Array(outputPixels * transformFn);
    for (let inputRow = 0; inputRow < outputHeight; inputRow++) {
      let outputBlockStartIndex = (inputRow + inputRow) * outputPixels;
      for (let byteOffset = 0; byteOffset < outputWidth; byteOffset++) {
        if (true) outputBuffer[outputBlockStartIndex] = outputBuffer[outputBlockStartIndex + 1] = outputBuffer[outputBlockStartIndex + outputPixels] = outputBuffer[outputBlockStartIndex + outputPixels + 1] = inputGrid[inputRow * outputWidth + byteOffset];
        else {
          outputBuffer[outputBlockStartIndex] = stride(byteOffset + 0.25, inputRow + 0.25, inputGrid, outputWidth, outputHeight);
          outputBuffer[outputBlockStartIndex + 1] = stride(byteOffset + 0.75, inputRow + 0.25, inputGrid, outputWidth, outputHeight);
          outputBuffer[outputBlockStartIndex + outputPixels] = stride(byteOffset + 0.25, inputRow + 0.75, inputGrid, outputWidth, outputHeight);
          outputBuffer[outputBlockStartIndex + outputPixels + 1] = stride(byteOffset + 0.75, inputRow + 0.75, inputGrid, outputWidth, outputHeight);
        }
        outputBlockStartIndex += 2;
      }
    }
    return outputBuffer;
  };
  util3.Ou.sampleBilinearPixel = function(x, y, pixelBuffer, stride, offset) {
    x -= 0.499999;
    y -= 0.499999;
    const xInt = Math.floor(x);
    const yInt = Math.floor(y);
    const baseIndex = yInt * stride + xInt;
    const xFrac = x - xInt;
    const yFrac = y - yInt;
    const localValueAlt = (1 - yFrac) * (1 - xFrac);
    const localValueAltValue = (1 - yFrac) * xFrac;
    const localValueAltChannel = yFrac * (1 - xFrac);
    const localValueAltFactor = yFrac * xFrac;
    if (pixelBuffer[baseIndex] == null || pixelBuffer[baseIndex + stride + 1] == null) {
      console.log(x, y, stride, offset);
      throw "e";
    }
    return localValueAlt * pixelBuffer[baseIndex + 0] + localValueAltValue * pixelBuffer[baseIndex + 1] + localValueAltChannel * pixelBuffer[baseIndex + stride + 0] + localValueAltFactor * pixelBuffer[baseIndex + stride + 1];
  };
  util3.Ou.computeGuidedFilterLinearCoefficients = function(secondSourceY, secondSourceX, matrixConfig, contextConfig, strideOffset) {
    const rowScale = matrixConfig.width;
    const colScale = matrixConfig.height;
    const leftVector = rowScale * colScale;
    const translationVector = util3.Ou.normalizeByteArrayToUnitFloat32;
    const rightVector = (
      /** @type {Record<string, any>} */
      util3.Ou.L
    );
    const depthValues = util3.Ou.copyAndBlurPixelBuffer;
    const scratchArrayA = util3.Ou.multiplyArraysElementwise;
    var secondSourceX = translationVector(secondSourceX, leftVector);
    var secondSourceY = translationVector(secondSourceY, leftVector);
    const resultX = rightVector(leftVector);
    depthValues(secondSourceX, resultX, matrixConfig, contextConfig);
    const resultY = rightVector(leftVector);
    depthValues(secondSourceY, resultY, matrixConfig, contextConfig);
    const vectorStride = rightVector(leftVector);
    scratchArrayA(secondSourceX, secondSourceX, vectorStride);
    depthValues(vectorStride, vectorStride, matrixConfig, contextConfig);
    const arrayA = rightVector(leftVector);
    scratchArrayA(secondSourceX, secondSourceY, arrayA);
    depthValues(arrayA, arrayA, matrixConfig, contextConfig);
    const sumArray = rightVector(leftVector);
    const diffArray = rightVector(leftVector);
    for (let vectorIndex = 0; vectorIndex < leftVector; vectorIndex++) {
      const jIndex = resultX[vectorIndex];
      const kIndex = resultY[vectorIndex];
      const rowValue = vectorStride[vectorIndex] - jIndex * jIndex;
      const baseValue = arrayA[vectorIndex] - jIndex * kIndex;
      const ratioX = baseValue / (rowValue + strideOffset);
      const ratioY = kIndex - ratioX * jIndex;
      sumArray[vectorIndex] = ratioX;
      diffArray[vectorIndex] = ratioY;
    }
    const outputBufferX = rightVector(leftVector);
    depthValues(sumArray, outputBufferX, matrixConfig, contextConfig);
    const outputBufferY = rightVector(leftVector);
    depthValues(diffArray, outputBufferY, matrixConfig, contextConfig);
    return [outputBufferX, outputBufferY];
  };
  util3.Ou.applyColorGuidedFilter = function(sourceBuffer, sourceStride, layoutParams, sourceDataValue, offsetValue) {
    const upperBound = layoutParams.width;
    const leftStride = layoutParams.height;
    const byteSize = upperBound * leftStride;
    const context = util3.Ou.upsampleChannel2x;
    let timestampMs = Date.now();
    const rowIndex = false;
    let debugConfig = layoutParams;
    let sourceBytes = sourceBuffer;
    let sourceHeight = sourceStride;
    let sourceYPlane = sourceDataValue;
    debugConfig = new layoutRect3(0, 0, upperBound >>> 2, leftStride >>> 2);
    sourceYPlane = sourceDataValue >>> 2;
    sourceBytes = util3.Ou.sampleQuarterScaleChannel(sourceBuffer, upperBound, leftStride);
    sourceHeight = util3.Ou.downsampleRgbaQuadPixels(sourceStride, upperBound, leftStride);
    if (rowIndex) console.log(Date.now() - timestampMs);
    timestampMs = Date.now();
    const planes = util3.Ou.computeGuidedFilterCoefficientPlanes(sourceBytes, sourceHeight, debugConfig, sourceYPlane, offsetValue);
    const yPlane = planes[0];
    const uPlane = planes[1];
    const vPlane = planes[2];
    const alphaPlane = planes[3];
    if (rowIndex) console.log(Date.now() - timestampMs);
    timestampMs = Date.now();
    const outputBuffer = util3.allocatePixelBuffer(byteSize);
    for (let maxU = 0; maxU < leftStride; maxU++)
      for (let maxV = 0; maxV < upperBound; maxV++) {
        const outputIndex = maxU * upperBound + maxV;
        const matrixIndex = (maxU >>> 2) * (upperBound >>> 2) + (maxV >>> 2);
        const baseOffset = outputIndex << 2;
        const pixelValue = yPlane[matrixIndex] * sourceStride[baseOffset] + uPlane[matrixIndex] * sourceStride[baseOffset + 1] + vPlane[matrixIndex] * sourceStride[baseOffset + 2] + alphaPlane[matrixIndex] * 255;
        outputBuffer[outputIndex] = Math.max(0, Math.min(255, ~~(0.5 + pixelValue)));
      }
    if (rowIndex) console.log(Date.now() - timestampMs);
    timestampMs = Date.now();
    return outputBuffer;
  };
  util3.Ou.sampleQuarterScaleChannel = function(sourceBuffer, sourceRowStride, sourceColumnCount) {
    const sourceStrideWords = sourceRowStride >>> 2;
    const wordRows = sourceColumnCount >>> 2;
    const destinationBuffer = util3.allocatePixelBuffer(sourceStrideWords * wordRows);
    for (let sourceColumnIndex = 0; sourceColumnIndex < wordRows; sourceColumnIndex++)
      for (let sourceRowIndex = 0; sourceRowIndex < sourceStrideWords; sourceRowIndex++) destinationBuffer[sourceColumnIndex * sourceStrideWords + sourceRowIndex] = sourceBuffer[sourceColumnIndex * sourceRowStride + sourceRowIndex << 2];
    return destinationBuffer;
  };
  util3.Ou.downsampleRgbaQuadPixels = function(sourceBuffer, sourceRowLength, sourceColumnCount) {
    const destinationWidthQuads = sourceRowLength >>> 2;
    const destinationHeightQuads = sourceColumnCount >>> 2;
    const destinationBuffer = util3.allocatePixelBuffer(destinationWidthQuads * destinationHeightQuads * 4);
    for (let rowIndex = 0; rowIndex < destinationHeightQuads; rowIndex++)
      for (let colIndex = 0; colIndex < destinationWidthQuads; colIndex++) {
        const destinationOffsetBytes = rowIndex * destinationWidthQuads + colIndex << 2;
        const sourceOffsetBytes = rowIndex * sourceRowLength + colIndex << 4;
        destinationBuffer[destinationOffsetBytes] = sourceBuffer[sourceOffsetBytes];
        destinationBuffer[destinationOffsetBytes + 1] = sourceBuffer[sourceOffsetBytes + 1];
        destinationBuffer[destinationOffsetBytes + 2] = sourceBuffer[sourceOffsetBytes + 2];
        destinationBuffer[destinationOffsetBytes + 3] = sourceBuffer[sourceOffsetBytes + 3];
      }
    return destinationBuffer;
  };
  util3.Ou.computeGuidedFilterCoefficientPlanes = function(operandA, inputs, config, context, valueVector) {
    const dimensionProduct = config.width;
    const dimensionFactor = config.height;
    const scaledDimension = dimensionProduct * dimensionFactor;
    const transformFn = util3.Ou.normalizeByteArrayToUnitFloat32;
    const diagLeft = (
      /** @type {Record<string, any>} */
      util3.Ou.L
    );
    const diagTop = util3.Ou.copyAndBlurPixelBuffer;
    const diagOffset = util3.Ou.multiplyArraysElementwise;
    var operandA = transformFn(operandA, scaledDimension);
    const workspace = new util3.createPlanarChannelBuffers(dimensionProduct * dimensionFactor);
    util3.deinterleaveRgbaToPlanarChannels(inputs, workspace);
    var inputs = [transformFn(workspace.o, scaledDimension), transformFn(workspace.f, scaledDimension), transformFn(workspace.c, scaledDimension)];
    const rowA = util3.Ou.computeGuidedFilterCovarianceCoeffs(operandA, inputs, config, context, valueVector);
    const outputRowMix = diagLeft(scaledDimension);
    diagTop(operandA, outputRowMix, config, context);
    const coeffZ = diagLeft(scaledDimension);
    diagOffset(inputs[0], operandA, coeffZ);
    diagTop(coeffZ, coeffZ, config, context);
    const coeffL = diagLeft(scaledDimension);
    diagOffset(inputs[1], operandA, coeffL);
    diagTop(coeffL, coeffL, config, context);
    const coeffH = diagLeft(scaledDimension);
    diagOffset(inputs[2], operandA, coeffH);
    diagTop(coeffH, coeffH, config, context);
    const rowC = diagLeft(scaledDimension);
    const rowI = diagLeft(scaledDimension);
    const rowR = diagLeft(scaledDimension);
    const rowN = diagLeft(scaledDimension);
    for (let elementIndex = 0; elementIndex < scaledDimension; elementIndex++) {
      const rowScaleA = outputRowMix[elementIndex];
      const rowScaleU = rowA.aKu[elementIndex];
      const rowScaleG = rowA.aLo[elementIndex];
      const rowScaleS = rowA.amy[elementIndex];
      const zTerm = coeffZ[elementIndex] - rowScaleU * rowScaleA;
      const lTerm = coeffL[elementIndex] - rowScaleG * rowScaleA;
      const fTerm = coeffH[elementIndex] - rowScaleS * rowScaleA;
      rowC[elementIndex] = rowA.a7Z[elementIndex] * zTerm + rowA.acz[elementIndex] * lTerm + rowA.aM2[elementIndex] * fTerm;
      rowI[elementIndex] = rowA.acz[elementIndex] * zTerm + rowA.aMu[elementIndex] * lTerm + rowA.aH8[elementIndex] * fTerm;
      rowR[elementIndex] = rowA.aM2[elementIndex] * zTerm + rowA.aH8[elementIndex] * lTerm + rowA.aOQ[elementIndex] * fTerm;
      rowN[elementIndex] = rowScaleA - rowC[elementIndex] * rowScaleU - rowI[elementIndex] * rowScaleG - rowR[elementIndex] * rowScaleS;
    }
    diagTop(rowC, rowC, config, context);
    diagTop(rowI, rowI, config, context);
    diagTop(rowR, rowR, config, context);
    diagTop(rowN, rowN, config, context);
    return [rowC, rowI, rowR, rowN];
  };
  util3.Ou.computeGuidedFilterCovarianceCoeffs = function(unusedValue, localState, inputState, coeffSource, paddingValue) {
    const scaleA = inputState.width;
    const scaleB = inputState.height;
    const localStateAlt = scaleA * scaleB;
    const localStateNext = (
      /** @type {Record<string, any>} */
      util3.Ou.L
    );
    const temporaryState = util3.Ou.copyAndBlurPixelBuffer;
    const resultState = util3.Ou.multiplyArraysElementwise;
    const output = {};
    output.aKu = localStateNext(localStateAlt);
    temporaryState(localState[0], output.aKu, inputState, coeffSource);
    output.aLo = localStateNext(localStateAlt);
    temporaryState(localState[1], output.aLo, inputState, coeffSource);
    output.amy = localStateNext(localStateAlt);
    temporaryState(localState[2], output.amy, inputState, coeffSource);
    const sourceState = localStateNext(localStateAlt);
    resultState(localState[0], localState[0], sourceState);
    temporaryState(sourceState, sourceState, inputState, coeffSource);
    const targetState = localStateNext(localStateAlt);
    resultState(localState[0], localState[1], targetState);
    temporaryState(targetState, targetState, inputState, coeffSource);
    const entryValue = localStateNext(localStateAlt);
    resultState(localState[0], localState[2], entryValue);
    temporaryState(entryValue, entryValue, inputState, coeffSource);
    const indexValue = localStateNext(localStateAlt);
    resultState(localState[1], localState[1], indexValue);
    temporaryState(indexValue, indexValue, inputState, coeffSource);
    const offsetValue = localStateNext(localStateAlt);
    resultState(localState[1], localState[2], offsetValue);
    temporaryState(offsetValue, offsetValue, inputState, coeffSource);
    const bufferState = localStateNext(localStateAlt);
    resultState(localState[2], localState[2], bufferState);
    temporaryState(bufferState, bufferState, inputState, coeffSource);
    output.a7Z = sourceState;
    output.acz = targetState;
    output.aM2 = entryValue;
    output.aMu = indexValue;
    output.aH8 = offsetValue;
    output.aOQ = bufferState;
    for (let currentState = 0; currentState < localStateAlt; currentState++) {
      const termJ = output.aKu[currentState];
      const termI = output.aLo[currentState];
      const termR = output.amy[currentState];
      const termN = sourceState[currentState] - termJ * termJ + paddingValue;
      const termC = targetState[currentState] - termJ * termI;
      const termU = entryValue[currentState] - termJ * termR;
      const termG = indexValue[currentState] - termI * termI + paddingValue;
      const termS = offsetValue[currentState] - termI * termR;
      const termZ = bufferState[currentState] - termR * termR + paddingValue;
      const termL = termG * termZ - termS * termS;
      const termF = termS * termU - termC * termZ;
      const termP = termC * termS - termG * termU;
      const termY = termN * termZ - termU * termU;
      const termNeg = termU * termC - termN * termS;
      const termQ = termN * termG - termC * termC;
      const termCumulative = termL * termN + termF * termC + termP * termU;
      const invDenominator = 1 / termCumulative;
      output.a7Z[currentState] = termL * invDenominator;
      output.acz[currentState] = termF * invDenominator;
      output.aM2[currentState] = termP * invDenominator;
      output.aMu[currentState] = termY * invDenominator;
      output.aH8[currentState] = termNeg * invDenominator;
      output.aOQ[currentState] = termQ * invDenominator;
    }
    return output;
  };
  /** @type {Record<string, any>} */
  util3.Ou.L = function(length) {
    return new Float32Array(length);
  };
  util3.Ou.normalizeByteArrayToUnitFloat32 = function(byteArray, elementCount) {
    const normalizedArray = new Float32Array(elementCount);
    for (let index = 0; index < elementCount; index++) normalizedArray[index] = byteArray[index] * (1 / 255);
    return normalizedArray;
  };
  util3.Ou.multiplyArraysElementwise = function(leftFactors, rightFactors, products) {
    for (let index = 0; index < leftFactors.length; index++) products[index] = leftFactors[index] * rightFactors[index];
  };
  util3.hq = {};
  util3.hq.normalizedColorDistance = function(sourceArray, sourceIndex, targetArray, targetIndex) {
    const deltaX = sourceArray[sourceIndex] - targetArray[targetIndex];
    const deltaY = sourceArray[sourceIndex + 1] - targetArray[targetIndex + 1];
    const deltaZ = sourceArray[sourceIndex + 2] - targetArray[targetIndex + 2];
    return Math.sqrt(deltaX * deltaX + deltaY * deltaY + deltaZ * deltaZ) * (1 / 441.7);
  };
  util3.hq.getSelection = function(width, height, depth) {
    const pixelData = height * depth;
    const topRowAccumulation = util3.allocatePixelBuffer(pixelData);
    const shouldLogTiming = false;
    var radius = Math.round(depth * 0.7);
    const borderThickness = 1;
    const sumHistogram = new Uint32Array(12);
    const resultBuffer = util3.allocatePixelBuffer(12);
    for (var depthIndex = 0; depthIndex < radius; depthIndex++)
      for (var row = 0; row < height; row++) {
        if (row < borderThickness || depthIndex < borderThickness || row > height - borderThickness - 1 || depthIndex > depth - borderThickness - 1) {
          var distanceField = depthIndex * height + row;
          var weightXorY = distanceField << 2;
          let offsetIndex = 0;
          if (depthIndex < borderThickness) offsetIndex = 4;
          else if (row > height - borderThickness - 1) offsetIndex = 8;
          sumHistogram[offsetIndex] += width[weightXorY];
          sumHistogram[offsetIndex + 1] += width[weightXorY + 1];
          sumHistogram[offsetIndex + 2] += width[weightXorY + 2];
          sumHistogram[offsetIndex + 3]++;
          topRowAccumulation[distanceField] = 255;
        }
      }
    for (var distanceField = 0; distanceField < 12; distanceField += 4)
      for (let shiftIndex = 0; shiftIndex < 3; shiftIndex++) resultBuffer[distanceField + shiftIndex] = sumHistogram[distanceField + shiftIndex] / sumHistogram[distanceField + 3];
    const midMask = new Float32Array(pixelData);
    for (var distanceField = 0; distanceField < pixelData; distanceField++) {
      var weightXorY = distanceField * 4;
      const tmpValue = util3.hq.normalizedColorDistance(width, weightXorY, resultBuffer, 0);
      const intermediateValueA = util3.hq.normalizedColorDistance(width, weightXorY, resultBuffer, 4);
      const intermediateValueB = util3.hq.normalizedColorDistance(width, weightXorY, resultBuffer, 8);
      const maxComponent = Math.max(tmpValue, Math.max(intermediateValueA, intermediateValueB));
      midMask[distanceField] = tmpValue + intermediateValueA + intermediateValueB - maxComponent;
    }
    util3.hq.normalizeByMax(midMask);
    let elapsedMs = Date.now();
    const sourceRadiusOffset = new Float32Array(pixelData);
    const lookupTableA = [];
    const computedWeight = util3.allocatePixelBuffer(pixelData);
    for (var distanceField = 0; distanceField < 3; distanceField++) {
      util3.extractInterleavedChannel(width, computedWeight, distanceField);
      const lookupValue = new Uint16Array(pixelData);
      lookupTableA.push(lookupValue);
      util3.hq.computeMinimumBarrierDistance(computedWeight, topRowAccumulation, height, depth, lookupValue);
    }
    if (shouldLogTiming) console.log("MBD", Date.now() - elapsedMs);
    elapsedMs = Date.now();
    for (var distanceField = 0; distanceField < pixelData; distanceField++) sourceRadiusOffset[distanceField] = lookupTableA[0][distanceField] + lookupTableA[1][distanceField] + lookupTableA[2][distanceField];
    util3.hq.normalizeByMax(sourceRadiusOffset);
    for (var distanceField = 0; distanceField < pixelData; distanceField++) sourceRadiusOffset[distanceField] += 0.4 * midMask[distanceField];
    const borderValue = height >>> 1;
    var radius = depth >>> 1;
    const halfHeight = 1 / Math.sqrt(borderValue * borderValue + radius * radius);
    for (var depthIndex = 0; depthIndex < depth; depthIndex++)
      for (var row = 0; row < height; row++) {
        const halfWidth = row - borderValue;
        const insetFactor = depthIndex - radius;
        const centeredScale = 1 - Math.sqrt(halfWidth * halfWidth + insetFactor * insetFactor) * halfHeight;
        sourceRadiusOffset[depthIndex * height + row] *= centeredScale;
      }
    if (shouldLogTiming) console.log("Centeredness", Date.now() - elapsedMs);
    elapsedMs = Date.now();
    for (var distanceField = 0; distanceField < pixelData; distanceField++) topRowAccumulation[distanceField] = sourceRadiusOffset[distanceField] * 255;
    const edgeStrength = Math.round(height / 120);
    const outputIndex = Math.round(edgeStrength * 0.8);
    if (shouldLogTiming) console.log(edgeStrength, outputIndex);
    util3.yF.slidingMaxOrMatchDescriptors(topRowAccumulation, topRowAccumulation, height, depth, edgeStrength + edgeStrength + 1, false);
    if (shouldLogTiming) console.log("erosion", Date.now() - elapsedMs);
    elapsedMs = Date.now();
    for (var distanceField = 0; distanceField < pixelData; distanceField++) sourceRadiusOffset[distanceField] = topRowAccumulation[distanceField];
    util3.hq.normalizeByMax(sourceRadiusOffset);
    const phaseTable = util3.allocatePixelBuffer(256);
    for (var distanceField = 0; distanceField < 256; distanceField++) phaseTable[distanceField] = 256 / (1 + Math.exp(-20 * (distanceField / 255 - 0.5)));
    for (var distanceField = 0; distanceField < pixelData; distanceField++) {
      const cellIndex = ~~(sourceRadiusOffset[distanceField] * 255 + 0.5);
      topRowAccumulation[distanceField] = phaseTable[cellIndex];
    }
    if (shouldLogTiming) console.log("Simoid", Date.now() - elapsedMs);
    elapsedMs = Date.now();
    return topRowAccumulation;
  };
  util3.hq.normalizeByMax = function(components) {
    const componentCount = components.length;
    let maximumComponent = 0;
    for (var componentIndex = 0; componentIndex < componentCount; componentIndex++) maximumComponent = Math.max(maximumComponent, components[componentIndex]);
    const normalizationFactor = 1 / maximumComponent;
    for (var componentIndex = 0; componentIndex < componentCount; componentIndex++) components[componentIndex] = components[componentIndex] * normalizationFactor;
  };
  util3.hq.computeMinimumBarrierDistance = function(sourceBuffer, startIndex, width, height, destinationBuffer) {
    const totalIterations = width * height;
    const rightSlice = sourceBuffer.slice(0);
    const leftSlice = sourceBuffer.slice(0);
    for (let index = 0; index < totalIterations; index++) destinationBuffer[index] = startIndex[index] == 255 ? 0 : 65535;
    util3.hq.forwardRasterPass(sourceBuffer, leftSlice, rightSlice, destinationBuffer, width, height);
    util3.hq.scanBackward(sourceBuffer, leftSlice, rightSlice, destinationBuffer, width, height);
    util3.hq.forwardRasterPass(sourceBuffer, leftSlice, rightSlice, destinationBuffer, width, height);
    util3.hq.scanBackward(sourceBuffer, leftSlice, rightSlice, destinationBuffer, width, height);
    return destinationBuffer;
  };
  util3.hq.forwardRasterPass = function(rowCount, startOffset, columnCount, stride, rowStride, rowGroupCount) {
    for (var rowIndex = 1; rowIndex < rowStride; rowIndex++) util3.hq.relaxBarrierDistance(rowIndex, -1, rowCount, startOffset, columnCount, stride);
    for (let groupIndex = 1; groupIndex < rowGroupCount; groupIndex++) {
      util3.hq.relaxBarrierDistance(groupIndex * rowStride, -rowStride, rowCount, startOffset, columnCount, stride);
      for (var rowIndex = 1; rowIndex < rowStride; rowIndex++) {
        const cellIndex = groupIndex * rowStride + rowIndex;
        util3.hq.relaxBarrierDistance(cellIndex, -1, rowCount, startOffset, columnCount, stride);
        util3.hq.relaxBarrierDistance(cellIndex, -rowStride, rowCount, startOffset, columnCount, stride);
      }
    }
  };
  util3.hq.scanBackward = function(x, y, width, height, segmentSize, rowCount) {
    for (var offsetInRow = segmentSize - 2; offsetInRow >= 0; offsetInRow--) util3.hq.relaxBarrierDistance(segmentSize * rowCount - segmentSize + offsetInRow, 1, x, y, width, height);
    for (let rowIndex = rowCount - 2; rowIndex >= 0; rowIndex--) {
      util3.hq.relaxBarrierDistance(rowIndex * segmentSize + segmentSize - 1, segmentSize, x, y, width, height);
      for (var offsetInRow = segmentSize - 2; offsetInRow >= 0; offsetInRow--) {
        const columnIndex = rowIndex * segmentSize + offsetInRow;
        util3.hq.relaxBarrierDistance(columnIndex, 1, x, y, width, height);
        util3.hq.relaxBarrierDistance(columnIndex, segmentSize, x, y, width, height);
      }
    }
  };
  util3.hq.relaxBarrierDistance = function(startIndex, offset, leftBoundary, endArray, rightBoundaryArray, distanceArray) {
    const endIndex = startIndex + offset;
    const leftValue = leftBoundary[startIndex];
    let currentValue = endArray[endIndex];
    let rightValue = rightBoundaryArray[endIndex];
    if (currentValue < leftValue) currentValue = leftValue;
    else if (leftValue < rightValue) rightValue = leftValue;
    const rangeSize = currentValue - rightValue;
    if (distanceArray[endIndex] != 65535 && rangeSize < distanceArray[startIndex]) {
      distanceArray[startIndex] = rangeSize;
      endArray[startIndex] = currentValue;
      rightBoundaryArray[startIndex] = rightValue;
    }
  };
  util3.I2 = {};
  util3.I2.filter = function(height, source, targetArray, parameters) {
    const strideElements = source.width;
    const rowStrideElements = source.height;
    const totalChannels = strideElements * rowStrideElements;
    const startByteOffset = parameters[0];
    const byteRange = parameters[1];
    const scale = parameters[2];
    const matrixIndex = parameters[3];
    const isEnabled = parameters[4];
    const filterKernel = parameters[5];
    const bufferView = parameters[6];
    const combinedChannelValue = Date.now();
    const inputFloatBuffer = new Float32Array(strideElements * rowStrideElements * 4);
    util3.I2.fillStructureTensorFromSobel(height, strideElements, rowStrideElements, inputFloatBuffer);
    const sampleCount = Math.ceil(startByteOffset * Math.sqrt(-2 * Math.log(0.1)));
    const arrayBuffer = new ArrayBuffer(totalChannels * 4);
    var floatXBuffer = new Float32Array(arrayBuffer);
    var floatYBuffer = new Float32Array(totalChannels);
    var floatZBuffer = new Float32Array(totalChannels);
    for (var byteBuffer = 0; byteBuffer < totalChannels; byteBuffer++) {
      var lowerBound = byteBuffer * 4;
      floatXBuffer[byteBuffer] = inputFloatBuffer[lowerBound];
      floatYBuffer[byteBuffer] = inputFloatBuffer[lowerBound + 1];
      floatZBuffer[byteBuffer] = inputFloatBuffer[lowerBound + 2];
    }
    util3.jF.applyMultiPassBoxBlur(floatXBuffer, source, sampleCount * 1 / 2.4, 2);
    util3.jF.applyMultiPassBoxBlur(floatYBuffer, source, sampleCount * 1 / 2.4, 2);
    util3.jF.applyMultiPassBoxBlur(floatZBuffer, source, sampleCount * 1 / 2.4, 2);
    for (var byteBuffer = 0; byteBuffer < totalChannels; byteBuffer++) {
      var lowerBound = byteBuffer * 4;
      inputFloatBuffer[lowerBound] = floatXBuffer[byteBuffer];
      inputFloatBuffer[lowerBound + 1] = floatYBuffer[byteBuffer];
      inputFloatBuffer[lowerBound + 2] = floatZBuffer[byteBuffer];
    }
    const outputChannelOffset = new Uint8Array(arrayBuffer);
    for (var byteBuffer = 0; byteBuffer < totalChannels; byteBuffer++) {
      var lowerBound = byteBuffer * 4;
      const pixelIndex = byteBuffer * 4;
      var floatXBuffer = inputFloatBuffer[lowerBound];
      var floatYBuffer = inputFloatBuffer[lowerBound + 1];
      var floatZBuffer = inputFloatBuffer[lowerBound + 2];
      const channelStep = Math.sqrt((floatXBuffer - floatZBuffer) * (floatXBuffer - floatZBuffer) + 4 * floatYBuffer * floatYBuffer);
      const channelSum = (floatXBuffer + floatZBuffer + channelStep) * 0.5;
      const normalizedX = (floatXBuffer + floatZBuffer - channelStep) * 0.5;
      let scaledX = normalizedX - floatZBuffer;
      let scaledY = floatYBuffer;
      const sumSquares = scaledX * scaledX + scaledY * scaledY;
      if (sumSquares != 0) {
        const magnitude = Math.sqrt(sumSquares);
        const inverseMagnitude = 1 / magnitude;
        scaledX *= inverseMagnitude;
        scaledY *= inverseMagnitude;
      }
      outputChannelOffset[pixelIndex] = 128 + 127 * scaledX;
      outputChannelOffset[pixelIndex + 1] = 128 + 127 * scaledY;
    }
    const kernelScale = 1.3 * byteRange + 2;
    const channelScale = matrixIndex * (2 / 10);
    const quantizedOutput = height.slice();
    if (webglState3.CP) {
      const inverseInputSize = new Float32Array([1 / strideElements, 1 / rowStrideElements]);
      const tempFilterKernel = webglState3.getCachedTexture(0, strideElements, rowStrideElements);
      tempFilterKernel.set(quantizedOutput);
      const secondaryKernel = webglState3.getCachedTexture(1, strideElements, rowStrideElements);
      secondaryKernel.set(outputChannelOffset);
      webglState3.bindRenderTarget(tempFilterKernel, source);
      if (isEnabled) {
        tempFilterKernel.copyFramebufferToBackdrop(source);
        webglState3.filter.runFilterPass({
          J: webglState3.filter.ans,
          L$: inverseInputSize,
          an_: 1 / scale,
          ach: channelScale
        }, tempFilterKernel.backdropCopyTexture);
      }
      tempFilterKernel.copyFramebufferToBackdrop(source);
      webglState3.filter.runFilterPass({
        J: webglState3.filter.webglFilterModeCode,
        Ok: secondaryKernel.glTextureHandle,
        L$: inverseInputSize,
        l$: kernelScale,
        a6Z: 2
      }, tempFilterKernel.backdropCopyTexture);
      if (isEnabled) {
        tempFilterKernel.copyFramebufferToBackdrop(source);
        webglState3.filter.runFilterPass({
          J: webglState3.filter.a4z,
          L$: inverseInputSize,
          aD9: new Float32Array(bufferView),
          asi: filterKernel
        }, tempFilterKernel.backdropCopyTexture);
      }
      tempFilterKernel.get(targetArray);
    } else {
      if (isEnabled) util3.I2.fillAlphaChannelWithNoise(1 / scale, channelScale, quantizedOutput, strideElements, rowStrideElements);
      util3.I2.applyGaussianKernelPass(quantizedOutput, targetArray, outputChannelOffset, strideElements, rowStrideElements, kernelScale);
      if (isEnabled) util3.I2.applyHeightMapLighting(strideElements, rowStrideElements, targetArray, bufferView, filterKernel);
    }
    const endByteStride = totalChannels * 4;
    for (var byteBuffer = 3; byteBuffer < endByteStride; byteBuffer += 4) targetArray[byteBuffer] = height[byteBuffer];
  };
  util3.I2.applyGaussianKernelPass = function(entries, items, map, bias, inputFrames, gain) {
    const ceilValue = Math.ceil(2 * gain);
    const negHalfInvGainSquared = -1 / (2 * gain * gain);
    const expLookup = [];
    const stepSign = 1;
    for (var item = 0; item < ceilValue + 20; item++) expLookup[item] = Math.exp(item * item * negHalfInvGainSquared);
    const inputHeight = [0, 0, 0, 0];
    for (let stepFactor = 0; stepFactor < inputFrames; stepFactor++) {
      for (let itemIndex = 0; itemIndex < bias; itemIndex++) {
        const addr = stepFactor * bias + itemIndex;
        const byteOffset = addr * 4;
        let count = 1;
        let record = entries[byteOffset];
        let pixel = entries[byteOffset + 1];
        let blendIndex = entries[byteOffset + 2];
        let entry = entries[byteOffset + 3];
        const weightRow = (map[byteOffset] - 128) * (1 / 127);
        const base = (map[byteOffset + 1] - 128) * (1 / 127);
        let rate = weightRow;
        let scale = base;
        const lowZThreshold = itemIndex == 0 ? 0.51 : 0.49;
        const yOffsetBias = stepFactor == 0 ? 0.51 : 0.49;
        for (var item = 0; item < 2; item++) {
          let zAccum = itemIndex + lowZThreshold;
          let yAccum = stepFactor + yOffsetBias;
          let index = 0;
          while (index < ceilValue) {
            if (zAccum < 0.5 || bias - 0.5 < zAccum || yAccum < 0.5 || inputFrames - 0.5 < yAccum) break;
            const zFloored = ~~zAccum;
            const alpha = ~~yAccum;
            const byte = alpha * bias + zFloored;
            const yOffsetScale = byte * 4;
            let word = (map[yOffsetScale] - 128) * (1 / 127);
            let xAccum = (map[yOffsetScale + 1] - 128) * (1 / 127);
            if (word * rate + xAccum * scale < 0) {
              word = -word;
              xAccum = -xAccum;
            }
            rate = word;
            scale = xAccum;
            zAccum += stepSign * word;
            yAccum += stepSign * xAccum;
            if (zAccum < 0.5 || bias - 0.5 < zAccum || yAccum < 0.5 || inputFrames - 0.5 < yAccum) break;
            const blendZInt = ~~zAccum;
            const blend = ~~yAccum;
            const blendZIndex = blend * bias + blendZInt << 2;
            index += stepSign;
            const cell = expLookup[~~index];
            util3.w.sampleBilinearRgbaPixel(zAccum, yAccum, entries, bias, inputFrames, inputHeight);
            record += inputHeight[0] * cell;
            pixel += inputHeight[1] * cell;
            blendIndex += inputHeight[2] * cell;
            entry += inputHeight[3] * cell;
            count += cell;
          }
          rate = -weightRow;
          scale = -base;
        }
        const ratio = 1 / count;
        items[byteOffset] = ~~(0.5 + record * ratio);
        items[byteOffset + 1] = ~~(0.5 + pixel * ratio);
        items[byteOffset + 2] = ~~(0.5 + blendIndex * ratio);
        items[byteOffset + 3] = ~~(0.5 + entry * ratio);
      }
    }
  };
  util3.I2.applyHeightMapLighting = function(gain, rowCount, entries, secondaryDimension, bias) {
    for (let item = 0; item < rowCount; item++)
      for (let itemIndex = 0; itemIndex < gain; itemIndex++) {
        const byteOffset = item * gain + itemIndex << 2;
        const addr = 1 + util3.I2.computeBumpLighting(itemIndex, item, entries, gain, rowCount, secondaryDimension) * bias;
        entries[byteOffset] = Math.max(0, Math.min(255, entries[byteOffset] * addr));
        entries[byteOffset + 1] = Math.max(0, Math.min(255, entries[byteOffset + 1] * addr));
        entries[byteOffset + 2] = Math.max(0, Math.min(255, entries[byteOffset + 2] * addr));
      }
  };
  util3.I2.computeBumpLighting = function(localValueAlt, bias, entries, gain, maxIndex, alpha) {
    const record = entries[(bias * gain + Math.max(0, localValueAlt - 1)) * 4 + 3];
    const deltaOffset = entries[(bias * gain + Math.min(gain - 1, localValueAlt + 1)) * 4 + 3];
    const item = entries[(Math.max(0, bias - 1) * gain + localValueAlt) * 4 + 3];
    const neighborValue = entries[(Math.min(maxIndex - 1, bias + 1) * gain + localValueAlt) * 4 + 3];
    const blendWeightBase = 0.7;
    const heightCoefficient = (deltaOffset - record) * (1 / 255);
    const rate = 0.7;
    const ratio = (neighborValue - item) * (1 / 255);
    const blend = -heightCoefficient * rate;
    const scale = -blendWeightBase * ratio;
    const baseWeight = blendWeightBase * rate;
    const addr = Math.sqrt(blend * blend + scale * scale + baseWeight * baseWeight);
    const invMagnitude = 1 / addr;
    const blendComponent = blend * invMagnitude;
    const scaleComponent = scale * invMagnitude;
    const heightComponent = baseWeight * invMagnitude;
    const pixel = alpha[0] * blendComponent + alpha[1] * scaleComponent + alpha[2] * heightComponent;
    return pixel;
  };
  util3.I2.fillAlphaChannelWithNoise = function(aam, aHfSecondParameter, entries, bias, aamValue) {
    function value(candidateValue, lowerBound, upperBound) {
      return Math.max(lowerBound, Math.min(upperBound, candidateValue));
    }
    for (let item = 0; item < aamValue; item++)
      for (let columnIndex = 0; columnIndex < bias; columnIndex++) {
        const gain = util3.I2.sampleBilinearHashNoise(columnIndex + 0.5, item + 0.5, aam, aHfSecondParameter);
        entries[(item * bias + columnIndex) * 4 + 3] = Math.max(0, Math.min(255, gain * 255));
      }
  };
  util3.I2.sampleBilinearHashNoise = function(startIndex, endIndex, bias, gain) {
    function alpha(startValue, endValue, blendFactor) {
      return (1 - blendFactor) * startValue + blendFactor * endValue;
    }
    const addr = (startIndex + 613) * bias;
    const base = (endIndex + 117) * bias;
    const addrInt = ~~addr;
    const baseInt = ~~base;
    const addrFrac = addr - addrInt;
    const baseFrac = base - baseInt;
    const angleStep = Math.sin(11);
    const cosValue = Math.cos(addrInt) * angleStep;
    const cosineOffsetPlusOne = Math.cos(addrInt + 1) * angleStep;
    const cosineBase = Math.cos(baseInt) * angleStep;
    const cosValueValueValue = Math.cos(baseInt + 1) * angleStep;
    const hashCosA = util3.I2.hash(cosValue, cosineBase);
    const hashCosB = util3.I2.hash(cosineOffsetPlusOne, cosineBase);
    const hashCosC = util3.I2.hash(cosValue, cosValueValueValue);
    const hashCosD = util3.I2.hash(cosineOffsetPlusOne, cosValueValueValue);
    const alphaValue = alpha(hashCosA, hashCosB, addrFrac);
    const baseBlend = alpha(hashCosC, hashCosD, addrFrac);
    let blend = alpha(alphaValue, baseBlend, baseFrac);
    blend = blend < 0.5 ? 0 : 1;
    const cosineBlended = blend + gain * util3.I2.hash(Math.cos(addr) * angleStep, Math.cos(base) * angleStep);
    return cosineBlended * (1 / 3);
  };
  util3.I2.hash = function(bias, gain) {
    const phase = Math.sin(bias * 11.697096 + gain * 73.32456) * 12157.47691;
    return phase - Math.floor(phase);
  };
  util3.I2.fillStructureTensorFromSobel = function(frameWidth, alpha, blend, items) {
    const item = [-1, 0, 1, -2, 0, 2, -1, 0, 1];
    const pixel = [-1, -2, -1, 0, 0, 0, 1, 2, 1];
    const innerLimit = alpha - 1;
    const outerLimit = blend - 1;
    const stride = alpha * 4;
    for (let rowIndex = 1; rowIndex < outerLimit; rowIndex++)
      for (let colIndex = 1; colIndex < innerLimit; colIndex++) {
        const addr = rowIndex * alpha + colIndex;
        const heightOffset = addr * 4;
        const bias = util3.I2.convolveRgba3x3Kernel(frameWidth, heightOffset, stride, item);
        const gain = util3.I2.convolveRgba3x3Kernel(frameWidth, heightOffset, stride, pixel);
        const rate = util3.I2.convolveRgba3x3Kernel(frameWidth, heightOffset + 1, stride, item);
        const scale = util3.I2.convolveRgba3x3Kernel(frameWidth, heightOffset + 1, stride, pixel);
        const thirdBandValue = util3.I2.convolveRgba3x3Kernel(frameWidth, heightOffset + 2, stride, item);
        const thirdBandPixelValue = util3.I2.convolveRgba3x3Kernel(frameWidth, heightOffset + 2, stride, pixel);
        items[heightOffset] = bias * bias + rate * rate + thirdBandValue * thirdBandValue;
        items[heightOffset + 1] = bias * gain + rate * scale + thirdBandValue * thirdBandPixelValue;
        items[heightOffset + 2] = gain * gain + scale * scale + thirdBandPixelValue * thirdBandPixelValue;
      }
    util3.I2.replicateTensorBorder(items, alpha, blend);
  };
  util3.I2.convolveRgba3x3Kernel = function(entries, centerIndex, rowStride, bias) {
    return entries[centerIndex - rowStride - 4] * bias[0] + entries[centerIndex - rowStride] * bias[1] + entries[centerIndex - rowStride + 4] * bias[2] + entries[centerIndex - 4] * bias[3] + entries[centerIndex] * bias[4] + entries[centerIndex + 4] * bias[5] + entries[centerIndex + rowStride - 4] * bias[6] + entries[centerIndex + rowStride] * bias[7] + entries[centerIndex + rowStride + 4] * bias[8];
  };
  util3.I2.replicateTensorBorder = function(pixelBuffer, alpha, blend) {
    function copyPixelBlock(pixelBuffer2, sourcePixelIndex, destinationPixelIndex) {
      const sourceOffset = sourcePixelIndex * 4;
      const destinationOffset = destinationPixelIndex * 4;
      pixelBuffer2[destinationOffset] = pixelBuffer2[sourceOffset];
      pixelBuffer2[destinationOffset + 1] = pixelBuffer2[sourceOffset + 1];
      pixelBuffer2[destinationOffset + 2] = pixelBuffer2[sourceOffset + 2];
    }
    const lastColumnIndex = alpha - 1;
    const lastRowIndex = blend - 1;
    copyPixelBlock(pixelBuffer, alpha + 1, 0);
    copyPixelBlock(pixelBuffer, 2 * alpha - 2, alpha - 1);
    for (var count = 1; count < lastColumnIndex; count++) copyPixelBlock(pixelBuffer, alpha + count, count);
    for (var rowIndex = 1; rowIndex < lastRowIndex; rowIndex++) {
      copyPixelBlock(pixelBuffer, rowIndex * alpha + 1, rowIndex * alpha);
      copyPixelBlock(pixelBuffer, rowIndex * alpha + alpha - 2, rowIndex * alpha + alpha - 1);
    }
    for (var count = 1; count < lastColumnIndex; count++) copyPixelBlock(pixelBuffer, (blend - 2) * alpha + count, (blend - 1) * alpha + count);
    copyPixelBlock(pixelBuffer, (rowIndex - 2) * alpha + 1, (rowIndex - 1) * alpha);
    copyPixelBlock(pixelBuffer, (rowIndex - 1) * alpha - 2, rowIndex * alpha - 1);
  };
  util3.CG = (function() {
    function alpha(matrixSize, focusOffset, verticalOffset, horizontalOffset) {
      const maskBuffer = new Float32Array(matrixSize * matrixSize);
      const halfSize = matrixSize / 2;
      for (let row = 0; row < matrixSize; row++)
        for (let col = 0; col < matrixSize; col++) {
          const distanceX = col + verticalOffset - halfSize;
          const distanceY = row + horizontalOffset - halfSize;
          maskBuffer[row * matrixSize + col] = Math.max(0, Math.min(1, focusOffset + 0.5 - Math.sqrt(distanceX * distanceX + distanceY * distanceY)));
        }
      return maskBuffer;
    }
    var itemsValue = [];
    var entries = null;
    function lookupTable(alphaScale, angleIndex, offsetX, offsetY) {
      const baseOffset = Math.floor(angleIndex * 10);
      let rowCacheIndex = itemsValue[baseOffset];
      const alphaIntensity = alphaScale * 8;
      const halfIntensity = alphaIntensity >>> 1;
      if (rowCacheIndex == null) {
        rowCacheIndex = itemsValue[baseOffset] = [];
        const heightComponent = new layoutRect3(0, 0, alphaIntensity, alphaIntensity);
        const sampleValue = alphaScale / 2 / (1 + 0.2 * angleIndex);
        const kernelOffset = Math.floor(alphaScale * baseOffset * 0.1);
        for (let lowerScan = 0; lowerScan < 2; lowerScan++)
          for (let upperScan = 0; upperScan < 2; upperScan++) {
            const alphaFunctionResult = alpha(alphaIntensity, sampleValue, 0.25 + upperScan * 0.5, 0.25 + lowerScan * 0.5);
            let bufferOffset = 0;
            util3.jF.applyMultiPassBoxBlur(alphaFunctionResult, heightComponent, kernelOffset);
            while (alphaFunctionResult[alphaIntensity * halfIntensity + bufferOffset] < 5e-3) bufferOffset++;
            if (bufferOffset != 0) bufferOffset--;
            const halfRange = 2 * (halfIntensity - bufferOffset);
            var matrixValues = new layoutRect3(bufferOffset, bufferOffset, halfRange, halfRange);
            const gridRowValues = new Float32Array(halfRange * halfRange);
            for (let xShift = 0; xShift < halfRange; xShift++)
              for (let yShift = 0; yShift < halfRange; yShift++) gridRowValues[xShift * halfRange + yShift] = alphaFunctionResult[(bufferOffset + xShift) * alphaIntensity + bufferOffset + yShift];
            rowCacheIndex.push([gridRowValues, matrixValues]);
          }
      }
      const paramT = Math.floor(offsetX);
      const paramU = Math.floor(offsetY);
      const useLowerHalf = offsetX - paramT;
      const useLeftHalf = offsetY - paramU;
      const fractionX = useLowerHalf < 0.5 ? 1 : 0;
      const fractionY = useLeftHalf < 0.5 ? 1 : 0;
      rowCacheIndex = rowCacheIndex[fractionY * 2 + fractionX];
      var matrixValues = rowCacheIndex[1].clone();
      matrixValues.x += paramT - halfIntensity;
      matrixValues.y += paramU - halfIntensity;
      return [rowCacheIndex[0], matrixValues];
    }
    function alphaPremultiplyBytes(sourceArray, outputBytes, alphaChannelValue) {
      if (entries == null) {
        entries = new Uint8Array(4e4);
        for (var entryIndex = 0; entryIndex < 4e4; entryIndex++) entries[entryIndex] = Math.min(255, ~~(0.5 + 255 * util3.srgbToLinear(entryIndex * (1 / 255))));
      }
      const arrayLength = sourceArray.length;
      for (var entryIndex = 0; entryIndex < arrayLength; entryIndex++) {
        const inputByte = sourceArray[entryIndex];
        const mappedIntensity = ~~(255 * inputByte);
        outputBytes[entryIndex] = entries[mappedIntensity] << 24 | alphaChannelValue;
      }
    }
    function clippedGridBlendAdd(sourceOffset, destinationGrid, destinationStride, sourceGrid, scale) {
      const sourceClippedRegion = destinationGrid.intersectRect(sourceGrid);
      const deltaXFromDestination = Math.max(0, sourceClippedRegion.x - destinationGrid.x);
      const deltaXFromSource = Math.max(0, sourceClippedRegion.x - sourceGrid.x);
      const deltaYFromDestination = Math.max(0, sourceClippedRegion.y - destinationGrid.y);
      const deltaYFromSource = Math.max(0, sourceClippedRegion.y - sourceGrid.y);
      const sourceHeight = sourceClippedRegion.width;
      const rowCount = sourceClippedRegion.height;
      for (let destinationIndex = 0; destinationIndex < rowCount; destinationIndex++) {
        const sourceStartIndex = (deltaYFromDestination + destinationIndex) * destinationGrid.width + deltaXFromDestination;
        const sourceRowIndex = (deltaYFromSource + destinationIndex) * sourceGrid.width + deltaXFromSource;
        for (let destinationElementIndex = 0; destinationElementIndex < sourceHeight; destinationElementIndex++) {
          destinationStride[sourceRowIndex + destinationElementIndex] += scale * sourceOffset[sourceStartIndex + destinationElementIndex];
        }
      }
    }
    var blend = -1;
    function renderOilPaintTexture(outputBuffer, width, height, textureAtlas, needsClear) {
      const sampleCount = Math.round(textureAtlas[1] * width * height * 0.01);
      const blendMode = textureAtlas[2];
      const magnitude = textureAtlas[3];
      const phaseOffset = textureAtlas[4];
      const timeScale = textureAtlas[5];
      const angleFactor = textureAtlas[6];
      const useWave = textureAtlas[7];
      const conditionalAdjust = textureAtlas[8];
      const scaleFactor = textureAtlas[9];
      const modulationMultiplier = textureAtlas[10] ? textureAtlas[10] : 1;
      const loopCounterMode = false;
      if (blendMode != blend) {
        itemsValue = [];
        blend = blendMode;
      }
      let elapsedTimeSeed = Date.now();
      const vertexBuilder = new layoutRect3(0, 0, width, height);
      const pixelIndexState = new SeededXorShiftRng(textureAtlas[0]);
      if (needsClear) outputBuffer.fill(0);
      const floatToIntConverter = new Float32Array(needsClear ? outputBuffer.buffer : width * height);
      for (let clearFlag = 0; clearFlag < sampleCount; clearFlag++) {
        let strideOrFormat = pixelIndexState.get() * width;
        let vertexIndexOffset = pixelIndexState.get() * height;
        const u8SampleWriter = pixelIndexState.get() * magnitude;
        const byteStride = pixelIndexState.get() * blendMode * 4;
        const phaseAngle = (pixelIndexState.get() + angleFactor) * Math.PI * 2;
        const sinPhase = pixelIndexState.get() * blendMode * 4;
        const cosineAngleOffset = (pixelIndexState.get() + 2 * angleFactor) * Math.PI * 2;
        strideOrFormat += scaleFactor * (byteStride * Math.cos(phaseAngle) + sinPhase * Math.cos(cosineAngleOffset));
        vertexIndexOffset += scaleFactor * (byteStride * Math.sin(phaseAngle) + sinPhase * Math.sin(cosineAngleOffset));
        if (conditionalAdjust) vertexIndexOffset = vertexIndexOffset + angleFactor * height * modulationMultiplier;
        const vertexColorOrRGBA = lookupTable(blendMode, u8SampleWriter, strideOrFormat, vertexIndexOffset % height);
        let heightComponent = phaseOffset;
        const randomValue = pixelIndexState.get();
        if (useWave) heightComponent = 0.5 + 0.5 * phaseOffset * (0.5 + 0.5 * Math.sin((2 * angleFactor + randomValue) * 2 * Math.PI));
        clippedGridBlendAdd(vertexColorOrRGBA[0], vertexColorOrRGBA[1], floatToIntConverter, vertexBuilder, heightComponent);
      }
      if (loopCounterMode) console.log(Date.now() - elapsedTimeSeed, "add floats");
      elapsedTimeSeed = Date.now();
      const byteView = new Uint8Array(floatToIntConverter.buffer);
      alphaPremultiplyBytes(floatToIntConverter, new Uint32Array(byteView.buffer), timeScale.c << 16 | timeScale.f << 8 | timeScale.o);
      if (loopCounterMode) console.log(Date.now() - elapsedTimeSeed, "toInt");
      elapsedTimeSeed = Date.now();
      if (!needsClear) {
        util3.v.blendLayersWithMode("scrn", byteView, vertexBuilder, outputBuffer, vertexBuilder, vertexBuilder, 1);
        if (loopCounterMode) console.log(Date.now() - elapsedTimeSeed, "blendOver");
      }
    }
    function SeededXorShiftRng(source) {
      this.mwcLowWordState = 123456789;
      this.mwcHighWordState = 987654321;
      this.uint32Mask = 4294967295;
      this.seedXorShiftRng(source);
    }
    SeededXorShiftRng.prototype.seedXorShiftRng = function(offset) {
      this.mwcLowWordState = 123456789 + offset & this.uint32Mask;
      this.mwcHighWordState = 987654321 - offset & this.uint32Mask;
    };
    SeededXorShiftRng.prototype.get = function() {
      this.mwcHighWordState = 36969 * (this.mwcHighWordState & 65535) + (this.mwcHighWordState >> 16) & this.uint32Mask;
      this.mwcLowWordState = 18e3 * (this.mwcLowWordState & 65535) + (this.mwcLowWordState >> 16) & this.uint32Mask;
      let randomSeed = (this.mwcHighWordState << 16) + (this.mwcLowWordState & 65535) >>> 0;
      randomSeed /= 4294967296;
      return randomSeed;
    };
    return {
      renderOilPaintEffect: renderOilPaintTexture
    };
  })();
  util3.AL = {};
  util3.AL.computeTriangleOrientationDeterminant = function(entries, rate, bias, gain) {
    const record = entries[rate * 2];
    const item = entries[rate * 2 + 1];
    const pixel = entries[bias * 2];
    const pixelY = entries[bias * 2 + 1];
    const entry = entries[gain * 2];
    const entryY = entries[gain * 2 + 1];
    return record * pixelY + pixel * entryY + entry * item - entry * pixelY - pixel * item - record * entryY;
  };
  util3.AL.buildHalfEdgeMesh = function(sourceId, entries) {
    const indexMap = [];
    const rateMap = [];
    const cellMap = [];
    const alpha = {};
    for (let item = 0; item < entries.length; item += 3) {
      const rate = ~~(item * (1 / 3));
      const entryKey = entries[item + 0];
      let record = entries[item + 1];
      let targetIndex = entries[item + 2];
      const tripleIndex = util3.AL.computeTriangleOrientationDeterminant(sourceId, entryKey, record, targetIndex);
      if (tripleIndex > 0) {
        const recordKey = record;
        record = targetIndex;
        targetIndex = recordKey;
      }
      const pixel = alpha[targetIndex + "-" + record];
      const entry = alpha[record + "-" + entryKey];
      const word = alpha[entryKey + "-" + targetIndex];
      const blend = [targetIndex, pixel, rate, null];
      const jEntry = [record, entry, rate, blend];
      const cell = [entryKey, word, rate, jEntry];
      blend[3] = cell;
      if (pixel) pixel[1] = blend;
      if (entry) entry[1] = jEntry;
      if (word) word[1] = cell;
      alpha[targetIndex + "-" + entryKey] = cell;
      alpha[entryKey + "-" + record] = jEntry;
      alpha[record + "-" + targetIndex] = blend;
      indexMap[entryKey] = jEntry;
      cellMap[item] = jEntry;
      indexMap[record] = blend;
      cellMap[item + 1] = blend;
      indexMap[targetIndex] = cell;
      cellMap[item + 2] = cell;
      rateMap[rate] = jEntry;
    }
    return {
      WB: indexMap,
      Ah: rateMap,
      oJ: cellMap
    };
  };
  util3.AL.extractMeshTriangleIndices = function(alpha) {
    const push = [];
    const sourceList = alpha.Ah;
    for (let item = 0; item < sourceList.length; item++) {
      let a8f = sourceList[item];
      push.push(a8f[0]);
      a8f = a8f[3];
      push.push(a8f[0]);
      a8f = a8f[3];
      push.push(a8f[0]);
    }
    return push;
  };
  util3.AL.computeTriangleCircumcircle = function(entries, bias, alpha, gain) {
    const record = entries[bias * 2];
    const item = entries[bias * 2 + 1];
    const pixel = entries[alpha * 2];
    const endPixel = entries[alpha * 2 + 1];
    const entry = entries[gain * 2];
    const secondEntry = entries[gain * 2 + 1];
    const pixelIndexDiff = pixel - record;
    const eItemDelta = endPixel - item;
    const blend = entry - record;
    const rate = secondEntry - item;
    const addr = pixelIndexDiff * (record + pixel) + eItemDelta * (item + endPixel);
    const base = blend * (record + entry) + rate * (item + secondEntry);
    const denominator = 2 * (pixelIndexDiff * (secondEntry - endPixel) - eItemDelta * (entry - pixel));
    if (Math.abs(denominator) < 1e-5) {
      const minValue = Math.min(record, pixel, entry);
      const minSecondIndex = Math.min(item, endPixel, secondEntry);
      var maxValue = (Math.max(record, pixel, entry) - minValue) * 0.5;
      var halfRemainder = (Math.max(item, endPixel, secondEntry) - minSecondIndex) * 0.5;
      return [minValue + maxValue, minSecondIndex + halfRemainder, maxValue * maxValue + halfRemainder * halfRemainder, 1];
    }
    const ratio = (rate * addr - eItemDelta * base) / denominator;
    const scale = (pixelIndexDiff * base - blend * addr) / denominator;
    var maxValue = ratio - record;
    var halfRemainder = scale - item;
    return [ratio, scale, maxValue * maxValue + halfRemainder * halfRemainder, 0];
  };
  util3.AL.tryFlipMeshEdgeIfDelaunayViolation = function(entries, inputBuffer, alpha) {
    const record = alpha[1];
    const item = alpha[3];
    const pixel = item[3];
    const entry = record[3];
    const entryWord = entry[3];
    const word = alpha[2];
    const biasIndex = record[2];
    const rowIndex = alpha[0];
    const columnIndex = record[0];
    const blend = item[0];
    const cell = entry[0];
    const bits = util3.AL.computeTriangleCircumcircle(entries, columnIndex, cell, blend);
    const bias = entries[rowIndex * 2] - bits[0];
    const addr = entries[rowIndex * 2 + 1] - bits[1];
    const base = bias * bias + addr * addr > bits[2] && bits[3] == 0 && util3.AL.computeTriangleOrientationDeterminant(entries, cell, rowIndex, blend) < 0 && util3.AL.computeTriangleOrientationDeterminant(entries, blend, columnIndex, cell) < 0;
    if (base) {
      alpha[0] = blend;
      record[0] = cell;
      alpha[3] = pixel;
      pixel[3] = entry;
      entry[3] = alpha;
      record[3] = entryWord;
      entryWord[3] = item;
      item[3] = record;
      item[2] = biasIndex;
      entry[2] = word;
      inputBuffer.Ah[biasIndex] = entryWord;
      inputBuffer.Ah[word] = pixel;
      inputBuffer.WB[columnIndex] = entry;
      inputBuffer.WB[rowIndex] = item;
    }
    return base;
  };
  util3.AL.computeMeshVertexDistance = function(entries, gain, bias) {
    const record = entries[gain * 2] - entries[bias * 2];
    const quadratureComponent = entries[gain * 2 + 1] - entries[bias * 2 + 1];
    return Math.sqrt(record * record + quadratureComponent * quadratureComponent);
  };
  util3.AL.splitMeshEdge = function(entries, push, alpha) {
    const record = alpha[1];
    const item = alpha[3];
    const pixel = item[3];
    let blend;
    let alphaValue;
    const entry = alpha[2];
    let entryIndex;
    const midIndex = alpha[0];
    const pixelRow = pixel[0];
    const word = item[0];
    let nextBlendRef;
    if (record) {
      blend = record[3];
      alphaValue = blend[3];
      entryIndex = record[2];
      nextBlendRef = blend[0];
    }
    const bias = entries.length >>> 1;
    entries[2 * bias] = (entries[2 * pixelRow] + entries[2 * midIndex]) * 0.5;
    entries[2 * bias + 1] = (entries[2 * pixelRow + 1] + entries[2 * midIndex + 1]) * 0.5;
    if (true) {
      const currentEntryRef = entry;
      var items = alpha;
      var ratio = push.Ah.length;
      const pushIndex = [bias, null, currentEntryRef, items];
      const cell = [word, pushIndex, ratio, pixel];
      pushIndex[1] = cell;
      var nextRecordRef = [bias, null, ratio, cell];
      item[3] = pushIndex;
      pixel[3] = nextRecordRef;
      pixel[2] = ratio;
      push.Ah[currentEntryRef] = item;
      push.Ah[ratio] = nextRecordRef;
      push.WB[midIndex] = item;
      push.WB[word] = pixel;
      push.oJ.push(pushIndex, cell, nextRecordRef);
    }
    if (record) {
      const alphaEntryRef = entryIndex;
      const map = record;
      const ratioPlusOne = ratio + 1;
      nextRecordRef[1] = map, map[1] = nextRecordRef;
      const part = [bias, null, alphaEntryRef, map];
      const slot = [nextBlendRef, part, ratioPlusOne, alphaValue];
      part[1] = slot;
      const zEntry = [bias, items, ratioPlusOne, slot];
      items[1] = zEntry;
      blend[3] = part;
      alphaValue[3] = zEntry;
      alphaValue[2] = ratioPlusOne;
      push.Ah[alphaEntryRef] = blend;
      push.Ah[ratioPlusOne] = alphaValue;
      push.WB[pixelRow] = blend;
      push.WB[nextBlendRef] = alphaValue;
      push.oJ.push(part, slot, zEntry);
    }
    push.WB[bias] = items;
  };
  util3.AL.flipNonDelaunayMeshEdges = function(axg, alpha) {
    let successfulCount = 0;
    while (true) {
      const previousSuccessfulCount = successfulCount;
      for (let item = 0; item < alpha.oJ.length; item++) {
        const entries = alpha.oJ[item];
        if (entries[1] == null) continue;
        const handled = util3.AL.tryFlipMeshEdgeIfDelaunayViolation(axg, alpha, entries);
        if (handled) {
          successfulCount++;
          break;
        }
      }
      if (previousSuccessfulCount == successfulCount) break;
    }
    return successfulCount != 0;
  };
  util3.AL.splitLongestEdgesAboveThreshold = function(sourceValue, alpha, blend, entryLimit) {
    let result = 0;
    for (let item = 0; item < entryLimit; item++) {
      let bestEntry = null;
      let count = 0;
      for (let entryIndex = 0; entryIndex < alpha.oJ.length; entryIndex++) {
        const entries = alpha.oJ[entryIndex];
        const score = util3.AL.computeMeshVertexDistance(sourceValue, entries[0], entries[3][3][0]) * (entries[1] ? 1 : 2);
        if (score > count) {
          bestEntry = entries;
          count = score;
        }
      }
      if (count > blend) {
        util3.AL.splitMeshEdge(sourceValue, alpha, bestEntry);
        result++;
      }
    }
    return result != 0;
  };
  util3.AL.accumulateVertexDeltaEnergy = function(entries, alpha) {
    const deltaBuffer = [];
    let result = 0;
    for (var xPosition = 0; xPosition < entries.length; xPosition++) deltaBuffer.push(0);
    for (var xPosition = 0; xPosition < alpha.oJ.length; xPosition++) {
      var record = alpha.oJ[xPosition];
      const item = record[0];
      const pixel = record[3][3][0];
      const entry = entries[item * 2];
      const edgeError = entries[item * 2 + 1];
      const word = entries[pixel * 2];
      const differenceX = entries[pixel * 2 + 1];
      const differenceXValue = entry - word;
      const differenceY = edgeError - differenceX;
      deltaBuffer[item * 2] += -differenceXValue;
      deltaBuffer[item * 2 + 1] += -differenceY;
      deltaBuffer[pixel * 2] += differenceXValue;
      deltaBuffer[pixel * 2 + 1] += differenceY;
    }
    for (var xPosition = 0; xPosition < entries.length; xPosition += 2) {
      const blendIndex = xPosition >>> 1;
      const blend = alpha.WB[blendIndex];
      var record = blend;
      let hasValidChain = true;
      do {
        if (record[1] == null) {
          hasValidChain = false;
          break;
        }
        record = record[1][3];
      } while (record != blend);
      if (hasValidChain) {
        const bias = 0.02;
        entries[xPosition] += bias * deltaBuffer[xPosition];
        entries[xPosition + 1] += bias * deltaBuffer[xPosition + 1];
        result += bias * (deltaBuffer[xPosition] * deltaBuffer[xPosition] + deltaBuffer[xPosition + 1] * deltaBuffer[xPosition + 1]);
      }
    }
    return result;
  };
  util3.AL.refinePuppetMeshVertices = function(context, aqvValue, alpha) {
    const contextOwner = util3.R.computeBoundingBox(context);
    const workingState = util3.AL.buildHalfEdgeMesh(context, aqvValue);
    util3.AL.flipNonDelaunayMeshEdges(context, workingState);
    for (let item = 0; item < 300; item++) {
      let aqv = false;
      let updateSucceeded = false;
      aqv = util3.AL.splitLongestEdgesAboveThreshold(context, workingState, alpha, 5);
      if (aqv) updateSucceeded = util3.AL.flipNonDelaunayMeshEdges(context, workingState);
      const bits = util3.AL.accumulateVertexDeltaEnergy(context, workingState);
      if (!aqv && !updateSucceeded && bits < 1e-4) {
        break;
      }
    }
    return util3.AL.extractMeshTriangleIndices(workingState);
  };
  util3.su = {};
  util3.su.solvePuppetWarpMeshDeformation = function(blendFactor) {
    const blend = blendFactor.cm;
    const weights = blendFactor.wi;
    const timestamp = blendFactor.cQ;
    const entries = blendFactor.aeC;
    const items = blendFactor.V3;
    const map = blendFactor.Yi;
    const offsetVector = blendFactor.n8;
    const ratioFn = util3.Xc.multiplyMatrixVector;
    let indexCursor;
    let scaleFn;
    let rowIndex = 0;
    function allocZeroArray(arrayLength) {
      const zeroFilledArray = new Array(arrayLength);
      for (let index2 = 0; index2 < arrayLength; index2++) zeroFilledArray[index2] = 0;
      return zeroFilledArray;
    }
    const itemCount = weights.length >>> 1;
    const biasOffset = allocZeroArray(blend.abn * 2);
    const recordBuffer = allocZeroArray(blend.abn);
    const pixelBuffer = allocZeroArray(blend.abn);
    const temp = Date.now();
    for (var item = 0; item < blendFactor.sF.length; item++) {
      const bias = blend.azS + item;
      const record = blend.LE * (map[item * 2] + offsetVector[item * 2]);
      const pixel = blend.LE * (map[item * 2 + 1] + offsetVector[item * 2 + 1]);
      biasOffset[bias * 2] = record;
      biasOffset[bias * 2 + 1] = pixel;
      recordBuffer[bias] = record;
      pixelBuffer[bias] = pixel;
    }
    blend.aBY.solveConjugateGradient(entries, blend.aBs.multiplyMatrixVector(biasOffset), 0.01, indexCursor, scaleFn);
    for (var item = 0; item < blend.acf.oJ.length; item++) {
      const entry = blend.acf.oJ[item];
      const bits = entry[3][3][0];
      const word = entry[0];
      const cell = entry[3][0];
      const gain = entry[1] ? entry[1][3][0] : cell;
      if (entry[1] && bits > word) continue;
      const pairOffset = weights[bits * 2];
      const addr = weights[bits * 2 + 1];
      const part = weights[word * 2];
      const base = weights[word * 2 + 1];
      const slot = entries[bits * 2];
      const byte = entries[bits * 2 + 1];
      const text = entries[word * 2];
      var index = entries[word * 2 + 1];
      const cellX = entries[cell * 2];
      const offset = entries[cell * 2 + 1];
      const unit = entries[gain * 2];
      const gainValue = entries[gain * 2 + 1];
      const push = [slot, byte, text, index, cellX, offset];
      if (entry[1]) push.push(unit, gainValue);
      const ratio = ratioFn(blend.aAO[rowIndex], push);
      let blendScale = ratio[0];
      let rate = ratio[1];
      const sqrtValue = 1 / Math.sqrt(blendScale * blendScale + rate * rate);
      blendScale *= sqrtValue;
      rate *= sqrtValue;
      const scale = part - pairOffset;
      const widthValue = base - addr;
      recordBuffer[rowIndex] = blendScale * scale + rate * widthValue;
      pixelBuffer[rowIndex] = -rate * scale + blendScale * widthValue;
      rowIndex++;
    }
    const arrayValue = new Array(itemCount);
    const arrayValueValueValue = new Array(itemCount);
    for (var item = 0; item < itemCount; item++) {
      arrayValue[item] = items[item * 2];
      arrayValueValueValue[item] = items[item * 2 + 1];
    }
    blend.akc.solveConjugateGradient(arrayValue, blend.aDr.multiplyMatrixVector(recordBuffer), 0.5);
    blend.akc.solveConjugateGradient(arrayValueValueValue, blend.aDr.multiplyMatrixVector(pixelBuffer), 0.5);
    for (var item = 0; item < itemCount; item++) {
      items[item * 2] = arrayValue[item];
      items[item * 2 + 1] = arrayValueValueValue[item];
    }
  };
  util3.su.buildPuppetWarpMeshSolver = function(alphaScale) {
    const entries = alphaScale.wi;
    const kScale = alphaScale.cQ;
    const items = alphaScale.sF;
    const valueScale = util3.Xc.multiply;
    const timestamp = Date.now();
    const halfEntriesLength = util3.AL.buildHalfEdgeMesh(entries, kScale);
    const entryLengthHalf = entries.length >>> 1;
    let accumulatedSum = 0;
    let count = 0;
    const scaleOffsets = 1e3;
    for (var item = 0; item < halfEntriesLength.oJ.length; item++) accumulatedSum += halfEntriesLength.oJ[item][1] ? 0.5 : 1;
    const combinedSize = accumulatedSum + items.length;
    const biasList = [];
    const geometryBuffer = new util3.sparseMatrix(combinedSize * 2, entryLengthHalf * 2);
    const valueMatrix = new util3.sparseMatrix(combinedSize, entryLengthHalf);
    const map = [
      [
        [-1, 0, 1, 0, 0, 0],
        [0, -1, 0, 1, 0, 0]
      ],
      [
        [-1, 0, 1, 0, 0, 0, 0, 0],
        [0, -1, 0, 1, 0, 0, 0, 0]
      ]
    ];
    const sortedOffsetsA = [];
    const sortedOffsetsB = [];
    for (var item = 0; item < halfEntriesLength.oJ.length; item++) {
      const record = halfEntriesLength.oJ[item];
      const jIndex = record[3][3][0];
      const pixel = record[0];
      const rIndex = record[3][0];
      const entry = record[1] ? record[1][3][0] : rIndex;
      if (record[1] && jIndex > pixel) continue;
      const word = entries[jIndex * 2];
      const addr = entries[jIndex * 2 + 1];
      const blend = entries[pixel * 2];
      const base = entries[pixel * 2 + 1];
      const zIndex = entries[rIndex * 2];
      const byte = entries[rIndex * 2 + 1];
      const cell = entries[entry * 2];
      const index = entries[entry * 2 + 1];
      const push = [
        [word, addr, 1, 0],
        [addr, -word, 0, 1],
        [blend, base, 1, 0],
        [base, -blend, 0, 1],
        [zIndex, byte, 1, 0],
        [byte, -zIndex, 0, 1]
      ];
      if (record[1]) push.push([cell, index, 1, 0], [index, -cell, 0, 1]);
      const valueScaleObject = util3.Xc.convertWarpGridToControlPoints(push);
      const pop = valueScale(linear.invert(valueScale(valueScaleObject, push)), valueScaleObject);
      pop.pop();
      pop.pop();
      biasList.push(pop);
      const blendDiff = blend - word;
      const addrDelta = base - addr;
      let part = map[record[1] ? 1 : 0];
      part = util3.Xc.computeMatrixProduct(part, valueScale([
        [blendDiff, addrDelta],
        [addrDelta, -blendDiff]
      ], pop));
      const offset = [jIndex * 2, jIndex * 2 + 1, pixel * 2, pixel * 2 + 1, rIndex * 2, rIndex * 2 + 1, entry * 2, entry * 2 + 1];
      const channelCount = record[1] ? 8 : 6;
      const sort = [];
      for (var itemIndex = 0; itemIndex < channelCount; itemIndex++) sort.push([offset[itemIndex], part[0][itemIndex], part[1][itemIndex]]);
      sort.sort(function(hu, jH) {
        return hu[0] - jH[0];
      });
      for (let bChannel = 0; bChannel < 2; bChannel++) {
        for (var itemIndex = 0; itemIndex < channelCount; itemIndex++) {
          sortedOffsetsA[itemIndex] = sort[itemIndex][0];
          sortedOffsetsB[itemIndex] = sort[itemIndex][1 + bChannel];
        }
        geometryBuffer.appendMatrixRow(sortedOffsetsB, sortedOffsetsA, channelCount);
      }
      if (jIndex < pixel) valueMatrix.appendMatrixRow([-1, 1], [jIndex, pixel], 2);
      else valueMatrix.appendMatrixRow([1, -1], [pixel, jIndex], 2);
      count++;
    }
    for (var item = 0; item < items.length; item++) {
      const bias = items[item];
      geometryBuffer.appendMatrixRow([scaleOffsets], [bias * 2], 1);
      geometryBuffer.appendMatrixRow([scaleOffsets], [bias * 2 + 1], 1);
      valueMatrix.appendMatrixRow([scaleOffsets], [bias], 1);
    }
    const uState = geometryBuffer.convertWarpGridToControlPoints();
    const wValue = uState.multiplyByTranspose(uState);
    const valueMatrixState = valueMatrix.convertWarpGridToControlPoints();
    const fValue = valueMatrixState.multiplyByTranspose(valueMatrixState);
    return {
      azS: accumulatedSum,
      abn: combinedSize,
      aBs: uState,
      aBY: wValue,
      aDr: valueMatrixState,
      akc: fValue,
      acf: halfEntriesLength,
      aAO: biasList,
      LE: scaleOffsets
    };
  };
  util3.su.extractPuppetShapeRegionsFromAlphaMask = function(sourceValue, alpha, blend, inputIndex, ratio) {
    const maskState = new layoutRect3(0, 0, alpha, blend);
    const maskData = util3.allocatePixelBuffer(maskState.getArea());
    util3.extractInterleavedChannel(sourceValue, maskData, 3);
    util3.round(maskData, 70);
    const diffState = util3.computeNonZeroMaskBounds(maskData, maskState);
    const item = [0.1, 0.065, 0.035][inputIndex] * Math.max(diffState.width, diffState.height);
    const expandedWidth = ratio + 1;
    const expandedX = alpha + expandedWidth * 2;
    const expandedY = blend + expandedWidth * 2;
    const windowState = new layoutRect3(-expandedWidth, -expandedWidth, expandedX, expandedY);
    let entries = util3.allocatePixelBuffer(windowState.getArea());
    util3.convertColorDepth(maskData, maskState, entries, windowState);
    let items = entries.slice(0);
    for (let itemIndex = 0; itemIndex < ratio; itemIndex++) {
      for (let bias = 1; bias < expandedY - 1; bias++) {
        for (let count = 1; count < expandedX - 1; count++) {
          var addr = bias * expandedX + count;
          items[addr] = entries[addr - expandedX] | entries[addr - 1] | entries[addr] | entries[addr + 1] | entries[addr + expandedX];
        }
      }
      const records = items;
      items = entries;
      entries = records;
    }
    const processedEntries = regionProcessor.traceAndFitRegionContours(entries, expandedX, expandedY, Math.round(diffState.getArea() * 5e-4));
    const recordsList = regionProcessor.collectLayerEntries(processedEntries);
    const affineTransform = new matrixTransform3(1, 0, 0, 1, -expandedWidth, -expandedWidth);
    for (var addr = 0; addr < recordsList.length; addr++) {
      const record = recordsList[addr];
      util3.R.t(record.path.p, affineTransform, record.path.p);
      record.wi = util3.su.reverseFlattenedPathPairs(record.path);
      record.cQ = util3.R.ahD(record.wi);
      record.cQ = util3.AL.refinePuppetMeshVertices(record.wi, record.cQ, item);
    }
    return recordsList;
  };
  util3.su.reverseFlattenedPathPairs = function(inputEntries) {
    let entries = util3.R.sampleBezierPathSegments(inputEntries);
    entries = util3.R.simplifyClosedPolygonPoints(entries, 1);
    const reorderedEntries = [];
    const entryCount = entries.length;
    for (let xPosition = 0; xPosition < entryCount; xPosition += 2) {
      const popValue = entries.pop();
      const popKey = entries.pop();
      reorderedEntries.push(popKey, popValue);
    }
    return reorderedEntries;
  };
  util3.su.interpolateMeshPinDepths = function(entries, items, ratio, alpha) {
    function a8_11(indexA, indexB, adjacencyLists, distanceLists, coordinates) {
      const deltaX = coordinates[indexA * 2] - coordinates[indexB * 2];
      const deltaY = coordinates[indexA * 2 + 1] - coordinates[indexB * 2 + 1];
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      if (adjacencyLists[indexA].indexOf(indexB) == -1) {
        adjacencyLists[indexA].push(indexB);
        distanceLists[indexA].push(distance);
      }
      if (adjacencyLists[indexB].indexOf(indexA) == -1) {
        adjacencyLists[indexB].push(indexA);
        distanceLists[indexB].push(distance);
      }
    }
    const gain = entries.length >>> 1;
    const fill = new Array(gain);
    if (ratio.length == 0) {
      fill.fill(0);
      return fill;
    }
    const adjacencyCount = new Array(gain);
    const arrayValue = new Array(gain);
    for (var adjacencyListIndex = 0; adjacencyListIndex < gain; adjacencyListIndex++) {
      adjacencyCount[adjacencyListIndex] = [];
      arrayValue[adjacencyListIndex] = [];
    }
    for (var adjacencyListIndex = 0; adjacencyListIndex < items.length; adjacencyListIndex += 3) {
      a8_11(items[adjacencyListIndex], items[adjacencyListIndex + 1], adjacencyCount, arrayValue, entries);
      a8_11(items[adjacencyListIndex], items[adjacencyListIndex + 2], adjacencyCount, arrayValue, entries);
      a8_11(items[adjacencyListIndex + 1], items[adjacencyListIndex + 2], adjacencyCount, arrayValue, entries);
    }
    const distanceLowerBound = new Float64Array(gain * 2);
    const indexLowerBound = new Uint32Array(gain * 2);
    distanceLowerBound.fill(1e9);
    const visitedPixel = new Uint8Array(gain);
    for (let item = 0; item < ratio.length; item++) {
      visitedPixel.fill(0);
      const record = ["---", [0, ratio[item]]];
      while (record.length != 1) {
        const blend = util3.IO.minHeapPop(record);
        const pathDistance = blend[0];
        const pixel = blend[1];
        if (visitedPixel[pixel] == 1) continue;
        var adjacentPixelIndex = pixel << 1;
        if (pathDistance < distanceLowerBound[adjacentPixelIndex]) {
          distanceLowerBound[adjacentPixelIndex + 1] = distanceLowerBound[adjacentPixelIndex];
          indexLowerBound[adjacentPixelIndex + 1] = indexLowerBound[adjacentPixelIndex];
          distanceLowerBound[adjacentPixelIndex] = pathDistance;
          indexLowerBound[adjacentPixelIndex] = item;
        } else if (pathDistance < distanceLowerBound[adjacentPixelIndex + 1]) {
          distanceLowerBound[adjacentPixelIndex + 1] = pathDistance;
          indexLowerBound[adjacentPixelIndex + 1] = item;
        }
        visitedPixel[pixel] = 1;
        const rowIndex = adjacencyCount[pixel];
        const entry = arrayValue[pixel];
        for (var adjacencyListIndex = 0; adjacencyListIndex < rowIndex.length; adjacencyListIndex++) {
          const entryList = rowIndex[adjacencyListIndex];
          if (visitedPixel[entryList] != 1) {
            util3.IO.minHeapPush(record, [pathDistance + entry[adjacencyListIndex], entryList]);
          }
        }
      }
    }
    for (var adjacencyListIndex = 0; adjacencyListIndex < gain; adjacencyListIndex++) {
      var adjacentPixelIndex = adjacencyListIndex << 1;
      const word = distanceLowerBound[adjacentPixelIndex];
      const cell = distanceLowerBound[adjacentPixelIndex + 1];
      const rate = 1 / (word + cell);
      fill[adjacencyListIndex] = (1 - word * rate) * alpha[indexLowerBound[adjacentPixelIndex]] + (1 - cell * rate) * alpha[indexLowerBound[adjacentPixelIndex + 1]];
    }
    return fill;
  };
  util3.su.buildTreeLeafBoundsPath = function(rootNode) {
    const path = {
      I: [],
      p: []
    };
    const nodeStack = [rootNode];
    while (nodeStack.length != 0) {
      const currentNode = nodeStack.pop();
      const coordinates = currentNode.zA;
      if (currentNode.aex instanceof Array || currentNode.aEG instanceof Array) {
        path.I.push("M", "L", "L", "L", "Z");
        path.p.push(coordinates[0], coordinates[1], coordinates[2], coordinates[1], coordinates[2], coordinates[3], coordinates[0], coordinates[3]);
      } else nodeStack.push(currentNode.aex, currentNode.aEG);
    }
    return path;
  };
  util3.su.rasterizeSegmentSpan = function(leftIndices, rightIndices, alpha, baseStride, baseIndices, renderConfig, renderRatio, ratio, value, entry, groupIndex) {
    const groupCount = Math.round(entry.length / 3);
    const sort = new Array(groupCount);
    for (var item = 0; item < groupCount; item++) sort[item] = item;
    if (value) sort.sort(function(leftIndex, rightIndex) {
      return value[entry[leftIndex * 3]] - value[entry[rightIndex * 3]];
    });
    for (var item = 0; item < groupCount; item++) {
      const record = sort[item] * 3;
      util3.su.rasterizeTexturedTriangle(entry[record] * 2, entry[record + 1] * 2, entry[record + 2] * 2, renderRatio, ratio, leftIndices, rightIndices, alpha, baseStride, baseIndices, renderConfig, groupIndex);
    }
  };
  util3.su.rasterizeTexturedTriangle = function(a9s17, a9s9, alpha, entries, blend, items, bias, ratio, map, gain, i, h) {
    const value = [a9s17, a9s9, alpha, 1.2, 1.2, 1.2, 0];
    const item = [0, 0, 0, 0];
    const record = blend[a9s17];
    const textureValue = blend[a9s17 + 1];
    const pixel = blend[a9s9];
    const entry = blend[a9s9 + 1];
    const thirdVertexCoordinate = blend[alpha];
    const word = blend[alpha + 1];
    const itemMode = util3.getBufferBitDepth(items);
    const rate = 1 / util3.maxChannelValueForBitDepth(itemMode);
    const scale = pixel - record;
    const a9s14 = entry - textureValue;
    const a9s8 = thirdVertexCoordinate - record;
    const a9s16 = word - textureValue;
    const barycentricDenominator = scale * a9s16 - a9s8 * a9s14 + 1e-9;
    const a9s10 = 1 / barycentricDenominator;
    const maxValue = Math.max(0, Math.min(bias - 1, entries[a9s17]));
    const maxBlendEntryValue = Math.max(0, Math.min(bias - 1, entries[a9s9]));
    const cell = Math.max(0, Math.min(bias - 1, entries[alpha]));
    const maxEntryRowBaseValue = Math.max(0, Math.min(ratio - 1, entries[a9s17 + 1]));
    const maxEntryRowTailBaseValue = Math.max(0, Math.min(ratio - 1, entries[a9s9 + 1]));
    const maxEntriesThirdBaseValue = Math.max(0, Math.min(ratio - 1, entries[alpha + 1]));
    const minimumCoordinateVertexIndex = record < pixel ? record < thirdVertexCoordinate ? a9s17 : alpha : pixel < thirdVertexCoordinate ? a9s9 : alpha;
    const bits = blend[minimumCoordinateVertexIndex + 1] + 0.5;
    const maxMinAxisIndex = Math.max(0, Math.floor(Math.min(record, pixel, thirdVertexCoordinate)));
    const innerCoordinateEnd = Math.min(gain, Math.ceil(Math.max(record, pixel, thirdVertexCoordinate)));
    const xMin = Math.max(0, Math.floor(Math.min(textureValue, entry, word)));
    const minValue = Math.min(i, Math.ceil(Math.max(textureValue, entry, word)));
    let cachedInnerStartCoordinate = 1e9;
    for (let a9s20 = xMin; a9s20 < minValue; a9s20++) {
      const a9s23 = a9s20 > bits && cachedInnerStartCoordinate != 1e9 ? cachedInnerStartCoordinate : maxMinAxisIndex;
      cachedInnerStartCoordinate = 1e9;
      for (let a9s27 = a9s23; a9s27 < innerCoordinateEnd; a9s27++) {
        const coordinateDelta = a9s27 + 0.5 - record;
        const a9s5 = a9s20 + 0.5 - textureValue;
        const flag = (coordinateDelta * a9s16 - a9s8 * a9s5) * a9s10;
        const mask = (scale * a9s5 - coordinateDelta * a9s14) * a9s10;
        if (flag >= 0 && mask >= 0 && flag + mask <= 1) {
          if (cachedInnerStartCoordinate == 1e9) cachedInnerStartCoordinate = a9s27;
          const a9s28 = 1 - flag - mask;
          const addr = maxValue * a9s28 + maxBlendEntryValue * flag + cell * mask;
          const base = maxEntryRowBaseValue * a9s28 + maxEntryRowTailBaseValue * flag + maxEntriesThirdBaseValue * mask;
          if (h) {
            const byte = Math.floor(0.5 + base) * bias + Math.floor(0.5 + addr);
            const sourceComponentOffset = byte << 2;
            const index = a9s20 * gain + a9s27 << 2;
            map[index] = items[sourceComponentOffset];
            map[index + 1] = items[sourceComponentOffset + 1];
            map[index + 2] = items[sourceComponentOffset + 2];
            map[index + 3] = items[sourceComponentOffset + 3];
          } else {
            util3.w.sampleBilinearRgbaPixel(addr, base, items, bias, ratio, item);
            if (itemMode == 8) util3.su.compositeSourceOverRgbaPixel(item, map, a9s20 * gain + a9s27 << 2);
            else util3.su.compositeSourceOverRgbaScaled(item, map, a9s20 * gain + a9s27 << 2, rate);
          }
        } else if (cachedInnerStartCoordinate != 1e9) break;
      }
    }
  };
  util3.su.compositeSourceOverRgbaPixel = function(items, entries, entryOffset) {
    if (items[3] > 250) {
      entries[entryOffset] = ~~(0.5 + items[0]);
      entries[entryOffset + 1] = ~~(0.5 + items[1]);
      entries[entryOffset + 2] = ~~(0.5 + items[2]);
      entries[entryOffset + 3] = ~~(0.5 + items[3]);
    } else {
      const record = entries[entryOffset];
      const item = entries[entryOffset + 1];
      const pixel = entries[entryOffset + 2];
      const entry = entries[entryOffset + 3];
      const inverseAlpha = 1 - items[3] * (1 / 255);
      entries[entryOffset] = ~~(0.5 + items[0] + record * inverseAlpha);
      entries[entryOffset + 1] = ~~(0.5 + items[1] + item * inverseAlpha);
      entries[entryOffset + 2] = ~~(0.5 + items[2] + pixel * inverseAlpha);
      entries[entryOffset + 3] = ~~(0.5 + items[3] + entry * inverseAlpha);
    }
  };
  util3.su.compositeSourceOverRgbaScaled = function(entries, blend, alpha, bias) {
    const record = blend[alpha];
    const item = blend[alpha + 1];
    const pixel = blend[alpha + 2];
    const blendAlphaChannel = blend[alpha + 3];
    const entry = 1 - entries[3] * bias;
    blend[alpha] = entries[0] + record * entry;
    blend[alpha + 1] = entries[1] + item * entry;
    blend[alpha + 2] = entries[2] + pixel * entry;
    blend[alpha + 3] = entries[3] + blendAlphaChannel * entry;
  };
  util3.su.aN0 = /* @__PURE__ */ (function() {
    const pointInTriangleBarycentric = function(leftVertexIndex, xInput, yInput, outputBarycentric) {
      const leftCoord = outputBarycentric[0];
      const rightCoord = outputBarycentric[1];
      const thirdCoord = outputBarycentric[2];
      const leftValue = leftVertexIndex[leftCoord + 0];
      const nextValue = leftVertexIndex[leftCoord + 1];
      const topValue = leftVertexIndex[rightCoord + 0];
      const rightValue = leftVertexIndex[rightCoord + 1];
      const bottomValue = leftVertexIndex[thirdCoord + 0];
      const bottomRightValue = leftVertexIndex[thirdCoord + 1];
      const deltaX = topValue - leftValue;
      const deltaY = rightValue - nextValue;
      const deltaZ = bottomValue - leftValue;
      const deltaW = bottomRightValue - nextValue;
      const inputMinusA = xInput - leftValue;
      const inputYMinusI = yInput - nextValue;
      const denominator = deltaX * deltaW - deltaZ * deltaY;
      const epsilonSafeDenominator = 1 / (denominator + 1e-9);
      const barycentricU = (inputMinusA * deltaW - deltaZ * inputYMinusI) * epsilonSafeDenominator;
      const barycentricV = (deltaX * inputYMinusI - inputMinusA * deltaY) * epsilonSafeDenominator;
      if (barycentricU >= 0 && barycentricV >= 0 && barycentricU + barycentricV <= 1) {
        outputBarycentric[3] = 1 - barycentricU - barycentricV;
        outputBarycentric[4] = barycentricU;
        outputBarycentric[5] = barycentricV;
        return 1;
      }
      return 0;
    };
    var scaledTriple = function(testX, coordinateTriples, testY, testValue) {
      const scaledTriple2 = [0, 0, 0, 0, 0, 0];
      for (let tripleOffset = 0; tripleOffset < coordinateTriples.length; tripleOffset += 3) {
        scaledTriple2[0] = coordinateTriples[tripleOffset] * 2;
        scaledTriple2[1] = coordinateTriples[tripleOffset + 1] * 2;
        scaledTriple2[2] = coordinateTriples[tripleOffset + 2] * 2;
        if (pointInTriangleBarycentric(testX, testY, testValue, scaledTriple2) == 1) return true;
      }
      return false;
    };
    return {
      abu: pointInTriangleBarycentric,
      aDg: scaledTriple
    };
  })();
  util3.Vm = {};
  util3.Vm.prepareContentAwareScalePreview = function(entries, bias, alpha, items) {
    entries = entries.slice(0);
    if (items)
      for (var item = 0; item < entries.length; item += 4) entries[item + 3] = (entries[item + 3] & 254) + (items[item >>> 2] < 128 ? 0 : 1);
    else
      for (var item = 0; item < entries.length; item += 4) entries[item + 3] = entries[item + 3] & 254;
    const scaledBiasAlpha = util3.allocatePixelBuffer(bias * alpha * 4);
    const useBiasAlphaToggle = false;
    util3.w.remapRgbaPixels(entries, bias, alpha, scaledBiasAlpha, [alpha, bias, 0, 1, 0, 1, 0, 0]);
    return [util3.Vm.buildSeamCarvingMap(entries, bias, alpha, useBiasAlphaToggle), util3.Vm.buildSeamCarvingMap(scaledBiasAlpha, alpha, bias, useBiasAlphaToggle)];
  };
  util3.Vm.t = function(entries, alpha) {
    const preserveAlpha = false;
    let record = entries[0];
    const item = entries[1];
    let slice = record[1];
    const pixel = record[2];
    const sourceHeight = record[3];
    const bits = alpha.width;
    const targetHeight = alpha.height;
    if (pixel == bits && sourceHeight == targetHeight) slice = slice.slice(0);
    else if (sourceHeight != targetHeight) {
      const temporaryBuffer = util3.allocatePixelBuffer(pixel * targetHeight * 4);
      util3.Vm.resizePixelsWithSeamCarving(item, targetHeight, temporaryBuffer, preserveAlpha);
      slice = util3.allocatePixelBuffer(pixel * targetHeight * 4);
      util3.w.remapRgbaPixels(temporaryBuffer, targetHeight, pixel, slice, [pixel, targetHeight, 0, 1, 0, 1, 0, 0]);
      if (pixel != bits) {
        record = util3.Vm.buildSeamCarvingMap(slice, pixel, targetHeight, preserveAlpha);
        slice = util3.allocatePixelBuffer(bits * targetHeight * 4);
        util3.Vm.resizePixelsWithSeamCarving(record, bits, slice, preserveAlpha);
      }
    } else if (pixel != bits) {
      slice = util3.allocatePixelBuffer(bits * sourceHeight * 4);
      util3.Vm.resizePixelsWithSeamCarving(record, bits, slice, preserveAlpha);
    }
    for (let itemIndex = 0; itemIndex < slice.length; itemIndex += 4)
      if (slice[itemIndex + 3] == 254) slice[itemIndex + 3] = 255;
    return slice;
  };
  util3.Vm.buildSeamCarvingMap = function(items, yPosition, gain, enableTimingLogs) {
    let nowValue = Date.now();
    const bytes = new Uint16Array(yPosition * gain);
    const count = 1;
    util3.Vm.computeSeamEnergyMap(items, yPosition, gain, bytes);
    for (var item = 0; item < gain; item++)
      for (var segmentHeight = 0; segmentHeight < yPosition; segmentHeight++) {
        var addr = item * yPosition + segmentHeight;
        bytes[addr] += Math.floor((65535 - bytes[addr]) * (items[addr * 4 + 3] & 1));
      }
    var sliceStart = Math.ceil(yPosition / count);
    const segmentIndex = new Uint32Array(count);
    const segmentSpan = new Uint32Array(count);
    var sliceStart = Math.floor(yPosition / count);
    for (var itemIndex = 0; itemIndex < count; itemIndex++) segmentSpan[itemIndex] = itemIndex < count - 1 ? sliceStart : yPosition - (count - 1) * sliceStart;
    for (var item = 0; item < gain; item++) {
      var addr = item * yPosition;
      for (var itemIndex = 0; itemIndex < count; itemIndex++) {
        var sliceStart = segmentSpan[itemIndex];
        for (var segmentHeight = 0; segmentHeight < sliceStart; segmentHeight++) segmentIndex[itemIndex] += bytes[addr + segmentHeight];
        addr += sliceStart;
      }
    }
    if (enableTimingLogs) {
      console.log(Date.now() - nowValue, "cost");
      nowValue = Date.now();
    }
    const data = new Uint32Array(yPosition);
    var view = new Uint32Array(yPosition);
    var localResult = new Uint32Array(yPosition * gain);
    for (var segmentHeight = 0; segmentHeight < yPosition; segmentHeight++) {
      localResult[(gain - 1) * yPosition + segmentHeight] = bytes[(gain - 1) * yPosition + segmentHeight];
    }
    for (var item = gain - 2; item >= 0; item--) {
      var alpha = item * yPosition;
      for (var itemIndex = 0; itemIndex < count; itemIndex++) {
        var sliceStart = segmentSpan[itemIndex];
        localResult[alpha] = bytes[alpha] + Math.min(localResult[alpha + yPosition], localResult[alpha + yPosition + 1]);
        for (var segmentHeight = 1; segmentHeight < sliceStart - 1; segmentHeight++) {
          var addr = alpha + segmentHeight;
          localResult[addr] = bytes[addr] + Math.min(localResult[addr + yPosition - 1], Math.min(localResult[addr + yPosition], localResult[addr + yPosition + 1]));
        }
        alpha += sliceStart - 1;
        localResult[alpha] = bytes[alpha] + Math.min(localResult[alpha + yPosition - 1], localResult[alpha + yPosition]);
        alpha++;
      }
    }
    if (enableTimingLogs) {
      console.log(Date.now() - nowValue, "Building M");
      nowValue = Date.now();
    }
    function blend(leftOperand, rightOperand) {
      return leftOperand < rightOperand ? leftOperand : rightOperand;
    }
    function computeSeamStepCost(nIndex, eIndex) {
      const firstFactor = view[nIndex];
      const secondFactor = localResult[eIndex];
      const scaledProduct = ~~(firstFactor * secondFactor * 1e-4);
      return scaledProduct;
    }
    const selectionMask = new Uint8Array(yPosition * gain);
    const weightTable = new Uint32Array(yPosition);
    for (var addr = 0; addr < yPosition; addr++) {
      data[addr] = addr;
      view[addr] = bytes[addr];
    }
    for (var item = 1; item < gain; item++) {
      let index = 0;
      var alpha = item * yPosition;
      for (var itemIndex = 0; itemIndex < count; itemIndex++) {
        var sliceStart = segmentSpan[itemIndex];
        var addr = alpha;
        weightTable[index] = computeSeamStepCost(index, addr);
        const record = weightTable[index] + computeSeamStepCost(index + 1, addr + 1);
        const interpolatedSum = computeSeamStepCost(index, addr + 1) + computeSeamStepCost(index + 1, addr);
        weightTable[index + 1] = blend(record, interpolatedSum);
        for (var segmentHeight = 2; segmentHeight < sliceStart; segmentHeight++) {
          var addr = alpha + segmentHeight;
          var pixel = weightTable[index + segmentHeight - 1] + computeSeamStepCost(index + segmentHeight - 1, addr - 1);
          var entry = weightTable[index + segmentHeight - 2] + computeSeamStepCost(index + segmentHeight - 1, addr - 2) + computeSeamStepCost(index + segmentHeight - 2, addr - 1);
          weightTable[index + segmentHeight] = blend(pixel, entry);
        }
        var segmentHeight = sliceStart - 1;
        while (segmentHeight >= 2) {
          var addr = alpha + segmentHeight;
          var pixel = weightTable[index + segmentHeight - 1] + computeSeamStepCost(index + segmentHeight - 1, addr - 1);
          var entry = weightTable[index + segmentHeight - 2] + computeSeamStepCost(index + segmentHeight - 1, addr - 2) + computeSeamStepCost(index + segmentHeight - 2, addr - 1);
          if (weightTable[index + segmentHeight] == pixel) {
            selectionMask[addr - yPosition] = 1;
            segmentHeight -= 1;
          } else {
            selectionMask[addr - yPosition] = 0;
            selectionMask[addr - yPosition - 1] = 2;
            segmentHeight -= 2;
          }
        }
        var addr = alpha;
        if (segmentHeight == 0) {
          selectionMask[addr - yPosition] = 1;
        } else {
          if (weightTable[index + 1] == record) {
            selectionMask[addr + 1 - yPosition] = 1;
            selectionMask[addr - yPosition] = 1;
          } else {
            selectionMask[addr + 1 - yPosition] = 0;
            selectionMask[addr - yPosition] = 2;
          }
        }
        alpha += sliceStart;
        index += sliceStart;
      }
      util3.Vm.advanceSeamRowMatching(item, yPosition, selectionMask, bytes, data, view, true, nowValue);
    }
    if (enableTimingLogs) {
      console.log(Date.now() - nowValue, "Matching");
      nowValue = Date.now();
    }
    const originalBytes = bytes;
    return [UZIP.adler(items, 0, items.length), items, yPosition, gain, count, segmentSpan, segmentIndex, data, view, selectionMask, originalBytes];
  };
  util3.Vm.resizePixelsWithSeamCarving = function(slice, gain, value, inputFlag) {
    const shift = slice.slice(0);
    const seamCandidate = shift.shift();
    var result = shift.shift();
    const rowCount = shift.shift();
    const shiftStep = shift.shift();
    const channelCount = shift.shift();
    const rowIndex = shift.shift();
    const shiftedValue = shift.shift();
    const shiftValueValue = shift.shift();
    const shiftValue = shift.shift().slice(0);
    const items = shift.shift();
    const fill = shift.shift();
    let nowValue = Date.now();
    const yPosition = Math.abs(rowCount - gain);
    var candidateIndex = Math.floor(yPosition / channelCount);
    const bytes = new Uint32Array(channelCount);
    let count = 0;
    let minShiftWeight = 1e9;
    let index = 0;
    let alpha = 0;
    let pixelOffset = 0;
    for (var stride = 0; stride < channelCount; stride++) bytes[stride] = stride < channelCount - 1 ? candidateIndex : yPosition - (channelCount - 1) * candidateIndex;
    fill.fill(0);
    for (var item = 0; item < rowCount; item++) {
      count = Math.max(count, shiftValue[item]);
      minShiftWeight = Math.min(minShiftWeight, shiftValue[item]);
    }
    for (var stride = 0; stride < channelCount; stride++) {
      const record = rowIndex[stride];
      var candidateIndex = bytes[stride];
      for (let itemIndex = 0; itemIndex < candidateIndex; itemIndex++) {
        let bestAlpha = 0;
        let blend = 1e9;
        for (var item = 0; item < record; item++)
          if (shiftValue[alpha + item] < blend) {
            blend = shiftValue[alpha + item];
            bestAlpha = alpha + item;
          }
        if (gain < rowCount) shiftValue[bestAlpha] = 1e9;
        else shiftValue[bestAlpha] *= 1.2;
        if (pixelOffset < rowCount / 3) index += blend;
        let pixel = shiftValueValue[bestAlpha];
        const entry = fill[pixel];
        const ratio = entry < 65280 ? 65280 : entry + 1;
        if (ratio < 65280) throw "e";
        for (var columnCount = 0; columnCount < shiftStep; columnCount++) {
          var addr = columnCount * rowCount + pixel;
          fill[addr] = ratio;
          pixel += items[addr] - 1;
        }
        pixelOffset++;
      }
      alpha += record;
    }
    if (inputFlag) {
      console.log(Date.now() - nowValue, "Removing best seams");
      nowValue = Date.now();
    }
    function writePixelRGBA(destinationOffset, sourceOffset) {
      const destinationIndex = destinationOffset << 2;
      const sourceIndex = sourceOffset << 2;
      value[destinationIndex] = result[sourceIndex];
      value[destinationIndex + 1] = result[sourceIndex + 1];
      value[destinationIndex + 2] = result[sourceIndex + 2];
      value[destinationIndex + 3] = result[sourceIndex + 3];
    }
    for (var columnCount = 0; columnCount < shiftStep; columnCount++) {
      let valueIndexOffset = 0;
      var addr = columnCount * rowCount;
      for (var item = 0; item < gain; item++, valueIndexOffset++) {
        if (gain < rowCount) {
          while (fill[addr + valueIndexOffset] == 65280) valueIndexOffset++;
          writePixelRGBA(columnCount * gain + item, columnCount * rowCount + valueIndexOffset);
        } else {
          writePixelRGBA(columnCount * gain + item, columnCount * rowCount + valueIndexOffset);
          while (fill[addr + valueIndexOffset] >= 65280) {
            fill[addr + valueIndexOffset]--;
            item++;
            writePixelRGBA(columnCount * gain + item, columnCount * rowCount + valueIndexOffset);
          }
        }
      }
    }
    if (inputFlag) {
      console.log(Date.now() - nowValue, "Shifting image pixels");
      nowValue = Date.now();
    }
  };
  util3.Vm.advanceSeamRowMatching = function(bias, gain, entries, items, blend, alpha) {
    let xPosition = 0;
    let itemIndex = bias * gain;
    while (xPosition < gain) {
      if (entries[itemIndex - gain] == 1) {
        alpha[xPosition] = alpha[xPosition] + items[itemIndex];
        xPosition++;
        itemIndex++;
      } else {
        const blendEntry = blend[xPosition];
        blend[xPosition] = blend[xPosition + 1];
        blend[xPosition + 1] = blendEntry;
        const record = alpha[xPosition];
        alpha[xPosition] = alpha[xPosition + 1] + items[itemIndex];
        alpha[xPosition + 1] = record + items[itemIndex + 1];
        xPosition += 2;
        itemIndex += 2;
      }
    }
  };
  util3.Vm.computeSeamEnergyMap = function(pixelData, bias, rowCount, entries) {
    function alpha(buffer, rowIndex, otherRowIndex) {
      const leftOffset = rowIndex << 2;
      const rightOffset = otherRowIndex << 2;
      const deltaX = buffer[leftOffset] - buffer[rightOffset];
      const deltaY = buffer[leftOffset + 1] - buffer[rightOffset + 1];
      const deltaZ = buffer[leftOffset + 2] - buffer[rightOffset + 2];
      return Math.abs(deltaX) + Math.abs(deltaY) + Math.abs(deltaZ);
    }
    for (var count = 1; count < bias; count++) {
      var blend = alpha(pixelData, count, count - 1);
      entries[count - 1] += blend;
      entries[count] += blend;
    }
    for (var rowIndexChannel = 1; rowIndexChannel < rowCount; rowIndexChannel++) {
      const rowOffset = rowIndexChannel * bias;
      var blend = alpha(pixelData, rowOffset, rowOffset - bias);
      entries[rowOffset] += blend;
      entries[rowOffset - bias] += blend;
      for (var count = 1; count < bias; count++) {
        var addr = rowIndexChannel * bias + count;
        const horizontalBlend = alpha(pixelData, addr, addr - 1);
        const verticalBlend = alpha(pixelData, addr, addr - bias);
        entries[addr - bias] += verticalBlend;
        entries[addr - 1] += horizontalBlend;
        entries[addr] += verticalBlend + horizontalBlend;
      }
    }
    for (var rowIndexChannel = 0; rowIndexChannel < rowCount; rowIndexChannel++) {
      entries[rowIndexChannel * bias] *= 2;
      entries[rowIndexChannel * bias + bias - 1] *= 2;
    }
    for (var addr = 0; addr < entries.length; addr++)
      if (entries[addr] == 0) entries[addr] = 1;
  };
  util3.vanishingPointCodec = /* @__PURE__ */ (function() {
    function randomSeed() {
      return 1953e6 + Math.floor(Math.random() * 999999);
    }
    function bits(firstPoint, secondPoint) {
      const xDifference = secondPoint[0] - firstPoint[0];
      const yDifference = secondPoint[1] - firstPoint[1];
      return xDifference * xDifference + yDifference * yDifference;
    }
    function alpha(minY, minX, rightY, rightX, endX, endY, controlX, controlY) {
      const deltaY = rightY - minY;
      const deltaX = rightX - minX;
      const scale = util3.R.getLineIntersectionParameter(minY, minX, deltaY, deltaX, endX, endY, controlX - endX, controlY - endY);
      const controlPoints = [minY + scale * deltaY, minX + scale * deltaX];
      const segments = scale > 0 ? [
        [
          [minY, minX],
          controlPoints,
          false,
          0,
          1
        ],
        [
          [endX, endY],
          controlPoints,
          false,
          0,
          5
        ]
      ] : [
        [
          [rightY, rightX],
          controlPoints,
          false,
          0,
          1
        ],
        [
          [controlX, controlY],
          controlPoints,
          false,
          0,
          5
        ]
      ];
      return segments;
    }
    function computeFrameAlpha(frameParts, source) {
      const alphaMatrixA = alpha(frameParts[0], frameParts[1], frameParts[2], frameParts[3], frameParts[6], frameParts[7], frameParts[4], frameParts[5]);
      const alphaMatrixB = alpha(frameParts[0], frameParts[1], frameParts[6], frameParts[7], frameParts[2], frameParts[3], frameParts[4], frameParts[5]);
      const pairMatrices = [alphaMatrixA, alphaMatrixB];
      const pairKeyIndices = [alphaMatrixA[0][1], alphaMatrixB[0][1]];
      for (var matchState = 0; matchState < 2; matchState++) {
        const bitSelector = pairKeyIndices[1 - matchState];
        const candidateRow = pairMatrices[matchState];
        if (bits(candidateRow[0][0], bitSelector) < bits(candidateRow[1][0], bitSelector)) {
          var slotSwapTemp = candidateRow[0];
          candidateRow[0] = candidateRow[1];
          candidateRow[1] = slotSwapTemp;
        }
      }
      const resultTuple = [randomSeed(), 0, -1, 0, [0, 0], alphaMatrixA[0], alphaMatrixA[1], alphaMatrixB[0], alphaMatrixB[1]];
      const selectionResult = sortAndIndexTrianglePoints(resultTuple, source);
      const selectedIndex = selectionResult[1][0];
      resultTuple[3] = selectedIndex;
      resultTuple[4] = selectionResult[0][selectedIndex];
      resultTuple[5][3] = resultTuple[6][3] = selectionResult[0].indexOf(resultTuple[5][1]);
      resultTuple[7][3] = resultTuple[8][3] = selectionResult[0].indexOf(resultTuple[7][1]);
      if ((resultTuple[6][3] + 1) % 3 != resultTuple[7][3]) {
        var slotSwapTemp = resultTuple[5];
        resultTuple[5] = resultTuple[7];
        resultTuple[7] = slotSwapTemp;
        var slotSwapTemp = resultTuple[6];
        resultTuple[6] = resultTuple[8];
        resultTuple[8] = slotSwapTemp;
      }
      for (var matchState = 0; matchState < 4; matchState++) resultTuple[5 + matchState][4] = [1, 5, 7, 3][matchState];
      return resultTuple;
    }
    function computeNormalizedFrame(points) {
      const leftPoint = points[5];
      const rightPoint = points[8];
      const bottomPoint = points[6];
      const leftX = leftPoint[0];
      const rightX = rightPoint[0];
      const topY = bottomPoint[0];
      const leftOffsetY = leftPoint[1];
      const rightOffsetY = rightPoint[1];
      const xAtLeft = rightX[0];
      const yAtLeft = rightX[1];
      const deltaYLeft = rightOffsetY[0] - xAtLeft;
      const deltaYRight = rightOffsetY[1] - yAtLeft;
      const ratio2 = util3.R.getLineIntersectionParameter(xAtLeft, yAtLeft, deltaYLeft, deltaYRight, topY[0], topY[1], leftOffsetY[0] - topY[0], leftOffsetY[1] - topY[1]);
      return [leftX[0], leftX[1], xAtLeft, yAtLeft, xAtLeft + ratio2 * deltaYLeft, yAtLeft + ratio2 * deltaYRight, topY[0], topY[1]];
    }
    function coordinatePairEqual(firstPoint, secondPoint) {
      return firstPoint[0] == secondPoint[0] && firstPoint[1] == secondPoint[1];
    }
    function vertexSlotIndexMap(index) {
      return {
        1: 0,
        5: 1,
        7: 2,
        3: 3
      }[index];
    }
    function isCompatibleEdgeDirection(referencePoint, frame, candidates) {
      const offset = frame[5 + vertexSlotIndexMap(referencePoint)];
      const pointDeltaX = offset[1];
      let normalizedRefX = offset[0][0] - pointDeltaX[0];
      let normalizedRefY = offset[0][1] - pointDeltaX[1];
      let refMagnitude = Math.sqrt(normalizedRefX * normalizedRefX + normalizedRefY * normalizedRefY);
      normalizedRefX /= refMagnitude;
      normalizedRefY /= refMagnitude;
      for (let candidateDeltaX = 0; candidateDeltaX < candidates.length; candidateDeltaX++) {
        const candidatePoint = candidates[candidateDeltaX];
        if (candidatePoint[0] != frame[1] && candidatePoint[1] != frame[0]) continue;
        for (let candidateDeltaMagnitude = 0; candidateDeltaMagnitude < 4; candidateDeltaMagnitude++) {
          const candidateDeltaY = candidatePoint[5 + candidateDeltaMagnitude];
          const normalizedCandidateDeltaX = candidateDeltaY[0];
          if (!coordinatePairEqual(pointDeltaX, candidateDeltaY[1])) continue;
          let segmentIndex = normalizedCandidateDeltaX[0] - pointDeltaX[0];
          let candidateDeltaYComponent = normalizedCandidateDeltaX[1] - pointDeltaX[1];
          refMagnitude = Math.sqrt(segmentIndex * segmentIndex + candidateDeltaYComponent * candidateDeltaYComponent);
          segmentIndex /= refMagnitude;
          candidateDeltaYComponent /= refMagnitude;
          const dotProduct = segmentIndex * normalizedRefX + candidateDeltaYComponent * normalizedRefY;
          if (Math.abs(dotProduct - 1) < 1e-7) return true;
        }
      }
      return false;
    }
    function applyCanvasRectNormalization(Y, canvasRect) {
      util3.w.t(Y, canvasRect);
      return canvasRect;
    }
    function collectPlaneSegments(layers, allowedIndicesByLayer) {
      const segments = [];
      for (let layerIndex = 0; layerIndex < layers.length; layerIndex++) {
        const layerEntry = layers[layerIndex];
        const anchors = layerEntry[1];
        for (let pointIndex = 0; pointIndex < anchors.length; pointIndex++) {
          if (allowedIndicesByLayer && allowedIndicesByLayer[layerIndex].indexOf(pointIndex) == -1) continue;
          const coord = anchors[pointIndex];
          const vertexFlags = [];
          const frame = util3.w.rectToQuadTransform(computeNormalizedFrame(coord), new layoutRect3(0, 0, 1, 1));
          for (let sideIndex = 1; sideIndex <= 7; sideIndex += 2) {
            vertexFlags[sideIndex] = isCompatibleEdgeDirection(sideIndex, coord, anchors);
          }
          if (!vertexFlags[1]) {
            if (!vertexFlags[7]) segments.push([applyCanvasRectNormalization(frame, [0, 0]), layerIndex, pointIndex, 0]);
            segments.push([applyCanvasRectNormalization(frame, [0.5, 0]), layerIndex, pointIndex, 1]);
          }
          if (!vertexFlags[3]) {
            if (!vertexFlags[1]) segments.push([applyCanvasRectNormalization(frame, [1, 0]), layerIndex, pointIndex, 2]);
            segments.push([applyCanvasRectNormalization(frame, [1, 0.5]), layerIndex, pointIndex, 3]);
          }
          if (!vertexFlags[5]) {
            if (!vertexFlags[3]) segments.push([applyCanvasRectNormalization(frame, [1, 1]), layerIndex, pointIndex, 4]);
            segments.push([applyCanvasRectNormalization(frame, [0.5, 1]), layerIndex, pointIndex, 5]);
          }
          if (!vertexFlags[7]) {
            if (!vertexFlags[5]) segments.push([applyCanvasRectNormalization(frame, [0, 1]), layerIndex, pointIndex, 6]);
            segments.push([applyCanvasRectNormalization(frame, [0, 0.5]), layerIndex, pointIndex, 7]);
          }
        }
      }
      return segments;
    }
    function polygonSignedArea(coordinates) {
      const lastCoordinateIndex = coordinates.length - 2;
      let signedAreaAccumulator = 0;
      for (let coordinateIndex = 0; coordinateIndex < lastCoordinateIndex; coordinateIndex += 2) signedAreaAccumulator += (coordinates[coordinateIndex + 2] - coordinates[coordinateIndex]) * (coordinates[coordinateIndex + 1] + coordinates[coordinateIndex + 3]);
      signedAreaAccumulator += (coordinates[0] - coordinates[lastCoordinateIndex]) * (coordinates[lastCoordinateIndex + 1] + coordinates[1]);
      return -signedAreaAccumulator * 0.5;
    }
    function noop(unusedValue, ignoredParam, unusedParam, discardedArg) {
    }
    function normalizedDeltaVector(coordinateValues, baseIndex) {
      const horizontalDelta = coordinateValues[baseIndex + 2 & 7] - coordinateValues[baseIndex & 7];
      const verticalDelta = coordinateValues[baseIndex + 3 & 7] - coordinateValues[baseIndex + 1 & 7];
      const inverseLength = 1 / Math.sqrt(horizontalDelta * horizontalDelta + verticalDelta * verticalDelta);
      return [horizontalDelta * inverseLength, verticalDelta * inverseLength];
    }
    function reversePairedSlots(slots) {
      var temporarySlot = slots[2];
      slots[2] = slots[6];
      slots[6] = temporarySlot;
      var temporarySlot = slots[3];
      slots[3] = slots[7];
      slots[7] = temporarySlot;
    }
    function findPerspectiveMatch(minScale, sourcePoints, perspectiveCenter, rotationIndex) {
      if (rotationIndex == null) rotationIndex = 0;
      const targetIndex = sourcePoints[1];
      let pointBuffer = computeNormalizedFrame(sourcePoints);
      let thresholdX = null;
      let rotationOffset;
      let cornerStartOffset;
      let orientationIndex;
      let rectX;
      let rectY;
      var maxDistanceMetric;
      let rectHeight;
      if (targetIndex == 0) {
        if (polygonSignedArea(pointBuffer) < 0) reversePairedSlots(pointBuffer);
        let resultY = 6;
        let edgeLength = pointBuffer[7] + pointBuffer[1];
        for (var minCornerScore = 0; minCornerScore < 6; minCornerScore += 2) {
          const nextEdgeCandidate = pointBuffer[minCornerScore + 1] + pointBuffer[minCornerScore + 3];
          if (nextEdgeCandidate < edgeLength) {
            edgeLength = nextEdgeCandidate;
            resultY = minCornerScore;
          }
        }
        pointBuffer = pointBuffer.slice(resultY).concat(pointBuffer.slice(0, resultY));
        var scaledX = TransformTool2.CropTransformToolBase.calculatePerspectiveRatio(pointBuffer, perspectiveCenter[0], perspectiveCenter[1]);
        const bestDifference = Math.sqrt(bits(pointBuffer, pointBuffer.slice(2)));
        const bestRotation = Math.sqrt(bits(pointBuffer.slice(4), pointBuffer.slice(6)));
        var maxDistanceMetric = (bestDifference + bestRotation) * 0.5;
        return [pointBuffer, new layoutRect3(0, 0, maxDistanceMetric, maxDistanceMetric / scaledX)];
      }
      for (var minCornerScore = 0; minCornerScore < minScale.length && thresholdX == null; minCornerScore++) {
        rotationOffset = minScale[minCornerScore][1];
        for (var slotIndex = 0; slotIndex < rotationOffset.length && thresholdX == null; slotIndex++)
          if (rotationOffset[slotIndex][0] == targetIndex) thresholdX = rotationOffset[slotIndex];
      }
      let matchedPoint = findPerspectiveMatch(minScale, thresholdX, perspectiveCenter, rotationIndex + 1);
      const matchedPointBuffer = matchedPoint[0];
      matchedPoint = matchedPoint[1];
      for (var minCornerScore = 0; minCornerScore < 8; minCornerScore += 2) {
        const referenceCornerX = matchedPointBuffer[minCornerScore & 7];
        const differenceX = matchedPointBuffer[minCornerScore + 1 & 7];
        const differenceY = matchedPointBuffer[minCornerScore + 2 & 7];
        const differenceZ = matchedPointBuffer[minCornerScore + 3 & 7];
        for (var slotIndex = 0; slotIndex < 8; slotIndex += 2) {
          const distanceX = pointBuffer[slotIndex];
          const sourceCornerY = pointBuffer[slotIndex + 1];
          const nextCornerX = pointBuffer[slotIndex + 2 & 7];
          const scaleRatio = pointBuffer[slotIndex + 3 & 7];
          const cornerMatchError = Math.abs(util3.R.interpolateCyclicAngle(referenceCornerX, differenceX, differenceY, differenceZ, distanceX, sourceCornerY)) + Math.abs(util3.R.interpolateCyclicAngle(referenceCornerX, differenceX, differenceY, differenceZ, nextCornerX, scaleRatio));
          if (cornerMatchError <= 30) {
            cornerStartOffset = slotIndex;
            orientationIndex = minCornerScore;
          }
        }
      }
      const matchedDirectionVector = normalizedDeltaVector(matchedPointBuffer, orientationIndex);
      const mappedPoint = normalizedDeltaVector(pointBuffer, cornerStartOffset);
      const directionDeltaX = matchedDirectionVector[0] - mappedPoint[0];
      const rotatedIndex = matchedDirectionVector[1] - mappedPoint[1];
      const directionDifferenceSquared = directionDeltaX * directionDeltaX + rotatedIndex * rotatedIndex;
      if (directionDifferenceSquared < 1e-3) {
        reversePairedSlots(pointBuffer);
        cornerStartOffset = {
          0: 6,
          2: 4,
          4: 2,
          6: 0
        }[cornerStartOffset];
      }
      while (cornerStartOffset != (orientationIndex + 4 & 7)) {
        pointBuffer.unshift(pointBuffer.pop());
        cornerStartOffset = cornerStartOffset + 1 & 7;
      }
      var scaledX = TransformTool2.CropTransformToolBase.calculatePerspectiveRatio(pointBuffer, perspectiveCenter[0], perspectiveCenter[1]);
      let perspectiveTransform = util3.w.rectToQuadTransform(matchedPointBuffer, matchedPoint);
      perspectiveTransform = util3.w.invertTransformOrBuffer(perspectiveTransform);
      const matchedCornerX = [pointBuffer[cornerStartOffset], pointBuffer[cornerStartOffset + 1], pointBuffer[cornerStartOffset + 2 & 7], pointBuffer[cornerStartOffset + 3 & 7]];
      util3.w.t(perspectiveTransform, matchedCornerX);
      const transformedBounds = util3.R.computeBoundingBox(matchedCornerX);
      if (orientationIndex == 0 || orientationIndex == 4) {
        maxDistanceMetric = transformedBounds.width;
        rectHeight = maxDistanceMetric / scaledX;
        rectX = transformedBounds.x;
        rectY = transformedBounds.y + (orientationIndex == 0 ? -rectHeight : 0);
      } else {
        rectHeight = transformedBounds.height;
        maxDistanceMetric = rectHeight * scaledX;
        rectY = transformedBounds.y;
        rectX = transformedBounds.x + (orientationIndex == 6 ? -maxDistanceMetric : 0);
      }
      return [pointBuffer, new layoutRect3(rectX, rectY, maxDistanceMetric, rectHeight)];
    }
    function buildNormalizedPlaneQuad(frameItems, overlay) {
      function appendPlaneEdgeSegment(baseItem, firstItem, secondItem, appendedItem) {
        const normalizedItems = applyCanvasRectNormalization(baseItem, [firstItem, secondItem]);
        normalizedItems.push(appendedItem);
        return normalizedItems;
      }
      const results = [];
      for (let frameIndex = 0; frameIndex < frameItems.length; frameIndex++) {
        const frame = frameItems[frameIndex];
        const subItems = frame[1];
        for (let subIndex = 0; subIndex < subItems.length; subIndex++) {
          const subItem = subItems[subIndex];
          const computed = findPerspectiveMatch(frameItems, subItem, overlay);
          const leftEdge = computed[0];
          const subRect = util3.w.rectToQuadTransform(leftEdge, new layoutRect3(0, 0, 1, 1));
          results.push(appendPlaneEdgeSegment(subRect, 0.5, 0, 1));
          results.push(appendPlaneEdgeSegment(subRect, 1, 0.5, 3));
          results.push(appendPlaneEdgeSegment(subRect, 0.5, 1, 5));
          results.push(appendPlaneEdgeSegment(subRect, 0, 0.5, 7));
          results.push(appendPlaneEdgeSegment(subRect, 0.5, 0.5, [computed ? (computed[1].width / computed[1].height).toFixed(2) : ""].join(", ")));
        }
      }
      return results;
    }
    function findConnectedPlanes(sources, unusedPairFilters, queryState, config) {
      const matchedIndices = [unusedPairFilters];
      const seenTargets = [unusedPairFilters];
      while (true) {
        const indexBucket = [];
        for (var candidateTargetIndex = 0; candidateTargetIndex < sources.length; candidateTargetIndex++) {
          var filterFunction = sources[candidateTargetIndex];
          const unusedFlag = false;
          for (let targetIndex = 0; targetIndex < matchedIndices.length; targetIndex++) {
            if (filterFunction[1] == sources[matchedIndices[targetIndex]][0] || filterFunction[0] == sources[matchedIndices[targetIndex]][1]) indexBucket.push(candidateTargetIndex);
          }
        }
        const bailoutCount = matchedIndices.length;
        for (var candidateTargetIndex = 0; candidateTargetIndex < indexBucket.length; candidateTargetIndex++) {
          const targetIndexValue = indexBucket[candidateTargetIndex];
          var filterFunction = sources[targetIndexValue];
          if (seenTargets.indexOf(targetIndexValue) != -1) continue;
          seenTargets.push(targetIndexValue);
          const resultFlags = findPerspectiveMatch([
            [10, sources]
          ], filterFunction, config);
          if (resultFlags[1].intersectsRect(queryState)) matchedIndices.push(targetIndexValue);
        }
        if (bailoutCount == matchedIndices.length) break;
      }
      return matchedIndices;
    }
    function blend(startPoint, endPoint, weights) {
      const startCoeff = weights[0];
      const endCoeff = weights[1];
      const deltaX = endPoint.x - startPoint[0];
      const deltaY = endPoint.y - startPoint[1];
      const blendFactor = util3.R.getLineIntersectionParameter(startPoint[0], startPoint[1], deltaX, deltaY, endCoeff[0], endCoeff[1], startCoeff[0] - endCoeff[0], startCoeff[1] - endCoeff[1]);
      return [startPoint[0] + blendFactor * deltaX, startPoint[1] + blendFactor * deltaY];
    }
    function dragPlaneHandleVertex(sourceFrame, indexer, targetFrame) {
      sourceFrame = util3.C(sourceFrame);
      const channel = sourceFrame[indexer[1]][1][indexer[2]];
      const isHighShift = indexer[3] >= 8;
      const subChannelIndex = indexer[3] & 7;
      if ((subChannelIndex & 1) == 0) return sourceFrame;
      const channelOffset = vertexSlotIndexMap(subChannelIndex);
      if (subChannelIndex == 1 || subChannelIndex == 7) {
        var sourceChannel = channel[5 + channelOffset];
        const otherChannel = channel[5 + 2 - channelOffset];
        var destinationChannel = channel[5 + (subChannelIndex == 1 ? 3 : 1)];
        const referenceComponent = channel[5 + (subChannelIndex == 1 ? 1 : 3)];
        var sourceComponent = sourceChannel[1];
        var blendedComponent = blend(sourceComponent, targetFrame, otherChannel);
        if (!isHighShift && bits(blendedComponent, otherChannel[1]) < bits(referenceComponent[0], otherChannel[1])) return sourceFrame;
        sourceChannel[0] = otherChannel[0] = blendedComponent;
        destinationChannel[0] = blend(sourceComponent, targetFrame, destinationChannel);
      } else {
        var destinationChannel = channel[5 + channelOffset];
        var sourceComponent = destinationChannel[1];
        var sourceChannel = channel[5 + (subChannelIndex == 3 ? 0 : 2)];
        var blendedComponent = blend(sourceComponent, targetFrame, sourceChannel);
        if (!isHighShift && bits(blendedComponent, sourceChannel[1]) > bits(sourceChannel[0], sourceChannel[1])) return sourceFrame;
        if (Math.sign(sourceChannel[1][0] - sourceChannel[0][0]) != Math.sign(sourceChannel[1][0] - blendedComponent[0])) return sourceFrame;
        destinationChannel[0] = blendedComponent;
      }
      return sourceFrame;
    }
    function ratio(firstPoint, secondPoint, targetPoint) {
      const deltaX = secondPoint[0] - firstPoint[0];
      const deltaY = secondPoint[1] - firstPoint[1];
      const lineRatio = util3.R.getLineIntersectionParameter(targetPoint[0], targetPoint[1], -deltaY, deltaX, firstPoint[0], firstPoint[1], deltaX, deltaY);
      return [targetPoint[0] - deltaY * lineRatio, targetPoint[1] + deltaX * lineRatio];
    }
    function segmentToSegmentRatioPoints(startPoint, otherPoint, otherSegment) {
      const startOffset = otherSegment[0];
      const endOffset = otherSegment[1];
      const ratioResultStart = ratio(startPoint, otherPoint, otherSegment);
      const ratioResultEnd = ratioResultStart[0];
      const ratioStart = ratioResultStart[1];
      const intersectPoint = ratio(startPoint, otherSegment, otherPoint);
      const tValue = util3.R.getLineIntersectionParameter(ratioResultEnd, ratioStart, startOffset - ratioResultEnd, endOffset - ratioStart, otherPoint[0], otherPoint[1], intersectPoint[0] - otherPoint[0], intersectPoint[1] - otherPoint[1]);
      return [ratioResultEnd + (startOffset - ratioResultEnd) * tValue, ratioStart + (endOffset - ratioStart) * tValue];
    }
    function sortAndIndexTrianglePoints(pointsMatrix, sortThreshold) {
      const firstPoint = pointsMatrix[5][1];
      const secondPoint = pointsMatrix[7][1];
      const thirdPoint = segmentToSegmentRatioPoints(firstPoint, secondPoint, sortThreshold);
      const sortedPoints = [firstPoint, secondPoint, thirdPoint];
      sortedPoints.sort(function(leftArray, rightArray) {
        return leftArray[0] - rightArray[0];
      });
      if (polygonSignedArea([sortedPoints[0][0], sortedPoints[0][1], sortedPoints[1][0], sortedPoints[1][1], sortedPoints[2][0], sortedPoints[2][1]]) < 0) {
        const swapCandidate = sortedPoints[1];
        sortedPoints[1] = sortedPoints[2];
        sortedPoints[2] = swapCandidate;
      }
      const originalIndices = [sortedPoints.indexOf(firstPoint), sortedPoints.indexOf(secondPoint), sortedPoints.indexOf(thirdPoint)];
      return [sortedPoints, originalIndices];
    }
    function tearOffAdjacentPlane(treeState, entries, transitionKey) {
      treeState = util3.C(treeState);
      const childIndex = entries[1];
      const childNode = treeState[childIndex][1][entries[2]];
      const mode = entries[3];
      if ((mode & 1) != 1) return treeState;
      const keyIndex = sortAndIndexTrianglePoints(childNode, transitionKey);
      const startValue = keyIndex[1][2];
      const endValue = keyIndex[0][startValue];
      const nodeTemplate = util3.C(childNode);
      treeState[childIndex][1].push(nodeTemplate);
      nodeTemplate[0] = randomSeed();
      nodeTemplate[1] = childNode[0];
      nodeTemplate[2] = -10 + mode;
      nodeTemplate[3] = startValue;
      nodeTemplate[4] = endValue;
      if (mode == 1 || mode == 5) {
        nodeTemplate[7][3] = nodeTemplate[8][3] = startValue;
        nodeTemplate[7][1] = nodeTemplate[8][1] = endValue;
        if (mode == 5) {
          nodeTemplate[5][0] = nodeTemplate[7][0] = childNode[6][0];
          nodeTemplate[8][0] = computeNormalizedFrame(childNode).slice(4, 6);
        }
      } else {
        nodeTemplate[5][3] = nodeTemplate[6][3] = startValue;
        nodeTemplate[5][1] = nodeTemplate[6][1] = endValue;
        if (mode == 3) {
          nodeTemplate[5][0] = nodeTemplate[7][0] = childNode[8][0];
          nodeTemplate[6][0] = computeNormalizedFrame(childNode).slice(4, 6);
        }
      }
      return treeState;
    }
    function extendPlaneEdgeHandle(sourceFrame, contextArray, indexHint) {
      sourceFrame = util3.C(sourceFrame);
      const childIndex = contextArray[1];
      const row = sourceFrame[childIndex][1][contextArray[2]];
      const derivedOffset = row[2] + 10;
      const qualityFunction = derivedOffset + 4 & 7;
      const shouldUseAlternate = derivedOffset == 1 || derivedOffset == 5;
      const altSelector = row[5 + vertexSlotIndexMap(shouldUseAlternate ? 7 : 1)][1];
      const firstCandidate = row[5 + vertexSlotIndexMap(qualityFunction)][0];
      const secondCandidate = row[5 + vertexSlotIndexMap(derivedOffset)][0];
      row[2] = (shouldUseAlternate ? 90 : 0) + (bits(firstCandidate, altSelector) < bits(secondCandidate, altSelector) ? 180 : 0);
      const computedTable = computeFrameAlpha(computeNormalizedFrame(row), indexHint);
      for (let loopArray = 5; loopArray < 9; loopArray++) row[loopArray] = computedTable[loopArray];
      return sourceFrame;
    }
    function intervalBandIntersection(intervals, lowerBound, upperBound) {
      const halfLength = intervals.length >> 1;
      let previousSlope;
      let minDistance = intervals[2 * halfLength - 3] - upperBound;
      let maxDistance = intervals[2 * halfLength - 2] - lowerBound;
      let upperDelta = intervals[2 * halfLength - 1] - upperBound;
      let isAbove = false;
      let intersectionCount = 0;
      for (var currentDistance = 0; currentDistance < halfLength; currentDistance++) {
        previousSlope = maxDistance;
        minDistance = upperDelta;
        maxDistance = intervals[2 * currentDistance] - lowerBound;
        upperDelta = intervals[2 * currentDistance + 1] - upperBound;
        if (minDistance == upperDelta) continue;
        isAbove = upperDelta > minDistance;
      }
      for (var currentDistance = 0; currentDistance < halfLength; currentDistance++) {
        previousSlope = maxDistance;
        minDistance = upperDelta;
        maxDistance = intervals[2 * currentDistance] - lowerBound;
        upperDelta = intervals[2 * currentDistance + 1] - upperBound;
        if (minDistance < 0 && upperDelta < 0) continue;
        if (minDistance > 0 && upperDelta > 0) continue;
        if (previousSlope < 0 && maxDistance < 0) continue;
        if (minDistance == upperDelta && Math.min(previousSlope, maxDistance) <= 0) return true;
        if (minDistance == upperDelta) continue;
        const previousSegmentDelta = previousSlope + (maxDistance - previousSlope) * -minDistance / (upperDelta - minDistance);
        if (previousSegmentDelta == 0) return true;
        if (previousSegmentDelta > 0) intersectionCount++;
        if (minDistance == 0 && isAbove && upperDelta > minDistance) intersectionCount--;
        if (minDistance == 0 && !isAbove && upperDelta < minDistance) intersectionCount--;
        isAbove = upperDelta > minDistance;
      }
      return (intersectionCount & 1) == 1;
    }
    function hitTestPlaneVertex(items, filters, query, context, positions) {
      let result = null;
      for (let rowIndex = 0; rowIndex < items.length; rowIndex++) {
        const row = items[rowIndex][1];
        for (let colIndex = 0; colIndex < row.length; colIndex++) {
          const element = computeNormalizedFrame(row[colIndex]);
          if (intervalBandIntersection(element, filters, query) || positions && positions[0] == rowIndex && positions[1] == colIndex && result == null) {
            result = [rowIndex, colIndex];
            if (context) {
              const computedPair = findPerspectiveMatch(items, row[colIndex], context);
              let transformed = util3.w.rectToQuadTransform(computedPair[0], computedPair[1]);
              const payload = [filters, query];
              transformed = util3.w.invertTransformOrBuffer(transformed);
              util3.w.t(transformed, payload);
              result.push(payload);
            }
          }
        }
      }
      return result;
    }
    function clearSelectedPlaneFlags(sourceList, filterList) {
      for (var elementIndex = 0; elementIndex < sourceList.length; elementIndex++) {
        const subList = sourceList[elementIndex][1];
        const allowedList = filterList[elementIndex];
        if (allowedList.length == 0) continue;
        const resultList = collectSeededEntryIds(subList, allowedList);
        for (let itemIndex = 0; itemIndex < subList.length; itemIndex++) {
          if (resultList.indexOf(subList[itemIndex][0]) != -1) {
            subList.splice(itemIndex, 1);
            itemIndex--;
          }
        }
      }
      for (var elementIndex = 0; elementIndex < sourceList.length; elementIndex++)
        if (sourceList[elementIndex][1].length == 0) {
          sourceList.splice(elementIndex, 1);
          elementIndex--;
        }
      return sourceList;
    }
    function collectSeededEntryIds(entriesFactor, seedIndexes) {
      const collectedIds = [];
      for (let pass = 0; pass < 10; pass++)
        for (let entryIndexValue = 0; entryIndexValue < entriesFactor.length; entryIndexValue++) {
          const entryAmount = entriesFactor[entryIndexValue];
          if (seedIndexes.indexOf(entryIndexValue) != -1 || collectedIds.indexOf(entryAmount[1]) != -1) {
            if (collectedIds.indexOf(entryAmount[0]) == -1) collectedIds.push(entryAmount[0]);
          }
        }
      return collectedIds;
    }
    function parseVanishingPointVpe(sourceText) {
      const lines = readUint163.readAsciiString(sourceText, 0, sourceText.length);
      var sourceLines = lines.split("\n").slice(1);
      function nextFloat() {
        return parseFloat(sourceLines.shift());
      }
      function readFloatPairAndSkip() {
        const results = [nextFloat(), nextFloat()];
        skipBy(1);
        return results;
      }
      function skipBy(shiftCount) {
        for (let shiftIndex = 0; shiftIndex < shiftCount; shiftIndex++) sourceLines.shift();
      }
      const rows = [];
      const rowCount = nextFloat();
      for (let columnCount = 0; columnCount < rowCount; columnCount++) {
        const xValue = nextFloat();
        const bValue = nextFloat();
        const cellList = [];
        rows.push([xValue, cellList]);
        for (let elementIndex = 0; elementIndex < bValue; elementIndex++) {
          const firstValue = nextFloat();
          const secondValue = nextFloat();
          const thirdValue = nextFloat();
          const flagValue = nextFloat();
          const elementValuePair = readFloatPairAndSkip();
          const cellRecord = [firstValue, secondValue, thirdValue, flagValue, elementValuePair];
          cellList.push(cellRecord);
          for (let groupIndex = 0; groupIndex < 4; groupIndex++) {
            const subgroupA = readFloatPairAndSkip();
            const groupValuePair = readFloatPairAndSkip();
            const isPrimary = nextFloat() == 1;
            const yValue = nextFloat();
            const errorCode = nextFloat();
            cellRecord.push([subgroupA, groupValuePair, isPrimary, yValue, errorCode]);
          }
        }
      }
      return rows;
    }
    function serializeVanishingPointVpe(frames) {
      function pushCoordinatePairLines(tuple) {
        lines.push(tuple[0], tuple[1], "");
      }
      var lines = ["tNaF203"];
      lines.push(frames.length);
      for (let frameIndex = 0; frameIndex < frames.length; frameIndex++) {
        lines.push(frames[frameIndex][0]);
        const sublist = frames[frameIndex][1];
        lines.push(sublist.length);
        for (let elementIndex = 0; elementIndex < sublist.length; elementIndex++) {
          const element = sublist[elementIndex];
          lines.push(element[0], element[1], element[2], element[3]);
          pushCoordinatePairLines(element[4]);
          for (let pairIndex = 0; pairIndex < 4; pairIndex++) {
            const segment = element[5 + pairIndex];
            pushCoordinatePairLines(segment[0]);
            pushCoordinatePairLines(segment[1]);
            lines.push(segment[2] ? 1 : 0, segment[3], segment[4]);
          }
        }
      }
      const text = lines.join("\n");
      const buffer = new Uint8Array(text.length);
      readUint163.writeAsciiString(buffer, 0, text);
      return buffer;
    }
    return {
      parseFormatData: parseVanishingPointVpe,
      decodeContainerData: serializeVanishingPointVpe,
      a7X: computeNormalizedFrame,
      aAl: computeFrameAlpha,
      getPlaneSegments: collectPlaneSegments,
      auB: dragPlaneHandleVertex,
      KB: buildNormalizedPlaneQuad,
      isStandalonePlaneCornerHandle: function(lookupTable, entry) {
        return entry && (entry[3] & 1) == 0 && lookupTable[entry[1]][1].length == 1;
      },
      isPlaneEdgeMidpointHandle: function(_unused, state) {
        return state && (state[3] & 1) == 1;
      },
      vl: findPerspectiveMatch,
      ayR: tearOffAdjacentPlane,
      amH: extendPlaneEdgeHandle,
      aKY: clearSelectedPlaneFlags,
      getSeededEntryIds: collectSeededEntryIds,
      findPlaneVertexHit: hitTestPlaneVertex,
      mq: findConnectedPlanes
    };
  })();
  util3.ab_ = (function() {
    var count = 0;
    var index = 0;
    var alpha = 15;
    var sampleCount = 256;
    function result(prefixSums, stride, endOffset, startOffset, count2, rowIndex) {
      const lastRowBase = (count2 - 1) * stride;
      const rowBase = rowIndex * stride;
      return prefixSums[rowBase + startOffset] - prefixSums[rowBase + endOffset - 1] - prefixSums[lastRowBase + startOffset] + prefixSums[lastRowBase + endOffset - 1];
    }
    var roundValue = Math.round(alpha / 8);
    var entries = [];
    function accumulateLineCentroids(objects, entries2) {
      for (let rowIndex = 0; rowIndex < entries2.length; rowIndex++) {
        const entry = entries2[rowIndex];
        let accumulatedY = 0;
        let accumulatedX = 0;
        const rowLength = objects[entry.aD3];
        const rowOffset = rowLength.IJ;
        const columnIndex = rowLength.LE;
        const gridSize = rowLength.Gl;
        for (let currentRadius = -alpha; currentRadius <= alpha; currentRadius++)
          for (let currentAngleOffset = -alpha; currentAngleOffset <= alpha; currentAngleOffset++) {
            const col = currentAngleOffset + entry.aMW;
            const row = currentRadius + entry.ao3;
            if (currentAngleOffset * currentAngleOffset + currentRadius * currentRadius > alpha * alpha || col < 0 || row < 0 || col >= columnIndex || row >= columnIndex) continue;
            const sampleValue = rowOffset[row * columnIndex + col];
            accumulatedY += currentAngleOffset * sampleValue;
            accumulatedX += currentRadius * sampleValue;
          }
        entry.ui = Math.atan2(accumulatedX, accumulatedY);
      }
    }
    function sampleIndexFunction(xCoordinate, yCoordinate, width, height, padding) {
      const xCenter = ~~(xCoordinate + 0.5);
      const yCenter = ~~(yCoordinate + 0.5);
      return result(width, height, xCenter - roundValue, xCenter + roundValue, yCenter - roundValue, yCenter + roundValue);
    }
    function computePlaneAlignmentScore(frameIndex, frameList, unusedParameter, alphaClamp, entryIndex) {
      count = alphaClamp;
      index = entryIndex;
      if (entries.length == 0) {
        let computeSegmentLengthSq = function(hu) {
          const firstCoordinateDelta = hu[0] - hu[2];
          const secondCoordinateDelta = hu[1] - hu[3];
          return firstCoordinateDelta * firstCoordinateDelta + secondCoordinateDelta * secondCoordinateDelta;
        }, sampleStandardNormal = function() {
          let firstUniform = 0;
          let secondUniform = 0;
          while (firstUniform === 0) firstUniform = randomState.get();
          while (secondUniform === 0) secondUniform = randomState.get();
          return Math.sqrt(-2 * Math.log(firstUniform)) * Math.cos(2 * Math.PI * secondUniform);
        };
        var randomState = new util3.v.seededHashRng(16200817);
        const randomA = 8;
        let randomSampleIndex = 0;
        const randomGenerator = sampleStandardNormal;
        const temporaryScore = [];
        while (randomSampleIndex != sampleCount) {
          var entryRComponent = Math.max(-alpha, Math.min(alpha, randomGenerator() * randomA));
          var entryUComponent = Math.max(-alpha, Math.min(alpha, randomGenerator() * randomA));
          var entryGComponent = Math.max(-alpha, Math.min(alpha, randomGenerator() * randomA));
          var entrySComponent = Math.max(-alpha, Math.min(alpha, randomGenerator() * randomA));
          const deltaRminusG = entryRComponent - entryGComponent;
          const deltaUminusS = entryUComponent - entrySComponent;
          const deltaHypotenuseCheck = Math.sqrt(deltaRminusG * deltaRminusG + deltaUminusS * deltaUminusS);
          if (deltaHypotenuseCheck < 3 || deltaHypotenuseCheck > 12) continue;
          entries.push(entryRComponent, entryUComponent, entryGComponent, entrySComponent);
          randomSampleIndex++;
        }
      }
      const scratchValue = 20;
      for (let entryPositionByte = 0; entryPositionByte < frameList.length; entryPositionByte++) {
        const entryRecord = frameList[entryPositionByte];
        const qSelector = frameIndex[entryRecord.aD3];
        const paramC = qSelector.am6;
        var unusedParameter = qSelector.IJ;
        var alphaClamp = qSelector.LE;
        var entryIndex = qSelector.Gl;
        const angleCos = entryRecord.aMW;
        const angleOffsetCos = entryRecord.ao3;
        const angle = entryRecord.ui;
        const rotationResultR = Math.cos(angle);
        const rotationResultG = Math.sin(angle);
        const rotationOutputR = new Uint8Array(sampleCount >>> 3);
        entryRecord.Kg = rotationOutputR;
        for (let rotationOutputU = 0; rotationOutputU < sampleCount; rotationOutputU++) {
          const rotationOutputB = rotationOutputU * 4;
          var entryRComponent = entries[rotationOutputB + 0];
          var entryUComponent = entries[rotationOutputB + 1];
          var entryGComponent = entries[rotationOutputB + 2];
          var entrySComponent = entries[rotationOutputB + 3];
          const rotatedTComponent = rotationResultR * entryRComponent - rotationResultG * entryUComponent;
          const rotatedVComponent = rotationResultG * entryRComponent + rotationResultR * entryUComponent;
          const rotatedUComponent = rotationResultR * entryGComponent - rotationResultG * entrySComponent;
          const rotatedWComponent = rotationResultG * entryGComponent + rotationResultR * entrySComponent;
          const firstScore = sampleIndexFunction(angleCos + rotatedTComponent, angleOffsetCos + rotatedVComponent, paramC, alphaClamp, entryIndex);
          const secondScore = sampleIndexFunction(angleCos + rotatedUComponent, angleOffsetCos + rotatedWComponent, paramC, alphaClamp, entryIndex);
          rotationOutputR[rotationOutputU >>> 3] |= (firstScore < secondScore ? 0 : 1) << (rotationOutputU & 7);
        }
      }
    }
    return {
      a2x: accumulateLineCentroids,
      ast: computePlaneAlignmentScore
    };
  })();
  util3.a8X = /* @__PURE__ */ (function() {
    function rankCandidatePlanes(sourceList, maxResults) {
      const overwrittenValue = [
        [9]
      ];
      const unusedValue = Date.now();
      let results = [];
      for (let gridIndex = 0; gridIndex < sourceList.length; gridIndex++) {
        const step = sourceList[gridIndex];
        const baseRadius = step.am6;
        const dimensions = step.LE;
        const innerRadius = step.Gl;
        const halfSize = 9;
        const innerStride = 1;
        const margin = 24;
        if (baseRadius == null) continue;
        const scaleFactor = new Float32Array(dimensions * innerRadius);
        const weightScale = new Uint8Array(dimensions * innerRadius);
        const halfStep = halfSize >>> 1;
        const threshold = halfStep >>> 1;
        const valueScale = Math.round(halfSize / 3);
        if (valueScale != halfSize / 3) throw "e";
        const invSquaredRadius = 1 / (halfSize * halfSize);
        const resultPropertyKey = 1.2 * (halfSize / 9);
        for (var xOffset = halfStep + 1; xOffset < innerRadius - halfStep; xOffset += innerStride)
          for (var yOffset = halfStep + 1; yOffset < dimensions - halfStep; yOffset += innerStride) {
            const count = util3.sumIntegralRect(baseRadius, dimensions, yOffset - threshold, yOffset + threshold, xOffset - halfStep, xOffset + halfStep) - 3 * util3.sumIntegralRect(baseRadius, dimensions, yOffset - threshold, yOffset + threshold, xOffset - halfStep + valueScale, xOffset + halfStep - valueScale);
            const upperBound = util3.sumIntegralRect(baseRadius, dimensions, yOffset - halfStep, yOffset + halfStep, xOffset - threshold, xOffset + threshold) - 3 * util3.sumIntegralRect(baseRadius, dimensions, yOffset - halfStep + valueScale, yOffset + halfStep - valueScale, xOffset - threshold, xOffset + threshold);
            const leftDistance = yOffset - halfStep + 1;
            const rightDistance = yOffset + halfStep - 1;
            const candidateScoreA = xOffset - halfStep + 1;
            const candidateScoreB = xOffset + halfStep - 1;
            const frontDistance = util3.sumIntegralRect(baseRadius, dimensions, leftDistance, yOffset - 1, candidateScoreA, xOffset - 1) + util3.sumIntegralRect(baseRadius, dimensions, yOffset + 1, rightDistance, xOffset + 1, candidateScoreB) - util3.sumIntegralRect(baseRadius, dimensions, yOffset + 1, rightDistance, candidateScoreA, xOffset - 1) - util3.sumIntegralRect(baseRadius, dimensions, leftDistance, yOffset - 1, xOffset + 1, candidateScoreB);
            const spanWidth = (upperBound * count - 0.9 * frontDistance * (0.9 * frontDistance)) * (invSquaredRadius * invSquaredRadius);
            scaleFactor[xOffset * dimensions + yOffset] = Math.abs(spanWidth);
            weightScale[xOffset * dimensions + yOffset] = spanWidth < 0 ? 0 : 1;
          }
        const rowStride = dimensions * innerStride;
        for (var xOffset = margin; xOffset < innerRadius - margin; xOffset += innerStride)
          for (var yOffset = margin; yOffset < dimensions - margin; yOffset += innerStride) {
            const xCoord = xOffset * dimensions + yOffset;
            const yCoord = scaleFactor[xCoord];
            if (yCoord < 16) continue;
            if (scaleFactor[xCoord - innerStride] >= yCoord || scaleFactor[xCoord + innerStride] >= yCoord) continue;
            if (scaleFactor[xCoord - rowStride - innerStride] >= yCoord || scaleFactor[xCoord - rowStride] >= yCoord || scaleFactor[xCoord - rowStride + innerStride] >= yCoord) continue;
            if (scaleFactor[xCoord + rowStride - innerStride] >= yCoord || scaleFactor[xCoord + rowStride] >= yCoord || scaleFactor[xCoord + rowStride + innerStride] >= yCoord) continue;
            results.push({
              x: ~~(yOffset * step.s_ + 0.5),
              y: ~~(xOffset * step.s_ + 0.5),
              aMW: yOffset,
              ao3: xOffset,
              aD3: gridIndex,
              n: yCoord,
              amQ: weightScale[xCoord],
              curveOptBlendFactor: resultPropertyKey
            });
          }
      }
      if (maxResults != null) {
        results.sort(function(leftItem, rightItem) {
          return rightItem.n - leftItem.n;
        });
        results = results.slice(0, maxResults);
      }
      return results;
    }
    return {
      alp: rankCandidatePlanes
    };
  })();
  util3.featureAlignSolver = {};
  util3.featureAlignSolver.alignAndVisualizeFramePair = function(inputFrames) {
    const frameCount = inputFrames.length;
    const keypointSets = util3.featureAlignSolver.extractSurfOrbFeatureDescriptors(inputFrames, false);
    const startIndex = 0;
    const endIndex = 1;
    throw "e";
    const transformedPoints = [];
    for (var pointIndex = 0; pointIndex < frameCount; pointIndex++) transformedPoints[pointIndex] = util3.featureAlignSolver.buildDescriptorIndex(keypointSets[pointIndex]);
    const baseTransform = inputFrames[0][1];
    const queryKeypoint = util3.featureAlignSolver.match(keypointSets[startIndex], keypointSets[endIndex], transformedPoints[endIndex]);
    console.log(queryKeypoint.length);
    let clampLength = Math.max(Math.min(queryKeypoint.length, 40), queryKeypoint.length * 0.54);
    clampLength = Math.min(clampLength, 200);
    const leftKeypoint = queryKeypoint.slice(0, clampLength);
    const slicePoints = util3.lG.a4a(keypointSets[startIndex], keypointSets[endIndex], leftKeypoint, baseTransform.width, baseTransform.height);
    const offsetTransform = util3.lG.aji(slicePoints, [0, 0, 0], 1);
    const halfWidth = baseTransform.width / 2;
    const halfHeight = baseTransform.height / 2;
    const scaleFactor = 1 / Math.max(halfWidth, halfHeight);
    for (var pointIndex = 0; pointIndex < 1; pointIndex++) {
      const xOffset = leftKeypoint[pointIndex];
      const yOffset = keypointSets[startIndex][xOffset[0]];
      const rightKeypoint = keypointSets[endIndex][xOffset[1]];
      const transformMatrix = util3.lG.an1(offsetTransform, scaleFactor * (yOffset.x - halfWidth), scaleFactor * (yOffset.y - halfHeight), scaleFactor * (rightKeypoint.x - halfWidth), scaleFactor * (rightKeypoint.y - halfHeight));
    }
    const indexA = util3.lG.aLB(slicePoints, baseTransform);
    const referencePoints = [];
    for (var pointIndex = 0; pointIndex < 2; pointIndex++) {
      const transformedFrame = indexA[pointIndex];
      const renderedBuffer = [transformedFrame[0][0], transformedFrame[0][1], transformedFrame[0][2], transformedFrame[1][0], transformedFrame[1][1], transformedFrame[1][2], transformedFrame[2][0], transformedFrame[2][1]];
      const transformPixels = TransformTool2.TransformTool.renderTransformedPixels(inputFrames[pointIndex], null, renderedBuffer);
      referencePoints.push([transformPixels.buffer, transformPixels.V]);
    }
    return [util3.featureAlignSolver.renderKeypointMatchComparison(referencePoints[0], referencePoints[1], keypointSets[startIndex], keypointSets[endIndex], leftKeypoint, slicePoints, indexA, baseTransform)];
  };
  util3.featureAlignSolver.computeMultiFrameAlignment = function(frameData, shiftedGroups) {
    const descriptorListLength = frameData.length;
    const enableDebugLogging = false;
    let timestampMs = Date.now();
    const descriptorTrees = util3.featureAlignSolver.extractSurfOrbFeatureDescriptors(frameData, false, 1e4);
    if (enableDebugLogging) console.log("Descriptors ready", Date.now() - timestampMs);
    timestampMs = Date.now();
    for (var offsetGroups = 0; offsetGroups < descriptorListLength; offsetGroups++) {
      const descriptorOffset = frameData[offsetGroups][1];
      for (var transformedDescriptorTrees = 0; transformedDescriptorTrees < descriptorTrees[offsetGroups].length; transformedDescriptorTrees++) {
        descriptorTrees[offsetGroups][transformedDescriptorTrees].x += descriptorOffset.x;
        descriptorTrees[offsetGroups][transformedDescriptorTrees].y += descriptorOffset.y;
      }
    }
    if (enableDebugLogging) console.log("shifted", Date.now() - timestampMs);
    timestampMs = Date.now();
    const debugStartIndex = [];
    for (var offsetGroups = 0; offsetGroups < descriptorListLength; offsetGroups++) debugStartIndex[offsetGroups] = util3.featureAlignSolver.buildDescriptorIndex(descriptorTrees[offsetGroups]);
    if (enableDebugLogging) console.log("trees built", Date.now() - timestampMs);
    timestampMs = Date.now();
    const leftDescriptor = [];
    for (var offsetGroups = 0; offsetGroups < descriptorListLength - 1; offsetGroups++)
      for (var transformedDescriptorTrees = offsetGroups + 1; transformedDescriptorTrees < descriptorListLength; transformedDescriptorTrees++) {
        let matchIndexRight = util3.featureAlignSolver.match(descriptorTrees[offsetGroups], descriptorTrees[transformedDescriptorTrees], debugStartIndex[transformedDescriptorTrees]);
        if (enableDebugLogging) console.log("Matches found", offsetGroups, transformedDescriptorTrees, matchIndexRight.length);
        matchIndexRight = matchIndexRight.slice(0, matchIndexRight.length >>> 1);
        if (matchIndexRight.length < 10) continue;
        var breadthSteps = util3.featureAlignSolver.ransacHomographyFromDescriptorMatches(descriptorTrees[offsetGroups], descriptorTrees[transformedDescriptorTrees], matchIndexRight, 2);
        leftDescriptor.push([offsetGroups, transformedDescriptorTrees, matchIndexRight, breadthSteps]);
      }
    leftDescriptor.sort(function(rightElement, leftElement) {
      return leftElement[2].length - rightElement[2].length;
    });
    if (enableDebugLogging) console.log("Matches found", Date.now() - timestampMs);
    timestampMs = Date.now();
    const transformIndexQueue = [];
    const compareDescriptor = new UnionFind(descriptorListLength);
    for (var offsetGroups = 0; offsetGroups < leftDescriptor.length; offsetGroups++) {
      var componentTree = leftDescriptor[offsetGroups];
      const componentA = compareDescriptor.find(componentTree[0]);
      var componentB = compareDescriptor.find(componentTree[1]);
      if (componentA != componentB) {
        transformIndexQueue.push(componentTree);
        compareDescriptor.link(componentA, componentB);
      }
    }
    const componentsByIndex = [];
    for (var offsetGroups = 0; offsetGroups < descriptorListLength; offsetGroups++) componentsByIndex[offsetGroups] = [1, 0, 0, 0, 1, 0, 0, 0];
    const queueHead = [0];
    const unionFind = new Uint8Array(descriptorListLength);
    unionFind[queueHead[0]] = 1;
    while (queueHead.length != 0) {
      var componentB = queueHead.pop();
      var breadthSteps = componentsByIndex[componentB];
      const targetQueue = [];
      for (var offsetGroups = 0; offsetGroups < transformIndexQueue.length; offsetGroups++) {
        var componentTree = transformIndexQueue[offsetGroups];
        const rootIndexA = componentTree[0];
        const rootIndexB = componentTree[1];
        if (rootIndexA == componentB && unionFind[rootIndexB] == 0) {
          componentsByIndex[rootIndexB] = util3.w.combineTransformOrMask(breadthSteps, componentTree[3]);
          queueHead.push(rootIndexB);
          unionFind[rootIndexB] = 1;
        }
        if (rootIndexB == componentB && unionFind[rootIndexA] == 0) {
          componentsByIndex[rootIndexA] = util3.w.combineTransformOrMask(breadthSteps, util3.w.invertTransformOrBuffer(componentTree[3]));
          queueHead.push(rootIndexA);
          unionFind[rootIndexA] = 1;
        }
      }
    }
    if (shiftedGroups == null) {
      const selectedPivotIndex = [];
      for (var offsetGroups = 0; offsetGroups < descriptorListLength; offsetGroups++) selectedPivotIndex.push([componentsByIndex[offsetGroups][2], offsetGroups]);
      selectedPivotIndex.sort(function(leftArray, rightArray) {
        return leftArray[0] - rightArray[0];
      });
      shiftedGroups = selectedPivotIndex[selectedPivotIndex.length >>> 1][1];
    }
    const pivotTransform = util3.w.invertTransformOrBuffer(componentsByIndex[shiftedGroups]);
    for (var offsetGroups = 0; offsetGroups < descriptorListLength; offsetGroups++) componentsByIndex[offsetGroups] = util3.w.combineTransformOrMask(componentsByIndex[offsetGroups], pivotTransform);
    if (enableDebugLogging) console.log("Transforms reordered", Date.now() - timestampMs);
    timestampMs = Date.now();
    return componentsByIndex;
  };
  util3.featureAlignSolver.extractSurfOrbFeatureDescriptors = function(frames, includeSmoothing, featureCount) {
    const surfaces = [];
    const debug = false;
    for (let frameIndex = 0; frameIndex < frames.length; frameIndex++) {
      const sourceMatrix = frames[frameIndex][0];
      const frameDescriptor = frames[frameIndex][1];
      const nearPlane = frameDescriptor.width;
      const farPlane = frameDescriptor.height;
      const matrix = util3.allocatePixelBuffer(frameDescriptor.getArea());
      util3.convertRgbaBufferToGrayscale(sourceMatrix, matrix);
      let startTimeMs = Date.now();
      const pyramid = util3.featureAlignSolver.buildIntegralImagePyramid(matrix, frameDescriptor, true);
      if (debug) console.log("Pyramid built ---------------", Date.now() - startTimeMs);
      startTimeMs = Date.now();
      const surf = util3.a8X.alp(pyramid, featureCount);
      if (debug) console.log("SURF Generation", Date.now() - startTimeMs);
      startTimeMs = Date.now();
      if (!includeSmoothing) {
        util3.ab_.a2x(pyramid, surf);
        if (debug) console.log("ORB Orientations", Date.now() - startTimeMs);
        startTimeMs = Date.now();
        util3.ab_.ast(pyramid, surf, matrix, nearPlane, farPlane);
        if (debug) console.log("ORB Descriptors", Date.now() - startTimeMs);
        startTimeMs = Date.now();
      }
      surfaces.push(surf);
    }
    return surfaces;
  };
  util3.featureAlignSolver.buildIntegralImagePyramid = function(frame, target, withAltMapping) {
    const resultList = [];
    const pairs = [frame, target];
    util3.buildGrayscaleMipmapPyramid(pairs);
    if (withAltMapping) {
      const operatorResult = util3.downsampleGrayscaleTwoThirds(frame, target);
      const dimensionValue = operatorResult.V;
      var rangePair = [operatorResult.BY, dimensionValue];
      util3.buildGrayscaleMipmapPyramid(rangePair);
    }
    for (let pairIndex = 0; pairIndex < pairs.length; pairIndex++) {
      var leftOperand = pairs[2 * pairIndex];
      var minSize = pairs[2 * pairIndex + 1];
      var minWidth = minSize.width;
      var maxHeight = minSize.height;
      var effectiveSize = Math.min(minWidth, maxHeight);
      if (effectiveSize < 30) break;
      if (effectiveSize < 1600) resultList.push({
        IJ: leftOperand,
        LE: minWidth,
        Gl: maxHeight,
        s_: 1 << pairIndex,
        am6: util3.computeIntegralImage(leftOperand, minWidth, maxHeight)
      });
      if (!withAltMapping) continue;
      var leftOperand = rangePair[2 * pairIndex];
      var minSize = rangePair[2 * pairIndex + 1];
      var minWidth = minSize.width;
      var maxHeight = minSize.height;
      var effectiveSize = Math.min(minWidth, maxHeight);
      if (effectiveSize < 30) break;
      if (effectiveSize < 1600) resultList.push({
        IJ: leftOperand,
        LE: minWidth,
        Gl: maxHeight,
        s_: (1 << pairIndex) * 3 / 2,
        am6: util3.computeIntegralImage(leftOperand, minWidth, maxHeight)
      });
    }
    return resultList;
  };
}

// src/filters/chunk-06-flame-and-adjustments.js
var flameGeometryGenerator;
var flameInput;
var logPowerLookup;
var stepSize;
var adjustmentCatalog = function adjustmentCatalog2() {
};
function NodeQueue(unused) {
  this.list = [];
  this.queuedItemCount = 0;
  this.queueSentinelValue = 4294967295;
}
function initChunk6() {
  flameGeometryGenerator = /* @__PURE__ */ (function() {
    function scrambleState(seed) {
      seed = seed ^ 61 ^ seed >>> 16;
      seed = seed + (seed << 3);
      seed = seed ^ seed >>> 4;
      seed = seed * 668265261;
      seed = seed ^ seed >>> 15;
      return seed;
    }
    var random = function() {
      const normalizer = function(buffer) {
        if (buffer) {
          this._ = buffer;
        }
        this._ = scrambleState(this._);
        return (this._ & 16777215) * (1 / 16777215);
      };
      return normalizer;
    };
    function phase(point, targetPoint) {
      if (targetPoint == null) {
        targetPoint = [0, 0];
      }
      return Math.sqrt((targetPoint[0] - point[0]) * (targetPoint[0] - point[0]) + (targetPoint[1] - point[1]) * (targetPoint[1] - point[1]));
    }
    function segmentNormal(startPoint, endPoint) {
      if (endPoint == null) {
        endPoint = [0, 0];
      }
      return [-(endPoint[1] - startPoint[1]) / phase(startPoint, endPoint), (endPoint[0] - startPoint[0]) / phase(startPoint, endPoint)];
    }
    function directionVector(angleRadians) {
      return [Math.cos(angleRadians), Math.sin(angleRadians)];
    }
    function angleFromVector(vector) {
      const magnitude = phase(vector, [0, 0]);
      const normalizedVector = [vector[0] / magnitude, vector[1] / magnitude];
      let angle = Math.atan(normalizedVector[1] / normalizedVector[0]);
      if (normalizedVector[0] > 0 && normalizedVector[1] < 0) {
        angle += 2 * Math.PI;
      } else if (normalizedVector[0] < 0 && normalizedVector[1] < 0) {
        angle += Math.PI;
      } else if (normalizedVector[0] < 0 && normalizedVector[1] > 0) {
        angle += Math.PI;
      }
      return angle;
    }
    function totalDistance(coordinates) {
      let totalDistance2 = 0;
      for (let pointIndex = 1; pointIndex < coordinates.length / 2; ++pointIndex) {
        totalDistance2 += phase([coordinates[2 * pointIndex], coordinates[2 * pointIndex + 1]], [coordinates[2 * (pointIndex - 1)], coordinates[2 * (pointIndex - 1) + 1]]);
      }
      return totalDistance2;
    }
    function offsetIndex(sourcePositions, timeOffset, options) {
      const outputPositions = new Float32Array(sourcePositions.length);
      const positionStep = 1 / (sourcePositions.length / 2);
      const offsetFactor = shapeFactor(options);
      for (let styleFactor2 = 0; styleFactor2 < sourcePositions.length / 2; ++styleFactor2) {
        const offsetIndex2 = styleFactor2 * positionStep;
        let normalizedPosition = offsetIndex2 / 2 + 0.5;
        let shapeOffsetScale = 1;
        const edgeWeight = 0;
        if (options.shape == 2) {
          shapeOffsetScale = 1 / (2 * normalizedPosition);
        }
        if (options.shape == 3) {
          normalizedPosition = (1 - offsetIndex2) / 2 + 0.5;
          shapeOffsetScale = 1 / (2 * normalizedPosition) + 0.5;
        }
        if (options.shape == 4) {
          normalizedPosition = offsetIndex2;
          shapeOffsetScale = Math.sin(3 / 2 * Math.PI * normalizedPosition) / 4 + 1;
        }
        if (options.shape == 5) {
          normalizedPosition = (offsetIndex2 - 0.5) * 6;
          shapeOffsetScale = (-Math.atan(normalizedPosition) / 1.25 + 1) / 5 + 0.6 - 0.2 * offsetIndex2;
        }
        let pointNormal = [null, null];
        if (styleFactor2 == 0) {
          pointNormal = segmentNormal([sourcePositions[2 * styleFactor2], sourcePositions[2 * styleFactor2 + 1]], [sourcePositions[2 * (styleFactor2 + 1)], sourcePositions[2 * (styleFactor2 + 1) + 1]]);
        } else if (styleFactor2 == sourcePositions.length / 2 - 1) {
          pointNormal = segmentNormal([sourcePositions[2 * (styleFactor2 - 1)], sourcePositions[2 * (styleFactor2 - 1) + 1]], [sourcePositions[2 * styleFactor2], sourcePositions[2 * styleFactor2 + 1]]);
        } else {
          pointNormal = segmentNormal([sourcePositions[2 * (styleFactor2 - 1)], sourcePositions[2 * (styleFactor2 - 1) + 1]], [sourcePositions[2 * (styleFactor2 + 1)], sourcePositions[2 * (styleFactor2 + 1) + 1]]);
        }
        outputPositions[2 * styleFactor2] = sourcePositions[2 * styleFactor2] + (shapeOffsetScale * timeOffset + edgeWeight) * pointNormal[0];
        outputPositions[2 * styleFactor2 + 1] = sourcePositions[2 * styleFactor2 + 1] + (shapeOffsetScale * timeOffset + edgeWeight) * pointNormal[1];
        if (options.style == 2) {
          outputPositions[2 * styleFactor2] += computeTimeOffset(2 * styleFactor2 / outputPositions.length, offsetFactor, options);
        }
      }
      return outputPositions;
    }
    function blendNeighborPair(inputBuffer, config, params) {
      const leftPairWeight = new Float32Array(inputBuffer.length);
      const invHalfLength = 1 / (inputBuffer.length / 2);
      for (let blendFactor = 0; blendFactor < inputBuffer.length / 2; ++blendFactor) {
        const normalizedBlendPosition = blendFactor * invHalfLength;
        let neighborIndex = [null, null];
        const primaryOscillationComponent = 0.6 * params.e7 * dampedOscillation(normalizedBlendPosition, config.agB) * params.CC / 100;
        const alternateOscillationComponent = 0.6 * params.e7 * dampedOscillation(normalizedBlendPosition, config.alA) * params.CC / 100;
        const pairBlend = config.a1t * primaryOscillationComponent + (1 - config.a1t) * alternateOscillationComponent;
        if (blendFactor == 0) {
          neighborIndex = segmentNormal([inputBuffer[2 * blendFactor], inputBuffer[2 * blendFactor + 1]], [inputBuffer[2 * (blendFactor + 1)], inputBuffer[2 * (blendFactor + 1) + 1]]);
        } else if (blendFactor == inputBuffer.length / 2 - 1) {
          neighborIndex = segmentNormal([inputBuffer[2 * (blendFactor - 1)], inputBuffer[2 * (blendFactor - 1) + 1]], [inputBuffer[2 * blendFactor], inputBuffer[2 * blendFactor + 1]]);
        } else {
          neighborIndex = segmentNormal([inputBuffer[2 * (blendFactor - 1)], inputBuffer[2 * (blendFactor - 1) + 1]], [inputBuffer[2 * (blendFactor + 1)], inputBuffer[2 * (blendFactor + 1) + 1]]);
        }
        leftPairWeight[2 * blendFactor] = inputBuffer[2 * blendFactor] + pairBlend * neighborIndex[0];
        leftPairWeight[2 * blendFactor + 1] = inputBuffer[2 * blendFactor + 1] + pairBlend * neighborIndex[1];
      }
      return leftPairWeight;
    }
    function styleFactor(entity) {
      if (entity.xp == 1) {
        return [0.150684932, 0.205479452, 0.465753425, 0.178082192];
      } else if (entity.xp == 2) {
        return [0.126829268, 0.131707317, 0.156097561, 0.317073171, 0.141463415, 0.126829268];
      } else {
        const distribution = [];
        const equalShare = 1 / (xpToTierCount(entity) - 1);
        for (let index = 0; index < xpToTierCount(entity) - 1; ++index) {
          distribution.push(equalShare);
        }
        return distribution;
      }
    }
    function indexTemp(startValue, endValue, interpolationWeights) {
      const interpolatedValues = [];
      const valueRange = endValue - startValue;
      let currentInterpolatedValue = startValue;
      for (let indexTemp2 = 0; indexTemp2 < interpolationWeights.length - 1; ++indexTemp2) {
        interpolatedValues.push(currentInterpolatedValue + interpolationWeights[indexTemp2] * valueRange);
        currentInterpolatedValue = interpolatedValues[indexTemp2];
      }
      return interpolatedValues;
    }
    function segmentResult(startValue, endValue, progressArray, noiseSource) {
      const outputBuffer = new Float32Array(progressArray.length);
      let accumulatedProgress = 0;
      const shapeConfig = {
        shape: Math.floor(noiseSource.random() * 2.99),
        adL: noiseSource.random() * 0.1 + 0.15
      };
      for (let stepIndex = 0; stepIndex < progressArray.length - 1; ++stepIndex) {
        const cumulativeProgress = accumulatedProgress + progressArray[stepIndex];
        outputBuffer[stepIndex] = ((1 - cumulativeProgress) * startValue + cumulativeProgress * endValue) * attenuationFactor(noiseSource, cumulativeProgress, shapeConfig);
        accumulatedProgress = cumulativeProgress;
      }
      return outputBuffer;
    }
    function computeSmoothingFactors(blendStart, blendEnd, controlPoints, randomSource) {
      const smoothingFactor = tierXp(randomSource);
      const randomBlend = randomSource.random();
      const mixSpan = randomBlend * 20 + (1 - randomBlend) * 26;
      const smoothingFactors = new Float32Array(controlPoints.length);
      let cumulativePosition = 0;
      for (let index = 0; index < controlPoints.length - 1; ++index) {
        const previousIndexValue = cumulativePosition + controlPoints[index];
        smoothingFactors[index] = (1 - previousIndexValue) * blendStart + previousIndexValue * blendEnd + smoothingFactor / mixSpan * (2 / 3 * Math.sin(Math.PI * previousIndexValue) + 1 / 3 * Math.sqrt(Math.sin(Math.PI * previousIndexValue)));
        cumulativePosition = previousIndexValue;
      }
      return smoothingFactors;
    }
    function blendWeight(sourceHeights, sourceFrames, options) {
      const resultFrames = [];
      for (let rangeStart = 0; rangeStart < sourceFrames.length - 1; ++rangeStart) {
        resultFrames.push(sourceFrames[rangeStart].slice());
        const rangeStartIndex = rangeStart * (xpToTierCount(options) - 1);
        const rangeEndIndex = (rangeStart + 1) * (xpToTierCount(options) - 1);
        const heightDelta = sourceHeights[rangeEndIndex] - sourceHeights[rangeStartIndex];
        for (let intermediateIndex = rangeStartIndex + 1; intermediateIndex < rangeEndIndex; ++intermediateIndex) {
          const timeOffsetShape = shapeFactor(options);
          const interpolatedVertices = new Float32Array(sourceFrames[0].length);
          const heightInterpolationRatio = (sourceHeights[intermediateIndex] - sourceHeights[rangeStartIndex]) / heightDelta;
          for (let currentSegmentIndex = 0; currentSegmentIndex < sourceFrames[0].length / 2; ++currentSegmentIndex) {
            interpolatedVertices[2 * currentSegmentIndex] = (1 - heightInterpolationRatio) * sourceFrames[rangeStart][2 * currentSegmentIndex] + heightInterpolationRatio * sourceFrames[rangeStart + 1][2 * currentSegmentIndex];
            interpolatedVertices[2 * currentSegmentIndex + 1] = (1 - heightInterpolationRatio) * sourceFrames[rangeStart][2 * currentSegmentIndex + 1] + heightInterpolationRatio * sourceFrames[rangeStart + 1][2 * currentSegmentIndex + 1];
            if (options.style == 2) {
              interpolatedVertices[2 * currentSegmentIndex] += computeTimeOffset(2 * currentSegmentIndex / sourceFrames[0].length, timeOffsetShape, options);
            }
          }
          resultFrames.push(interpolatedVertices);
        }
      }
      resultFrames.push(sourceFrames[sourceFrames.length - 1]);
      return resultFrames;
    }
    function frameIndex(valueArray, lengthArray, scale) {
      const points = new Array(lengthArray.length);
      const wrappedSource = tierXpValue(valueArray);
      let zeroIndex = null;
      for (var weight = 0; weight < lengthArray.length; ++weight) {
        points[weight] = offsetIndex(wrappedSource, (lengthArray[weight] - 0.5) * scale.CC, scale);
      }
      const pointDisplacementScale = 1 + 0.05 * scale.ahW * tierXp(scale) / tierXp({
        xp: 1
      });
      for (var weight = 0; weight < lengthArray.length; ++weight) {
        if (lengthArray[weight] == 0) {
          zeroIndex = weight;
        }
      }
      for (var weight = 0; weight < lengthArray.length; ++weight) {
        let pointAdjustmentFactor = (scale.random() - 0.5) * 2;
        const pointOffset = Math.round(scale.random() * 9 + 1);
        const tempBuffer = new Float32Array(pointOffset * 2 + 2);
        for (var pointIndex = 0; pointIndex <= pointOffset; ++pointIndex) {
          tempBuffer[2 * pointIndex] = points[weight][0] - (points[weight][2 * pointIndex] - points[weight][0]);
          tempBuffer[2 * pointIndex + 1] = points[weight][1] - (points[weight][2 * pointIndex + 1] - points[weight][1]);
        }
        if (weight == zeroIndex) {
          pointAdjustmentFactor *= 0.1;
        }
        for (var pointIndex = (points[weight].length - 1) / 2; pointIndex > pointOffset; --pointIndex) {
          points[weight][2 * pointIndex] = (1 - pointAdjustmentFactor) * points[weight][2 * pointIndex] + pointAdjustmentFactor * (points[weight][2 * (pointIndex - pointOffset)] + pointDisplacementScale * (points[weight][2 * pointIndex] - points[weight][2 * (pointIndex - pointOffset)]));
          points[weight][2 * pointIndex + 1] = (1 - pointAdjustmentFactor) * points[weight][2 * pointIndex + 1] + pointAdjustmentFactor * (points[weight][2 * (pointIndex - pointOffset) + 1] + pointDisplacementScale * (points[weight][2 * pointIndex + 1] - points[weight][2 * (pointIndex - pointOffset) + 1]));
        }
        for (var pointIndex = pointOffset - 1; pointIndex >= 0; --pointIndex) {
          points[weight][2 * pointIndex] = (1 - pointAdjustmentFactor) * points[weight][2 * pointIndex] + pointAdjustmentFactor * (tempBuffer[2 * (pointOffset - pointIndex)] + pointDisplacementScale * (points[weight][2 * pointIndex] - tempBuffer[2 * (pointOffset - pointIndex)]));
          points[weight][2 * pointIndex + 1] = (1 - pointAdjustmentFactor) * points[weight][2 * pointIndex + 1] + pointAdjustmentFactor * (tempBuffer[2 * (pointOffset - pointIndex) + 1] + pointDisplacementScale * (points[weight][2 * pointIndex + 1] - tempBuffer[2 * (pointOffset - pointIndex) + 1]));
        }
      }
      const mappedPoints = buildGeometry(lengthArray, scale);
      if (scale.e7 > 0) {
        let accumulator = 0;
        for (var weight = 0; weight < lengthArray.length; ++weight) {
          if (weight == 0) {
            accumulator += lengthArray[weight];
          } else {
            accumulator += Math.abs(lengthArray[weight] - lengthArray[weight - 1]);
          }
          const fractionalPart = accumulator - Math.floor(accumulator);
          let nextIndexOffset = 1;
          if (fractionalPart == 0) {
            nextIndexOffset = 0;
          }
          points[weight] = blendNeighborPair(points[weight], {
            agB: mappedPoints[Math.floor(accumulator)],
            alA: mappedPoints[Math.floor(accumulator) + nextIndexOffset],
            a1t: fractionalPart
          }, scale);
        }
      }
      return points;
    }
    function computeInterpolatedData(pathSegments, source) {
      const computedFrames = sourceDataValue(source, pathSegments);
      const computedValues = inputState(source, pathSegments);
      const neighborPairs = [];
      const computedFramesByNeighbor = [];
      const valuesByIndex = [];
      const interpolationFactor = styleFactor(pathSegments);
      for (let weightOffset = 0; weightOffset < source.length - 1; ++weightOffset) {
        neighborPairs.push(source[weightOffset]);
        computedFramesByNeighbor.push(computedFrames[weightOffset]);
        valuesByIndex.push(computedValues[weightOffset]);
        const interpolatedIndices = indexTemp(source[weightOffset], source[weightOffset + 1], interpolationFactor);
        const computedPair = segmentResult(computedFrames[weightOffset], computedFrames[weightOffset + 1], interpolationFactor, pathSegments);
        const smoothingFactors = computeSmoothingFactors(computedValues[weightOffset], computedValues[weightOffset + 1], interpolationFactor, pathSegments);
        for (let pairIndex = 0; pairIndex < interpolatedIndices.length; ++pairIndex) {
          neighborPairs.push(interpolatedIndices[pairIndex]);
          computedFramesByNeighbor.push(computedPair[pairIndex]);
          valuesByIndex.push(smoothingFactors[pairIndex]);
        }
      }
      neighborPairs.push(source[source.length - 1]);
      computedFramesByNeighbor.push(computedFrames[computedFrames.length - 1]);
      valuesByIndex.push(computedValues[computedValues.length - 1]);
      return {
        alf: neighborPairs,
        aFJ: computedFramesByNeighbor,
        indexedToneValues: valuesByIndex
      };
    }
    function interpolateSegmentPositions(sourceArray, rowStart, rowEnd, shift) {
      const outputBuffer = new Float32Array(2 * shift);
      const sourcePointCount = sourceArray.length / 2;
      const scale = sourcePointCount - rowStart;
      const scaledEndPosition = rowEnd * scale;
      const sourceStep = scaledEndPosition / shift;
      for (let lowerIndex = 0; lowerIndex < shift; ++lowerIndex) {
        const upperIndex = Math.floor(rowStart + lowerIndex * sourceStep);
        const upperSampleIndex = Math.ceil(rowStart + lowerIndex * sourceStep);
        var rowEnd = rowStart + lowerIndex * sourceStep;
        const interpolationSpan = upperSampleIndex - upperIndex;
        let upperWeight = 1;
        let lowerWeight = 0;
        if (interpolationSpan != 0) {
          upperWeight = (upperSampleIndex - rowEnd) / interpolationSpan;
          lowerWeight = (rowEnd - upperIndex) / interpolationSpan;
        }
        outputBuffer[2 * lowerIndex] = upperWeight * sourceArray[2 * upperIndex] + lowerWeight * sourceArray[2 * upperSampleIndex];
        outputBuffer[2 * lowerIndex + 1] = upperWeight * sourceArray[2 * upperIndex + 1] + lowerWeight * sourceArray[2 * upperSampleIndex + 1];
      }
      return outputBuffer;
    }
    function attenuationFactor(unusedParam, normalizedProgress, shapeConfig) {
      const modulationStrength = shapeConfig.adL;
      const phaseRadians = normalizedProgress * 2 * Math.PI;
      const phaseAngle = phaseRadians;
      let shapeFactor2 = 0;
      if (shapeConfig.shape == 0) {
        shapeFactor2 = (Math.sin(2 * phaseAngle + Math.PI / 2) + 1) / 2;
      } else if (shapeConfig.shape == 1) {
        shapeFactor2 = (Math.sin(phaseAngle + Math.PI / 2) + 1) / 2;
      } else {
        shapeFactor2 = (4 * Math.sin(3 / 4 * phaseAngle + Math.PI) + Math.sin(Math.PI / 2 + 2 * phaseAngle) - 2 * phaseAngle / Math.PI + 6) / 7;
      }
      return Math.min(1, 1 - modulationStrength + modulationStrength * shapeFactor2);
    }
    function sampleIndex(itemsChannel, firstValues, secondValues, contextValue) {
      const resultsValue = [];
      for (let indexParam = 0; indexParam < itemsChannel.length; ++indexParam) {
        resultsValue.push(interpolateSegmentPositions(itemsChannel[indexParam], firstValues[indexParam], secondValues[indexParam], contextValue));
      }
      return resultsValue;
    }
    function generatePhaseSamples(frames, phase2, randomState) {
      const phaseSamples = [];
      for (let sampleShift = 0; sampleShift < frames.length; ++sampleShift) {
        const angleVector = directionVector(2 * Math.PI * randomState.random());
        const endDirection = directionVector(2 * Math.PI * randomState.random());
        const fFactor = randomState.a7_ * 0.5 * progressConfig({
          xp: 1
        }) / progressConfig(randomState);
        const horizontalDisplacementScale = fFactor * randomState.CC / 200;
        const verticalDisplacementScale = fFactor * phase2 / 500;
        const outputPoints = new Float32Array(frames[0].length);
        for (let pointIndex = 0; pointIndex < frames[0].length / 2; ++pointIndex) {
          const angleSample = directionVector(2 * Math.PI * randomState.random());
          const normalizedSamplePosition = 2 * pointIndex / frames[0].length;
          outputPoints[2 * pointIndex] = frames[sampleShift][2 * pointIndex] + horizontalDisplacementScale * (angleSample[0] + ((1 - normalizedSamplePosition) * angleVector[0] + normalizedSamplePosition * endDirection[0]));
          outputPoints[2 * pointIndex + 1] = frames[sampleShift][2 * pointIndex + 1] + verticalDisplacementScale * (angleSample[1] + ((1 - normalizedSamplePosition) * angleVector[1] + normalizedSamplePosition * endDirection[1]));
        }
        phaseSamples.push(outputPoints);
      }
      return phaseSamples;
    }
    function computeShapeValue(styleScale, inputT, state) {
      const rangeCenter = state.Fe;
      const scaledRange = 2 / rangeCenter;
      const sampleFactors = [1 / 10, 1 / 30, 1 / 40, 1 / 45, 1 / 100];
      const sampleIndexFactor = sampleFactors[state.xp - 1];
      const shapeScale = 4 * (state.layerOpacity / 25 * scaledRange * sampleIndexFactor) * (1 - state.a7_ / 150);
      let shapeValue = 0;
      let selectedValue = 0;
      if (state.style == 3) {
        return shapeScale * 0.09;
      }
      const styleOffset = 2.2 * (styleScale - 0.5);
      const basePower = styleOffset * styleOffset * styleOffset * styleOffset + 0.27 + Math.max(0, (state.layerOpacity - 50) / 15);
      const alternateShapeValue = 2 * (Math.sin(3 * Math.PI * inputT) / (Math.PI * inputT + 2) + 1.1) - inputT / 2;
      inputT = 2 * inputT;
      if (inputT < 0.41) {
        var phase2 = 2 * Math.PI * inputT / 0.41;
        shapeValue = (Math.sin(phase2 - Math.PI / 2) + 1) / 4 + 0.5;
      } else if (inputT < 0.77) {
        var phase2 = 2 * Math.PI * (inputT - 0.41) / 0.36;
        shapeValue = (Math.sin(phase2 - Math.PI / 2) + 1) / 4 + 0.5 - phase2 / 2 / Math.PI * 0.5;
      } else {
        var phase2 = 2 * Math.PI * (inputT - 0.77) / 0.23;
        shapeValue = (Math.sin(phase2 - Math.PI / 2) + 1) / 2 * 0.12;
      }
      shapeValue *= 3;
      shapeValue += Math.max(0, (state.layerOpacity - 50) / 15);
      if (state.J == 6) {
        selectedValue = alternateShapeValue;
      } else {
        selectedValue = shapeValue;
      }
      return shapeScale * basePower * selectedValue;
    }
    function shapeFactor(randomSource) {
      return {
        m: randomSource.random() * 7 / 2 + 0.5,
        Xr: randomSource.random() * 2 * Math.PI
      };
    }
    function computeTimeOffset(time, oscillation, randomSource) {
      return randomSource.CC / 300 * xpToTierCount({
        xp: 1
      }) / xpToTierCount(randomSource) * 10 * (Math.sin(oscillation.m * 2 * Math.PI * time + oscillation.Xr) + 10 * (randomSource.random() - 0.5));
    }
    function makeModulationParams(randomSource) {
      const decayFactor = Math.exp(-randomSource.e7 / 25);
      return {
        m: randomSource.random() * 3 / 2 + 0.5,
        Xr: randomSource.random() * 2 * Math.PI,
        ia: (randomSource.random() - 0.5) * 10 * decayFactor
      };
    }
    function buildGeometry(countInput, item) {
      const iterationCount = Math.ceil(samples(countInput));
      const results = [];
      for (let iterationIndex = 0; iterationIndex <= iterationCount; ++iterationIndex) {
        results.push(makeModulationParams(item));
      }
      return results;
    }
    function dampedOscillation(position, parameters) {
      const phaseAngle = parameters.m * 4 * Math.PI * position + parameters.Xr;
      return Math.exp(-1 / 2 * Math.PI * position) * Math.cos(phaseAngle) * Math.cos(phaseAngle) * Math.cos(phaseAngle) * Math.cos(phaseAngle) * Math.cos(phaseAngle) + position * parameters.ia - parameters.ia / 4;
    }
    function vertexIndex(inputGrid, transform, outputBuffer, weights, rowStride) {
      let outputIndex = 0;
      const radius = progressConfig(transform) - 1;
      for (let writeIndex = 0; writeIndex < radius; ++writeIndex) {
        for (let rowBlockStart = 0; rowBlockStart < inputGrid.length - 1; rowBlockStart += xpToTierCount(transform) - 1) {
          for (let columnIndex = writeIndex; columnIndex < inputGrid[0].length / 2 - radius; columnIndex += radius) {
            for (let rowIndex = rowBlockStart; rowIndex < rowBlockStart + (xpToTierCount(transform) - 1); ++rowIndex) {
              outputBuffer[rowStride + outputIndex] = computeShapeValue(rowIndex * (transform.Fe - 1) / (inputGrid.length - 1) % 1, columnIndex / inputGrid[0].length, transform);
              let evenEntryInterpolationDelta = 0;
              let interpolationDelta = 0;
              if (transform.J == 6 && rowIndex != 0 && rowIndex != inputGrid.length - 1) {
                interpolationDelta = (inputGrid[rowIndex][2 * (columnIndex + 1) + 1] - inputGrid[rowIndex][2 * columnIndex + 1]) / 2;
                evenEntryInterpolationDelta = (inputGrid[rowIndex][2 * (columnIndex + 1)] - inputGrid[rowIndex][2 * columnIndex]) / 2;
              }
              weights[8 * rowStride + 8 * outputIndex] = inputGrid[rowIndex][2 * columnIndex] + evenEntryInterpolationDelta;
              weights[8 * rowStride + 8 * outputIndex + 1] = inputGrid[rowIndex][2 * columnIndex + 1] + interpolationDelta;
              weights[8 * rowStride + 8 * outputIndex + 2] = inputGrid[rowIndex][2 * (columnIndex + radius)] + evenEntryInterpolationDelta;
              weights[8 * rowStride + 8 * outputIndex + 3] = inputGrid[rowIndex][2 * (columnIndex + radius) + 1] + interpolationDelta;
              weights[8 * rowStride + 8 * outputIndex + 4] = inputGrid[rowIndex + 1][2 * (columnIndex + radius)];
              weights[8 * rowStride + 8 * outputIndex + 5] = inputGrid[rowIndex + 1][2 * (columnIndex + radius) + 1];
              weights[8 * rowStride + 8 * outputIndex + 6] = inputGrid[rowIndex + 1][2 * columnIndex];
              weights[8 * rowStride + 8 * outputIndex + 7] = inputGrid[rowIndex + 1][2 * columnIndex + 1];
              ++outputIndex;
            }
          }
        }
      }
    }
    function tierXp(characterProfile) {
      const tierXpValues = [100, 300, 500, 700, 1e3];
      return tierXpValues[characterProfile.xp - 1];
    }
    function experienceThresholds(progress) {
      const experienceThresholds2 = [30, 70, 100, 140, 300];
      return experienceThresholds2[progress.xp - 1];
    }
    function xpToTierCount(xpSource) {
      const xpLookupTable = [5, 7, 26, 40, 100];
      return xpLookupTable[xpSource.xp - 1];
    }
    function progressConfig(frame) {
      if (frame.xp == 1) {
        return 4;
      } else if (frame.xp == 2) {
        return 8;
      } else {
        return Math.floor(experienceThresholds(frame) / 9);
      }
    }
    function makeRandomArray(randomSource) {
      const arrayLength = randomSource.Fe;
      const randomValues = new Float32Array(arrayLength);
      let previousIndex = null;
      for (var iterationIndex = 0; iterationIndex < arrayLength; ++iterationIndex) {
        randomValues[iterationIndex] = randomSource.random();
      }
      if (randomSource.Fe <= 3) {
        randomValues[0] = 0;
        randomValues[randomSource.Fe - 1] = 1;
      } else {
        for (var iterationIndex = 0; iterationIndex < 2; ++iterationIndex) {
          const randomIndex = Math.floor(randomSource.random() * arrayLength);
          if (previousIndex == null || previousIndex != randomIndex) {
            randomValues[randomIndex] = iterationIndex;
            previousIndex = randomIndex;
          } else {
            randomValues[randomIndex + 1] = iterationIndex;
          }
        }
      }
      return randomValues;
    }
    function sourceDataValue(items, rngValue) {
      const weights = [];
      const minWeight = 0.2;
      let highWeightCount = 0;
      for (var index = 0; index < items.length; ++index) {
        const sample = rngValue.random() * (1 - minWeight) + minWeight;
        weights.push(sample);
      }
      const targetCount = Math.min(3, rngValue.Fe);
      for (var index = 0; index < items.length; ++index) {
        if (weights[index] > 0.9) {
          ++highWeightCount;
        }
      }
      while (highWeightCount < targetCount) {
        const randomIndex = Math.floor(rngValue.random() * items.length);
        if (weights[randomIndex] <= 0.9) {
          weights[randomIndex] = 0.9 + 0.1 * rngValue.random();
          ++highWeightCount;
        }
      }
      return weights;
    }
    function inputState(items, randomSource) {
      const sourceScale = tierXp(randomSource);
      const unitScale = tierXp({
        xp: 1
      });
      const weights = [];
      for (let index = 0; index < items.length; ++index) {
        weights.push(Math.max(1, (randomSource.random() * 10 + 2) * sourceScale / unitScale));
      }
      return weights;
    }
    function samples(samples2) {
      let totalVariation = 0;
      for (let index = 0; index < samples2.length; ++index) {
        if (index == 0) {
          totalVariation += samples2[index];
        } else {
          totalVariation += Math.abs(samples2[index] - samples2[index - 1]);
        }
      }
      return totalVariation;
    }
    function resamplePath(sourceArray, targetLength) {
      if (sourceArray.length / 2 - 1 == tierXp(targetLength)) {
        return sourceArray;
      }
      const outputBuffer = new Float32Array(2 * (tierXp(targetLength) + 1));
      const scaleFactor = (sourceArray.length - 2) / (outputBuffer.length - 2);
      for (let positionIndex = 0; positionIndex < outputBuffer.length / 2; ++positionIndex) {
        const baseOffset = positionIndex * scaleFactor;
        const lowerIndex = Math.floor(baseOffset);
        const upperIndex = Math.ceil(baseOffset);
        const indexSpan = upperIndex - lowerIndex;
        let lowerSampleWeight = 1;
        let lowerWeight = 0;
        if (indexSpan != 0) {
          lowerSampleWeight = (upperIndex - baseOffset) / indexSpan;
          lowerWeight = (baseOffset - lowerIndex) / indexSpan;
        }
        outputBuffer[2 * positionIndex] = lowerSampleWeight * sourceArray[2 * lowerIndex] + lowerWeight * sourceArray[2 * upperIndex];
        outputBuffer[2 * positionIndex + 1] = lowerSampleWeight * sourceArray[2 * lowerIndex + 1] + lowerWeight * sourceArray[2 * upperIndex + 1];
      }
      return outputBuffer;
    }
    function tierXpValue(points, options) {
      let segmentCount = points.length / 2;
      const inputLength = totalDistance(points);
      let lengthPerSegment = inputLength / segmentCount;
      let isClosedPath = false;
      let accumulatedPathDistance = 0;
      let previousDistance = 0;
      let nextPointIndex = 1;
      if (options) {
        const isLastSegment = Math.floor(inputLength / options.aGS);
        let sampleSpacing = options.aGS;
        if (options.aj2 && points[0] == points[points.length - 2] && points[1] == points[points.length - 1]) {
          isClosedPath = true;
          sampleSpacing = inputLength / (isLastSegment + 1);
        }
        if (options.J == 2 && !isClosedPath && sampleSpacing * isLastSegment + options.length > inputLength) {
          segmentCount = isLastSegment + 1;
        } else {
          segmentCount = isLastSegment + 2;
        }
        lengthPerSegment = sampleSpacing;
      }
      const outputSamples = new Float32Array(segmentCount * 2);
      outputSamples[0] = points[0];
      outputSamples[1] = points[1];
      for (let accumulatedDistance = 1; accumulatedDistance < segmentCount; ++accumulatedDistance) {
        while (accumulatedPathDistance <= accumulatedDistance * lengthPerSegment) {
          previousDistance = accumulatedPathDistance;
          accumulatedPathDistance += phase([points[2 * nextPointIndex], points[2 * nextPointIndex + 1]], [points[2 * (nextPointIndex - 1)], points[2 * (nextPointIndex - 1) + 1]]);
          ++nextPointIndex;
        }
        const interpolationT = 1 - (accumulatedDistance * lengthPerSegment - previousDistance) / (accumulatedPathDistance - previousDistance);
        outputSamples[2 * accumulatedDistance] = (1 - interpolationT) * points[2 * nextPointIndex] + interpolationT * points[2 * (nextPointIndex - 1)];
        outputSamples[2 * accumulatedDistance + 1] = (1 - interpolationT) * points[2 * nextPointIndex + 1] + interpolationT * points[2 * (nextPointIndex - 1) + 1];
      }
      outputSamples[outputSamples.length - 2] = points[points.length - 2];
      outputSamples[outputSamples.length - 1] = points[points.length - 1];
      return outputSamples;
    }
    function accumulatedValue(vectorData, transformConfig) {
      const coordinatePairs = tierXpValue(vectorData, transformConfig);
      const resultPairs = [];
      for (let pairUpdate = 0; pairUpdate < (coordinatePairs.length - 2) / 2; ++pairUpdate) {
        const segment = [];
        segment.push(coordinatePairs[2 * pairUpdate]);
        segment.push(coordinatePairs[2 * pairUpdate + 1]);
        const segmentDistance = phase([coordinatePairs[2 * (pairUpdate + 1)], coordinatePairs[2 * (pairUpdate + 1) + 1]], [coordinatePairs[2 * pairUpdate], coordinatePairs[2 * pairUpdate + 1]]);
        const fScalar = [(coordinatePairs[2 * (pairUpdate + 1)] - coordinatePairs[2 * pairUpdate]) / segmentDistance, (coordinatePairs[2 * (pairUpdate + 1) + 1] - coordinatePairs[2 * pairUpdate + 1]) / segmentDistance];
        const configuredDirection = directionVector((transformConfig.aH4 - 90) / 360 * 2 * Math.PI);
        let segmentDirection = fScalar;
        if (transformConfig.J == 3) {
          segmentDirection = configuredDirection;
        } else if (transformConfig.J == 4) {
          segmentDirection = directionVector(angleFromVector(fScalar) + angleFromVector(configuredDirection));
        } else if (transformConfig.J == 5) {
          segmentDirection = directionVector(((transformConfig.random() - 0.5) * transformConfig.aH4 - 90) / 360 * 2 * Math.PI);
        }
        let segmentLength = transformConfig.length;
        if (transformConfig.agR) {
          segmentLength = 2 * transformConfig.random() * transformConfig.length;
        }
        segment.push(coordinatePairs[2 * pairUpdate] + segmentDirection[0] * segmentLength);
        segment.push(coordinatePairs[2 * pairUpdate + 1] + segmentDirection[1] * segmentLength);
        resultPairs.push(segment);
      }
      return resultPairs;
    }
    function initializeRandomState(source) {
      if (source.a8W) {
        source.xx = 100 * Math.random();
      } else {
        source.xx = source.aDJ;
      }
      source.random = new random();
      source.random(source.xx);
      if (source.J == 6) {
        source.Fe = 2;
        source.shape = 5;
        source.ahW = 0;
      }
    }
    function buildVertexSamples(frame, config) {
      frame = resamplePath(frame, config);
      let frames = [frame];
      let offset = 0;
      if (config.J >= 2 && config.J < 6) {
        frames = accumulatedValue(frame, config);
      }
      const indexStart = progressConfig(config) - 1;
      const indexSpan = experienceThresholds(config) - indexStart;
      const sampleSpanMultiplier = (config.Fe - 1) * (xpToTierCount(config) - 1);
      const totalSamples = frames.length * indexSpan * sampleSpanMultiplier;
      const vertexSampleBuffer = new Float32Array(totalSamples);
      const vertexSampleData = new Float32Array(8 * totalSamples);
      for (let bufferIndex = 0; bufferIndex < frames.length; ++bufferIndex) {
        for (let scrambleIteration = 0; scrambleIteration < 1e4; ++scrambleIteration) {
          config.xx = scrambleState(config.xx);
        }
        config.random(config.xx);
        var frame = resamplePath(frames[bufferIndex], config);
        const source = makeRandomArray(config);
        const interpolatedNoise = samples(source);
        const weight = frameIndex(frame, source, config);
        const auxData = computeInterpolatedData(config, source);
        let sampleData = blendWeight(auxData.alf, weight, config);
        sampleData = sampleIndex(sampleData, auxData.indexedToneValues, auxData.aFJ, experienceThresholds(config));
        if (config.a7_ > 0) {
          sampleData = generatePhaseSamples(sampleData, totalDistance(frames[bufferIndex]), config);
        }
        vertexIndex(sampleData, config, vertexSampleBuffer, vertexSampleData, offset);
        offset += indexSpan * sampleSpanMultiplier;
      }
      return [vertexSampleBuffer, vertexSampleData];
    }
    const result = function(sourceDataValue2) {
      const vertexList = performance.now();
      const sourceState = sourceDataValue2[0];
      const workingState = sourceDataValue2[1];
      initializeRandomState(workingState);
      const resultArrays = [new Float32Array(0), new Float32Array(0)];
      for (let offsetIndex2 = 0; offsetIndex2 < sourceState.length; ++offsetIndex2) {
        workingState.xx = scrambleState(workingState.xx);
        const vertexSamples = buildVertexSamples(sourceState[offsetIndex2], workingState);
        const leftArray = new Float32Array(resultArrays[0].length + vertexSamples[0].length);
        const rightArray = new Float32Array(resultArrays[1].length + vertexSamples[1].length);
        leftArray.set(resultArrays[0]);
        leftArray.set(vertexSamples[0], resultArrays[0].length);
        resultArrays[0] = leftArray;
        rightArray.set(resultArrays[1]);
        rightArray.set(vertexSamples[1], resultArrays[1].length);
        resultArrays[1] = rightArray;
      }
      const completionTime = performance.now();
      if (workingState.azt) {
        console.shortcutsContainerEl("Geometry: " + String(completionTime - vertexList) + "ms");
      }
      return resultArrays;
    };
    return result;
  })();
  flameInput = (function() {
    function segmentCalculator(vBuffer, rowCount) {
      const segments = [];
      const windowStartWeight = 0;
      const minLower = rowCount.length;
      let startIndex = 0;
      let rowIndex = 0;
      let lpAccumulator = new layoutRect4();
      let currentStartWeight = 0;
      let upperBound = 1e9;
      for (rowIndex = 0; rowIndex < minLower; rowIndex++) {
        const rowUpper = rowIndex * 8;
        const windowSize = rowCount[rowIndex];
        if (windowSize < upperBound) upperBound = windowSize;
        const zValue = vBuffer[rowUpper + 0];
        const hValue = vBuffer[rowUpper + 1];
        const jValue = vBuffer[rowUpper + 2];
        const iValue = vBuffer[rowUpper + 3];
        const rValue = vBuffer[rowUpper + 4];
        const nValue = vBuffer[rowUpper + 5];
        const cValue = vBuffer[rowUpper + 6];
        const uValue = vBuffer[rowUpper + 7];
        const boxCtor = Math.min(zValue, jValue, rValue, cValue);
        const minCoordZ = Math.max(zValue, jValue, rValue, cValue);
        const minY = Math.min(hValue, iValue, nValue, uValue);
        const maxY = Math.max(hValue, iValue, nValue, uValue);
        const rightValue = new layoutRect4(boxCtor, minY, minCoordZ - boxCtor, maxY - minY);
        const lpZcValue = rightValue.unionWith(lpAccumulator);
        const currentEnd = currentStartWeight + windowSize;
        if (rowIndex - startIndex < 10 && (rowIndex == startIndex || lpZcValue.getArea() * 0.8 < rightValue.getArea() + lpAccumulator.getArea())) {
          lpAccumulator = lpZcValue;
          currentStartWeight = currentEnd;
        } else {
          segments.push(rowIndex - startIndex);
          startIndex = rowIndex;
          lpAccumulator = rightValue;
          currentStartWeight = windowSize;
          upperBound = windowSize;
        }
      }
      if (rowIndex != startIndex) segments.push(rowIndex - startIndex);
      return segments;
    }
    function result(unusedParam, canvasWidth, canvasHeight, colorChannelConfig, weightRange, alphaExponent) {
      const xOffset = document.createElement("canvas");
      let startRow = 0;
      const minChannelValue = 0.8;
      xOffset.width = canvasWidth;
      xOffset.height = canvasHeight;
      const rowIndex = xOffset.getContext("2d");
      var xSampleIndex = weightRange[0];
      const pixelIndex = weightRange[1];
      const outputRowOffset = new Float64Array(canvasWidth * canvasHeight);
      const unusedLocal = Date.now();
      const halfWidthBytes = segmentCalculator(pixelIndex, xSampleIndex);
      for (let rowCursor = 0; rowCursor < halfWidthBytes.length; rowCursor++) {
        const rowEnd = startRow;
        const currentRowStart = startRow + halfWidthBytes[rowCursor];
        let maxAlphaSource = 1e9;
        let minChannelClamp = 1e9;
        let accumulatedSampleSum = 0;
        startRow = currentRowStart;
        const byteOffset = rowEnd * 8;
        const rowByteEnd = currentRowStart * 8;
        let negMaxValue = -maxAlphaSource;
        let negMinValue = -minChannelClamp;
        for (var rowMinByte = byteOffset; rowMinByte < rowByteEnd; rowMinByte += 2) {
          var sourceRowMin = pixelIndex[rowMinByte];
          var sourceRowMax = pixelIndex[rowMinByte + 1];
          if (sourceRowMin < maxAlphaSource) maxAlphaSource = sourceRowMin;
          if (sourceRowMin > negMaxValue) negMaxValue = sourceRowMin;
          if (sourceRowMax < minChannelClamp) minChannelClamp = sourceRowMax;
          if (sourceRowMax > negMinValue) negMinValue = sourceRowMax;
        }
        maxAlphaSource = Math.floor(maxAlphaSource);
        negMaxValue = Math.ceil(negMaxValue);
        minChannelClamp = Math.floor(minChannelClamp);
        negMinValue = Math.ceil(negMinValue);
        const rowHeightRange = negMaxValue - maxAlphaSource;
        const rowWidthRange = negMinValue - minChannelClamp;
        for (var activePixelY = rowEnd; activePixelY < currentRowStart; activePixelY++) accumulatedSampleSum += xSampleIndex[activePixelY];
        for (var rowMinByte = byteOffset; rowMinByte < rowByteEnd; rowMinByte += 8) {
          const rowByteOffset = xSampleIndex[rowMinByte >>> 3];
          const yCoord = pixelIndex[rowMinByte + 0];
          const localState = pixelIndex[rowMinByte + 1];
          const minRedPow = pixelIndex[rowMinByte + 2];
          const minGreenPow = pixelIndex[rowMinByte + 3];
          const minBluePow = pixelIndex[rowMinByte + 4];
          const maxRedValue = pixelIndex[rowMinByte + 5];
          const maxGreenValue = pixelIndex[rowMinByte + 6];
          const greenChannelPower = pixelIndex[rowMinByte + 7];
          rowIndex.fillStyle = "rgba(0,0,0," + rowByteOffset / accumulatedSampleSum + ")";
          rowIndex.beginPath();
          rowIndex.moveTo(yCoord, localState);
          rowIndex.lineTo(minRedPow, minGreenPow);
          rowIndex.lineTo(minBluePow, maxRedValue);
          rowIndex.lineTo(maxGreenValue, greenChannelPower);
          rowIndex.closePath();
          rowIndex.fill();
        }
        const blueChannelMultiplier = rowIndex.getImageData(maxAlphaSource, minChannelClamp, rowHeightRange, rowWidthRange).data;
        for (var sourceRowMax = 0; sourceRowMax < rowWidthRange; sourceRowMax++)
          for (var sourceRowMin = 0; sourceRowMin < rowHeightRange; sourceRowMin++) {
            var pixelAlphaIndex = sourceRowMax * rowHeightRange + sourceRowMin;
            const alphaValue = blueChannelMultiplier[pixelAlphaIndex * 4 + 3];
            const outputPixelIndex = (minChannelClamp + sourceRowMax) * canvasWidth + maxAlphaSource + sourceRowMin;
            if (alphaValue != 0) outputRowOffset[outputPixelIndex] += alphaValue * accumulatedSampleSum;
          }
        rowIndex.clearRect(maxAlphaSource, minChannelClamp, rowHeightRange, rowWidthRange);
      }
      const sourceColor = alphaExponent[1].color;
      const firstChannelPower = Math.pow(sourceColor.o / 255, minChannelValue);
      const byteMaskLookup = Math.pow(sourceColor.f / 255, minChannelValue);
      const redChannelPower = Math.pow(sourceColor.c / 255, minChannelValue);
      const rowColorArray = new layoutRect4(0, 0, canvasWidth, canvasHeight);
      const textureData = util4.allocatePixelBuffer(canvasWidth * canvasHeight * 4);
      for (var sourceRowMax = 0; sourceRowMax < canvasHeight; sourceRowMax++)
        for (var sourceRowMin = 0; sourceRowMin < canvasWidth; sourceRowMin++) {
          var pixelAlphaIndex = sourceRowMax * canvasWidth + sourceRowMin;
          var activePixelY = pixelAlphaIndex * 4;
          var xSampleIndex = outputRowOffset[pixelAlphaIndex] * (1 / 255);
          textureData[activePixelY] = alpha(firstChannelPower, xSampleIndex);
          textureData[activePixelY + 1] = alpha(byteMaskLookup, xSampleIndex);
          textureData[activePixelY + 2] = alpha(redChannelPower, xSampleIndex);
          textureData[activePixelY + 3] = Math.min(255, xSampleIndex * 255);
        }
      util4.v.blendLayersWithMode("norm", textureData, rowColorArray, colorChannelConfig, rowColorArray, rowColorArray, 1);
    }
    var entries = new Uint8Array(2e3);
    for (let item = 0; item < 2e3; item++) entries[item] = 255 * Math.min(1, Math.log(item / 700 + 1));
    function alpha(normalizedPosition, lookupScale) {
      return entries[Math.min(1500, ~~(normalizedPosition * lookupScale * 1e3))];
    }
    return result;
  })();
  logPowerLookup = (function() {
    var log10ExponentLut = new Float32Array(3e3);
    var pow10Lookup = new Float32Array(3e3);
    var curveLutBuffer = new Float32Array(256);
    var log10LookupTable = new Float32Array(3e3);
    function log10Lookup() {
      const arrayLength = log10ExponentLut.length;
      log10ExponentLut[0] = Math.log10(157647e-9);
      for (let index = 1; index < arrayLength; ++index) log10ExponentLut[index] = Math.log10(index / arrayLength);
    }
    function power10Lookup() {
      const length = pow10Lookup.length;
      for (let index = 0; index < length; ++index) pow10Lookup[index] = Math.pow(10, 20 * (index - length / 2) / length);
    }
    function encodedLut() {
      const elementCount = curveLutBuffer.length;
      for (let elementIndex = 0; elementIndex < elementCount; ++elementIndex) curveLutBuffer[elementIndex] = util4.srgbToLinear(elementIndex / 255);
    }
    function curveLut() {
      const arrayLength = log10LookupTable.length;
      for (let elementIndex = 0; elementIndex < arrayLength; ++elementIndex) log10LookupTable[elementIndex] = 255 * util4.linearToSrgb(elementIndex / (arrayLength - 1));
    }
    function rgbaToLinearTransform(sourceArray, destinationArray) {
      const normalizedWordCount = sourceArray.length >>> 2;
      const scaleFactor = 255 / util4.maxChannelValueForBitDepth(util4.getBufferBitDepth(sourceArray));
      for (let redComponent = 0; redComponent < normalizedWordCount; ++redComponent) {
        const blueComponent = curveLutBuffer[~~(scaleFactor * sourceArray[4 * redComponent])];
        const greenComponent = curveLutBuffer[~~(scaleFactor * sourceArray[4 * redComponent + 1])];
        const redLinear = curveLutBuffer[~~(scaleFactor * sourceArray[4 * redComponent + 2])];
        let localState = 0.3811 * blueComponent + 0.5783 * greenComponent + 0.0402 * redLinear;
        let localStateAlt = 0.1967 * blueComponent + 0.7244 * greenComponent + 0.0782 * redLinear;
        let localStateNext = 0.0241 * blueComponent + 0.1288 * greenComponent + 0.8444 * redLinear;
        localState = log10ExponentLut[~~(localState * log10ExponentLut.length)];
        localStateAlt = log10ExponentLut[~~(localStateAlt * log10ExponentLut.length)];
        localStateNext = log10ExponentLut[~~(localStateNext * log10ExponentLut.length)];
        destinationArray[3 * redComponent] = (localState + localStateAlt + localStateNext) * 0.5773502692;
        destinationArray[3 * redComponent + 1] = (localState + localStateAlt - 2 * localStateNext) * 0.4082482905;
        destinationArray[3 * redComponent + 2] = (localState - localStateAlt) * 0.7071067812;
      }
    }
    function linearToRgbLutMapper(sourceFloats, targetFloats) {
      const vertexCount = targetFloats.length >>> 2;
      const maxLutIndex = log10LookupTable.length - 1;
      const scaleFactor = util4.maxChannelValueForBitDepth(util4.getBufferBitDepth(targetFloats)) / 255;
      for (let indexOffset = 0; indexOffset < vertexCount; ++indexOffset) {
        const xCoeff = 0.5773502692 * sourceFloats[3 * indexOffset];
        const yCoeff = 0.4082482905 * sourceFloats[3 * indexOffset + 1];
        const zCoeff = 0.7071067812 * sourceFloats[3 * indexOffset + 2];
        const lutN = pow10Lookup[~~((xCoeff + yCoeff + zCoeff + 10) * (3e3 / 20))];
        const lutC = pow10Lookup[~~((xCoeff + yCoeff - zCoeff + 10) * (3e3 / 20))];
        const lutU = pow10Lookup[~~((xCoeff - 2 * yCoeff + 10) * (3e3 / 20))];
        const lutLinearG = 4.4679 * lutN - 3.5873 * lutC + 0.1193 * lutU;
        const lutLinearS = -1.2186 * lutN + 2.3809 * lutC - 0.1624 * lutU;
        const lutLinearZ = 0.0497 * lutN - 0.2439 * lutC + 1.2045 * lutU;
        targetFloats[4 * indexOffset] = scaleFactor * log10LookupTable[~~(maxLutIndex * Math.max(0, Math.min(1, lutLinearG)))];
        targetFloats[4 * indexOffset + 1] = scaleFactor * log10LookupTable[~~(maxLutIndex * Math.max(0, Math.min(1, lutLinearS)))];
        targetFloats[4 * indexOffset + 2] = scaleFactor * log10LookupTable[~~(maxLutIndex * Math.max(0, Math.min(1, lutLinearZ)))];
      }
    }
    function componentAverage(tripletComponents) {
      let firstComponentTotal = 0;
      let secondComponentTotal = 0;
      let thirdComponentTotal = 0;
      for (let tripletOffset = 0; tripletOffset < tripletComponents.length; tripletOffset += 3) {
        firstComponentTotal += tripletComponents[tripletOffset];
        secondComponentTotal += tripletComponents[tripletOffset + 1];
        thirdComponentTotal += tripletComponents[tripletOffset + 2];
      }
      return [firstComponentTotal / (tripletComponents.length / 3), secondComponentTotal / (tripletComponents.length / 3), thirdComponentTotal / (tripletComponents.length / 3)];
    }
    function axisStdDev(points, referenceOffset) {
      let sumSquaredX = 0;
      let sumSquaredY = 0;
      let sumSquaredZ = 0;
      for (let deltaX = 0; deltaX < points.length; deltaX += 3) {
        const deltaY = points[deltaX] - referenceOffset[0];
        const deltaZ = points[deltaX + 1] - referenceOffset[1];
        const count = points[deltaX + 2] - referenceOffset[2];
        sumSquaredX += deltaY * deltaY;
        sumSquaredY += deltaZ * deltaZ;
        sumSquaredZ += count * count;
      }
      return [Math.sqrt(sumSquaredX / (points.length / 3)), Math.sqrt(sumSquaredY / (points.length / 3)), Math.sqrt(sumSquaredZ / (points.length / 3))];
    }
    function result(redChannelInput, greenChannelInput, blueChannelInput, alphaOrMaskChannelInput) {
      log10Lookup();
      power10Lookup();
      encodedLut();
      curveLut();
      let exponentScale = 0;
      let computedGreenContribution;
      let computedBlueContribution;
      if (alphaOrMaskChannelInput[0] > 100) exponentScale = -(alphaOrMaskChannelInput[0] - 100) / 100 * 0.13;
      else if (alphaOrMaskChannelInput[0] >= 75) exponentScale = (100 - alphaOrMaskChannelInput[0]) / 25 * 0.04;
      else if (alphaOrMaskChannelInput[0] >= 50) exponentScale = 0.04 + (75 - alphaOrMaskChannelInput[0]) / 25 * 0.04;
      else if (alphaOrMaskChannelInput[0] >= 25) exponentScale = 0.08 + (50 - alphaOrMaskChannelInput[0]) / 25 * 0.08;
      else exponentScale = 0.16 + (25 - alphaOrMaskChannelInput[0]) / 25 * 0.24;
      const normalizationFactors = (alphaOrMaskChannelInput[1] - 100 + 100) / 100;
      const sourceChannelPack = alphaOrMaskChannelInput[2] / 100;
      const useMask = alphaOrMaskChannelInput[3];
      const redStats = new Float32Array(redChannelInput.length * 3 / 4);
      const greenStats = new Float32Array(greenChannelInput.length * 3 / 4);
      const targetChannelStats = new Float32Array(blueChannelInput.length * 3 / 4);
      const debugTime = Date.now();
      rgbaToLinearTransform(redChannelInput, redStats);
      rgbaToLinearTransform(greenChannelInput, greenStats);
      rgbaToLinearTransform(blueChannelInput, targetChannelStats);
      const timeMarker = Date.now();
      const redTemp = componentAverage(redStats);
      const greenTemp = componentAverage(greenStats);
      const checkpointTime = Date.now();
      const blueStats = axisStdDev(redStats, redTemp);
      let greenChannelsBlended = axisStdDev(greenStats, greenTemp);
      const debugTimestamp = Date.now();
      greenTemp[0] *= Math.pow(10, exponentScale);
      if (greenChannelsBlended[0] + greenChannelsBlended[1] + greenChannelsBlended[2] < 1e-3) greenChannelsBlended = blueStats.slice(0);
      const inputGreenBlueMapping = [greenChannelsBlended[0] / blueStats[0], greenChannelsBlended[1] / blueStats[1], greenChannelsBlended[2] / blueStats[2]];
      const offsetOrIndex = targetChannelStats.length;
      const inverseScale = 1 / -1.1546978950500488;
      for (var loopOffset = 0; loopOffset < offsetOrIndex; loopOffset += 3) {
        if (useMask) {
          let brightnessMaskScale = Math.max(0, Math.min(1, targetChannelStats[loopOffset] * inverseScale));
          brightnessMaskScale = 1 - Math.sqrt(brightnessMaskScale);
          computedGreenContribution = brightnessMaskScale * greenTemp[1];
          computedBlueContribution = brightnessMaskScale * greenTemp[2];
        } else {
          computedGreenContribution = greenTemp[1];
          computedBlueContribution = greenTemp[2];
        }
        targetChannelStats[loopOffset] = (targetChannelStats[loopOffset] - redTemp[0]) * inputGreenBlueMapping[0] + greenTemp[0];
        targetChannelStats[loopOffset + 1] = (targetChannelStats[loopOffset + 1] - redTemp[1]) * inputGreenBlueMapping[1] * normalizationFactors + computedGreenContribution;
        targetChannelStats[loopOffset + 2] = (targetChannelStats[loopOffset + 2] - redTemp[2]) * inputGreenBlueMapping[2] * normalizationFactors + computedBlueContribution;
      }
      const timestamp = Date.now();
      const copiedBlueChannel = blueChannelInput.slice(0);
      linearToRgbLutMapper(targetChannelStats, blueChannelInput);
      const channelCount = blueChannelInput.length >>> 2;
      for (var loopOffset = 0; loopOffset < channelCount; ++loopOffset) {
        blueChannelInput[4 * loopOffset] = (1 - sourceChannelPack) * blueChannelInput[4 * loopOffset] + sourceChannelPack * copiedBlueChannel[4 * loopOffset];
        blueChannelInput[4 * loopOffset + 1] = (1 - sourceChannelPack) * blueChannelInput[4 * loopOffset + 1] + sourceChannelPack * copiedBlueChannel[4 * loopOffset + 1];
        blueChannelInput[4 * loopOffset + 2] = (1 - sourceChannelPack) * blueChannelInput[4 * loopOffset + 2] + sourceChannelPack * copiedBlueChannel[4 * loopOffset + 2];
      }
    }
    return result;
  })();
  stepSize = /* @__PURE__ */ (function() {
    function result(pixelBuffer, gridWidth, height, cellState, unusedParam) {
      var bounds = [-1, -1, -1, -1];
      var boundaryThreshold = 255;
      var edgeThreshold = 160;
      var visitedCells;
      var iterationIndex = false;
      var channelSegments = new Array(4);
      channelSegments[0] = new Array(gridWidth);
      channelSegments[1] = new Array(height);
      channelSegments[2] = new Array(gridWidth);
      channelSegments[3] = new Array(height);
      var segmentBuckets = new Array(2);
      segmentBuckets[0] = new Array(height);
      segmentBuckets[1] = new Array(height);
      function segment(direction, source, unit, start, axis) {
        this.start = start;
        this.axis = axis;
        this.curveSegmentDirection = direction;
        this.end = -1;
        this.source = source;
        this.u = unit;
      }
      function evenBranchKey(evenBranchKey2, oddBranchKey, bucketIndex, firstPayload, secondPayload) {
        if (bucketIndex % 2 == 0) {
          if (!channelSegments[bucketIndex][evenBranchKey2]) channelSegments[bucketIndex][evenBranchKey2] = new Array();
          channelSegments[bucketIndex][evenBranchKey2].push(new segment(bucketIndex, firstPayload, secondPayload, oddBranchKey, evenBranchKey2));
        } else {
          if (!channelSegments[bucketIndex][oddBranchKey]) channelSegments[bucketIndex][oddBranchKey] = new Array();
          channelSegments[bucketIndex][oddBranchKey].push(new segment(bucketIndex, firstPayload, secondPayload, evenBranchKey2, oddBranchKey));
        }
        const currentTime = Date.now();
      }
      function analyzeEdgeGaps(pixelIndex) {
        let hasDiagonalGap = false;
        let edgeAdjustment = 0;
        if (pixelBuffer[4 * pixelIndex + 3] < boundaryThreshold) return hasDiagonalGap;
        const columnIndex = pixelIndex % gridWidth;
        const rowIndex = Math.floor(pixelIndex / gridWidth);
        hasDiagonalGapAtPixel(columnIndex, rowIndex);
        if (pixelIndex + gridWidth < gridWidth * height && pixelBuffer[4 * (pixelIndex + gridWidth) + 3] < boundaryThreshold && pixelBuffer[4 * (pixelIndex - gridWidth) + 3] >= boundaryThreshold && pixelBuffer[4 * (pixelIndex - 2 * gridWidth) + 3] >= boundaryThreshold) {
          var edgeDirection2 = 2;
          if (pixelBuffer[4 * (pixelIndex + gridWidth) + 3] <= edgeThreshold) edgeAdjustment = -1;
          if (pixelBuffer[4 * (pixelIndex + 2 * gridWidth - 1) + 3] < boundaryThreshold && pixelBuffer[4 * (pixelIndex + 2 * gridWidth + 1) + 3] < boundaryThreshold) hasDiagonalGap = true;
          else if (pixelBuffer[4 * (pixelIndex + 2 * gridWidth - 1) + 3] >= boundaryThreshold && pixelBuffer[4 * (pixelIndex + 1) + 3] >= boundaryThreshold) hasDiagonalGap = true;
          else if (pixelBuffer[4 * (pixelIndex + 2 * gridWidth + 1) + 3] >= boundaryThreshold && pixelBuffer[4 * (pixelIndex - 1) + 3] >= boundaryThreshold) hasDiagonalGap = true;
          evenBranchKey(columnIndex, rowIndex, edgeDirection2, edgeAdjustment, hasDiagonalGap);
        } else if (pixelIndex - gridWidth >= 0 && pixelBuffer[4 * (pixelIndex - gridWidth) + 3] < boundaryThreshold && pixelBuffer[4 * (pixelIndex + gridWidth) + 3] >= boundaryThreshold && pixelBuffer[4 * (pixelIndex + 2 * gridWidth) + 3] >= boundaryThreshold) {
          var edgeDirection2 = 0;
          if (pixelBuffer[4 * (pixelIndex - gridWidth) + 3] <= edgeThreshold) edgeAdjustment = -1;
          if (pixelBuffer[4 * (pixelIndex - 2 * gridWidth - 1) + 3] < boundaryThreshold && pixelBuffer[4 * (pixelIndex - 2 * gridWidth + 1) + 3] < boundaryThreshold) hasDiagonalGap = true;
          else if (pixelBuffer[4 * (pixelIndex - 2 * gridWidth - 1) + 3] >= boundaryThreshold && pixelBuffer[4 * (pixelIndex + 1) + 3] >= boundaryThreshold) hasDiagonalGap = true;
          else if (pixelBuffer[4 * (pixelIndex - 2 * gridWidth + 1) + 3] >= boundaryThreshold && pixelBuffer[4 * (pixelIndex - 1) + 3] >= boundaryThreshold) hasDiagonalGap = true;
          evenBranchKey(columnIndex, rowIndex, edgeDirection2, edgeAdjustment, hasDiagonalGap);
        }
        edgeAdjustment = 0;
        if (pixelIndex + 1 < gridWidth * height && pixelBuffer[4 * (pixelIndex + 1) + 3] < boundaryThreshold && pixelBuffer[4 * (pixelIndex - 1) + 3] >= boundaryThreshold && pixelBuffer[4 * (pixelIndex - 2) + 3] >= boundaryThreshold) {
          var edgeDirection2 = 3;
          if (pixelBuffer[4 * (pixelIndex + 1) + 3] <= edgeThreshold) edgeAdjustment = -1;
          if (!hasDiagonalGap && pixelBuffer[4 * (pixelIndex + gridWidth + 2) + 3] < boundaryThreshold && pixelBuffer[4 * (pixelIndex - gridWidth + 2) + 3] < boundaryThreshold) {
            hasDiagonalGap = true;
            evenBranchKey(columnIndex, rowIndex, edgeDirection2, edgeAdjustment, true);
          } else evenBranchKey(columnIndex, rowIndex, edgeDirection2, edgeAdjustment, false);
        } else if (pixelIndex >= 1 && pixelBuffer[4 * (pixelIndex - 1) + 3] < boundaryThreshold && pixelBuffer[4 * (pixelIndex + 1) + 3] >= boundaryThreshold && pixelBuffer[4 * (pixelIndex + 2) + 3] >= boundaryThreshold) {
          var edgeDirection2 = 1;
          if (pixelBuffer[4 * (pixelIndex - 1) + 3] <= edgeThreshold) edgeAdjustment = -1;
          if (!hasDiagonalGap && pixelBuffer[4 * (pixelIndex + gridWidth - 2) + 3] < boundaryThreshold && pixelBuffer[4 * (pixelIndex - gridWidth - 2) + 3] < boundaryThreshold) {
            hasDiagonalGap = true;
            evenBranchKey(columnIndex, rowIndex, edgeDirection2, edgeAdjustment, true);
          } else evenBranchKey(columnIndex, rowIndex, edgeDirection2, edgeAdjustment, false);
        }
        return hasDiagonalGap;
      }
      function hasDiagonalGapAtPixel(x, y) {
        if (bounds[0] == -1) {
          bounds[0] = x;
          bounds[1] = y;
          bounds[2] = 1;
          bounds[3] = 1;
        }
        if (x < bounds[0]) {
          bounds[2] += bounds[0] - x;
          bounds[0] = x;
        }
        if (x > bounds[0] + bounds[2]) bounds[2] = x - bounds[0];
        if (y < bounds[1]) {
          bounds[3] += bounds[1] - y;
          bounds[1] = y;
        }
        if (y > bounds[1] + bounds[3]) bounds[3] = y - bounds[1];
      }
      function validateSegmentPath(direction, offset, range, unusedArgument) {
        if (!range.u) return;
        const channelIndex = (direction + 2) % 4;
        const endIndex = range.start;
        let effectiveLimit = bounds[1];
        if (direction == 2) effectiveLimit += bounds[3];
        else if (direction == 1) effectiveLimit = bounds[0];
        else if (direction == 3) effectiveLimit = bounds[0] + bounds[2];
        const sourceSegments = range.source;
        if (channelSegments[channelIndex][offset])
          for (var timeIndex = 0; timeIndex < channelSegments[channelIndex][offset].length; ++timeIndex) {
            if (direction > 1) {
              var probeIndex = endIndex + Math.floor((channelSegments[channelIndex][offset][timeIndex].start - endIndex) / 2);
              if (channelSegments[channelIndex][offset][timeIndex].start > endIndex && probeIndex < effectiveLimit) effectiveLimit = probeIndex;
            } else {
              var probeIndex = endIndex - Math.floor((endIndex - channelSegments[channelIndex][offset][timeIndex].start) / 2);
              if (channelSegments[channelIndex][offset][timeIndex].start < endIndex && probeIndex > effectiveLimit) effectiveLimit = probeIndex;
            }
          }
        for (let stepOffset = 1; stepOffset < Math.abs(effectiveLimit - endIndex); ++stepOffset) {
          var timeIndex = endIndex + stepOffset;
          if (direction == 1 || direction == 0) timeIndex = endIndex - stepOffset;
          for (let side = 0; side < 2; ++side) {
            let selectedFlag = 2 * side;
            let hasMatch = false;
            if (direction % 2 == 0) selectedFlag += 1;
            if (channelSegments[selectedFlag][timeIndex]) {
              for (let spanIndex = 0; spanIndex < channelSegments[selectedFlag][timeIndex].length; ++spanIndex) {
                if (
                  /** @type {{ u: any, start: number }} */
                  channelSegments[selectedFlag][timeIndex][spanIndex].u
                ) {
                  const segmentStart = channelSegments[selectedFlag][timeIndex][spanIndex].start;
                  let relativeOffset = offset - segmentStart;
                  let signedTimeDistance = timeIndex - endIndex;
                  if (selectedFlag == 0 || selectedFlag == 1) relativeOffset = -relativeOffset;
                  if (relativeOffset <= 0) continue;
                  if (direction == 0 || direction == 1) signedTimeDistance = -signedTimeDistance;
                  if (signedTimeDistance > relativeOffset) {
                    effectiveLimit = timeIndex;
                    hasMatch = true;
                    break;
                  }
                }
              }
              if (hasMatch) break;
            }
          }
        }
        range.end = effectiveLimit;
        edgeDirection(direction, offset, endIndex, effectiveLimit, sourceSegments);
      }
      function fillGroupSpans(groupIndex) {
        for (let itemIndex = 0; itemIndex < channelSegments[groupIndex].length; ++itemIndex) {
          if (channelSegments[groupIndex][itemIndex])
            for (let childIndex = 0; childIndex < channelSegments[groupIndex][itemIndex].length; ++childIndex) {
              validateSegmentPath(groupIndex, itemIndex, channelSegments[groupIndex][itemIndex][childIndex]);
            }
        }
      }
      function fillStainedGlassGroups() {
        const iterationOrder = [2, 0, 3, 1];
        for (let iterationIndex2 = 0; iterationIndex2 < iterationOrder.length; ++iterationIndex2) fillGroupSpans(iterationOrder[iterationIndex2]);
      }
      function edgeDirection(direction, offset, startCoordinate, endCoordinate, step) {
        if (direction == 2)
          for (var coordinate = startCoordinate; coordinate <= endCoordinate; ++coordinate) {
            if (!copyCellState(coordinate * gridWidth + offset, (startCoordinate + step) * gridWidth + offset)) return false;
          }
        else if (direction == 0)
          for (var coordinate = startCoordinate; coordinate >= endCoordinate; --coordinate) {
            if (!copyCellState(coordinate * gridWidth + offset, (startCoordinate - step) * gridWidth + offset)) return false;
          }
        else if (direction == 1)
          for (var coordinate = startCoordinate; coordinate >= endCoordinate; --coordinate) {
            if (!copyCellState(offset * gridWidth + coordinate, offset * gridWidth + startCoordinate - step)) return false;
          }
        else if (direction == 3)
          for (var coordinate = startCoordinate; coordinate <= endCoordinate; ++coordinate) {
            if (!copyCellState(offset * gridWidth + coordinate, offset * gridWidth + startCoordinate + step)) return false;
          }
      }
      function copyCellState(destinationIndex, sourceIndex) {
        if (!visitedCells[destinationIndex]) {
          cellState[4 * destinationIndex] = cellState[4 * sourceIndex];
          cellState[4 * destinationIndex + 1] = cellState[4 * sourceIndex + 1];
          cellState[4 * destinationIndex + 2] = cellState[4 * sourceIndex + 2];
          if (iterationIndex) cellState[4 * destinationIndex + 3] = 255;
          visitedCells[destinationIndex] = true;
          return true;
        }
        return false;
      }
      function traceChannelSegments() {
        for (let rowIndex = 0; rowIndex < 4; rowIndex += 1) {
          for (let colIndex = 0; colIndex < channelSegments[rowIndex].length; ++colIndex) {
            if (channelSegments[rowIndex][colIndex])
              for (let depthIndex = 0; depthIndex < channelSegments[rowIndex][colIndex].length; ++depthIndex) {
                const item = channelSegments[rowIndex][colIndex][depthIndex];
                for (let nextRowIndex = 1; nextRowIndex < 3; nextRowIndex += 2) {
                  const axisIndex = (rowIndex + nextRowIndex) % 4;
                  if (channelSegments[axisIndex][item.start])
                    for (let axisStartOffset = 0; axisStartOffset < channelSegments[axisIndex][item.start].length; ++axisStartOffset) {
                      if (channelSegments[axisIndex][item.start][axisStartOffset].start == item.axis) {
                        let offset = gridWidth * item.start + item.axis;
                        if (rowIndex % 2 == 1) {
                          offset = item.start + gridWidth * item.axis;
                          processMatchingRun(channelSegments[axisIndex][item.start][axisStartOffset]);
                        } else processMatchingRun(item);
                      }
                    }
                }
              }
          }
        }
      }
      function processMatchingRun(sourceState) {
        if (sourceState.curveSegmentDirection % 2 == 0) {
          let index = gridWidth * sourceState.start + sourceState.axis;
          let startRow = sourceState.start;
          let mode = 1;
          if (!visitedCells[index + 1]) mode = 3;
          else if (visitedCells[index - 1]) return;
          const cellType = cellState[4 * index];
          const cellVariant = cellState[4 * index + 1];
          const cellColor = cellState[4 * index + 2];
          while (cellState[4 * index] == cellType && cellState[4 * index + 1] == cellVariant && cellState[4 * index + 2] == cellColor) {
            if (mode == 1) {
              if (!segmentBuckets[0][startRow]) segmentBuckets[0][startRow] = new Array();
              segmentBuckets[0][startRow].push(new segment(mode, 0, false, sourceState.axis, startRow));
            } else {
              if (!segmentBuckets[1][startRow]) segmentBuckets[1][startRow] = new Array();
              segmentBuckets[1][startRow].push(new segment(mode, 0, false, sourceState.axis, startRow));
            }
            if (sourceState.curveSegmentDirection == 2) {
              index += gridWidth;
              startRow++;
            } else {
              index -= gridWidth;
              startRow--;
            }
          }
        }
      }
      function mergeNeighborSegments() {
        for (let outerIndex = 0; outerIndex < 2; ++outerIndex) {
          const offsetParity = (outerIndex + 1) % 2;
          for (var innerColumn = 0; innerColumn < segmentBuckets[outerIndex].length; ++innerColumn) {
            if (segmentBuckets[outerIndex][innerColumn])
              for (let columnCount = 0; columnCount < segmentBuckets[outerIndex][innerColumn].length; ++columnCount) {
                let xCursor = bounds[0];
                if (outerIndex == 1) xCursor += bounds[2];
                var segmentStart = segmentBuckets[outerIndex][innerColumn][columnCount].start;
                if (segmentBuckets[offsetParity][innerColumn])
                  for (let segmentIndex = 0; segmentIndex < segmentBuckets[offsetParity][innerColumn].length; ++segmentIndex) {
                    const targetCoord = segmentBuckets[offsetParity][innerColumn][segmentIndex].curveOptBlendFactor;
                    if (outerIndex == 0) {
                      if (targetCoord > xCursor && targetCoord < segmentStart) {
                        xCursor = segmentStart - Math.floor((segmentStart - targetCoord) / 2);
                      }
                    } else {
                      if (targetCoord < xCursor && targetCoord > segmentStart) {
                        xCursor = segmentStart + Math.ceil((targetCoord - segmentStart) / 2);
                      }
                    }
                  }
                if (outerIndex == 0) edgeDirection(segmentBuckets[outerIndex][innerColumn][columnCount].curveSegmentDirection, innerColumn, segmentStart - 1, xCursor, -1);
                else edgeDirection(segmentBuckets[outerIndex][innerColumn][columnCount].curveSegmentDirection, innerColumn, segmentStart + 1, xCursor, -1);
              }
          }
        }
        for (var innerColumn = 0; innerColumn < visitedCells.length; ++innerColumn) {
          if (!visitedCells[innerColumn] && innerColumn % gridWidth >= bounds[0] && innerColumn % gridWidth <= bounds[0] + bounds[2] && Math.floor(innerColumn / gridWidth) >= bounds[1] && Math.floor(innerColumn / gridWidth) <= bounds[1] + bounds[3]) {
            var segmentStart = gridWidth;
            if (innerColumn < segmentStart || !visitedCells[innerColumn - segmentStart]) segmentStart = 1;
            cellState[4 * innerColumn] = cellState[4 * (innerColumn - segmentStart)];
            cellState[4 * innerColumn + 1] = cellState[4 * (innerColumn - segmentStart) + 1];
            cellState[4 * innerColumn + 2] = cellState[4 * (innerColumn - segmentStart) + 2];
            visitedCells[innerColumn] = true;
            if (iterationIndex) cellState[4 * innerColumn + 3] = 255;
          }
        }
      }
      function resetVisitedCellState() {
        visitedCells = new Array(pixelBuffer.length / 4);
        for (let index = 0; index < cellState.length / 4; ++index) {
          visitedCells[index] = false;
          cellState[4 * index] = pixelBuffer[4 * index];
          cellState[4 * index + 1] = pixelBuffer[4 * index + 1];
          cellState[4 * index + 2] = pixelBuffer[4 * index + 2];
          cellState[4 * index + 3] = pixelBuffer[4 * index + 3];
          if (cellState[4 * index + 3] == 255) visitedCells[index] = true;
          if (analyzeEdgeGaps(index)) visitedCells[index] = false;
        }
        if (bounds[0] > 0) {
          bounds[0]--;
          bounds[2]++;
        }
        if (bounds[1] > 0) {
          bounds[1]--;
          bounds[3]++;
        }
        if (bounds[0] + bounds[2] < gridWidth) {
          bounds[2]++;
        }
        if (bounds[1] + bounds[3] < height) {
          bounds[3]++;
        }
      }
      const initializationStartTime = Date.now();
      resetVisitedCellState();
      const initializationEndTime = Date.now();
      fillStainedGlassGroups();
      const fillingEndTime = Date.now();
      traceChannelSegments();
      const areaCheckEndTime = Date.now();
      mergeNeighborSegments();
      const areaFillEndTime = Date.now();
      console.log("Init: " + String(initializationEndTime - initializationStartTime));
      console.log("Filling: " + String(fillingEndTime - initializationEndTime));
      console.log("Check areas: " + String(areaCheckEndTime - fillingEndTime));
      console.log("Fill areas: " + String(areaFillEndTime - areaCheckEndTime));
    }
    return result;
  })();
  adjustmentCatalog.srgbToXyz = function(vectorComponents) {
    const homogeneousVector = [util4.srgbToLinear(vectorComponents[0]), util4.srgbToLinear(vectorComponents[1]), util4.srgbToLinear(vectorComponents[2]), 0];
    return util4.l8.multiplyVec4(util4.l8.ae4, homogeneousVector);
  };
  adjustmentCatalog.xyzToSrgb = function(source) {
    const decodedParts = util4.l8.multiplyVec4(util4.l8._j, source);
    return [util4.linearToSrgb(decodedParts[0]), util4.linearToSrgb(decodedParts[1]), util4.linearToSrgb(decodedParts[2])];
  };
  adjustmentCatalog.buildTemperatureTintWhiteBalanceParams = function(distance, delta) {
    const upperBound = {};
    const baseOffset = 5003;
    const minValue = 1667;
    const maxValue = 25e3;
    let scaleL = 57.4;
    let scaleE = 16.1;
    let weightD = 1.8;
    let offsetA = 0;
    let scaleI = 1.54;
    let scaleH = 0.75;
    let curveN = 0;
    if (delta > 0) {
      distance -= delta / 100 * 4;
    }
    if (distance < 0) {
      scaleE = 22.54;
      scaleL = 80.36;
      scaleI = 0.756;
    }
    if (delta > 0) {
      weightD = 1.3;
      scaleH = 0.2;
    }
    let clampedUpper = Math.min(baseOffset + scaleL * distance, maxValue);
    let clampedLower = Math.max(baseOffset - scaleE * distance, minValue);
    if (distance < 0) {
      clampedUpper = Math.max(baseOffset + scaleE * distance, minValue);
      clampedLower = Math.min(baseOffset - scaleL * distance, maxValue);
    }
    if (distance > 0) {
      if (distance <= 14) {
        curveN = (distance - 1) / 13 * 0.075 + 0.025;
      } else if (distance <= 29) {
        curveN = 0.1;
      } else if (distance <= 60) {
        curveN = 0.1 - 0.1 * (distance - 29) / (60 - 29);
      } else {
        var paramE = distance - 60;
        offsetA = -20 * (paramE / 40);
        curveN = -0.3 * (paramE / 40);
      }
    } else {
      if (distance < -60) {
        var paramE = distance + 60;
        offsetA = -20 * (paramE / 40);
      }
    }
    const absDistancePercent = Math.abs(distance) / 100 * scaleI + Math.abs(delta) / 100 * scaleH + curveN;
    const negCombinedOffset = -(delta * weightD + offsetA);
    const logLuminance = processorConfig.temperatureTintToChromaticityXY(clampedUpper, -negCombinedOffset);
    const brightnessCode = processorConfig.convertChromaticityXyToXyz(logLuminance);
    const zeroBasedLog = processorConfig.temperatureTintToChromaticityXY(clampedLower, 0);
    const brightnessFromZero = processorConfig.convertChromaticityXyToXyz(zeroBasedLog);
    const mixValue = processorConfig.buildChromaticAdaptationMatrix(brightnessCode, brightnessFromZero);
    upperBound.akG = absDistancePercent;
    upperBound.a0l = mixValue;
    if (distance == 0 && delta == 0) upperBound.ass = true;
    else upperBound.ass = false;
    return upperBound;
  };
  adjustmentCatalog.applyWhiteBalanceTransform = function(vectorX, vectorY, vectorZ, options) {
    if (options.ass) {
      return [vectorX, vectorY, vectorZ];
    }
    const components = this.srgbToXyz([vectorX, vectorY, vectorZ]);
    const xComponent = components[0];
    const yComponent = components[1];
    const zComponent = components[2];
    const widenedDenominator = yComponent + 1e-12;
    const radii = [xComponent / widenedDenominator, yComponent / widenedDenominator, zComponent / widenedDenominator, 0];
    const scaledComponents = util4.l8.multiplyVec4(options.a0l, radii);
    let denominatorAdjustment = 0;
    const maxThreshold = 0.4;
    scaledComponents[0] *= widenedDenominator;
    scaledComponents[1] *= widenedDenominator;
    scaledComponents[2] *= widenedDenominator;
    if (widenedDenominator > maxThreshold) denominatorAdjustment = 1 / (1 - maxThreshold) * (widenedDenominator - maxThreshold);
    components[0] = (1 - denominatorAdjustment) * scaledComponents[0] + denominatorAdjustment * xComponent;
    components[1] = (1 - denominatorAdjustment) * scaledComponents[1] + denominatorAdjustment * yComponent;
    components[2] = (1 - denominatorAdjustment) * scaledComponents[2] + denominatorAdjustment * zComponent;
    return this.xyzToSrgb(components);
  };
  util4.IO = {
    minHeapPush: function(heap, item) {
      let itemIndex = heap.length;
      heap.push(item);
      let parentIndex = itemIndex >>> 1;
      while (parentIndex != 0 && heap[itemIndex][0] < heap[parentIndex][0]) {
        const swappedItem = heap[itemIndex];
        heap[itemIndex] = heap[parentIndex];
        heap[parentIndex] = swappedItem;
        itemIndex = parentIndex;
        parentIndex = itemIndex >>> 1;
      }
    },
    minHeapPop: function(array) {
      if (array.length == 2) return array.pop();
      const top = array[1];
      let heapSize = 1;
      array[1] = array.pop();
      const length = array.length;
      while (true) {
        const leftChildIndex = heapSize << 1;
        const rightChildIndex = leftChildIndex + 1;
        let largestIndex = heapSize;
        if (leftChildIndex < length && array[leftChildIndex][0] < array[largestIndex][0]) largestIndex = leftChildIndex;
        if (rightChildIndex < length && array[rightChildIndex][0] < array[largestIndex][0]) largestIndex = rightChildIndex;
        if (largestIndex == heapSize) break;
        const temp = array[heapSize];
        array[heapSize] = array[largestIndex];
        array[largestIndex] = temp;
        heapSize = largestIndex;
      }
      return top;
    },
    validateMinHeap: function(entries) {
      for (let entryIndex = 1; entryIndex < entries.length; entryIndex++) {
        let nodeIndex = entryIndex;
        let previousKey = 1e9;
        while (nodeIndex != 0) {
          const currentKey = entries[nodeIndex][0];
          if (currentKey > previousKey) {
            console.log(entryIndex);
            throw "e";
          }
          previousKey = currentKey;
          nodeIndex = nodeIndex >>> 1;
        }
      }
    }
  };
  util4.v.unpremultiplyAlphaMaskedRgba = function(redChannelAlphaMask, rgbaBuffer, alphaLookup) {
    for (let alphaValue = 0; alphaValue < redChannelAlphaMask.length; alphaValue += 4) {
      const alphaAtPixel = alphaLookup[alphaValue >>> 2];
      if (alphaAtPixel == 0) continue;
      const alphaScale = alphaAtPixel * (1 / 255);
      const inverseAlphaScale = 1 / alphaScale;
      const redValue = rgbaBuffer[alphaValue];
      const greenValue = rgbaBuffer[alphaValue + 1];
      const blueValue = rgbaBuffer[alphaValue + 2];
      const sourceRed = redChannelAlphaMask[alphaValue];
      const sourceGreen = redChannelAlphaMask[alphaValue + 1];
      const sourceBlue = redChannelAlphaMask[alphaValue + 2];
      rgbaBuffer[alphaValue] = Math.min(255, Math.max(0, Math.round((redValue - (1 - alphaScale) * sourceRed) * inverseAlphaScale)));
      rgbaBuffer[alphaValue + 1] = Math.min(255, Math.max(0, Math.round((greenValue - (1 - alphaScale) * sourceGreen) * inverseAlphaScale)));
      rgbaBuffer[alphaValue + 2] = Math.min(255, Math.max(0, Math.round((blueValue - (1 - alphaScale) * sourceBlue) * inverseAlphaScale)));
      rgbaBuffer[alphaValue + 3] = 255;
    }
  };
  util4.v.compositePixelsWithMask = function(sourceFrame, alpha, blend, sourceInput, bits, ratio, bias, exponent, destinationInput, hasAlphaOverride, join) {
    if (hasAlphaOverride == null) hasAlphaOverride = false;
    const bitDepth = util4.getBufferBitDepth(sourceFrame);
    const gain = bitDepth == 8 ? 255 : bitDepth == 16 ? 65535 : 1;
    if (bits && bits.length == ratio.getArea() * 4) {
      const scaledFillValue = util4.allocatePixelBuffer(ratio.getArea(), bitDepth);
      util4.extractInterleavedChannel(bits, scaledFillValue, 3);
      bits = scaledFillValue;
    }
    if (bits && !alpha.equals(ratio)) {
      const fill = util4.allocatePixelBuffer(alpha.getArea(), bitDepth);
      fill.fill(gain * bias / 255);
      util4.convertColorDepth(bits, ratio, fill, alpha);
      bits = fill;
      ratio = alpha;
    }
    if (bitDepth == 8) {
      if (join == null) join = [1, 1, 1];
      const record = 255 << 24 | join[2] * 16711680 | join[1] * 65280 | join[0] * 255;
      const invertedRecord = ~record;
      if (hasAlphaOverride) {
        if (bits == null) util4.v.compositeBlendMode8BitUnmasked(sourceFrame, alpha, blend, sourceInput, bits, exponent, destinationInput, record, invertedRecord);
        else util4.v.compositeClear8Bit(sourceFrame, alpha, blend, sourceInput, bits, exponent, destinationInput);
      } else {
        if (bits == null) util4.v.compositeBlendMode8BitMasked(sourceFrame, alpha, blend, sourceInput, bits, exponent, destinationInput, record, invertedRecord);
        else util4.v.compositeDissolve8Bit(sourceFrame, alpha, blend, sourceInput, bits, exponent, destinationInput);
      }
    } else {
      if (join && join.join(",") != "1,1,1") throw "e";
      if (hasAlphaOverride) util4.v.compositeBehindMasked(sourceFrame, alpha, blend, sourceInput, bits, exponent, destinationInput);
      else util4.v.compositeNormalMasked(sourceFrame, alpha, blend, sourceInput, bits, exponent, destinationInput);
    }
  };
  util4.v.compositeBlendMode8BitMasked = function(buffer, alpha, k, bias, unusedParam, inputLuma, blend, bits, flag) {
    const value = 1 / 255;
    const overlapRegion = alpha.intersectRect(bias).intersectRect(inputLuma);
    const xOffsetFromAlpha = Math.max(0, overlapRegion.x - alpha.x);
    const maxValue = Math.max(0, overlapRegion.x - bias.x);
    const greenChannelMaxOffset = Math.max(0, overlapRegion.y - alpha.y);
    const greenChannelMinOffset = Math.max(0, overlapRegion.y - bias.y);
    const rowCount = overlapRegion.width;
    const columnCount = overlapRegion.height;
    const entries = new Uint32Array(buffer.buffer);
    const destinationPixels = new Uint32Array(k.buffer);
    const items = util4.v.na;
    const blendWeightByte = blend * 255 & 255;
    for (let item = 0; item < columnCount; item++) {
      let addr = (greenChannelMaxOffset + item) * alpha.width + xOffsetFromAlpha;
      let base = (greenChannelMinOffset + item) * bias.width + maxValue;
      for (let itemIndex = 0; itemIndex < rowCount; itemIndex++, addr++, base++) {
        const record = entries[addr];
        const mask = destinationPixels[base];
        const sourceAlphaByte = record >>> 24;
        const gain = mask >>> 24;
        const byte = util4.divideBy255(blendWeightByte * sourceAlphaByte + (255 - blendWeightByte) * gain);
        const rate = util4.divideBy255(sourceAlphaByte * blendWeightByte);
        const scale = util4.divideBy255(gain * (255 - blendWeightByte));
        const alphaLow8Bit = record & 255;
        const green = record >>> 8 & 255;
        const blue = record >>> 16 & 255;
        const maskLowByte = mask & 255;
        const green8Bit = mask >>> 8 & 255;
        const blue8Bit = mask >>> 16 & 255;
        let blendedLowByte = rate * alphaLow8Bit + maskLowByte * scale;
        let index = rate * green + green8Bit * scale;
        let offset = rate * blue + blue8Bit * scale;
        blendedLowByte = items[byte << 8 | util4.divideBy255(blendedLowByte)];
        index = items[byte << 8 | util4.divideBy255(index)];
        offset = items[byte << 8 | util4.divideBy255(offset)];
        const blendedPixel = byte << 24 | offset << 16 | index << 8 | blendedLowByte;
        destinationPixels[base] = flag & mask | bits & blendedPixel;
      }
    }
  };
  util4.v.compositeBlendMode8BitUnmasked = function(buffer, bias, kyStride, gain, unusedParameter, inputThreshold, blend, bits, flag) {
    const channelScale = 1 / 255;
    const rowIndex = bias.intersectRect(gain).intersectRect(inputThreshold);
    const xMin = Math.max(0, rowIndex.x - bias.x);
    const maxValue = Math.max(0, rowIndex.x - gain.x);
    const yMinDiff = Math.max(0, rowIndex.y - bias.y);
    const yMaxDiff = Math.max(0, rowIndex.y - gain.y);
    const xCount = rowIndex.width;
    const yCount = rowIndex.height;
    const entries = new Uint32Array(buffer.buffer);
    const xIndex = new Uint32Array(kyStride.buffer);
    const normalizationFactor = util4.v.na;
    const blendThreshold = blend * 16777215 & 16777215;
    for (let item = 0; item < yCount; item++) {
      let addr = (yMinDiff + item) * bias.width + xMin;
      let base = (yMaxDiff + item) * gain.width + maxValue;
      for (let itemIndex = 0; itemIndex < xCount; itemIndex++, addr++, base++) {
        if ((util4.v.hashInt32Wang(addr) & 16777215) < blendThreshold) {
          xIndex[base] = flag & xIndex[base] | bits & entries[addr];
        }
      }
    }
  };
  util4.v.compositeNormalMasked = function(entries, alpha, items, bias, map, inputChannelSize, gain) {
    const channelScale = util4.getBufferBitDepth(entries);
    const rate = channelScale == 8 ? 255 : channelScale == 16 ? 65535 : 1;
    const xOffset = 1 / rate;
    const rowCount = alpha.intersectRect(bias).intersectRect(inputChannelSize);
    const xClampOffset = Math.max(0, rowCount.x - alpha.x);
    const maxValueValue = Math.max(0, rowCount.x - bias.x);
    const maxValue = Math.max(0, rowCount.y - alpha.y);
    const yBiasClamp = Math.max(0, rowCount.y - bias.y);
    const pixelCount = rowCount.width;
    const rowCountValue = rowCount.height;
    for (let item = 0; item < rowCountValue; item++) {
      let addr = (maxValue + item) * alpha.width + xClampOffset;
      let offsetIndex = (yBiasClamp + item) * bias.width + maxValueValue;
      for (let itemIndex = 0; itemIndex < pixelCount; itemIndex++, addr++, offsetIndex++) {
        const recordIndex = (map ? map[addr] * xOffset : 1) * gain;
        const entryByteOffset = addr * 4;
        const targetByteOffset = offsetIndex * 4;
        const record = entries[entryByteOffset + 3] * xOffset;
        const pixel = items[targetByteOffset + 3] * xOffset;
        const blend = record * recordIndex;
        const inverseBlend = pixel * (1 - recordIndex);
        const ratio = blend + inverseBlend;
        const scale = ratio == 0 ? 0 : rate / ratio;
        const entry = entries[entryByteOffset] * xOffset;
        const base = entries[entryByteOffset + 1] * xOffset;
        const byte = entries[entryByteOffset + 2] * xOffset;
        const word = items[targetByteOffset] * xOffset;
        const index = items[targetByteOffset + 1] * xOffset;
        const zComponent = items[targetByteOffset + 2] * xOffset;
        items[targetByteOffset] = (blend * entry + inverseBlend * word) * scale;
        items[targetByteOffset + 1] = (blend * base + inverseBlend * index) * scale;
        items[targetByteOffset + 2] = (blend * byte + inverseBlend * zComponent) * scale;
        items[targetByteOffset + 3] = rate * ratio;
      }
    }
  };
  util4.v.compositeDissolve8Bit = function(buffer, alpha, blend, bias, entries, inputAlpha, bits) {
    const invByteMax = 1 / 255;
    const ratio = alpha.intersectRect(bias).intersectRect(inputAlpha);
    const xOffset = Math.max(0, ratio.x - alpha.x);
    const rowIndex = Math.max(0, ratio.x - bias.x);
    const topOffset = Math.max(0, ratio.y - alpha.y);
    const maxValue = Math.max(0, ratio.y - bias.y);
    const channelCount = ratio.width;
    const loopCount = ratio.height;
    const bytes = new Uint32Array(buffer.buffer);
    const data = new Uint32Array(blend.buffer);
    const items = util4.v.na;
    for (let item = 0; item < loopCount; item++) {
      let jIndex = (topOffset + item) * alpha.width + xOffset;
      let addr = (maxValue + item) * bias.width + rowIndex;
      for (let addrIndex = 0; addrIndex < channelCount; addrIndex++, jIndex++, addr++) {
        const record = entries[jIndex] * bits & 255;
        if (record == 0) continue;
        if (record == 255) {
          data[addr] = bytes[jIndex];
          continue;
        }
        const flag = bytes[jIndex];
        const mask = data[addr];
        const gain = flag >>> 24;
        const rate = mask >>> 24;
        const packedRecord = util4.divideBy255(record * gain + (255 - record) * rate);
        const scale = util4.divideBy255(gain * record);
        const valueWeight = util4.divideBy255(rate * (255 - record));
        const blueChannel = flag & 255;
        const green = flag >>> 8 & 255;
        const blue = flag >>> 16 & 255;
        const maskGreenBlueMix = mask & 255;
        const maskGreen = mask >>> 8 & 255;
        const redChannel = mask >>> 16 & 255;
        const pixel = items[packedRecord << 8 | util4.divideBy255(scale * blueChannel + maskGreenBlueMix * valueWeight)];
        const base = items[packedRecord << 8 | util4.divideBy255(scale * green + maskGreen * valueWeight)];
        const gainScale = items[packedRecord << 8 | util4.divideBy255(scale * blue + redChannel * valueWeight)];
        data[addr] = packedRecord << 24 | gainScale << 16 | base << 8 | pixel;
      }
    }
  };
  util4.v.compositeBehindMasked = function(entries, alpha, items, bias, ratio, alphaStep, blend) {
    const alphaPowOrMask = util4.getBufferBitDepth(entries);
    const maxChannelValue = alphaPowOrMask == 8 ? 255 : alphaPowOrMask == 16 ? 65535 : 1;
    const invMaxChannelValue = 1 / maxChannelValue;
    const rowIndex = alpha.intersectRect(bias).intersectRect(alphaStep);
    const xDelta = Math.max(0, rowIndex.x - alpha.x);
    const maxValue = Math.max(0, rowIndex.x - bias.x);
    const yBiasDelta = Math.max(0, rowIndex.y - alpha.y);
    const yToBiasDelta = Math.max(0, rowIndex.y - bias.y);
    const heightLimit = rowIndex.width;
    const widthLimit = rowIndex.height;
    const rate = blend * invMaxChannelValue * 65535;
    for (let abaValue = 0; abaValue < widthLimit; abaValue++) {
      let valueIndex = (yBiasDelta + abaValue) * alpha.width + xDelta;
      let addr = (yToBiasDelta + abaValue) * bias.width + maxValue;
      for (let rowCounter = 0; rowCounter < heightLimit; rowCounter++, valueIndex++, addr++) {
        const record = ratio[valueIndex];
        if ((util4.v.hashInt32Wang(valueIndex) & 65535) < record * rate) {
          const entryByteOffset = valueIndex * 4;
          const aba = addr * 4;
          items[aba] = entries[entryByteOffset];
          items[aba + 1] = entries[entryByteOffset + 1];
          items[aba + 2] = entries[entryByteOffset + 2];
          items[aba + 3] = entries[entryByteOffset + 3];
        }
      }
    }
  };
  util4.v.compositeClear8Bit = function(buffer, alpha, kernel, bias, entries, inputSource, rate) {
    const normalizationFactor = 1 / 255;
    const blend = alpha.intersectRect(bias).intersectRect(inputSource);
    const xOffset = Math.max(0, blend.x - alpha.x);
    const xBiasOffset = Math.max(0, blend.x - bias.x);
    const yOffset = Math.max(0, blend.y - alpha.y);
    const maxValue = Math.max(0, blend.y - bias.y);
    const xCount = blend.width;
    const yCount = blend.height;
    const bytes = new Uint32Array(buffer.buffer);
    const data = new Uint32Array(kernel.buffer);
    const invScale = util4.v.na;
    const scale = Math.round(rate * 257);
    for (let item = 0; item < yCount; item++) {
      let addr = (yOffset + item) * alpha.width + xOffset;
      let dataIndex = (maxValue + item) * bias.width + xBiasOffset;
      for (let itemIndex = 0; itemIndex < xCount; itemIndex++, addr++, dataIndex++) {
        const record = entries[addr] * scale;
        if ((util4.v.hashInt32Wang(addr) & 65535) < record) data[dataIndex] = bytes[addr];
      }
    }
  };
  util4.v.compositeBlendMode8BitOpaque = function(buffer, alpha, gammaKey, bias, entries, inputBiasValue, gain) {
    const quantizationStep = 1 / 255;
    const blend = alpha.intersectRect(bias).intersectRect(inputBiasValue);
    const deltaXFromBlend = Math.max(0, blend.x - alpha.x);
    const deltaXFromBias = Math.max(0, blend.x - bias.x);
    const deltaYFromAlpha = Math.max(0, blend.y - alpha.y);
    const maxValue = Math.max(0, blend.y - bias.y);
    const channelCount = blend.width;
    const rowCount = blend.height;
    const bytes = new Uint32Array(buffer.buffer);
    const data = new Uint32Array(gammaKey.buffer);
    const floorValueValueValue = Math.floor(Math.random() * bias.getArea());
    const invChannelRange = util4.v.stochasticFloor;
    for (let item = 0; item < rowCount; item++) {
      const addr = (deltaYFromAlpha + item) * alpha.width + deltaXFromBlend;
      const rowBaseIndex = (maxValue + item) * bias.width + deltaXFromBias;
      for (let itemIndex = 0; itemIndex < channelCount; itemIndex++) {
        const record = entries[addr + itemIndex] * gain;
        if (record == 0) continue;
        if (record == 255) {
          data[rowBaseIndex + itemIndex] = bytes[addr + itemIndex];
          continue;
        }
        const bits = bytes[addr + itemIndex];
        const flag = data[rowBaseIndex + itemIndex];
        const rate = bits >>> 24;
        const flagHighByte = flag >>> 24;
        const ratio = rate * record * (1 / 255);
        const scale = flagHighByte * (255 - record) * (1 / 255);
        const redComponent = bits & 255;
        const green = bits >>> 8 & 255;
        const blue = bits >>> 16 & 255;
        const greenWeightByte = flag & 255;
        const greenLowByte = flag >>> 8 & 255;
        const redComponentFromFlag = flag >>> 16 & 255;
        const randomJitter = util4.v.hashInt32Wang(rowBaseIndex + itemIndex + floorValueValueValue);
        const base = Math.floor((ratio + scale) * 256 + 0.5) + (randomJitter >>> 0 & 255) >>> 8;
        const gFactor = base == 0 ? 0 : 256 / (ratio + scale);
        const yPosition = redComponent * ratio + greenWeightByte * scale;
        const byte = green * ratio + greenLowByte * scale;
        const blueMixValue = blue * ratio + redComponentFromFlag * scale;
        const floorRedChannel = Math.floor(yPosition * gFactor + 0.5) + (randomJitter >>> 8 & 255) >>> 8;
        const floorGreenChannel = Math.floor(byte * gFactor + 0.5) + (randomJitter >>> 16 & 255) >>> 8;
        const floorBlueChannel = Math.floor(blueMixValue * gFactor + 0.5) + (randomJitter >>> 24 & 255) >>> 8;
        data[rowBaseIndex + itemIndex] = base << 24 | floorBlueChannel << 16 | floorGreenChannel << 8 | floorRedChannel;
      }
    }
  };
  util4.v.stochasticFloor = function(baseNumber) {
    return Math.floor(baseNumber + Math.random());
  };
  util4.v.compositeWeightedOverlay = function(sourceBuffer, sourceRect, targetBuffer, destinationRect, opacityWeights, sourceTransform, stride) {
    const inverseSourceScale = 1 / util4.maxChannelValueForBitDepth(util4.getBufferBitDepth(sourceBuffer));
    const rowBoundsSource = sourceRect.intersectRect(destinationRect).intersectRect(sourceTransform);
    const xOffsetFromSource = Math.max(0, rowBoundsSource.x - sourceRect.x);
    const xOffsetFromDestination = Math.max(0, rowBoundsSource.x - destinationRect.x);
    const yOffsetFromSource = Math.max(0, rowBoundsSource.y - sourceRect.y);
    const yOffsetFromDestination = Math.max(0, rowBoundsSource.y - destinationRect.y);
    const rowCount = rowBoundsSource.width;
    const colCount = rowBoundsSource.height;
    for (let startIndex = 0; startIndex < colCount; startIndex++) {
      let targetIndex = (yOffsetFromSource + startIndex) * sourceRect.width + xOffsetFromSource;
      let sourceIndex = (yOffsetFromDestination + startIndex) * destinationRect.width + xOffsetFromDestination;
      for (let localOffset = 0; localOffset < rowCount; localOffset++, targetIndex++, sourceIndex++) {
        const weight = stride * opacityWeights[targetIndex] * inverseSourceScale;
        if (weight == 0) continue;
        if (weight == 1) {
          targetBuffer[sourceIndex] = sourceBuffer[targetIndex];
          continue;
        }
        targetBuffer[sourceIndex] = sourceBuffer[targetIndex] * weight + targetBuffer[sourceIndex] * (1 - weight);
      }
    }
  };
  util4.a1k = /* @__PURE__ */ (function() {
    function gaussianPdf(x) {
      const bias = x * 0.85;
      return Math.exp(-(bias * bias) * (1 / (2 * 0.4 * 0.4))) * (1 / (0.4 * Math.sqrt(2 * Math.PI)));
    }
    function probabilitySwitch(leftOperand, rightOperand) {
      const result = leftOperand < rightOperand ? 1 : gaussianPdf((leftOperand - rightOperand) / Math.pow(1.001 - rightOperand, 0.86));
      return result;
    }
    var pixelPresetCache = [];
    function pixelStopLookup(index) {
      if (pixelPresetCache[index]) return pixelPresetCache[index];
      const powValue = Math.pow(index, 0.55);
      const float64ArrayBuffer = new Float64Array(8e3);
      let count = 0;
      let bits = 8e3;
      for (let item = 0; item < 8e3; item++) {
        const alpha = probabilitySwitch(item * (1.55 / 4e3), powValue);
        if (alpha >= 1) count = item;
        else if (alpha <= 0 && bits == 8e3) bits = item;
        float64ArrayBuffer[item] = alpha;
      }
      const pixel = [float64ArrayBuffer, count, bits];
      pixelPresetCache[index] = pixel;
      return pixel;
    }
    function pixelPresetGenerator(qualityLevel, intensity, seed) {
      if (qualityLevel < 4) intensity = 1;
      const addr = 1 + 0.55 * (1 - intensity);
      const roundValueValueValue = Math.round(seed * qualityLevel * addr) + 2;
      const valueTextureIndex = new layoutRect4(0, 0, roundValueValueValue, roundValueValueValue);
      const entries = util4.allocatePixelBuffer(roundValueValueValue * roundValueValueValue);
      const item = [entries, valueTextureIndex];
      const rate = roundValueValueValue / 2;
      let alpha = addr / (rate - 1);
      if (qualityLevel == 2) alpha *= 2;
      if (qualityLevel == 3) alpha *= 1.6;
      const nowValueValue = Date.now();
      const blend = pixelStopLookup(intensity);
      const roundValue = Math.round(8e3 / rate);
      const record = blend[0];
      const pixel = blend[1] - roundValue;
      const entry = blend[2] + roundValue;
      const minValue = Math.min(roundValueValueValue, roundValueValueValue + 1 >>> 1);
      const ratio = alpha * 0.4 * (4e3 / 1.55);
      const items = util4.allocatePixelBuffer(8e3);
      for (var itemIndex = 0; itemIndex < 8e3; itemIndex++) {
        const leftEdgeIndex = itemIndex;
        var upperSampleIndex = itemIndex;
        const leftClampIndex = ~~Math.max(0, leftEdgeIndex - ratio - ratio);
        const midLeftIndex = ~~Math.max(0, leftEdgeIndex - ratio);
        const rightClampIndex = ~~Math.min(7999, leftEdgeIndex + ratio);
        const doubleRightIndex = ~~Math.min(7999, leftEdgeIndex + ratio + ratio);
        var base = ~~(0.5 + 255 * (1 / 5) * (record[upperSampleIndex] + record[leftClampIndex] + record[midLeftIndex] + record[rightClampIndex] + record[doubleRightIndex]));
        items[itemIndex] = base;
        if (base == 0) break;
      }
      for (var itemIndex = 0; itemIndex < minValue; itemIndex++) {
        const byte = alpha * (itemIndex - rate + 0.5);
        const byteSquared = byte * byte;
        const recordOffsetIndex = itemIndex * roundValueValueValue;
        const bottomOffsetIndex = (roundValueValueValue - 1 - itemIndex) * roundValueValueValue;
        for (let itemNum = 0; itemNum < minValue; itemNum++) {
          const index = alpha * (itemNum - rate + 0.5);
          var upperSampleIndex = ~~(Math.sqrt(index * index + byteSquared) * (4e3 / 1.55));
          if (entry < upperSampleIndex) continue;
          else if (upperSampleIndex < pixel) {
            var base = 255;
            while (itemNum < minValue) {
              var mirrorItemOffsetIndex = roundValueValueValue - 1 - itemNum;
              entries[recordOffsetIndex + itemNum] = base;
              entries[recordOffsetIndex + mirrorItemOffsetIndex] = base;
              entries[bottomOffsetIndex + itemNum] = base;
              entries[bottomOffsetIndex + mirrorItemOffsetIndex] = base;
              itemNum++;
            }
            break;
          } else {
            var base = items[upperSampleIndex];
            var mirrorItemOffsetIndex = roundValueValueValue - 1 - itemNum;
            entries[recordOffsetIndex + itemNum] = base;
            entries[recordOffsetIndex + mirrorItemOffsetIndex] = base;
            entries[bottomOffsetIndex + itemNum] = base;
            entries[bottomOffsetIndex + mirrorItemOffsetIndex] = base;
          }
        }
      }
      return item;
    }
    return {
      ahN: pixelPresetGenerator
    };
  })();
  util4.Ns = {};
  util4.Ns.applyPointillizeEffect = function(leadingArgument, followingArgument, middleArgument, additionalArgument, penultimateArgument, trailingArgument) {
    util4.Ns.runPointClusterPixelFilter(leadingArgument, followingArgument, middleArgument, additionalArgument, penultimateArgument, trailingArgument, null, 0);
  };
  util4.Ns.applyCrystallizeEffect = function(B, s, k, $, v) {
    util4.Ns.runPointClusterPixelFilter(B, s, k, $, v, null, null, 0);
  };
  util4.Ns.applyStainedGlassSeamBh = function(frameSrcA, frameSrcB, transformKey, frameSrcC, frameSrcD, frameSrcE, bias, eventHandler) {
    util4.Ns.runPointClusterPixelFilter(frameSrcA, frameSrcB, transformKey, frameSrcC, frameSrcD, null, frameSrcE, bias * 0.5, eventHandler);
  };
  util4.Ns.runPointClusterPixelFilter = function(entries, yPosition, bias, items, alpha, blend, ratio, gain, rate) {
    let baseBlendFactor = 0;
    let count = 0;
    let bestScore = 1e9;
    let midScore = 0;
    let secondBestScore = 1e9;
    let index = 0;
    let currentMinScore = 1e9;
    let wValue = 0;
    let localState = 0;
    var rangeStep = 0;
    let minValueIndexSeed = 0;
    if (blend) {
      baseBlendFactor = alpha * 0.5;
      alpha = 3 + Math.round((alpha - 3) * 0.75);
    }
    if (ratio) {
      alpha = Math.round(alpha * 2.2);
    }
    if (rate == null) rate = Math.floor(Math.random() * 16777215);
    const rowIndex = new util4.v.seededHashRng(rate * yPosition & 16777215);
    const reciprocalAlpha = 1 / alpha;
    const addr = Math.floor(yPosition * reciprocalAlpha) + 1;
    const base = Math.floor(bias * reciprocalAlpha) + 1;
    const push = [];
    const bytes = new Uint8Array(addr * base * 4);
    const scale = ratio ? 0.5 : 1;
    const entryValueOffset = blend ? 64 : 0;
    const halfAlphaSteps = alpha >>> 1;
    for (var flag = 0; flag < base; flag++) {
      const recordMinValue = ratio ? 0.5 * (flag & 1) : 0;
      for (var item = 0; item < addr; item++) {
        const getValueValueValue = (item + rowIndex.get() * scale + recordMinValue) * alpha;
        const byte = (flag + rowIndex.get() * scale) * alpha;
        push.push(getValueValueValue, byte);
        let minValue = Math.min(yPosition - 1, Math.floor(getValueValueValue));
        let minClampedBiasValue = Math.min(bias - 1, Math.floor(byte));
        for (var rangeStep = 0; rangeStep < halfAlphaSteps; rangeStep += 2) {
          var maxValue = Math.max(0, minValue - rangeStep);
          const minWindowValue = Math.min(yPosition - 1, minValue + rangeStep);
          var maxWindowValue = Math.max(0, minClampedBiasValue - rangeStep);
          const minWindowClampedBiasValue = Math.min(bias - 1, minClampedBiasValue + rangeStep);
          for (let minMaxValueCandidate = maxWindowValue; minMaxValueCandidate <= minWindowClampedBiasValue; minMaxValueCandidate++)
            for (let maxWindowCandidate = maxValue; maxWindowCandidate <= minWindowValue; maxWindowCandidate++) {
              var offset = (minMaxValueCandidate * yPosition + maxWindowCandidate) * 4;
              if (entries[offset + 3] > 64) {
                minValue = maxWindowCandidate;
                minClampedBiasValue = minMaxValueCandidate;
                maxWindowCandidate = minMaxValueCandidate = rangeStep = 1e9;
              }
            }
        }
        const pixel = (minClampedBiasValue * yPosition + minValue) * 4;
        var xOffset = (flag * addr + item) * 4;
        for (var offset = 0; offset < 4; offset++) bytes[xOffset + offset] = Math.max(0, Math.min(255, Math.floor(entries[pixel + offset] + (rowIndex.get() - 0.5) * entryValueOffset)));
      }
    }
    const entry = blend ? blend : ratio ? ratio : [0, 0, 0];
    const packedValueTableSize = addr * base * 2;
    const gainIndex = [-addr - 1, -addr, -addr + 1, -1, 0, 1, addr - 1, addr, addr + 1];
    for (var flag = 0; flag < bias; flag++) {
      rangeStep = 0;
      for (var item = 0; item < yPosition; item++) {
        var maxValue = item + 0.5;
        var maxWindowValue = flag + 0.5;
        const floorValue = Math.floor(maxWindowValue * reciprocalAlpha);
        const floorScaledValue = Math.floor(maxValue * reciprocalAlpha);
        const packedAddress = floorValue * addr + floorScaledValue;
        let yWeight = 0;
        let alphaWeight = 0;
        if (rangeStep > 1 + gain) {
          bestScore = util4.Ns.squaredPointDistance(push, count, maxValue, maxWindowValue);
          wValue = Math.sqrt(bestScore);
          rangeStep--;
          minValueIndexSeed++;
        } else {
          bestScore = secondBestScore = currentMinScore = 1e9;
          for (var offset = 0; offset < gainIndex.length; offset++) {
            const record = (packedAddress + gainIndex[offset]) * 2;
            if (record < 0 || record >= packedValueTableSize) continue;
            const normalizedResult = util4.Ns.squaredPointDistance(push, record, maxValue, maxWindowValue);
            if (normalizedResult < currentMinScore) {
              if (normalizedResult < secondBestScore) {
                if (normalizedResult < bestScore) {
                  index = midScore;
                  currentMinScore = secondBestScore;
                  midScore = count;
                  secondBestScore = bestScore;
                  count = record;
                  bestScore = normalizedResult;
                } else {
                  index = midScore;
                  currentMinScore = secondBestScore;
                  midScore = record;
                  secondBestScore = normalizedResult;
                }
              } else {
                index = record;
                currentMinScore = normalizedResult;
              }
            }
          }
          wValue = Math.sqrt(bestScore);
          localState = Math.sqrt(secondBestScore);
          rangeStep = localState - (wValue + localState) * 0.5;
        }
        if (ratio == null) {
          const midBlendValue = (wValue + localState) * 0.5;
          const localStateAlt = blend ? Math.max(0, midBlendValue - baseBlendFactor) : 0;
          yWeight = Math.max(0, Math.min(1, 0.5 + midBlendValue - wValue - localStateAlt));
          alphaWeight = Math.max(0, Math.min(1, 1 - (0.5 + midBlendValue - wValue) - localStateAlt));
        } else {
          const minClampValue = Math.min(util4.Ns.perpendicularDistanceToLine(push, count, midScore, maxValue, maxWindowValue), util4.Ns.perpendicularDistanceToLine(push, count, index, maxValue, maxWindowValue));
          yWeight = Math.max(0, Math.min(1, minClampValue - gain * 0.5));
          if (maxValue < gain || yPosition - gain < maxValue || maxWindowValue < gain || bias - gain < maxWindowValue) yWeight = 0;
          alphaWeight = 0;
        }
        const residualWeight = 1 - alphaWeight - yWeight;
        var xOffset = flag * yPosition + item << 2;
        const evenCountIndex = count << 1;
        const evenMidScoreIndex = midScore << 1;
        items[xOffset + 0] = Math.floor(0.5 + yWeight * bytes[evenCountIndex + 0] + alphaWeight * bytes[evenMidScoreIndex + 0] + residualWeight * entry[0]);
        items[xOffset + 1] = Math.floor(0.5 + yWeight * bytes[evenCountIndex + 1] + alphaWeight * bytes[evenMidScoreIndex + 1] + residualWeight * entry[1]);
        items[xOffset + 2] = Math.floor(0.5 + yWeight * bytes[evenCountIndex + 2] + alphaWeight * bytes[evenMidScoreIndex + 2] + residualWeight * entry[2]);
        items[xOffset + 3] = entries[xOffset + 3];
      }
    }
  };
  util4.Ns.squaredPointDistance = function(entries, index, alpha, blend) {
    const record = alpha - entries[index];
    const item = blend - entries[index + 1];
    return record * record + item * item;
  };
  util4.Ns.perpendicularDistanceToLine = function(entries, rowIndex, alpha, bias, gain) {
    const record = entries[rowIndex];
    const item = entries[rowIndex + 1];
    const averageE = entries[alpha];
    const pixel = entries[alpha + 1];
    const averageRecordPlusE = (record + averageE) * 0.5;
    const averageItemPlusPixel = (item + pixel) * 0.5;
    const differenceScale = averageRecordPlusE + (pixel - item);
    const blend = averageItemPlusPixel - (averageE - record);
    const rate = blend - averageItemPlusPixel;
    const scale = differenceScale - averageRecordPlusE;
    return Math.abs(rate * bias - scale * gain + differenceScale * averageItemPlusPixel - blend * averageRecordPlusE) / Math.sqrt(scale * scale + rate * rate);
  };
  util4.jF = (function() {
    var entries = util4.allocatePixelBuffer(0);
    function ensureEntriesCapacity(capacity) {
      if (entries.length < capacity) entries = util4.allocatePixelBuffer(capacity);
      return entries;
    }
    function computeOddOffsets(baseValue, itemCount) {
      const sqrtValue = Math.sqrt(12 * baseValue * baseValue / itemCount + 1);
      let floorValue = Math.floor(sqrtValue);
      if (floorValue % 2 == 0) floorValue--;
      const nextOddValue = floorValue + 2;
      const rate = (12 * baseValue * baseValue - itemCount * floorValue * floorValue - 4 * itemCount * floorValue - 3 * itemCount) / (-4 * floorValue - 4);
      const roundValue = Math.round(rate);
      const push = [];
      for (let item = 0; item < itemCount; item++) push.push(item < roundValue ? floorValue : nextOddValue);
      return push;
    }
    function applyKernelToBuffer(sourceDataValue, widthFactor, heightValue, optionsFactor) {
      const buffer = util4.allocatePixelBuffer(widthFactor * heightValue, util4.getBufferBitDepth(sourceDataValue));
      for (let channelIndexFactor = 0; channelIndexFactor < 4; channelIndexFactor++) {
        util4.extractInterleavedChannel(sourceDataValue, buffer, channelIndexFactor);
        processOperandOffsets(buffer, widthFactor, heightValue, optionsFactor);
        util4.copyChannelToRgbaBuffer(buffer, sourceDataValue, channelIndexFactor);
      }
    }
    function processOperandOffsets(operand, kernelTargetA, kernelSpec, offsets) {
      const bitWidth = util4.getBufferBitDepth(operand);
      for (let offsetIndex = 0; offsetIndex < offsets.length; offsetIndex++) {
        if (bitWidth == 8) apply8BitKernel(operand, kernelTargetA, kernelSpec, offsets[offsetIndex] - 1 >> 1);
        if (bitWidth == 16) apply16BitKernel(operand, kernelTargetA, kernelSpec, offsets[offsetIndex] - 1 >> 1);
        if (bitWidth == 32) apply32BitKernel(operand, kernelTargetA, kernelSpec, offsets[offsetIndex] - 1 >> 1);
      }
    }
    function apply8BitKernel(sourceImage, bias, gain, biasAmount) {
      const intermediateBuffer = ensureEntriesCapacity(bias * gain);
      horizontalBlurPass(sourceImage, intermediateBuffer, bias, gain, biasAmount);
      verticalBlurFloatPass(intermediateBuffer, sourceImage, bias, gain, biasAmount);
    }
    function apply16BitKernel(sourceBuffer, width, height, transformMode) {
      const wordBuffer = new Uint16Array(ensureEntriesCapacity(width * height * 2).buffer);
      verticalBlurPass(sourceBuffer, wordBuffer, width, height, transformMode);
      verticalBoxBlur16Pass(wordBuffer, sourceBuffer, width, height, transformMode);
    }
    function apply32BitKernel(inputBuffer, width, height, blurOptions) {
      const floatBuffer = new Float32Array(ensureEntriesCapacity(width * height * 4).buffer);
      horizontalBlurFloatPass(inputBuffer, floatBuffer, width, height, blurOptions);
      verticalBoxBlurFixedPass(floatBuffer, inputBuffer, width, height, blurOptions);
    }
    function horizontalBlurPass(sourceArray, outputArray, width, height, radius) {
      const invDenominator = 1 / (radius + radius + 1);
      const startIndex = width - radius - radius - 1;
      for (let loopIndex = 0; loopIndex < height; loopIndex++) {
        let currentIndex = loopIndex * width;
        let leftIndex = currentIndex;
        let rightIndex = currentIndex + radius;
        const initialValue = sourceArray[currentIndex];
        const tailValue = sourceArray[currentIndex + width - 1];
        let accumulator = (radius + 1) * initialValue;
        for (var sum = 0; sum < radius; sum++) accumulator += sourceArray[currentIndex + sum];
        for (var sum = 0; sum <= radius; sum++) {
          accumulator += sourceArray[rightIndex + sum] - initialValue;
          outputArray[currentIndex + sum] = accumulator * invDenominator;
        }
        rightIndex += radius + 1;
        currentIndex += radius + 1;
        for (var sum = 0; sum < startIndex; sum++) {
          accumulator += sourceArray[rightIndex + sum] - sourceArray[leftIndex + sum];
          outputArray[currentIndex + sum] = accumulator * invDenominator;
        }
        rightIndex += startIndex;
        leftIndex += startIndex;
        currentIndex += startIndex;
        for (var sum = width - radius; sum < width; sum++) {
          accumulator += tailValue - sourceArray[leftIndex++];
          outputArray[currentIndex++] = accumulator * invDenominator;
        }
      }
    }
    function verticalBlurPass(inputBuffer, outputBuffer, stride, height, radius) {
      const reciprocalDenominator = 1 / (radius + radius + 1);
      const rightOffset = stride - radius - radius - 1;
      for (let sourceIndex = 0; sourceIndex < height; sourceIndex++) {
        let rowOffset = sourceIndex * stride;
        let accumulator = rowOffset;
        let uIndex = rowOffset + radius;
        const leftBoundaryValue = inputBuffer[rowOffset];
        const rightBoundaryValue = inputBuffer[rowOffset + stride - 1];
        let accumulatorValue = (radius + 1) * leftBoundaryValue;
        for (var tempSum = 0; tempSum < radius; tempSum++) accumulatorValue += inputBuffer[rowOffset + tempSum];
        for (var tempSum = 0; tempSum <= radius; tempSum++) {
          accumulatorValue += inputBuffer[uIndex + tempSum] - leftBoundaryValue;
          outputBuffer[rowOffset + tempSum] = accumulatorValue * reciprocalDenominator;
        }
        uIndex += radius + 1;
        rowOffset += radius + 1;
        for (var tempSum = 0; tempSum < rightOffset; tempSum++) {
          accumulatorValue += inputBuffer[uIndex + tempSum] - inputBuffer[accumulator + tempSum];
          outputBuffer[rowOffset + tempSum] = accumulatorValue * reciprocalDenominator;
        }
        uIndex += rightOffset;
        accumulator += rightOffset;
        rowOffset += rightOffset;
        for (var tempSum = stride - radius; tempSum < stride; tempSum++) {
          accumulatorValue += rightBoundaryValue - inputBuffer[accumulator++];
          outputBuffer[rowOffset++] = accumulatorValue * reciprocalDenominator;
        }
      }
    }
    function horizontalBlurFloatPass(rowOffset, destBuffer, width, rowCount, radius) {
      const invDivisor = 1 / (radius + radius + 1);
      const tailLength = width - radius - radius - 1;
      for (let colOffset = 0; colOffset < rowCount; colOffset++) {
        let rowStart = colOffset * width;
        let leftBase = rowStart;
        let rightBase = rowStart + radius;
        const leftSample = rowOffset[rowStart];
        const rightSample = rowOffset[rowStart + width - 1];
        let accumulator = (radius + 1) * leftSample;
        for (var innerIndex = 0; innerIndex < radius; innerIndex++) accumulator += rowOffset[rowStart + innerIndex];
        for (var innerIndex = 0; innerIndex <= radius; innerIndex++) {
          accumulator += rowOffset[rightBase + innerIndex] - leftSample;
          destBuffer[rowStart + innerIndex] = accumulator * invDivisor;
        }
        rightBase += radius + 1;
        rowStart += radius + 1;
        for (var innerIndex = 0; innerIndex < tailLength; innerIndex++) {
          accumulator += rowOffset[rightBase + innerIndex] - rowOffset[leftBase + innerIndex];
          destBuffer[rowStart + innerIndex] = accumulator * invDivisor;
        }
        rightBase += tailLength;
        leftBase += tailLength;
        rowStart += tailLength;
        for (var innerIndex = width - radius; innerIndex < width; innerIndex++) {
          accumulator += rightSample - rowOffset[leftBase++];
          destBuffer[rowStart++] = accumulator * invDivisor;
        }
      }
    }
    function verticalBlurFloatPass(srcArray, stride, width, height, radius) {
      const invKernelSize = 1 / (radius + radius + 1);
      const endRowOffset = height - radius - radius - 1;
      for (let colIndex = 0; colIndex < width; colIndex++) {
        let baseIndex = colIndex;
        let rowIndex = baseIndex;
        let rowOffset = baseIndex + radius * width;
        const headIndex = srcArray[baseIndex];
        const tailIndex = srcArray[baseIndex + width * (height - 1)];
        let accumulator = (radius + 1) * headIndex;
        for (var kernelElement = 0; kernelElement < radius; kernelElement++) accumulator += srcArray[baseIndex + kernelElement * width];
        for (var kernelElement = 0; kernelElement <= radius; kernelElement++) {
          accumulator += srcArray[rowOffset] - headIndex;
          stride[baseIndex] = accumulator * invKernelSize;
          rowOffset += width;
          baseIndex += width;
        }
        for (var kernelElement = 0; kernelElement < endRowOffset; kernelElement++) {
          const blockOffset = kernelElement * width;
          accumulator += srcArray[rowOffset + blockOffset] - srcArray[rowIndex + blockOffset];
          stride[baseIndex + blockOffset] = accumulator * invKernelSize;
        }
        rowIndex += endRowOffset * width;
        rowOffset += endRowOffset * width;
        baseIndex += endRowOffset * width;
        for (var kernelElement = height - radius; kernelElement < height; kernelElement++) {
          accumulator += tailIndex - srcArray[rowIndex];
          stride[baseIndex] = accumulator * invKernelSize;
          rowIndex += width;
          baseIndex += width;
        }
      }
    }
    function verticalBoxBlur16Pass(rowCount, colCount, stride, endCol, segmentWidth) {
      const invDenominator = 1 / (segmentWidth + segmentWidth + 1);
      const remainingRows = endCol - segmentWidth - segmentWidth - 1;
      for (let offset = 0; offset < stride; offset++) {
        let rowIndex = offset;
        let columnIndex = rowIndex;
        let nextIndex = rowIndex + segmentWidth * stride;
        const topValue = rowCount[rowIndex];
        const bottomValue = rowCount[rowIndex + stride * (endCol - 1)];
        let accumulator = (segmentWidth + 1) * topValue;
        for (var innerOffset = 0; innerOffset < segmentWidth; innerOffset++) accumulator += rowCount[rowIndex + innerOffset * stride];
        for (var innerOffset = 0; innerOffset <= segmentWidth; innerOffset++) {
          accumulator += rowCount[nextIndex] - topValue;
          colCount[rowIndex] = accumulator * invDenominator;
          nextIndex += stride;
          rowIndex += stride;
        }
        for (var innerOffset = 0; innerOffset < remainingRows; innerOffset++) {
          const rowOffset = innerOffset * stride;
          accumulator += rowCount[nextIndex + rowOffset] - rowCount[columnIndex + rowOffset];
          colCount[rowIndex + rowOffset] = accumulator * invDenominator;
        }
        columnIndex += remainingRows * stride;
        nextIndex += remainingRows * stride;
        rowIndex += remainingRows * stride;
        for (var innerOffset = endCol - segmentWidth; innerOffset < endCol; innerOffset++) {
          accumulator += bottomValue - rowCount[columnIndex];
          colCount[rowIndex] = accumulator * invDenominator;
          columnIndex += stride;
          rowIndex += stride;
        }
      }
    }
    function verticalBoxBlurFixedPass(rowIndex, endRow, width, height, offset) {
      const maxCol = 1 / (offset + offset + 1);
      const col = height - offset - offset - 1;
      for (let halfOffset = 0; halfOffset < width; halfOffset++) {
        let baseIndex = halfOffset;
        let segmentStartIndex = baseIndex;
        let nextIndex = baseIndex + offset * width;
        const windowStartValue = rowIndex[baseIndex];
        const rowCountMinus = rowIndex[baseIndex + width * (height - 1)];
        let accumulator = (offset + 1) * windowStartValue;
        for (var colProduct = 0; colProduct < offset; colProduct++) accumulator += rowIndex[baseIndex + colProduct * width];
        for (var colProduct = 0; colProduct <= offset; colProduct++) {
          accumulator += rowIndex[nextIndex] - windowStartValue;
          endRow[baseIndex] = accumulator * maxCol;
          nextIndex += width;
          baseIndex += width;
        }
        for (var colProduct = 0; colProduct < col; colProduct++) {
          const rowBlockStart = colProduct * width;
          accumulator += rowIndex[nextIndex + rowBlockStart] - rowIndex[segmentStartIndex + rowBlockStart];
          endRow[baseIndex + rowBlockStart] = accumulator * maxCol;
        }
        segmentStartIndex += col * width;
        nextIndex += col * width;
        baseIndex += col * width;
        for (var colProduct = height - offset; colProduct < height; colProduct++) {
          accumulator += rowCountMinus - rowIndex[segmentStartIndex];
          endRow[baseIndex] = accumulator * maxCol;
          segmentStartIndex += width;
          baseIndex += width;
        }
      }
    }
    return {
      applyMultiPassBoxBlur: function(operandsToProcess, operandOffsets, oddOffsetSeed, oddOffsetMultiplier) {
        processOperandOffsets(operandsToProcess, operandOffsets.width, operandOffsets.height, computeOddOffsets(oddOffsetSeed, oddOffsetMultiplier ? oddOffsetMultiplier : 3));
      },
      applyMultiPassBoxBlurSingleChannel: function(primaryArgument, propertyContainer, lookupInput) {
        applyKernelToBuffer(primaryArgument, propertyContainer.width, propertyContainer.height, computeOddOffsets(lookupInput, 3));
      },
      applySinglePassBoxBlur: function(target, sourceConfig, scale) {
        processOperandOffsets(target, sourceConfig.width, sourceConfig.height, [Math.round(scale) * 2 + 1]);
      },
      applySinglePassBoxBlurSingleChannel: function(sourceBuffer, imageDimensions, filterRadius) {
        applyKernelToBuffer(sourceBuffer, imageDimensions.width, imageDimensions.height, [Math.round(filterRadius) * 2 + 1]);
      },
      parseAcoSwatches: function(frameIndex, layoutState, scale) {
        const width = layoutState.width;
        const height = layoutState.height;
        scale = Math.round(scale);
        const horizontalBlurBuffer = ensureEntriesCapacity(width * height);
        const blurBuffer = util4.allocatePixelBuffer(width * height);
        for (let loopIndex = 0; loopIndex < 4; loopIndex++) {
          util4.extractInterleavedChannel(frameIndex, blurBuffer, loopIndex);
          horizontalBlurPass(blurBuffer, horizontalBlurBuffer, width, height, scale);
          util4.copyChannelToRgbaBuffer(horizontalBlurBuffer, frameIndex, loopIndex);
        }
      },
      aqx: computeOddOffsets
    };
  })();
  util4.WM = (function() {
    var entries = [];
    function kernelDistanceTable(width, height, maxKernelSize, points) {
      const count = points.length;
      let scaleX = 0;
      let minX = 0;
      let maxX = 0;
      for (var pixelBuffer = 0; pixelBuffer < count; pixelBuffer++) {
        const computedValue = points[pixelBuffer];
        scaleX = Math.max(scaleX, computedValue[2]);
        minX = Math.max(minX, computedValue[0], height - computedValue[0]);
        maxX = Math.max(maxX, computedValue[1], maxKernelSize - computedValue[1]);
      }
      if (count == 1) {
        width.fill(255);
        return;
      }
      if (count == 2) {
        let pointA = points[0];
        let pointB = points[1];
        if (pointA[2] < pointB[2]) {
          var temporaryValue = pointA;
          pointA = pointB;
          pointB = temporaryValue;
        }
        const sampleSpan = pointA[0];
        const kernelCoordinate = pointA[1];
        var coordinateDelta = pointB[0] - sampleSpan;
        var normalizationFactor = -(pointB[1] - kernelCoordinate);
        const segmentLength = Math.sqrt(normalizationFactor * normalizationFactor + coordinateDelta * coordinateDelta);
        const threshold = 1 / segmentLength;
        normalizationFactor /= segmentLength;
        coordinateDelta /= segmentLength;
        const tableSize = Math.round(255 * Math.min(pointA[2], pointB[2]) / scaleX);
        const entryStart = [];
        for (var pixelBuffer = 0; pixelBuffer < 1100; pixelBuffer++) {
          const distanceOffset = Math.pow(pixelBuffer * 1e-3, 0.82);
          entryStart[pixelBuffer] = ~~(0.5 + distanceOffset * tableSize + (1 - distanceOffset) * 255);
        }
        for (var kernelIndex = 0; kernelIndex < maxKernelSize; kernelIndex++)
          for (var heightIndex = 0; heightIndex < height; heightIndex++) {
            var temporaryValue = (heightIndex - sampleSpan) * normalizationFactor + (kernelIndex - kernelCoordinate) * coordinateDelta;
            const minDistance = sampleSpan + temporaryValue * normalizationFactor - heightIndex;
            const kernelDistance = kernelCoordinate + temporaryValue * coordinateDelta - kernelIndex;
            var distanceOrWeight = Math.sqrt(minDistance * minDistance + kernelDistance * kernelDistance);
            let pixelDistanceIndex = 0;
            if (minDistance * coordinateDelta - kernelDistance * normalizationFactor > 0) pixelDistanceIndex = 255;
            else if (distanceOrWeight > segmentLength) pixelDistanceIndex = tableSize;
            else pixelDistanceIndex = entryStart[~~(0.5 + 1e3 * distanceOrWeight * threshold)];
            width[kernelIndex * height + heightIndex] = pixelDistanceIndex;
          }
        return;
      }
      const requiredEntryCount = Math.round((minX * minX + maxX * maxX) * 0.021);
      const entriesCount = entries.length;
      if (entriesCount < requiredEntryCount)
        for (var pixelBuffer = entriesCount; pixelBuffer < requiredEntryCount; pixelBuffer++) entries[pixelBuffer] = 1 / (1e-6 + Math.pow(0.02 * pixelBuffer, 1.57));
      const outputScale = 260 / scaleX;
      for (var kernelIndex = 0; kernelIndex < maxKernelSize; kernelIndex++)
        for (var heightIndex = 0; heightIndex < height; heightIndex++) {
          let totalWeight = 0;
          let weightedValueSum = 0;
          for (var pixelBuffer = 0; pixelBuffer < count; pixelBuffer++) {
            const currentPoint = points[pixelBuffer];
            var normalizationFactor = heightIndex - currentPoint[0];
            var coordinateDelta = kernelIndex - currentPoint[1];
            var distanceOrWeight = entries[~~(0.02 * (normalizationFactor * normalizationFactor + coordinateDelta * coordinateDelta))];
            weightedValueSum += distanceOrWeight * currentPoint[2];
            totalWeight += distanceOrWeight;
          }
          width[kernelIndex * height + heightIndex] = Math.min(~~(outputScale * weightedValueSum / totalWeight), 255);
        }
    }
    var bias = [];
    for (var item = 0; item < 1100; item++) bias[item] = Math.pow(0.5 - 0.5 * Math.cos(item / 1e3 * Math.PI), 2);
    function irisEdgeWeights(width, height, maxX, vectorSource) {
      const vComponent = controlPoint(vectorSource);
      const oneMinusGScale = 1 - vectorSource[10];
      for (let xOffset = 0; xOffset < maxX; xOffset++)
        for (let yOffset = 0; yOffset < height; yOffset++) {
          const vectorLength = vComponent._ * yOffset + vComponent.matrixSkewX * xOffset + vComponent.matrixTx;
          const uComponent = vComponent.c * yOffset + vComponent.matrixScaleY * xOffset + vComponent.matrixTy;
          const wValue = Math.sqrt(vectorLength * vectorLength + uComponent * uComponent);
          const normalizedMagnitude = wValue <= oneMinusGScale ? 0 : wValue > 1 ? 1 : (wValue - oneMinusGScale) / (1 - oneMinusGScale);
          width[xOffset * height + yOffset] = ~~(0.5 + width[xOffset * height + yOffset] * bias[~~(normalizedMagnitude * 1e3)]);
        }
    }
    function controlPoint(point) {
      const localState = point[0];
      const localStateAlt = point[1];
      const deltaX = point[2] - localState;
      const deltaY = point[3] - localStateAlt;
      const localStateNext = point[6] - localState;
      const temporaryState = point[7] - localStateAlt;
      const scaleX = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      const scaleY = Math.sqrt(localStateNext * localStateNext + temporaryState * temporaryState);
      const transform = new matrixTransform4();
      transform.scale(scaleX, scaleY);
      transform.rotate(Math.atan2(-deltaY, deltaX));
      transform.translate(localState, localStateAlt);
      transform.invertTransformOrBuffer();
      transform.translate(-0.5, -0.5);
      transform.scale(2, 2);
      return transform;
    }
    var items = [];
    for (var item = 0; item < 1100; item++) items[item] = Math.pow(0.5 - 0.5 * Math.cos(item / 1e3 * Math.PI), 0.8);
    function alpha(coordinates, firstPointIndex, secondPointIndex) {
      const horizontalDifference = coordinates[firstPointIndex] - coordinates[secondPointIndex];
      const verticalDifference = coordinates[firstPointIndex + 1] - coordinates[secondPointIndex + 1];
      return Math.sqrt(horizontalDifference * horizontalDifference + verticalDifference * verticalDifference);
    }
    function tiltProjectionMask(outputMatrix, rowCount, colCount, transformParams) {
      const cosTilt = transformParams[0];
      const xOffset = transformParams[1];
      let xComponent = transformParams[2] - cosTilt;
      let yComponent = -(transformParams[3] - xOffset);
      const normFactor = Math.sqrt(yComponent * yComponent + xComponent * xComponent);
      yComponent /= normFactor;
      xComponent /= normFactor;
      const thresholdLow = alpha(transformParams, 0, 2);
      const thresholdHigh = alpha(transformParams, 0, 4);
      const innerRadiusThreshold = alpha(transformParams, 0, 6);
      const thresholdMidHigh = alpha(transformParams, 0, 8);
      for (let columnIndex = 0; columnIndex < colCount; columnIndex++)
        for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
          const xIndexOffset = (rowIndex - cosTilt) * yComponent + (columnIndex - xOffset) * xComponent;
          const rowIndexOffset = cosTilt + xIndexOffset * yComponent - rowIndex;
          const yIndexOffset = xOffset + xIndexOffset * xComponent - columnIndex;
          const radius = Math.sqrt(rowIndexOffset * rowIndexOffset + yIndexOffset * yIndexOffset);
          let outputBin = 0;
          if (rowIndexOffset * xComponent - yIndexOffset * yComponent < 0) outputBin = radius < innerRadiusThreshold ? 0 : radius > thresholdLow ? 1 : items[~~(1e3 * (radius - innerRadiusThreshold) / (thresholdLow - innerRadiusThreshold))];
          else outputBin = radius < thresholdMidHigh ? 0 : radius > thresholdHigh ? 1 : items[~~(1e3 * (radius - thresholdMidHigh) / (thresholdHigh - thresholdMidHigh))];
          outputMatrix[columnIndex * rowCount + rowIndex] = ~~(0.5 + outputMatrix[columnIndex * rowCount + rowIndex] * outputBin);
        }
    }
    function blurIrisAccumulator(channels, rowsPerChannel, colsPerChannel) {
      const sourceChannels = channels[0];
      const channelSlices = channels[1];
      const bufferLengthSum = channelSlices[0] + channelSlices[1] + channelSlices[2] + channelSlices[3];
      const enableDebug = false;
      if (bufferLengthSum == 0) return [util4.allocatePixelBuffer(rowsPerChannel * colsPerChannel), bufferLengthSum];
      const outputBandIndex = sourceChannels[0];
      const pixelBufferA = sourceChannels[1];
      const pixelBufferB = sourceChannels[3];
      if (enableDebug) console.log(outputBandIndex, pixelBufferA, pixelBufferB);
      let startTimeMs = Date.now();
      const fieldMaskBuffer = util4.allocatePixelBuffer(rowsPerChannel * colsPerChannel);
      fieldMaskBuffer.fill(255);
      if (channelSlices[0] != 0) kernelDistanceTable(fieldMaskBuffer, rowsPerChannel, colsPerChannel, outputBandIndex);
      if (enableDebug) console.log(Date.now() - startTimeMs, "field done");
      startTimeMs = Date.now();
      const maskBuffer = util4.allocatePixelBuffer(rowsPerChannel * colsPerChannel);
      maskBuffer.fill(255);
      if (channelSlices[1] != 0)
        for (var outputChannel = 0; outputChannel < pixelBufferA.length; outputChannel++) irisEdgeWeights(maskBuffer, rowsPerChannel, colsPerChannel, pixelBufferA[outputChannel]);
      if (enableDebug) console.log(Date.now() - startTimeMs, "iris done");
      startTimeMs = Date.now();
      const tiltMaskBuffer = util4.allocatePixelBuffer(rowsPerChannel * colsPerChannel);
      tiltMaskBuffer.fill(255);
      if (channelSlices[3] != 0)
        for (var outputChannel = 0; outputChannel < pixelBufferB.length; outputChannel++) tiltProjectionMask(tiltMaskBuffer, rowsPerChannel, colsPerChannel, pixelBufferB[outputChannel]);
      if (enableDebug) console.log(Date.now() - startTimeMs, "tilt done");
      startTimeMs = Date.now();
      const fieldWeight = channelSlices[0] / bufferLengthSum;
      const rowIndex = channelSlices[1] / bufferLengthSum;
      const tiltWeight = channelSlices[3] / bufferLengthSum;
      const outputBuffer = fieldMaskBuffer;
      const scaleFactor = rowsPerChannel * colsPerChannel;
      for (var outputChannel = 0; outputChannel < scaleFactor; outputChannel++) {
        outputBuffer[outputChannel] = fieldWeight * fieldMaskBuffer[outputChannel] + rowIndex * maskBuffer[outputChannel] + tiltWeight * tiltMaskBuffer[outputChannel];
      }
      return [outputBuffer, bufferLengthSum];
    }
    function irisKernelAccumulator(sourceRedChannel, sourceWidth, sourceHeight, sourceBuffer, scaleFactor) {
      const timestamp = Date.now();
      const accumulatorRGBA = new Uint32Array(5);
      const kernelWeights = util4.computeRgbaIntegralImage(sourceRedChannel, sourceWidth, sourceHeight);
      const scaledValue = scaleFactor / 255;
      for (let pixelRadiusDown = 0; pixelRadiusDown < sourceHeight; pixelRadiusDown++)
        for (let pixelRadiusUp = 0; pixelRadiusUp < sourceWidth; pixelRadiusUp++) {
          const offsetIndex = pixelRadiusDown * sourceWidth + pixelRadiusUp;
          const pixelByteOffset = offsetIndex << 2;
          const shiftedOffsetBytes = sourceBuffer[offsetIndex] * scaledValue;
          const blurRadius = ~~(shiftedOffsetBytes * 0.948);
          if (blurRadius == 0) {
            continue;
          }
          accumulatorRGBA[0] = 0;
          accumulatorRGBA[1] = 0;
          accumulatorRGBA[2] = 0;
          accumulatorRGBA[3] = 0;
          accumulatorRGBA[4] = 0;
          const innerBlurRadius = ~~(shiftedOffsetBytes * 0.612);
          if (1 <= pixelRadiusUp - blurRadius && pixelRadiusUp + blurRadius + 1 <= sourceWidth && 1 <= pixelRadiusDown - blurRadius && pixelRadiusDown + blurRadius + 1 <= sourceHeight) {
            var leftClampedX = pixelRadiusUp - blurRadius;
            var innerBlurStartX = pixelRadiusUp - innerBlurRadius;
            var rightClampedX = pixelRadiusUp + innerBlurRadius + 1;
            var topClampedY = pixelRadiusUp + blurRadius + 1;
            var bottomClampedY = pixelRadiusDown - blurRadius;
            var bottomClampedX = pixelRadiusDown - innerBlurRadius;
            var innerYEnd = pixelRadiusDown + innerBlurRadius + 1;
            var outerBlurEndY = pixelRadiusDown + blurRadius + 1;
            blurredRedChannel(kernelWeights, sourceWidth, innerBlurStartX, rightClampedX, bottomClampedY, bottomClampedX, accumulatorRGBA);
            blurredRedChannel(kernelWeights, sourceWidth, leftClampedX, topClampedY, bottomClampedX, innerYEnd, accumulatorRGBA);
            blurredRedChannel(kernelWeights, sourceWidth, innerBlurStartX, rightClampedX, innerYEnd, outerBlurEndY, accumulatorRGBA);
          } else {
            var leftClampedX = Math.max(1, pixelRadiusUp - blurRadius);
            var innerBlurStartX = Math.max(1, pixelRadiusUp - innerBlurRadius);
            var rightClampedX = Math.min(sourceWidth, pixelRadiusUp + innerBlurRadius + 1);
            var topClampedY = Math.min(sourceWidth, pixelRadiusUp + blurRadius + 1);
            var bottomClampedY = Math.max(1, pixelRadiusDown - blurRadius);
            var bottomClampedX = Math.max(1, pixelRadiusDown - innerBlurRadius);
            var innerYEnd = Math.min(sourceHeight, pixelRadiusDown + innerBlurRadius + 1);
            var outerBlurEndY = Math.min(sourceHeight, pixelRadiusDown + blurRadius + 1);
            blurredRedChannel(kernelWeights, sourceWidth, innerBlurStartX, rightClampedX, bottomClampedY, bottomClampedX, accumulatorRGBA);
            blurredRedChannel(kernelWeights, sourceWidth, leftClampedX, topClampedY, bottomClampedX, innerYEnd, accumulatorRGBA);
            blurredRedChannel(kernelWeights, sourceWidth, innerBlurStartX, rightClampedX, innerYEnd, outerBlurEndY, accumulatorRGBA);
          }
          if (accumulatorRGBA[4] != 0) {
            const normalizationFactor = 1 / accumulatorRGBA[4];
            sourceRedChannel[pixelByteOffset] = Math.min(255, ~~(accumulatorRGBA[0] * normalizationFactor));
            sourceRedChannel[pixelByteOffset + 1] = Math.min(255, ~~(accumulatorRGBA[1] * normalizationFactor));
            sourceRedChannel[pixelByteOffset + 2] = Math.min(255, ~~(accumulatorRGBA[2] * normalizationFactor));
            sourceRedChannel[pixelByteOffset + 3] = Math.min(255, ~~(accumulatorRGBA[3] * normalizationFactor));
          }
        }
    }
    function blurredRedChannel(startX, scaleY, endX, startY, endY, startZ, buffer) {
      const area = (startY - endX) * (startZ - endY);
      if (0 < area) {
        util4.accumulateRgbaIntegralRect(startX, endX - 1, startY - 1, (endY - 1) * scaleY, (startZ - 1) * scaleY, buffer);
        buffer[4] += area;
      }
    }
    var kind = "GeneralBlur IrisBlur  LensTilt PathBlur WheelSpinBlur".split(" ");
    function effectRadiusMax(effectState) {
      const effectAppliedFlags = [false, false, false, false, false, false];
      for (let effectIndex = 0; effectIndex < 6; effectIndex++) {
        const effectPropertyName = "blurb" + kind[effectIndex] + "EffectApplied";
        if (effectState[effectPropertyName] && effectState[effectPropertyName].v) effectAppliedFlags[effectIndex] = true;
      }
      return effectAppliedFlags;
    }
    function applyBlurGalleryFlags(effectState, effectValues) {
      for (let effectIndex = 0; effectIndex < 6; effectIndex++) {
        const effectPropertyName = "blurb" + kind[effectIndex] + "EffectApplied";
        effectState[effectPropertyName] = {
          t: "bool",
          v: effectValues[effectIndex]
        };
      }
    }
    var push = [];
    for (var itemIndex = 0; itemIndex < 6; itemIndex++) {
      var widgetPropertyNames;
      const widgetLocationXKey = "blurbWidgetLocationX";
      const widgetLocationYKey = "blurbWidgetLocationY";
      if (itemIndex == 0) widgetPropertyNames = [widgetLocationXKey, widgetLocationYKey, "blurbGeneralBlurAmount"];
      if (itemIndex == 1 || itemIndex == 5) {
        var separator = "blurb" + (itemIndex == 1 ? "IrisBlur" : "WheelSpin");
        const mode = separator + "Corner";
        const type = separator + "Feather";
        widgetPropertyNames = [mode + "0x", mode + "0y", mode + "1x", mode + "1y", mode + "2x", mode + "2y", mode + "3x", mode + "3y", widgetLocationXKey, widgetLocationYKey, type + "0", type + "1", type + "2", type + "3", itemIndex == 1 ? separator + "Amount" : separator + "BlurAmount"];
      }
      if (itemIndex == 3) {
        var separator = "blurbTiltShift";
        const innerPointKeyPrefix = separator + "InnerPoint";
        const outerPointKeyPrefix = separator + "OuterPoint";
        widgetPropertyNames = [separator + "CenterX", separator + "CenterY", outerPointKeyPrefix + "1X", outerPointKeyPrefix + "1Y", outerPointKeyPrefix + "2X", outerPointKeyPrefix + "2Y", innerPointKeyPrefix + "1X", innerPointKeyPrefix + "1Y", innerPointKeyPrefix + "2X", innerPointKeyPrefix + "2Y", separator + "BlurAmount"];
      }
      push.push(widgetPropertyNames);
    }
    function buildBlurWidgets(axisBlurbSource, blurbsConfig) {
      function makePointDescriptor(horizontalCoordinate, verticalCoordinate) {
        return {
          t: "Objc",
          v: {
            classID: "Pnt",
            Hrzn: {
              t: "doub",
              v: horizontalCoordinate
            },
            Vrtc: {
              t: "doub",
              v: verticalCoordinate
            }
          }
        };
      }
      const itemList = [];
      for (let pathRowIndex = 0; pathRowIndex < 6; pathRowIndex++) {
        const rowSourceArray = axisBlurbSource[pathRowIndex];
        const pushValues = push[pathRowIndex];
        for (let kernelControlPack = 0; kernelControlPack < rowSourceArray.length; kernelControlPack++) {
          const objectBlurbList = rowSourceArray[kernelControlPack];
          const blurbObj = {
            classID: pathRowIndex == 4 ? "blurbPathWidget" : "blurbWidget",
            blurbWidgetEffectEnabled: {
              t: "bool",
              v: false
            },
            blurbWidgetSelected: {
              t: "bool",
              v: false
            },
            blurbWidgetType: {
              t: "long",
              v: pathRowIndex
            }
          };
          itemList.push({
            t: "Objc",
            v: blurbObj
          });
          if (pathRowIndex == 4) {
            blurbsConfig.blurbPathBlurSpeed = {
              t: "UntF",
              v: {
                type: "#Prc",
                val: rowSourceArray[0][4] * 100
              }
            };
            const pathPointList = blurbObj.blurbPathPointList = {
              t: "VlLs",
              v: [makePointDescriptor(objectBlurbList[0], objectBlurbList[1]), makePointDescriptor(objectBlurbList[5], objectBlurbList[6])]
            };
            for (var blurbPathPointList = 0; blurbPathPointList < 2; blurbPathPointList++) {
              const bezierKernelObj = {
                classID: "blurbBezierKernel"
              };
              blurbObj["blurb" + (blurbPathPointList == 0 ? "Start" : "End") + "BezierKernel"] = {
                t: "Objc",
                v: bezierKernelObj
              };
              const bezierAngleDeg = objectBlurbList[blurbPathPointList * 5];
              const pointY = objectBlurbList[blurbPathPointList * 5 + 1];
              const tangentMidpoint = objectBlurbList[blurbPathPointList * 5 + 2];
              const bezierOuterPointY = objectBlurbList[blurbPathPointList * 5 + 3];
              bezierKernelObj.blurbBezierKernelUIControlPoint = makePointDescriptor((bezierAngleDeg + tangentMidpoint) / 2, (pointY + bezierOuterPointY) / 2);
              const horizontalControlDelta = tangentMidpoint - bezierAngleDeg;
              const bezierPointWidthDelta = bezierOuterPointY - pointY;
              const pathDirectionAngle = Math.atan2(-(objectBlurbList[6] - objectBlurbList[1]), objectBlurbList[5] - objectBlurbList[0]);
              bezierKernelObj.blurbBezierKernelTangentOffsetAngle = {
                t: "doub",
                v: (Math.atan2(-bezierPointWidthDelta, horizontalControlDelta) - pathDirectionAngle + Math.PI) * 180 / Math.PI
              };
              bezierKernelObj.blurbBezierKernelLocation = makePointDescriptor(bezierAngleDeg, pointY);
              bezierKernelObj.blurbBezierKernelOuterPoint = makePointDescriptor(tangentMidpoint, bezierOuterPointY);
              if (horizontalControlDelta == 0 && bezierPointWidthDelta == 0) bezierKernelObj.blurbBezierKernelIsNull = {
                t: "bool",
                v: true
              };
            }
          } else
            for (var blurbPathPointList = 0; blurbPathPointList < pushValues.length; blurbPathPointList++) blurbObj[pushValues[blurbPathPointList]] = {
              t: "doub",
              v: objectBlurbList[blurbPathPointList]
            };
        }
      }
      delete blurbsConfig.blurbWidgetList;
      blurbsConfig.blurbWidgetList2 = {
        t: "VlLs",
        v: itemList
      };
    }
    function collectBlurVertices(blurbSource) {
      let blurbWidgets = blurbSource.blurbWidgetList;
      if (blurbWidgets == null || blurbWidgets.v.length == 0) blurbWidgets = blurbSource.blurbWidgetList2;
      blurbWidgets = blurbWidgets.v;
      const widgetBuckets = [
        [],
        [],
        [],
        [],
        [],
        []
      ];
      const maxRadiusByType = [0, 0, 0, 0, 0, 0];
      for (let vectorStep = 0; vectorStep < blurbWidgets.length; vectorStep++) {
        const blurScale = blurbWidgets[vectorStep].v;
        const widgetType = blurScale.blurbWidgetType.v;
        const widgetPoints = [];
        widgetBuckets[widgetType].push(widgetPoints);
        if (widgetType < 4 || widgetType == 5) {
          const pointArray = push[widgetType];
          for (var pointDelta = 0; pointDelta < pointArray.length; pointDelta++) {
            widgetPoints[pointDelta] = blurScale[pointArray[pointDelta]].v;
          }
          if (widgetType == 5) {
            var xDelta = widgetPoints[0] - widgetPoints[4];
            var yDelta = widgetPoints[1] - widgetPoints[5];
            var computedValue = Math.sqrt(xDelta * xDelta + yDelta * yDelta);
            const bezierKernel = widgetPoints[widgetPoints.length - 1] * computedValue * 5e-3;
            maxRadiusByType[widgetType] = Math.max(maxRadiusByType[widgetType], bezierKernel);
          } else maxRadiusByType[widgetType] = Math.max(maxRadiusByType[widgetType], widgetPoints[widgetPoints.length - 1]);
        }
        if (widgetType == 4) {
          const kernelEnabled = blurbSource.blurbPathBlurSpeed.v.val / 100;
          for (var pointDelta = 0; pointDelta < 2; pointDelta++) {
            const kernelDefinition = blurScale["blurb" + (pointDelta == 0 ? "Start" : "End") + "BezierKernel"].v;
            const isNullKernel = kernelDefinition.blurbBezierKernelIsNull;
            for (let kernelPointIndex = 0; kernelPointIndex < 2; kernelPointIndex++) {
              const kernelPoint = kernelDefinition["blurbBezierKernel" + (kernelPointIndex == 0 ? "Location" : "OuterPoint")].v;
              widgetPoints.push(kernelPoint.Hrzn.v, kernelPoint.Vrtc.v);
            }
            const tailIndex = widgetPoints.length - 4;
            const kernelLocationX = widgetPoints[tailIndex];
            const nextIndexValue = widgetPoints[tailIndex + 1];
            var xDelta = widgetPoints[tailIndex + 2] - kernelLocationX;
            var yDelta = widgetPoints[tailIndex + 3] - nextIndexValue;
            var computedValue = Math.sqrt(xDelta * xDelta + yDelta * yDelta);
            if (isNullKernel && isNullKernel.v) computedValue = 0;
            widgetPoints.push(kernelEnabled);
            maxRadiusByType[widgetType] = Math.max(maxRadiusByType[widgetType], computedValue * kernelEnabled);
          }
        }
      }
      return [widgetBuckets, maxRadiusByType];
    }
    function destinationRowBuffer(sourceItems, targetItems, baseIndex) {
      for (let itemIndex2 = 0; itemIndex2 < sourceItems.length; itemIndex2++) targetItems[baseIndex + itemIndex2] = sourceItems[itemIndex2];
    }
    function transformVertexSegments(inputDataValue, transformContext) {
      for (let rowIndexValue = 0; rowIndexValue < 5; rowIndexValue++) {
        const row = inputDataValue[0][rowIndexValue];
        for (let itemIndexFactor = 0; itemIndexFactor < row.length; itemIndexFactor++) {
          const transformedSegment = rowIndexValue == 0 ? row[itemIndexFactor].slice(0, 2) : rowIndexValue == 4 ? row[itemIndexFactor].slice(0, 4).concat(row[itemIndexFactor].slice(5, 9)) : row[itemIndexFactor].slice(0, 10);
          util4.R.t(transformedSegment, transformContext, transformedSegment);
          if (rowIndexValue == 4) {
            destinationRowBuffer(transformedSegment.slice(0, 4), row[itemIndexFactor], 0);
            destinationRowBuffer(transformedSegment.slice(4, 8), row[itemIndexFactor], 5);
          } else destinationRowBuffer(transformedSegment, row[itemIndexFactor], 0);
        }
      }
    }
    function renderBlurGalleryField(source, transform, buffer) {
      const width = transform.V.width;
      const height = transform.V.height;
      const pixelCount = width * height;
      const vertices = collectBlurVertices(source);
      const vertexMaxIndex = effectRadiusMax(source);
      for (var depthOrOffset = 0; depthOrOffset < 6; depthOrOffset++)
        if (!vertexMaxIndex[depthOrOffset]) vertices[1][depthOrOffset] = 0;
      const pointYRange = new matrixTransform4();
      pointYRange.translate(-transform.V.x, -transform.V.y);
      transformVertexSegments(vertices, pointYRange);
      var timestamp = Date.now();
      const sourceLeftovers = blurIrisAccumulator(vertices, width, height);
      const firstBlurAccumulatorResult = sourceLeftovers[0];
      const fallbackPairA = sourceLeftovers[1];
      buffer.buffer.set(transform.buffer);
      const shouldRunBufferHooks = util4.hasTransparency(buffer.buffer);
      if (shouldRunBufferHooks) util4.t6(buffer.buffer);
      if (fallbackPairA != 0) irisKernelAccumulator(buffer.buffer, width, height, firstBlurAccumulatorResult, fallbackPairA);
      const maxEffectRadius = Math.max(vertices[1][4], vertices[1][5]);
      if (maxEffectRadius != 0 && webglState4.CP) {
        var timestamp = Date.now();
        const stagingArray = util4.allocatePixelBuffer(width * height * 4);
        for (var depthOrOffset = 0; depthOrOffset < stagingArray.length; depthOrOffset += 4) {
          stagingArray[depthOrOffset] = 127;
          stagingArray[depthOrOffset + 1] = 127;
        }
        if (vertices[1][4] != 0) blurRadiusField(stagingArray, vertices, width, height, maxEffectRadius);
        if (vertices[1][5] != 0) warpPointFrames(stagingArray, vertices, width, height, maxEffectRadius);
        const scaledEffectRadius = maxEffectRadius * 0.25;
        const propertySelector = new Float32Array([1 / width, 1 / height]);
        const uvScale = webglState4.getCachedTexture(0, width, height);
        uvScale.set(buffer.buffer);
        const stencilBuffer = webglState4.getCachedTexture(1, width, height);
        stencilBuffer.set(stagingArray);
        webglState4.bindRenderTarget(uvScale, transform.V);
        uvScale.copyFramebufferToBackdrop(transform.V);
        webglState4.filter.runFilterPass({
          J: webglState4.filter.a2c,
          Ok: stencilBuffer.glTextureHandle,
          L$: propertySelector,
          l$: scaledEffectRadius,
          a6Z: 2
        }, uvScale.backdropCopyTexture);
        uvScale.get(buffer.buffer);
      }
      if (shouldRunBufferHooks) util4.unpremultiplyAlpha(buffer.buffer);
    }
    function warpPointFrames(frameBuffer, rowFrames, numColumns, numRows, perspectiveScale) {
      const targetPixels = rowFrames[0][5];
      if (targetPixels.length == 0) return;
      const startTimeMs = Date.now();
      for (let currentOffset = 0; currentOffset < targetPixels.length; currentOffset++) {
        const magnitude = targetPixels[currentOffset];
        const transformedVertex = controlPoint(magnitude);
        const unitState = transformedVertex.Y();
        unitState.invertTransformOrBuffer();
        const fadeFactor = 1 - magnitude[10];
        const rotationCoefficient = magnitude[14] * 2.15 / perspectiveScale;
        for (let fRow = 0; fRow < numRows; fRow++)
          for (let currentColumn = 0; currentColumn < numColumns; currentColumn++) {
            const transformedX = transformedVertex._ * currentColumn + transformedVertex.matrixSkewX * fRow + transformedVertex.matrixTx;
            const distanceY = transformedVertex.c * currentColumn + transformedVertex.matrixScaleY * fRow + transformedVertex.matrixTy;
            const squaredRadius = transformedX * transformedX + distanceY * distanceY;
            if (squaredRadius < 1) {
              const xCenter = transformedX - distanceY * rotationCoefficient;
              const yCenter = distanceY + transformedX * rotationCoefficient;
              const projectedPoint = unitState.transformPoint(new pointVector3(xCenter, yCenter));
              const loopPixelBase = 4 * (fRow * numColumns + currentColumn);
              const radialDistance = Math.sqrt(squaredRadius);
              const framePixelWeight = radialDistance < fadeFactor ? 0 : (radialDistance - fadeFactor) / (1 - fadeFactor);
              frameBuffer[loopPixelBase] = Math.max(0, Math.min(255, framePixelWeight * frameBuffer[loopPixelBase] + (1 - framePixelWeight) * (127 + projectedPoint.x - currentColumn)));
              frameBuffer[loopPixelBase + 1] = Math.max(0, Math.min(255, framePixelWeight * frameBuffer[loopPixelBase + 1] + (1 - framePixelWeight) * (127 + projectedPoint.y - fRow)));
            }
          }
      }
      console.log(Date.now() - startTimeMs);
    }
    function blurRadiusField(outputBuffer, sourcePoints, widthSamples, heightSamples, radiusScale) {
      const initialPointArray = sourcePoints[0][4];
      if (initialPointArray.length == 0) return;
      let accumWeight = initialPointArray[0];
      for (var accumulatedDepth = 1; accumulatedDepth < initialPointArray.length; accumulatedDepth++) accumWeight = accumWeight.concat(initialPointArray[accumulatedDepth]);
      const shiftedTemp = [];
      for (var accumulatedDepth = 0; accumulatedDepth < accumWeight.length; accumulatedDepth += 5) {
        var xComponent = accumWeight[accumulatedDepth];
        var tempU = accumWeight[accumulatedDepth + 1];
        var tempW = accumWeight[accumulatedDepth + 2] - xComponent;
        var verticalDelta = accumWeight[accumulatedDepth + 3] - accumWeight[accumulatedDepth + 1];
        var lineLength = Math.sqrt(tempW * tempW + verticalDelta * verticalDelta);
        if (lineLength != 0) {
          tempW /= lineLength;
          verticalDelta /= lineLength;
        }
        shiftedTemp.push(xComponent, tempU, tempW, verticalDelta, lineLength, accumWeight[accumulatedDepth + 4]);
      }
      accumWeight = shiftedTemp;
      const pointCount = Math.floor(accumWeight.length / 6);
      const outputScale = 127 / radiusScale;
      for (var tempU = 0; tempU < heightSamples; tempU++)
        for (var xComponent = 0; xComponent < widthSamples; xComponent++) {
          let accumulatedWeightCount = 0;
          let weightedHorizontalComponent = 0;
          let weightedOffsetSum = 0;
          let weightedEnergy = 0;
          for (var accumulatedDepth = 0; accumulatedDepth < pointCount; accumulatedDepth++) {
            const pointX = accumulatedDepth * 6;
            const pointRowX = accumWeight[pointX];
            const pointY = accumWeight[pointX + 1];
            var tempW = xComponent - pointRowX;
            var verticalDelta = tempU - pointY;
            var lineLength = 1 / Math.pow(tempW * tempW + verticalDelta * verticalDelta, 0.5);
            weightedHorizontalComponent += lineLength * accumWeight[pointX + 2];
            weightedOffsetSum += lineLength * accumWeight[pointX + 3];
            weightedEnergy += lineLength * accumWeight[pointX + 4] * accumWeight[pointX + 5];
            accumulatedWeightCount += lineLength;
          }
          const responseMagnitude = Math.sqrt(weightedHorizontalComponent * weightedHorizontalComponent + weightedOffsetSum * weightedOffsetSum);
          const depthNormalizer = outputScale * weightedEnergy / (responseMagnitude * accumulatedWeightCount);
          outputBuffer[4 * (tempU * widthSamples + xComponent)] = Math.min(weightedHorizontalComponent * depthNormalizer + 127, 255);
          outputBuffer[4 * (tempU * widthSamples + xComponent) + 1] = Math.min(weightedOffsetSum * depthNormalizer + 127, 255);
        }
    }
    function resolveOpenBlurPanelId(blurbState) {
      const openPanel = blurbState.blurbOpenPanel;
      if (openPanel) return openPanel.v;
      else {
        const widgetList = blurbState.blurbWidgetList2.v;
        for (let widgetIndex = 0; widgetIndex < widgetList.length; widgetIndex++) {
          const selectedWidget = widgetList[widgetIndex].v.blurbWidgetSelected;
          if (selectedWidget && selectedWidget.v) return widgetList[widgetIndex].v.blurbWidgetType.v;
        }
      }
      return 0;
    }
    function initVariantVertices(blurbState, widgetType) {
      if (widgetType < 4) blurbState.blurbOpenPanel = {
        t: "long",
        v: widgetType
      };
      else {
        delete blurbState.blurbOpenPanel;
        const widgetList = blurbState.blurbWidgetList2.v;
        for (let widgetIndex = 0; widgetIndex < widgetList.length; widgetIndex++) {
          widgetList[widgetIndex].v.blurbWidgetSelected.v = widgetList[widgetIndex].v.blurbWidgetType.v == widgetType;
        }
      }
    }
    function appendBlurControlPin(sourceFrame, variantIndex, startX, startY) {
      const pointsArray = collectBlurVertices(sourceFrame)[0];
      const pointsCountByVariant = pointsArray[variantIndex];
      let vertexCount;
      if (variantIndex == 0) {
        vertexCount = pointsCountByVariant.length;
        pointsCountByVariant.push([startX, startY, 20]);
      }
      if (variantIndex == 1 || variantIndex == 5) {
        vertexCount = pointsCountByVariant.length * 6 + 1;
        const padding = 100;
        pointsCountByVariant.push([startX - padding, startY - padding, startX + padding, startY - padding, startX + padding, startY + padding, startX - padding, startY + padding, startX, startY, 0.8, 0.8, 0.8, 0.8, 20]);
      }
      if (variantIndex == 3) {
        vertexCount = pointsCountByVariant.length * 5;
        pointsCountByVariant.push([startX, startY, startX, startY - 50, startX, startY + 50, startX, startY - 20, startX, startY + 20, 20]);
      }
      if (variantIndex == 4) {
        vertexCount = pointsCountByVariant.length * 4 + 2;
        pointsCountByVariant.push([startX - 100, startY, startX - 50, startY, 1, startX, startY, startX + 50, startY, 1]);
      }
      buildBlurWidgets(pointsArray, sourceFrame);
      initVariantVertices(sourceFrame, variantIndex);
      return vertexCount;
    }
    return {
      apply: renderBlurGalleryField,
      Jq: collectBlurVertices,
      S0: buildBlurWidgets,
      a4K: appendBlurControlPin,
      arS: effectRadiusMax,
      aGL: applyBlurGalleryFlags,
      a2w: controlPoint,
      t: transformVertexSegments,
      aKB: resolveOpenBlurPanelId,
      a4_: initVariantVertices
    };
  })();
  util4.cR = {};
  /** @type {Record<string, any>} */
  util4.cR.L = function(baseValueRow, baseValueCol, gain, bias) {
    const push = [];
    for (let item = 0; item < 4; item++)
      for (let itemIndex = 0; itemIndex < 4; itemIndex++) push.push(baseValueRow + gain * itemIndex / 3, baseValueCol + bias * item / 3);
    return push;
  };
  util4.cR.rotateWarpMeshGrid90 = function(sourceArray, shouldSwap) {
    const destIndex = sourceArray.slice(0);
    for (let rowIndex = 0; rowIndex < 4; rowIndex++)
      for (let colIndex = 0; colIndex < 4; colIndex++) {
        let firstIndex = 2 * (rowIndex * 4 + colIndex);
        let secondIndex = 2 * (colIndex * 4 + (3 - rowIndex));
        if (shouldSwap) {
          const swapIndex = firstIndex;
          firstIndex = secondIndex;
          secondIndex = swapIndex;
        }
        destIndex[secondIndex] = sourceArray[firstIndex];
        destIndex[secondIndex + 1] = sourceArray[firstIndex + 1];
      }
    return destIndex;
  };
  util4.cR.drawImage = function(sourceCanvas, sourceRectCanvas, alpha, blend, destImageKey, textureOffset, alphaFactor) {
    const errorFlag = false;
    let nowValue = Date.now();
    const scaleBias = 2;
    if (!blend.containsRect(alpha)) throw "e";
    const horizontalOffset = blend.clone();
    horizontalOffset.offset(scaleBias, scaleBias);
    const verticalOffset = horizontalOffset.clone();
    verticalOffset.inflate(scaleBias, scaleBias);
    const drawImageValue = util4.getBufferBitDepth(sourceRectCanvas);
    const expandedRectCanvas = util4.allocatePixelBuffer(verticalOffset.getArea() * 4, drawImageValue);
    const unusedAlphaValue = alpha.clone();
    alpha.offset(scaleBias, scaleBias);
    util4.copyRgbaPixelsInRect(sourceRectCanvas, alpha, expandedRectCanvas, verticalOffset);
    if (errorFlag) console.log(Date.now() - nowValue, "copy rect");
    nowValue = Date.now();
    util4.t6(expandedRectCanvas);
    if (errorFlag) console.log(Date.now() - nowValue, "multiply alpha");
    nowValue = Date.now();
    const scaledVerticalExtent = verticalOffset.width - 2 * scaleBias;
    const scaledHorizontalExtent = verticalOffset.height - 2 * scaleBias;
    const maxValue = Math.max(scaledVerticalExtent, scaledHorizontalExtent);
    const segmentIndex = Math.round(50 * scaledVerticalExtent / maxValue);
    const roundValue = Math.round(Math.sqrt(3) * 0.5 * 50 * scaledHorizontalExtent / maxValue);
    const radius = segmentIndex - 0.5;
    const verticalStartWithPadding = scaledVerticalExtent + 2 * scaleBias;
    const addr = scaledHorizontalExtent + 2 * scaleBias;
    const slice = [];
    const push = [];
    const items = [];
    for (let zRingT = 0; zRingT < roundValue + 1; zRingT++) {
      const drawImage = (zRingT & 1) == 0;
      for (let segmentRingIndex = 0; segmentRingIndex < segmentIndex + 1; segmentRingIndex++) {
        let bias = (segmentRingIndex - (drawImage ? 0.5 : 0)) / radius;
        const normalizedRingProgress = zRingT / roundValue;
        if (segmentRingIndex == 0) bias = 0;
        if (segmentRingIndex == segmentIndex) bias = 1;
        slice.push(verticalStartWithPadding * bias, addr * normalizedRingProgress);
        if (segmentRingIndex < segmentIndex && zRingT < roundValue) {
          const stripVertexBaseIndex = zRingT * (segmentIndex + 1) + segmentRingIndex;
          const neighborVertexIndex = stripVertexBaseIndex + 1;
          const segmentVertexBaseIndex = stripVertexBaseIndex + segmentIndex + 1;
          const nextVertexIndex = segmentVertexBaseIndex + 1;
          if (drawImage) push.push(stripVertexBaseIndex, neighborVertexIndex, segmentVertexBaseIndex, segmentVertexBaseIndex, neighborVertexIndex, nextVertexIndex);
          else push.push(stripVertexBaseIndex, neighborVertexIndex, nextVertexIndex, stripVertexBaseIndex, nextVertexIndex, segmentVertexBaseIndex);
        }
        const heightOffset = util4.cR.computeBicubicHermiteSampleCrossProduct(sourceCanvas, bias, normalizedRingProgress);
        items.push(-heightOffset);
      }
    }
    const vertexData = slice.slice(0);
    util4.cR.t(sourceCanvas, vertexData, horizontalOffset);
    util4.R.t(vertexData, new matrixTransform4(1, 0, 0, 1, -textureOffset.x, -textureOffset.y), vertexData);
    if (errorFlag) console.log(Date.now() - nowValue, "mesh built");
    nowValue = Date.now();
    const textureWidth = textureOffset.width;
    const renderTextureHeight = textureOffset.height;
    util4.su.rasterizeSegmentSpan(expandedRectCanvas, verticalStartWithPadding, addr, destImageKey, textureWidth, renderTextureHeight, slice, vertexData, items, push, alphaFactor);
    if (errorFlag) console.log(Date.now() - nowValue, "rendered");
    nowValue = Date.now();
    util4.unpremultiplyAlpha(destImageKey);
    if (errorFlag) console.log(Date.now() - nowValue, "divided");
    nowValue = Date.now();
  };
  util4.cR.Cw = new Array(10);
  util4.cR.findClosestWarpMeshUV = function(centerX, centerY) {
    const gridStepCount = 200;
    let count = 0;
    let index = 0;
    let minDistanceSquared = 1e9;
    const entries = util4.cR.Cw;
    for (let gridRow = 0; gridRow < gridStepCount + 1; gridRow++)
      for (let item = 0; item < gridStepCount + 1; item++) {
        const gridCol = item / gridStepCount;
        const gridX = gridRow / gridStepCount;
        util4.cR.sampleWarpMeshBezierPoint(centerX, gridCol, gridX, entries);
        const pixel = entries[8] - centerY.x;
        const record = entries[9] - centerY.y;
        const addr = pixel * pixel + record * record;
        if (addr < minDistanceSquared) {
          minDistanceSquared = addr;
          count = gridCol;
          index = gridX;
        }
      }
    return [count, index];
  };
  util4.cR.t = function(transformTarget, entries, alpha) {
    const originX = alpha.x;
    const originY = alpha.y;
    const bias = 1 / alpha.width;
    const gain = 1 / alpha.height;
    const transformResult = util4.cR.Cw;
    for (let xPosition = 0; xPosition < entries.length; xPosition += 2) {
      const normalizedX = (entries[xPosition] - originX) * bias;
      const normalizedY = (entries[xPosition + 1] - originY) * gain;
      util4.cR.sampleWarpMeshBezierPoint(transformTarget, normalizedX, normalizedY, transformResult);
      entries[xPosition] = transformResult[8];
      entries[xPosition + 1] = transformResult[9];
    }
  };
  util4.cR.computeBicubicHermiteSampleCrossProduct = function(cyan, akd5, alpha) {
    let akd;
    let bias;
    let akdValue;
    let gain;
    const conversionContext = util4.cR.Cw;
    util4.cR.calculateCurveInterpolationCoefficients(cyan, akd5, alpha, conversionContext);
    akd = conversionContext[8];
    bias = conversionContext[9];
    util4.cR.sampleBicubicHermiteYBezierX(cyan, akd5, alpha, conversionContext);
    akdValue = conversionContext[8];
    gain = conversionContext[9];
    return akd * gain - bias * akdValue;
  };
  util4.cR.sampleBicubicWarpGrid = function(entries, sourceValue, alpha) {
    let bias = 0;
    let gain = 0;
    const record = entries[2][0];
    const bits = entries[2][1];
    while (bias + 2 < record.length && record[bias + 1] < sourceValue) bias++;
    sourceValue = (sourceValue - record[bias]) / (record[bias + 1] - record[bias]);
    while (gain + 2 < bits.length && bits[gain + 1] < alpha) gain++;
    alpha = (alpha - bits[gain]) / (bits[gain + 1] - bits[gain]);
    return [bias * 3, gain * 3, sourceValue, alpha];
  };
  util4.cR.sampleWarpMeshBezierPoint = function(entries, xCurve, yCurve, sampleOutput) {
    const interpolationCoordinates = util4.cR.sampleBicubicWarpGrid(entries, xCurve, yCurve);
    util4.cR.writeCubicBezierBasis(sampleOutput, 0, interpolationCoordinates[3]);
    util4.cR.writeCubicBezierBasis(sampleOutput, 4, interpolationCoordinates[2]);
    util4.cR.interpolateBicubicBezierSurfacePoint(entries[3], interpolationCoordinates[0], interpolationCoordinates[1], entries[0], sampleOutput);
  };
  util4.cR.calculateCurveInterpolationCoefficients = function(entries, selector, alpha, outputBuffer) {
    const items = util4.cR.sampleBicubicWarpGrid(entries, selector, alpha);
    util4.cR.writeCubicBezierBasis(outputBuffer, 0, items[3]);
    util4.cR.writeCubicBezierDerivativeBasis(outputBuffer, 4, items[2]);
    util4.cR.interpolateBicubicBezierSurfacePoint(entries[3], items[0], items[1], entries[0], outputBuffer);
  };
  util4.cR.sampleBicubicHermiteYBezierX = function(entries, xCurve, yCurve, outputSample) {
    const interpolationCoordinates = util4.cR.sampleBicubicWarpGrid(entries, xCurve, yCurve);
    util4.cR.writeCubicBezierDerivativeBasis(outputSample, 0, interpolationCoordinates[3]);
    util4.cR.writeCubicBezierBasis(outputSample, 4, interpolationCoordinates[2]);
    util4.cR.interpolateBicubicBezierSurfacePoint(entries[3], interpolationCoordinates[0], interpolationCoordinates[1], entries[0], outputSample);
  };
  util4.cR.writeCubicBezierDerivativeBasis = function(entries, coefficientOffset, bias) {
    const oneMinusBias = 1 - bias;
    entries[coefficientOffset] = -3 * (oneMinusBias * oneMinusBias);
    entries[coefficientOffset + 1] = 3 * (oneMinusBias * oneMinusBias) - 6 * (bias * oneMinusBias);
    entries[coefficientOffset + 2] = 6 * (bias * oneMinusBias) - 3 * (bias * bias);
    entries[coefficientOffset + 3] = 3 * (bias * bias);
  };
  util4.cR.writeCubicBezierBasis = function(entries, index, alpha) {
    const complementAlpha = 1 - alpha;
    entries[index] = complementAlpha * (complementAlpha * complementAlpha);
    entries[index + 1] = 3 * alpha * (complementAlpha * complementAlpha);
    entries[index + 2] = 3 * (alpha * alpha) * complementAlpha;
    entries[index + 3] = alpha * alpha * alpha;
  };
  util4.cR.displaceWarpMeshControlPoints = function(inputBuffer, rowOffset, colOffset, weightScaleRemainder, weightScaleIm) {
    const matrixResult = util4.cR.sampleBicubicWarpGrid(inputBuffer, rowOffset, colOffset);
    const offsetSum = matrixResult[0];
    const rowStart = matrixResult[1];
    const depthZ = matrixResult[2];
    const scaleW = matrixResult[3];
    const rowIndex = inputBuffer[0];
    const hStart = Math.floor(depthZ * 3);
    const wStart = Math.floor(scaleW * 3);
    const resamplerConfig = util4.cR.Cw;
    const kernelSize = 16;
    let weightSum = 0;
    util4.cR.writeCubicBezierBasis(resamplerConfig, 0, scaleW);
    util4.cR.writeCubicBezierBasis(resamplerConfig, 4, depthZ);
    const weightsR = [];
    const boundsMin = [];
    const weights = [];
    for (let rowFactorA = 0; rowFactorA < 4; rowFactorA++) {
      for (let colFactorA = 0; colFactorA < 4; colFactorA++) {
        var accumIndex = rowFactorA * 4 + colFactorA;
        var scaleDivisor = resamplerConfig[rowFactorA] * resamplerConfig[4 + colFactorA];
        weightsR.push(scaleDivisor);
        boundsMin.push((rowStart + rowFactorA) * rowIndex + offsetSum + colFactorA);
        if ((rowFactorA == wStart || rowFactorA == wStart + 1) && (colFactorA == hStart || colFactorA == hStart + 1)) {
          let normZ = depthZ * 3 - hStart;
          if (colFactorA == hStart) normZ = 1 - normZ;
          let normW = scaleW * 3 - wStart;
          if (rowFactorA == wStart) normW = 1 - normW;
          weights[accumIndex] = normZ * normW / scaleDivisor;
        } else weights[accumIndex] = 0;
      }
    }
    for (var accumIndex = 0; accumIndex < kernelSize; accumIndex++) weightSum += weightsR[accumIndex] * weights[accumIndex];
    for (var accumIndex = 0; accumIndex < kernelSize; accumIndex++) weights[accumIndex] /= weightSum;
    for (var accumIndex = 0; accumIndex < kernelSize; accumIndex++) {
      var scaleDivisor = weightsR[accumIndex];
      const weightIndex = boundsMin[accumIndex];
      inputBuffer[3][weightIndex * 2] += weights[accumIndex] * weightScaleRemainder;
      inputBuffer[3][weightIndex * 2 + 1] += weights[accumIndex] * weightScaleIm;
    }
  };
  util4.cR.convertWarpGridToControlPoints = function(entries) {
    const record = entries[0];
    const rowCount = entries[1];
    const item = entries[2];
    const slice = entries[3];
    const items = slice.slice(0);
    for (let itemIndex = 0; itemIndex < rowCount; itemIndex++)
      for (let columnIndex = 0; columnIndex < record; columnIndex++) {
        slice[(columnIndex * rowCount + itemIndex) * 2] = items[(itemIndex * record + columnIndex) * 2];
        slice[(columnIndex * rowCount + itemIndex) * 2 + 1] = items[(itemIndex * record + columnIndex) * 2 + 1];
      }
    entries[0] = rowCount;
    entries[1] = record;
    entries[2] = [item[1], item[0]];
  };
  util4.cR.split = function(entries, inputFlag, alpha) {
    if (inputFlag == 1) util4.cR.convertWarpGridToControlPoints(entries);
    const segmentStride = entries[0];
    const loopIterations = entries[1];
    const record = entries[2][0];
    const splice = entries[3];
    let recordIndex = 0;
    while (record[recordIndex + 1] && record[recordIndex + 1] < alpha) recordIndex++;
    const segmentFraction = (alpha - record[recordIndex]) / (record[recordIndex + 1] - record[recordIndex]);
    const oneMinusT = 1 - segmentFraction;
    for (let loopIndex = 0; loopIndex < loopIterations; loopIndex++) {
      const addr = (loopIndex * (segmentStride + 3) + recordIndex * 3) * 2;
      const interpolatedValue = oneMinusT * splice[addr] + segmentFraction * splice[addr + 2];
      const yValue = oneMinusT * splice[addr + 1] + segmentFraction * splice[addr + 3];
      const zValue = oneMinusT * splice[addr + 2] + segmentFraction * splice[addr + 4];
      const wValue = oneMinusT * splice[addr + 3] + segmentFraction * splice[addr + 5];
      const xValue = oneMinusT * splice[addr + 4] + segmentFraction * splice[addr + 6];
      const vValue = oneMinusT * splice[addr + 5] + segmentFraction * splice[addr + 7];
      const base = oneMinusT * interpolatedValue + segmentFraction * zValue;
      const matrixScale = oneMinusT * yValue + segmentFraction * wValue;
      const blendX = oneMinusT * zValue + segmentFraction * xValue;
      const interpolatedZ = oneMinusT * wValue + segmentFraction * vValue;
      const baseValue = oneMinusT * base + segmentFraction * blendX;
      const interpolatedScale = oneMinusT * matrixScale + segmentFraction * interpolatedZ;
      splice.splice(addr + 2, 4, interpolatedValue, yValue, base, matrixScale, baseValue, interpolatedScale, blendX, interpolatedZ, xValue, vValue);
    }
    record.push(alpha);
    record.sort();
    entries[0] += 3;
    if (inputFlag == 1) util4.cR.convertWarpGridToControlPoints(entries);
  };
  util4.cR.interpolateBicubicBezierSurfacePoint = function(entries, inputOffset, gain, alpha, blend) {
    let count = 0;
    let index = 0;
    let pixelScale = 0;
    const record = blend[0];
    const xChannelScale = blend[1];
    const yChannelScale = blend[2];
    const zChannelScale = blend[3];
    const item = blend[4];
    const pixel = blend[5];
    const entry = blend[6];
    const word = blend[7];
    let addr = (gain * alpha + inputOffset) * 2;
    pixelScale = record * item;
    count += entries[addr + 0] * pixelScale;
    index += entries[addr + 1] * pixelScale;
    pixelScale = record * pixel;
    count += entries[addr + 2] * pixelScale;
    index += entries[addr + 3] * pixelScale;
    pixelScale = record * entry;
    count += entries[addr + 4] * pixelScale;
    index += entries[addr + 5] * pixelScale;
    pixelScale = record * word;
    count += entries[addr + 6] * pixelScale;
    index += entries[addr + 7] * pixelScale;
    addr += alpha + alpha;
    pixelScale = xChannelScale * item;
    count += entries[addr + 0] * pixelScale;
    index += entries[addr + 1] * pixelScale;
    pixelScale = xChannelScale * pixel;
    count += entries[addr + 2] * pixelScale;
    index += entries[addr + 3] * pixelScale;
    pixelScale = xChannelScale * entry;
    count += entries[addr + 4] * pixelScale;
    index += entries[addr + 5] * pixelScale;
    pixelScale = xChannelScale * word;
    count += entries[addr + 6] * pixelScale;
    index += entries[addr + 7] * pixelScale;
    addr += alpha + alpha;
    pixelScale = yChannelScale * item;
    count += entries[addr + 0] * pixelScale;
    index += entries[addr + 1] * pixelScale;
    pixelScale = yChannelScale * pixel;
    count += entries[addr + 2] * pixelScale;
    index += entries[addr + 3] * pixelScale;
    pixelScale = yChannelScale * entry;
    count += entries[addr + 4] * pixelScale;
    index += entries[addr + 5] * pixelScale;
    pixelScale = yChannelScale * word;
    count += entries[addr + 6] * pixelScale;
    index += entries[addr + 7] * pixelScale;
    addr += alpha + alpha;
    pixelScale = zChannelScale * item;
    count += entries[addr + 0] * pixelScale;
    index += entries[addr + 1] * pixelScale;
    pixelScale = zChannelScale * pixel;
    count += entries[addr + 2] * pixelScale;
    index += entries[addr + 3] * pixelScale;
    pixelScale = zChannelScale * entry;
    count += entries[addr + 4] * pixelScale;
    index += entries[addr + 5] * pixelScale;
    pixelScale = zChannelScale * word;
    count += entries[addr + 6] * pixelScale;
    index += entries[addr + 7] * pixelScale;
    addr += alpha + alpha;
    blend[8] = count;
    blend[9] = index;
  };
  util4.magneticLassoSolver = {};
  util4.magneticLassoSolver.buildMagneticLassoCostMap = function(cyan, secondArgument, thirdArgument) {
    const timestamp = Date.now();
    return util4.magneticLassoSolver.aAW(cyan, secondArgument, thirdArgument);
  };
  util4.magneticLassoSolver.createMagneticPathFrontier = function(edgeCosts, startPixelIndex, alpha, bias) {
    const pixelCount = alpha * bias;
    const edgeQueue = new Uint32Array(pixelCount);
    const costGrid = new Uint8Array(pixelCount);
    const costBacklinks = new Int16Array(pixelCount);
    edgeQueue.fill(4294967295);
    edgeQueue[startPixelIndex] = 0;
    const nodeQueue = new NodeQueue(pixelCount);
    nodeQueue.push(startPixelIndex, edgeQueue[startPixelIndex]);
    const pathfindingState = {
      PP: edgeCosts,
      minCostPriorityQueue: edgeQueue,
      go: costGrid,
      filterPresetDropdown: costBacklinks,
      yn: nodeQueue,
      abI: startPixelIndex,
      CS: [-alpha - 1, -alpha, -alpha + 1, 1, alpha + 1, alpha, alpha - 1, -1]
    };
    return pathfindingState;
  };
  util4.magneticLassoSolver.expandMagneticPathFrontier = function(alpha, targetIndexLevel) {
    const edgeWeights = alpha.PP;
    const entries = alpha.minCostPriorityQueue;
    const items = alpha.go;
    const map = alpha.filterPresetDropdown;
    const push = alpha.yn;
    const neighborOffsets = alpha.CS;
    while (push.queuedItemCount != 0 && (targetIndexLevel == null || items[targetIndexLevel] == 0)) {
      const popValueValue = push.pop();
      if (items[popValueValue] == 1) continue;
      items[popValueValue] = 1;
      for (let item = 0; item < 8; item++) {
        const edgeCost = edgeWeights[8 * popValueValue + item];
        const neighborIndex = popValueValue + neighborOffsets[item];
        if (edgeCost == 255 || items[neighborIndex] == 1) continue;
        const tentativeDistance = entries[popValueValue] + edgeCost;
        if (tentativeDistance < entries[neighborIndex]) {
          entries[neighborIndex] = tentativeDistance;
          map[neighborIndex] = popValueValue - neighborIndex;
          push.push(neighborIndex, tentativeDistance);
        }
      }
    }
  };
  NodeQueue.prototype.push = function(item, index) {
    const list = this.list;
    if (list[index] == null) list[index] = [];
    list[index].push(item);
    this.queuedItemCount++;
    this.queueSentinelValue = Math.min(this.queueSentinelValue, index);
  };
  NodeQueue.prototype.pop = function() {
    this.queuedItemCount--;
    const stackList = this.list;
    let stackIndex = this.queueSentinelValue;
    const poppedItem = stackList[stackIndex].pop();
    if (stackList[stackIndex].length == 0) {
      stackList[stackIndex] = null;
      if (this.queuedItemCount == 0) this.queueSentinelValue = 4294967295;
      else {
        while (stackList[stackIndex] == null) stackIndex++;
        this.queueSentinelValue = stackIndex;
      }
    }
    return poppedItem;
  };
  util4.magneticLassoSolver.convolveLaplacianHeightField = function(kernelValues, rowCount, columnCount, elementCount) {
    const outputBuffer = new Int16Array(elementCount);
    for (let outerIndex = 0; outerIndex < columnCount; outerIndex++)
      for (let innerIndex = 0; innerIndex < rowCount; innerIndex++) {
        const linearIndex = outerIndex * rowCount + innerIndex;
        let accumulator = 0;
        if (1 < innerIndex && innerIndex < rowCount - 2 && 1 < outerIndex && outerIndex < columnCount - 2) {
          accumulator += kernelValues[linearIndex - rowCount - rowCount];
          accumulator += kernelValues[linearIndex - rowCount - 1] + 2 * kernelValues[linearIndex - rowCount] + kernelValues[linearIndex - rowCount + 1];
          accumulator += kernelValues[linearIndex - 2] + 2 * kernelValues[linearIndex - 1] - 16 * kernelValues[linearIndex] + 2 * kernelValues[linearIndex + 1] + kernelValues[linearIndex + 2];
          accumulator += kernelValues[linearIndex + rowCount - 1] + 2 * kernelValues[linearIndex + rowCount] + kernelValues[linearIndex + rowCount + 1];
          accumulator += kernelValues[linearIndex + rowCount + rowCount];
        } else accumulator = -16 * kernelValues[linearIndex];
        outputBuffer[linearIndex] = accumulator;
      }
    return outputBuffer;
  };
  util4.magneticLassoSolver.markMagneticLassoEdgePixels = function(source, height, width, threshold) {
    if (threshold == null) threshold = 128;
    const outputBuffer = new Uint8Array(height * width);
    for (let rowIndex = 1; rowIndex < width; rowIndex++)
      for (let columnIndex = 1; columnIndex < height; columnIndex++) {
        const offset = rowIndex * height + columnIndex;
        util4.magneticLassoSolver.flagOppositeSignMagneticEdgePixel(source, offset, offset - 1, outputBuffer, threshold);
        util4.magneticLassoSolver.flagOppositeSignMagneticEdgePixel(source, offset, offset - height, outputBuffer, threshold);
      }
    return outputBuffer;
  };
  util4.magneticLassoSolver.flagOppositeSignMagneticEdgePixel = function(sourceArray, leftIndex, rightIndex, resultFlags, threshold) {
    const leftValue = sourceArray[leftIndex];
    const rightValue = sourceArray[rightIndex];
    if (Math.abs(leftValue - rightValue) > threshold && leftValue * rightValue < 0) {
      if (Math.abs(leftValue) < Math.abs(rightValue)) resultFlags[leftIndex] = 1;
      else resultFlags[rightIndex] = 1;
    }
  };
  util4.magneticLassoSolver.computeMagneticEdgeVertexNormals = function(sourcePositions, rowCount, columnCount, totalVertexComponentCount) {
    const vertexNormals = new Float32Array(totalVertexComponentCount);
    let maxLength = 0;
    vertexNormals.fill(0);
    for (let bits = 0; bits < columnCount; bits++)
      for (let flag = 0; flag < rowCount; flag++) {
        let dRow = 0;
        let dColumn = 0;
        var rowColIndex = bits * rowCount + flag;
        const vertexComponentBaseIndex = rowColIndex * 3;
        if (0 < flag && flag < rowCount - 1) dRow = sourcePositions[rowColIndex + 1] - sourcePositions[rowColIndex - 1];
        if (0 < bits && bits < columnCount - 1) dColumn = sourcePositions[rowColIndex + rowCount] - sourcePositions[rowColIndex - rowCount];
        const squaredLength = dRow * dRow + dColumn * dColumn;
        if (squaredLength != 0) {
          const length = vertexNormals[vertexComponentBaseIndex + 2] = Math.sqrt(squaredLength);
          const invLength = 1 / length;
          vertexNormals[vertexComponentBaseIndex] = dRow * invLength;
          vertexNormals[vertexComponentBaseIndex + 1] = dColumn * invLength;
          if (length > maxLength) maxLength = length;
        }
      }
    const vertexComponentStride = 3 * rowCount * columnCount;
    const invMaxLength = maxLength == 0 ? 0 : 1 / maxLength;
    for (var rowColIndex = 0; rowColIndex < vertexComponentStride; rowColIndex += 3) vertexNormals[rowColIndex + 2] = 1 - vertexNormals[rowColIndex + 2] * invMaxLength;
    return vertexNormals;
  };
  util4.magneticLassoSolver.aAW = (function() {
    function buildMagneticEdgeMap(gridWidth, gridHeight, nodeCountPerRow) {
      const edgeCostBufferBytes = new ArrayBuffer(gridHeight * nodeCountPerRow * 12);
      const nowTimestamp = Date.now();
      const tempLookupArray = util4.magneticLassoSolver.convolveLaplacianHeightField(gridWidth, gridHeight, nodeCountPerRow, edgeCostBufferBytes);
      const offsetCostTable = util4.magneticLassoSolver.markMagneticLassoEdgePixels(tempLookupArray, gridHeight, nodeCountPerRow);
      const edgeIndexTable = util4.magneticLassoSolver.computeMagneticEdgeVertexNormals(gridWidth, gridHeight, nodeCountPerRow, edgeCostBufferBytes);
      const edgeDirections = new Uint8Array(gridHeight * nodeCountPerRow * 8);
      edgeDirections.fill(255);
      const edgeEndpoints = [-gridHeight - 1, -gridHeight, -gridHeight + 1, 1];
      for (let rowIndex = 1; rowIndex < nodeCountPerRow - 1; rowIndex++)
        for (let colIndex = 1; colIndex < gridHeight - 1; colIndex++) {
          const edgeIndex = rowIndex * gridHeight + colIndex;
          for (let direction = 0; direction < 4; direction++) writeMagneticEdgeCost(edgeIndex, edgeIndex + edgeEndpoints[direction], direction, edgeDirections, offsetCostTable, edgeIndexTable);
        }
      return edgeDirections;
    }
    var acosLookupScale = new Float64Array(256);
    for (var lookupIndex = 0; lookupIndex < 256; lookupIndex++) acosLookupScale[lookupIndex] = Math.acos(-1 + 2 * lookupIndex / 255) * (0.95 / Math.PI);
    const directionXComponents = [-1, 0, 1, 1, 1, 0, -1, -1];
    const items = [-1, -1, -1, 0, 1, 1, 1, 0];
    for (var lookupIndex = 0; lookupIndex < 8; lookupIndex++) {
      const sqrtValueValue = 1 / Math.sqrt(directionXComponents[lookupIndex] * directionXComponents[lookupIndex] + items[lookupIndex] * items[lookupIndex]);
      directionXComponents[lookupIndex] *= sqrtValueValue;
      items[lookupIndex] *= sqrtValueValue;
    }
    var directionVectors = [directionXComponents[0], items[0], directionXComponents[1], items[1], directionXComponents[2], items[2], directionXComponents[3], items[3]];
    function writeMagneticEdgeCost(rowIndex, neighbourIndex, edgeDirectionIndex, edgeTypeMask, heightField, costBuffer) {
      const edgeCostScale = 3 * rowIndex;
      const scaledNeighbourIndex = 3 * neighbourIndex;
      const neighbourComplement = 1 - heightField[neighbourIndex];
      const selfComplement = 1 - heightField[rowIndex];
      const parityFactor = (edgeDirectionIndex & 1) == 0 ? 1 : Math.SQRT1_2;
      const neighbourComponent = costBuffer[scaledNeighbourIndex + 2] * parityFactor;
      const neighbourNegatedComponent = costBuffer[edgeCostScale + 2] * parityFactor;
      const rowComponent = costBuffer[scaledNeighbourIndex + 1];
      const negatedScaledRowComponent = -costBuffer[scaledNeighbourIndex];
      const rowPositiveComponent = costBuffer[edgeCostScale + 1];
      const neighbourPositiveComponent = -costBuffer[edgeCostScale];
      const directionVector = directionVectors[edgeDirectionIndex + edgeDirectionIndex];
      const directionVectorNext = directionVectors[edgeDirectionIndex + edgeDirectionIndex + 1];
      let projection = rowPositiveComponent * directionVector + neighbourPositiveComponent * directionVectorNext;
      let otherProjection = rowComponent * directionVector + negatedScaledRowComponent * directionVectorNext;
      if (projection + otherProjection < 0) {
        projection = -projection;
        otherProjection = -otherProjection;
      }
      const combinedCost = acosLookupScale[~~((0.5 + 0.5 * projection) * 255)] + acosLookupScale[~~((0.5 + 0.5 * otherProjection) * 255)];
      edgeTypeMask[(rowIndex << 3) + edgeDirectionIndex] = 1 + ~~(0.5 + 20 * (0.43 * neighbourComplement + 0.43 * combinedCost + 0.14 * neighbourComponent));
      edgeTypeMask[(neighbourIndex << 3) + edgeDirectionIndex + 4] = 1 + ~~(0.5 + 20 * (0.43 * selfComplement + 0.43 * combinedCost + 0.14 * neighbourNegatedComponent));
    }
    return buildMagneticEdgeMap;
  })();
  util4.Iv = {};
  util4.Iv.normalizeKernel = function(entries) {
    const items = entries.slice(0);
    let sum = 0;
    for (var item = 0; item < entries.length; item++) sum += entries[item];
    for (var item = 0; item < entries.length; item++) items[item] /= sum;
    return items;
  };
  util4.Iv.W5 = [
    util4.Iv.normalizeKernel([1, 2, 1, 2, 16, 2, 1, 2, 1]),
    util4.Iv.normalizeKernel([1, 2, 1, 2, 4, 2, 1, 2, 1]),
    util4.Iv.normalizeKernel([0, -1, 0, -1, 8, -1, 0, -1, 0]),
    util4.Iv.normalizeKernel([-0.7, -1, -0.7, -1, 10, -1, -0.7, -1, -0.7]),
    [-1, 0, 1, -2, 0, 2, -1, 0, 1],
    [1, 2, 1, 0, 0, 0, -1, -2, -1]
  ];
  util4.Iv.convolvePixelBuffer = function(entries, buffer, alpha, frameCount, blend, useExtraAlphaChannel, absolutizeOutput) {
    if (absolutizeOutput == null) absolutizeOutput = false;
    const packedIndexShift = Math.floor(Math.sqrt(blend.length));
    const radiusMinusOne = packedIndexShift - 1 >>> 1;
    const arrayStride = util4.getBufferBitDepth(entries);
    const rowIndexBase = util4.maxChannelValueForBitDepth(arrayStride);
    const rowClampLimit = new Uint32Array(entries.buffer);
    const clampedArrayValue = new Uint8ClampedArray(buffer.buffer);
    for (let item = 0; item < frameCount; item++)
      for (let itemIndex = 0; itemIndex < alpha; itemIndex++) {
        let count = 0;
        let index = 0;
        let sumZ = 0;
        let sumW = 0;
        for (let blendValue = 0; blendValue < packedIndexShift; blendValue++)
          for (let itemNum = 0; itemNum < packedIndexShift; itemNum++) {
            const kernelRadius = blend[blendValue * packedIndexShift + itemNum];
            if (kernelRadius == 0) continue;
            let xOffset = itemIndex - radiusMinusOne + itemNum;
            let bias = item - radiusMinusOne + blendValue;
            if (xOffset < 0) xOffset = 0;
            else if (xOffset > alpha - 1) xOffset = alpha - 1;
            if (bias < 0) bias = 0;
            else if (bias > frameCount - 1) bias = frameCount - 1;
            if (arrayStride == 8) {
              const record = rowClampLimit[bias * alpha + xOffset];
              count += (record & 255) * kernelRadius;
              index += (record >>> 8 & 255) * kernelRadius;
              sumZ += (record >>> 16 & 255) * kernelRadius;
              sumW += (record >>> 24 & 255) * kernelRadius;
            } else {
              const addr = bias * alpha + xOffset << 2;
              count += entries[addr] * kernelRadius;
              index += entries[addr + 1] * kernelRadius;
              sumZ += entries[addr + 2] * kernelRadius;
              sumW += entries[addr + 3] * kernelRadius;
            }
          }
        if (absolutizeOutput) {
          if (count < 0) count = -count;
          if (index < 0) index = -index;
          if (sumZ < 0) sumZ = -sumZ;
          if (sumW < 0) sumW = -sumW;
        }
        const base = item * alpha + itemIndex << 2;
        if (arrayStride == 8) {
          clampedArrayValue[base] = ~~(0.5 + count);
          clampedArrayValue[base + 1] = ~~(0.5 + index);
          clampedArrayValue[base + 2] = ~~(0.5 + sumZ);
          if (useExtraAlphaChannel) clampedArrayValue[base + 3] = ~~(0.5 + sumW);
        } else {
          buffer[base] = Math.max(0, Math.min(rowIndexBase, count));
          buffer[base + 1] = Math.max(0, Math.min(rowIndexBase, index));
          buffer[base + 2] = Math.max(0, Math.min(rowIndexBase, sumZ));
          if (useExtraAlphaChannel) buffer[base + 3] = Math.max(0, Math.min(rowIndexBase, sumW));
        }
      }
  };
  util4.Iv.applyInvertedSobelEdgeDetection = function(entries, alpha, seedKey, inputBytes) {
    const length = entries.length;
    const bytes = new Uint8Array(length);
    util4.Iv.convolvePixelBuffer(entries, alpha, seedKey, inputBytes, util4.Iv.W5[4], false, true);
    util4.Iv.convolvePixelBuffer(entries, bytes, seedKey, inputBytes, util4.Iv.W5[5], false, true);
    for (let item = 0; item < length; item += 4) {
      const record = alpha[item];
      const secondComponent = alpha[item + 1];
      const pixel = alpha[item + 2];
      const channelValue = alpha[item + 3];
      const byteIndex = bytes[item];
      const nextByte = bytes[item + 1];
      const entry = bytes[item + 2];
      const alphaEntryType = bytes[item + 3];
      alpha[item] = 255 - Math.max(0, Math.min(255, Math.sqrt(record * record + byteIndex * byteIndex)));
      alpha[item + 1] = 255 - Math.max(0, Math.min(255, Math.sqrt(secondComponent * secondComponent + nextByte * nextByte)));
      alpha[item + 2] = 255 - Math.max(0, Math.min(255, Math.sqrt(pixel * pixel + entry * entry)));
    }
  };
  util4.Iv.computeInvertedSobelMagnitudeChannel = function(sourcePixels, sourceFactors, targetBuffer, options) {
    const length = sourcePixels.length;
    const computedBytes = new Uint8Array(length);
    util4.Iv.convolveInteriorChannel3x3(sourcePixels, sourceFactors, targetBuffer, options, util4.Iv.W5[4], true);
    util4.Iv.convolveInteriorChannel3x3(sourcePixels, computedBytes, targetBuffer, options, util4.Iv.W5[5], true);
    for (let index = 0; index < length; index++) {
      const factorByte = sourceFactors[index];
      const referenceByte = computedBytes[index];
      sourceFactors[index] = 255 - Math.max(0, Math.min(255, Math.sqrt(factorByte * factorByte + referenceByte * referenceByte)));
    }
  };
  util4.Iv.convolveInteriorChannel3x3 = function(sourceIndex, entries, alpha, blend, sourceOffset, useAbsolute) {
    entries = new Uint8ClampedArray(entries.buffer);
    const offsets = [-alpha - 1, -alpha, -alpha + 1, -1, 0, 1, alpha - 1, alpha, alpha + 1];
    const accumulatedValue = blend - 1;
    const alphaLimit = alpha - 1;
    for (let bias = 1; bias < accumulatedValue; bias++)
      for (let alphaStep = 1; alphaStep < alphaLimit; alphaStep++) {
        const biasStep = bias * alpha + alphaStep;
        let sampleMagnitude = util4.Iv.convolveSingleChannel3x3(sourceIndex, biasStep, alpha, sourceOffset);
        if (useAbsolute) {
          if (sampleMagnitude < 0) sampleMagnitude = -sampleMagnitude;
        }
        entries[biasStep] = ~~(sampleMagnitude + 0.5);
      }
  };
  util4.Iv.convolveSingleChannel3x3 = function(entries, centerIndex, rowStride, bias) {
    return entries[centerIndex - rowStride - 1] * bias[0] + entries[centerIndex - rowStride] * bias[1] + entries[centerIndex - rowStride + 1] * bias[2] + entries[centerIndex - 1] * bias[3] + entries[centerIndex] * bias[4] + entries[centerIndex + 1] * bias[5] + entries[centerIndex + rowStride - 1] * bias[6] + entries[centerIndex + rowStride] * bias[7] + entries[centerIndex + rowStride + 1] * bias[8];
  };
  util4.Iv.convolveSingleChannelBuffer3x3 = function(sourcePixels, entries, alpha, blend, samplingOptions) {
    const alphaOffsets = [-alpha - 1, -alpha, -alpha + 1, -1, 0, 1, alpha - 1, alpha, alpha + 1];
    const heightLimit = blend - 1;
    const widthLimit = alpha - 1;
    for (let bias = 1; bias < heightLimit; bias++)
      for (let count = 1; count < widthLimit; count++) {
        const pixelIndexValue = bias * alpha + count;
        entries[pixelIndexValue] = util4.Iv.convolve3x3AtIndex(sourcePixels, pixelIndexValue, alpha, samplingOptions);
      }
  };
  util4.Iv.convolve3x3AtIndex = function(entries, centerIndex, rowStride, bias) {
    return entries[centerIndex - rowStride - 1] * bias[0] + entries[centerIndex - rowStride] * bias[1] + entries[centerIndex - rowStride + 1] * bias[2] + entries[centerIndex - 1] * bias[3] + entries[centerIndex] * bias[4] + entries[centerIndex + 1] * bias[5] + entries[centerIndex + rowStride - 1] * bias[6] + entries[centerIndex + rowStride] * bias[7] + entries[centerIndex + rowStride + 1] * bias[8];
  };
  util4.LZ = {};
  util4.LZ.pf = /* @__PURE__ */ (function() {
    function result(offset, target, size, step, index, state) {
      if (index == 0) {
        target.set(offset);
        return;
      }
      const left = util4.allocatePixelBuffer(size * step);
      const right = util4.allocatePixelBuffer(size * step);
      if (util4.hasTransparency(offset)) {
        frameOffsetAccumulator(offset, target, size, step, index, state);
        util4.extractInterleavedChannel(offset, left, 3);
        util4.LZ.aE8(left, right, size, step, index, state);
        util4.copyChannelToRgbaBuffer(right, target, 3);
      } else {
        for (let axis = 0; axis < 3; axis++) {
          util4.extractInterleavedChannel(offset, left, axis);
          util4.LZ.aE8(left, right, size, step, index, state);
          util4.copyChannelToRgbaBuffer(right, target, axis);
        }
      }
    }
    function frameOffsetAccumulator(imageInput, imageChannelCount, rowCount, sideLength, radius, directionIndex) {
      let currentCenterValue = 0;
      var tempBuffer = new ArrayBuffer(512 * 4 * 3);
      const rowDataView = [new Int32Array(tempBuffer, 0), new Int32Array(tempBuffer, 2048), new Int32Array(tempBuffer, 2 * 2048)];
      const matrixSize = 1 + 2 * Math.round(Math.sqrt(radius));
      const halfWindowSize = matrixSize >>> 1;
      const rowBuffers = new Array(matrixSize);
      const lineBuffers = new Array(matrixSize);
      for (var indexOffset = 0; indexOffset < matrixSize; indexOffset++) {
        var tempBuffer = new ArrayBuffer(512 * 4 * 3);
        rowBuffers[indexOffset] = [new Int32Array(tempBuffer, 0), new Int32Array(tempBuffer, 2048), new Int32Array(tempBuffer, 2 * 2048)];
        lineBuffers[indexOffset] = rowBuffers[indexOffset][0];
      }
      const sourceRowChannel = [util4.LZ.aF, util4.LZ.QY][directionIndex];
      const rowTransformer = sourceRowChannel[0];
      const columnTransformer = sourceRowChannel[1];
      const windowShift = rowDataView[0];
      for (let accumulatorCenter = 0; accumulatorCenter < rowCount; accumulatorCenter++)
        if (accumulatorCenter < radius || accumulatorCenter > rowCount - radius - matrixSize - 1) {
          windowShift.fill(0);
          var leftSpan = Math.max(accumulatorCenter - radius, 0);
          var rightSpan = Math.min(rowCount, accumulatorCenter + radius + 1);
          const spanSize = rightSpan - leftSpan;
          for (var radiusIndexOffset = 0; radiusIndexOffset < radius; radiusIndexOffset++) alphaBlendRange(windowShift, imageInput, radiusIndexOffset * rowCount + leftSpan, radiusIndexOffset * rowCount + rightSpan, 1);
          for (var radiusIndexOffset = 0; radiusIndexOffset < sideLength; radiusIndexOffset++) {
            var valueOffset = radiusIndexOffset - radius - 1;
            var bufferOffset = radiusIndexOffset + radius;
            if (bufferOffset < sideLength) alphaBlendRange(windowShift, imageInput, bufferOffset * rowCount + leftSpan, bufferOffset * rowCount + rightSpan, 1);
            if (valueOffset >= 0) alphaBlendRange(windowShift, imageInput, valueOffset * rowCount + leftSpan, valueOffset * rowCount + rightSpan, -1);
            var spanStartOffset = radiusIndexOffset * rowCount + accumulatorCenter << 2;
            currentCenterValue = windowShift[300];
            if (currentCenterValue != 0)
              for (var indexOffset = 0; indexOffset < 3; indexOffset++) imageChannelCount[spanStartOffset + indexOffset] = rowTransformer(rowDataView[indexOffset], imageInput[spanStartOffset + indexOffset], currentCenterValue);
          }
        } else {
          for (var indexOffset = 0; indexOffset < matrixSize; indexOffset++) lineBuffers[indexOffset].fill(0);
          var leftSpan = accumulatorCenter - radius + halfWindowSize;
          var rightSpan = accumulatorCenter + radius + 1 + halfWindowSize;
          for (var radiusIndexOffset = 0; radiusIndexOffset < radius; radiusIndexOffset++) lineBufferAccumulator(lineBuffers, imageInput, radiusIndexOffset * rowCount + leftSpan, radiusIndexOffset * rowCount + rightSpan, 1, halfWindowSize);
          for (var radiusIndexOffset = 0; radiusIndexOffset < sideLength; radiusIndexOffset++) {
            var valueOffset = radiusIndexOffset - radius - 1;
            var bufferOffset = radiusIndexOffset + radius;
            if (valueOffset >= 0) lineBufferAccumulator(lineBuffers, imageInput, valueOffset * rowCount + leftSpan, valueOffset * rowCount + rightSpan, -1, halfWindowSize);
            if (bufferOffset < sideLength) lineBufferAccumulator(lineBuffers, imageInput, bufferOffset * rowCount + leftSpan, bufferOffset * rowCount + rightSpan, 1, halfWindowSize);
            const sourceValueLookup = rowBuffers[halfWindowSize];
            currentCenterValue = sourceValueLookup[0][300];
            for (var indexOffset = 0; indexOffset < halfWindowSize; indexOffset++) {
              const leftNeighborIndex = halfWindowSize - 1 - indexOffset;
              const rightNeighborIndex = halfWindowSize + 1 + indexOffset;
              const rightWindowBuffer = rowBuffers[leftNeighborIndex];
              const leftWindowBuffer = rowBuffers[rightNeighborIndex];
              const leftContribution = currentCenterValue + rightWindowBuffer[0][300];
              const rightContribution = currentCenterValue + leftWindowBuffer[0][300];
              const leftPixelBaseOffset = radiusIndexOffset * rowCount + accumulatorCenter + leftNeighborIndex << 2;
              const rightPixelBaseOffset = radiusIndexOffset * rowCount + accumulatorCenter + rightNeighborIndex << 2;
              if (leftContribution != 0)
                for (var centerPixelBaseOffset = 0; centerPixelBaseOffset < 3; centerPixelBaseOffset++) imageChannelCount[leftPixelBaseOffset + centerPixelBaseOffset] = columnTransformer(sourceValueLookup[centerPixelBaseOffset], rightWindowBuffer[centerPixelBaseOffset], imageInput[leftPixelBaseOffset + centerPixelBaseOffset], leftContribution);
              if (rightContribution != 0)
                for (var centerPixelBaseOffset = 0; centerPixelBaseOffset < 3; centerPixelBaseOffset++) imageChannelCount[rightPixelBaseOffset + centerPixelBaseOffset] = columnTransformer(sourceValueLookup[centerPixelBaseOffset], leftWindowBuffer[centerPixelBaseOffset], imageInput[rightPixelBaseOffset + centerPixelBaseOffset], rightContribution);
            }
            var spanStartOffset = radiusIndexOffset * rowCount + accumulatorCenter + halfWindowSize << 2;
            if (currentCenterValue != 0)
              for (var centerPixelBaseOffset = 0; centerPixelBaseOffset < 3; centerPixelBaseOffset++) imageChannelCount[spanStartOffset + centerPixelBaseOffset] = rowTransformer(sourceValueLookup[centerPixelBaseOffset], imageInput[spanStartOffset + centerPixelBaseOffset], currentCenterValue);
          }
          accumulatorCenter += matrixSize - 1;
        }
    }
    function lineBufferAccumulator(frameBuffer, colorValue, stridePixels, rowOffset, stepIndex, height) {
      const alphaBlendFn = alpha;
      const byteStrideOffset = stridePixels << 2;
      const blockByteOffset = rowOffset << 2;
      alphaBlendFn(frameBuffer[height - 1], colorValue, stridePixels - 1 << 2, stepIndex);
      alphaBlendFn(frameBuffer[height - 1], colorValue, rowOffset - 1 << 2, -stepIndex);
      alphaBlendFn(frameBuffer[height + 1], colorValue, rowOffset << 2, stepIndex);
      alphaBlendFn(frameBuffer[height + 1], colorValue, stridePixels << 2, -stepIndex);
      for (let currentRowIndex = 1; currentRowIndex < height; currentRowIndex++) {
        const leftSample = frameBuffer[height - currentRowIndex - 1];
        const rightSample = frameBuffer[height + currentRowIndex + 1];
        for (let blockIndex = 0; blockIndex <= currentRowIndex; blockIndex++) {
          const rowByteOffset = blockIndex << 2;
          alphaBlendFn(leftSample, colorValue, stridePixels - 1 - blockIndex << 2, stepIndex);
          alphaBlendFn(leftSample, colorValue, rowOffset - 1 - blockIndex << 2, -stepIndex);
          alphaBlendFn(rightSample, colorValue, rowOffset + blockIndex << 2, stepIndex);
          alphaBlendFn(rightSample, colorValue, stridePixels + blockIndex << 2, -stepIndex);
        }
      }
      alphaBlendRange(frameBuffer[height], colorValue, stridePixels, rowOffset, stepIndex);
    }
    function alphaBlendRange(startOffset, endOffset, startIndex, endIndex, step) {
      let cursor = startIndex << 2;
      const endCursor = endIndex << 2;
      while (cursor < endCursor) {
        alpha(startOffset, endOffset, cursor, step);
        cursor += 4;
      }
    }
    function alpha(outputBuffer, sourceBuffer, sourceIndex, alphaScale) {
      const weightedAlpha = alphaScale * sourceBuffer[sourceIndex + 3];
      outputBuffer[300] += weightedAlpha;
      histogramUpdate(outputBuffer, sourceBuffer[sourceIndex], 0, weightedAlpha);
      histogramUpdate(outputBuffer, sourceBuffer[sourceIndex + 1], 512, weightedAlpha);
      histogramUpdate(outputBuffer, sourceBuffer[sourceIndex + 2], 1024, weightedAlpha);
    }
    function histogramUpdate(frequencyTable, symbolCode, tableOffset, incrementAmount) {
      frequencyTable[tableOffset | symbolCode] += incrementAmount;
      frequencyTable[tableOffset | 256 | symbolCode >>> 4] += incrementAmount;
    }
    return result;
  })();
  util4.LZ.aE8 = /* @__PURE__ */ (function() {
    function result(valueChannel, resultSet, start, end, size, options) {
      if (size == 0) {
        resultSet.set(valueChannel);
        return;
      }
      if (size <= 200) horizontalFilter(valueChannel, resultSet, start, end, size, options);
      else histogramRangeFilter(valueChannel, resultSet, start, end, size, options);
    }
    function horizontalFilter(inputHeight, outputBuffer, radius, stride, halfWindow, modeSelector) {
      let rowAccumulation = 0;
      const scratchRowBuffer = new Int32Array(512);
      const halfSize = 1 + 2 * Math.round(Math.sqrt(halfWindow));
      const halfSizeShift = halfSize >>> 1;
      const intMatrix = new Array(halfSize);
      for (var offset = 0; offset < halfSize; offset++) intMatrix[offset] = new Int32Array(512);
      const filterFunction = [util4.LZ.aF, util4.LZ.QY][modeSelector];
      const leftFunction = filterFunction[0];
      const rightFunction = filterFunction[1];
      for (let windowSum = 0; windowSum < radius; windowSum++)
        if (windowSum < halfWindow || windowSum > radius - halfWindow - halfSize - 1) {
          scratchRowBuffer.fill(0);
          rowAccumulation = 0;
          var leftBound = Math.max(windowSum - halfWindow, 0);
          var rightBound = Math.min(radius, windowSum + halfWindow + 1);
          var segmentLength = rightBound - leftBound;
          for (var leftShiftSum = 0; leftShiftSum < halfWindow; leftShiftSum++) {
            rowAccumulation += segmentLength;
            bufferRangeAccumulator(scratchRowBuffer, inputHeight, leftShiftSum * radius + leftBound, leftShiftSum * radius + rightBound, 1);
          }
          for (var leftShiftSum = 0; leftShiftSum < stride; leftShiftSum++) {
            var neighborOffsetSum = leftShiftSum - halfWindow - 1;
            var precomputedIndex = leftShiftSum + halfWindow;
            if (neighborOffsetSum >= 0) {
              rowAccumulation -= segmentLength;
              bufferRangeAccumulator(scratchRowBuffer, inputHeight, neighborOffsetSum * radius + leftBound, neighborOffsetSum * radius + rightBound, -1);
            }
            if (precomputedIndex < stride) {
              rowAccumulation += segmentLength;
              bufferRangeAccumulator(scratchRowBuffer, inputHeight, precomputedIndex * radius + leftBound, precomputedIndex * radius + rightBound, 1);
            }
            const centerValue = leftFunction(scratchRowBuffer, inputHeight[leftShiftSum * radius + windowSum], rowAccumulation);
            outputBuffer[leftShiftSum * radius + windowSum] = centerValue;
          }
        } else {
          for (var offset = 0; offset < halfSize; offset++) intMatrix[offset].fill(0);
          rowAccumulation = 0;
          var leftBound = windowSum - halfWindow + halfSizeShift;
          var rightBound = windowSum + halfWindow + 1 + halfSizeShift;
          var segmentLength = rightBound - leftBound;
          for (var leftShiftSum = 0; leftShiftSum < halfWindow; leftShiftSum++) {
            rowAccumulation += segmentLength;
            matrixWeightUpdater(intMatrix, inputHeight, leftShiftSum * radius + leftBound, leftShiftSum * radius + rightBound, 1, halfSizeShift);
          }
          for (var leftShiftSum = 0; leftShiftSum < stride; leftShiftSum++) {
            var neighborOffsetSum = leftShiftSum - halfWindow - 1;
            var precomputedIndex = leftShiftSum + halfWindow;
            if (neighborOffsetSum >= 0) {
              rowAccumulation -= segmentLength;
              matrixWeightUpdater(intMatrix, inputHeight, neighborOffsetSum * radius + leftBound, neighborOffsetSum * radius + rightBound, -1, halfSizeShift);
            }
            if (precomputedIndex < stride) {
              rowAccumulation += segmentLength;
              matrixWeightUpdater(intMatrix, inputHeight, precomputedIndex * radius + leftBound, precomputedIndex * radius + rightBound, 1, halfSizeShift);
            }
            for (var offset = 0; offset < halfSizeShift; offset++) {
              const rightNeighborIndex = halfSizeShift - 1 - offset;
              const rightMirrorIndex = halfSizeShift + 1 + offset;
              outputBuffer[leftShiftSum * radius + windowSum + rightNeighborIndex] = rightFunction(intMatrix[halfSizeShift], intMatrix[rightNeighborIndex], inputHeight[leftShiftSum * radius + windowSum + rightNeighborIndex], rowAccumulation);
              outputBuffer[leftShiftSum * radius + windowSum + rightMirrorIndex] = rightFunction(intMatrix[halfSizeShift], intMatrix[rightMirrorIndex], inputHeight[leftShiftSum * radius + windowSum + rightMirrorIndex], rowAccumulation);
            }
            outputBuffer[leftShiftSum * radius + windowSum + halfSizeShift] = leftFunction(intMatrix[halfSizeShift], inputHeight[leftShiftSum * radius + windowSum + halfSizeShift], rowAccumulation);
          }
          windowSum += halfSize - 1;
        }
    }
    function matrixWeightUpdater(matrix, weights, leftIndex, rightIndex, delta, rowCount) {
      const applyTransform = alpha;
      applyTransform(matrix[rowCount - 1], weights[leftIndex - 1], 0, delta);
      applyTransform(matrix[rowCount - 1], weights[rightIndex - 1], 0, -delta);
      applyTransform(matrix[rowCount + 1], weights[rightIndex], 0, delta);
      applyTransform(matrix[rowCount + 1], weights[leftIndex], 0, -delta);
      for (let outerIndex = 1; outerIndex < rowCount; outerIndex++) {
        const rowIndexTop = matrix[rowCount - outerIndex - 1];
        const rowIndexBottom = matrix[rowCount + outerIndex + 1];
        for (let innerIndex = 0; innerIndex <= outerIndex; innerIndex++) {
          applyTransform(rowIndexTop, weights[leftIndex - 1 - innerIndex], 0, delta);
          applyTransform(rowIndexTop, weights[rightIndex - 1 - innerIndex], 0, -delta);
          applyTransform(rowIndexBottom, weights[rightIndex + innerIndex], 0, delta);
          applyTransform(rowIndexBottom, weights[leftIndex + innerIndex], 0, -delta);
        }
      }
      bufferRangeAccumulator(matrix[rowCount], weights, leftIndex, rightIndex, delta);
    }
    function bufferRangeAccumulator(processor, sourceItems, index, endIndex, context) {
      while (index < endIndex) alpha(processor, sourceItems[index++], 0, context);
    }
    function alpha(buffer, word, offset, increment) {
      buffer[offset | word] += increment;
      buffer[offset | 256 | word >>> 4] += increment;
    }
    function histogramRangeFilter(inputMatrix, outputMatrix, matrixWidth, matrixHeight, neighborhoodRadius, modeIndex) {
      let accumulator = 0;
      const histogram = new Int32Array(512);
      const inputNeighborhood = new Int32Array(1 * matrixWidth);
      const rangeBuffer = new Int32Array(512 * matrixWidth);
      const maxZ = Math.min(neighborhoodRadius, matrixWidth);
      const maxS = Math.min(neighborhoodRadius, matrixHeight);
      const weightPreset = [util4.LZ.aF, util4.LZ.QY][modeIndex];
      const presetWeight = weightPreset[0];
      for (var rowIndex = 0; rowIndex < maxS; rowIndex++) rowNeighborApplier(rangeBuffer, inputNeighborhood, inputMatrix, matrixWidth, rowIndex, 1);
      for (var rowIndex = 0; rowIndex < matrixHeight; rowIndex++) {
        if (rowIndex + neighborhoodRadius < matrixHeight) rowNeighborApplier(rangeBuffer, inputNeighborhood, inputMatrix, matrixWidth, rowIndex + neighborhoodRadius, 1);
        if (rowIndex - neighborhoodRadius - 1 >= 0) rowNeighborApplier(rangeBuffer, inputNeighborhood, inputMatrix, matrixWidth, rowIndex - neighborhoodRadius - 1, -1);
        histogram.fill(0);
        accumulator = 0;
        for (var colIndex = 0; colIndex < maxZ; colIndex++) {
          accumulator += inputNeighborhood[colIndex];
          histogramBinCounter(histogram, rangeBuffer, colIndex);
        }
        for (var colIndex = 0; colIndex < matrixWidth; colIndex++) {
          const leftOffset = colIndex - neighborhoodRadius - 1;
          const rightOffset = colIndex + neighborhoodRadius;
          if (leftOffset >= 0 && inputNeighborhood[leftOffset] != 0) {
            accumulator -= inputNeighborhood[leftOffset];
            histogramBinAdjuster(histogram, rangeBuffer, leftOffset);
          }
          if (rightOffset < matrixWidth && inputNeighborhood[rightOffset] != 0) {
            accumulator += inputNeighborhood[rightOffset];
            histogramBinCounter(histogram, rangeBuffer, rightOffset);
          }
          const pixelValue = accumulator == 0 ? 0 : presetWeight(histogram, inputMatrix[rowIndex * matrixWidth + colIndex], accumulator);
          outputMatrix[rowIndex * matrixWidth + colIndex] = pixelValue;
        }
      }
    }
    function rowNeighborApplier(source, outputArray, baseIndex, count, stride, elementValue) {
      const productOffset = stride * count;
      for (let iterationIndex = 0; iterationIndex < count; iterationIndex++) {
        alpha(source, baseIndex[productOffset + iterationIndex], iterationIndex << 9, elementValue);
        outputArray[iterationIndex] += elementValue;
      }
    }
    function histogramBinCounter(outputCounts, sourceBuffer, baseIndex) {
      for (let index = 0; index < 16; index++) {
        const entryValue = sourceBuffer[baseIndex << 9 | 256 | index];
        if (entryValue == 0) continue;
        outputCounts[256 | index] += entryValue;
        const blockOffsetX = index << 4;
        const blockIndex = baseIndex << 9 | blockOffsetX;
        quadVectorAdder(outputCounts, sourceBuffer, blockOffsetX, blockIndex);
        quadVectorAdder(outputCounts, sourceBuffer, blockOffsetX + 4, blockIndex + 4);
        quadVectorAdder(outputCounts, sourceBuffer, blockOffsetX + 8, blockIndex + 8);
        quadVectorAdder(outputCounts, sourceBuffer, blockOffsetX + 12, blockIndex + 12);
      }
    }
    function histogramBinAdjuster(stateBuffer, sourceBuffer, sourceOffset) {
      for (let indexInBlock = 0; indexInBlock < 16; indexInBlock++) {
        const heightValue = sourceBuffer[sourceOffset << 9 | 256 | indexInBlock];
        if (heightValue == 0) continue;
        stateBuffer[256 | indexInBlock] -= heightValue;
        const blockX = indexInBlock << 4;
        const blockAddress = sourceOffset << 9 | blockX;
        quadVectorSubtractor(stateBuffer, sourceBuffer, blockX, blockAddress);
        quadVectorSubtractor(stateBuffer, sourceBuffer, blockX + 4, blockAddress + 4);
        quadVectorSubtractor(stateBuffer, sourceBuffer, blockX + 8, blockAddress + 8);
        quadVectorSubtractor(stateBuffer, sourceBuffer, blockX + 12, blockAddress + 12);
      }
    }
    function quadVectorAdder(destinationArray, sourceArray, destinationOffset, sourceOffset) {
      destinationArray[destinationOffset] += sourceArray[sourceOffset];
      destinationArray[destinationOffset + 1] += sourceArray[sourceOffset + 1];
      destinationArray[destinationOffset + 2] += sourceArray[sourceOffset + 2];
      destinationArray[destinationOffset + 3] += sourceArray[sourceOffset + 3];
    }
    function quadVectorSubtractor(targetArray, sourceArray, targetOffset, sourceOffset) {
      targetArray[targetOffset] -= sourceArray[sourceOffset];
      targetArray[targetOffset + 1] -= sourceArray[sourceOffset + 1];
      targetArray[targetOffset + 2] -= sourceArray[sourceOffset + 2];
      targetArray[targetOffset + 3] -= sourceArray[sourceOffset + 3];
    }
    return result;
  })();
  util4.LZ.MD = 0.5;
  util4.LZ.aF = [function(frequencyTable, ignoredParam, multiplier) {
    const targetValue = ~~(0.5 + util4.LZ.MD * multiplier);
    let cumulativeValue = 0;
    let tableIndex = 256;
    while (cumulativeValue + frequencyTable[tableIndex] < targetValue) cumulativeValue += frequencyTable[tableIndex++];
    tableIndex = tableIndex - 256 << 4;
    while (cumulativeValue < targetValue) cumulativeValue += frequencyTable[tableIndex++];
    return tableIndex - 1;
  }, function(frameBuffer, sourceBuffer, unusedBinding, scaleFactor) {
    const threshold = ~~(0.5 + util4.LZ.MD * scaleFactor);
    let offset = 0;
    let position = 256;
    while (offset + frameBuffer[position] + sourceBuffer[position] < threshold) {
      offset += frameBuffer[position] + sourceBuffer[position];
      position++;
    }
    position = position - 256 << 4;
    while (offset < threshold) {
      offset += frameBuffer[position] + sourceBuffer[position];
      position++;
    }
    return position - 1;
  }];
  util4.LZ.R_ = 100;
  util4.LZ.QY = [function(sourceArray, centerIndex, unusedParam) {
    const radiusScale = util4.LZ.R_;
    let weightedSum = 0;
    let weightSum = 0;
    let startIndex = Math.max(0, centerIndex - radiusScale);
    const endIndexExclusive = Math.min(256, centerIndex + radiusScale + 1);
    while (startIndex < endIndexExclusive) {
      const currentValue = sourceArray[startIndex];
      weightedSum += startIndex * currentValue;
      weightSum += currentValue;
      startIndex++;
    }
    return weightSum == 0 ? 0 : weightedSum / weightSum;
  }, function(sourceA, sourceB, centerIndex, unusedParameter) {
    const halfWindow = util4.LZ.R_;
    let weightedSum = 0;
    let weightSum = 0;
    let startIndex = Math.max(0, centerIndex - halfWindow);
    const endIndexExclusive = Math.min(256, centerIndex + halfWindow + 1);
    while (startIndex < endIndexExclusive) {
      const currentValue = sourceA[startIndex] + sourceB[startIndex];
      weightedSum += startIndex * currentValue;
      weightSum += currentValue;
      startIndex++;
    }
    return weightSum == 0 ? 0 : weightedSum / weightSum;
  }];
}
export {
  NodeQueue,
  absoluteColorMethod,
  adjustmentBuilder,
  adjustmentCatalog,
  binaryResourceCodec,
  bitCountTable,
  curveUtil,
  dimensionIndex,
  effectCatalog,
  entryCodes,
  filterCatalog,
  filterEffectBuffer,
  flameGeometryGenerator,
  flameInput,
  initChunk10,
  initChunk21,
  initChunk6,
  initChunk9,
  logPowerLookup,
  o,
  parseUtil,
  processorConfig,
  regionProcessor,
  setHoistedLoopVarO,
  stepSize
};
