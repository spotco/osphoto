// osphoto-bundle-chunks-sha256: 89b7cf29719dd836880e859703a4848fcaf101f2a7813e84a497a5df0b74c46b
// src/app/tool-controller.ts
import { SwatchPaletteCodec, encodeOptions as encodeOptions2, loadBlobMedia, binaryReader } from "./codecs.js";
import { FontManager } from "./engine.js";
import { KeyboardState as KeyboardState2 } from "./core.js";
import { Rect } from "./core.js";
import { localizationTable as localizationTable2 } from "./core.js";
import { Matrix2D } from "./core.js";
import { Point } from "./core.js";
import { actionDescriptorFactory as actionDescriptorFactory2 } from "./engine.js";
import { adjustmentTypeDefinitions as adjustmentTypeDefinitions2 } from "./engine.js";
import { audioOutputService } from "./engine.js";
import { blendModeHelper } from "./engine.js";
import { brushPresetFactory } from "./engine.js";
import { layerEffectProcessor } from "./engine.js";
import { Layer as Layer2 } from "./engine.js";
import { EditorDocument as EditorDocument2 } from "./engine.js";
import { pathRasterizer } from "./engine.js";
import { scriptEvaluator } from "./engine.js";
import { sourceData } from "./engine.js";
import { textLayoutEngine } from "./engine.js";
import { TextLayout } from "./engine.js";
import { setTime } from "./engine.js";
import { toolIdentifiers as toolIdentifiers2 } from "./engine.js";
import { util } from "./engine.js";
import { webglState as webglState2 } from "./engine.js";
import { binaryResourceCodec } from "./filters.js";
import { TransformTool as TransformTool2 } from "./tools.js";
import { DockedPanelBase } from "./ui.js";
import { toolOptionPanel } from "./ui.js";
import { exportFormatEncoder, FileIoController } from "./ui.js";
import { selectionData as selectionData2 } from "./ui.js";
import { Storage as Storage2 } from "./ui.js";
import { CustomShapeToolOptions, RotateViewTool, actionFactory, actionHandler, brush, brushPrototype, brushTool, brushToolClass, brushToolFactory, commitTarget, createTool, customShapeTool, handler, healingBrushImplementation, lassoTool, lassoToolPrototype, objectSelectionTool, paintbrushVariant, patchPanel, penToolFactory, presetTool, quickSelectTool, rectangleToolFactory, renderer, selectionHandler, selectionTool, settingsPanel, shapeTool, smudgeToolClass, targetTool, toolClass, toolConfig, toolCtor, toolDefinition, toolEntry, toolFactory, toolFactoryFn, toolHandler, toolId, toolIdentifier, toolImplementation, toolOptionKey, toolProvider, toolRegistryEntry, toolSelectionType, toolTarget, toolType, toolVariant } from "./ui.js";
import { ContextMenu as ContextMenu2, dom as dom2, AppMessages as AppMessages2, AppEvent as AppEvent2, themeVars as themeVars2 } from "./ui.js";
import { SelectTool, ToolConstructor, messageQueue, nameWindowConfig, notificationCenter, targetHandler, toolActionHandler, toolImpl, toolOptionHandler, toolRegistryValue, toolconfPanel, transformSelectionTool } from "./ui.js";

// src/app/app-chrome-and-boot.ts
import { encodeOptions } from "./codecs.js";
import { KeyboardState } from "./core.js";
import { localizationTable } from "./core.js";
import { actionDescriptorFactory } from "./engine.js";
import { adjustmentTypeDefinitions } from "./engine.js";
import { Layer } from "./engine.js";
import { EditorDocument } from "./engine.js";
import { toolIdentifiers } from "./engine.js";
import { webglState } from "./engine.js";
import { filterCatalog } from "./filters.js";
import { TransformTool } from "./tools.js";
import { viewModel } from "./ui.js";
import { applyLayerEffects } from "./ui.js";
import { AdjustmentsPanel, AlignPanel, BrushPanelItem, ColorHsbPanel, CssPanel, HistogramPanel, HistoryPanel, InfoPanel, LayerStylesPanel, PathsPanel, actionPanel, currentTarget, glyphIndices, panel, panelRenderer, toolTypeCodes } from "./ui.js";
import { ArtboardPanel, LayerCompsPanel, NavigatorPanel, NotesPanel, PathfinderPanel, ToolPresetsPanel, VectorInfoPanel, pluginPanelComponent } from "./ui.js";
import { FilterEditorPanel } from "./ui.js";
import { LayersDockPanel, panelModel, selectionData } from "./ui.js";
import { Storage } from "./ui.js";
import { getTransform } from "./ui.js";
import { AppMessages, themeVars } from "./ui.js";
import { hasCompleteSettings, productVariant } from "./core.js";
import { scrollbarPanel, ResizablePanel, highlightValue, pluginEntry, onRangeAppend, toolbarButton, toolContext, contextValue } from "./ui.js";
function bootApp() {
  pluginEntry.Jx = [
    [{
      NX: new actionPanel(),
      My: 3
    }, {
      NX: new AdjustmentsPanel(),
      My: 1
    }, {
      NX: new BrushPanelItem(),
      My: 4
    }, {
      NX: new currentTarget(),
      My: 2
    }, {
      NX: new panelRenderer(true),
      My: 5
    }, {
      NX: new toolTypeCodes(true),
      My: 5
    }, {
      NX: new ColorHsbPanel(),
      My: 0
    }, {
      NX: new glyphIndices(),
      My: 5
    }, {
      NX: new HistogramPanel(),
      My: 3
    }, {
      NX: new HistoryPanel(),
      My: 0
    }, {
      NX: new InfoPanel(),
      My: 3
    }, {
      NX: new selectionData(),
      My: 2
    }, {
      NX: new LayerCompsPanel(),
      My: 4
    }, {
      NX: new NavigatorPanel(),
      My: 3
    }, {
      NX: new NotesPanel(),
      My: 5
    }, {
      NX: new panelRenderer(false),
      My: 5
    }, {
      NX: new PathsPanel(),
      My: 2
    }, {
      NX: new LayersDockPanel(),
      My: 3
    }, {
      NX: new LayerStylesPanel(),
      My: 1
    }, {
      NX: new panel(),
      My: 0
    }, {
      NX: new ToolPresetsPanel(),
      My: 5
    }, {
      NX: new VectorInfoPanel(),
      My: 4
    }, {
      NX: new CssPanel(),
      My: 6,
      B_: true
    }],
    [{
      NX: new AlignPanel(),
      My: 3
    }, {
      NX: new ArtboardPanel(),
      My: 5
    }, {
      NX: new panelRenderer(true),
      My: 5
    }, {
      NX: new panelRenderer(false),
      My: 5
    }, {
      NX: new VectorInfoPanel(),
      My: 4
    }, {
      NX: new glyphIndices(),
      My: 5
    }, {
      NX: new HistoryPanel(),
      My: 0
    }, {
      NX: new selectionData(),
      My: 2
    }, {
      NX: new PathfinderPanel(),
      My: 6
    }, {
      NX: new CssPanel(),
      My: 6,
      B_: true
    }]
  ][productVariant];
  pluginEntry.Jx.push({
    NX: new panelModel(),
    My: 6,
    B_: true
  }, {
    NX: new pluginPanelComponent(),
    My: 6,
    B_: true
  });
  toolContext.data = (function() {
    let item;
    let items;
    let record;
    let push;
    const alpha = KeyboardState;
    const profileIndexStateList = alpha.CTRL;
    const profileIndexRefList = alpha.SHIFT;
    const presetModeRefList = alpha.ALT;
    const alphaState = function(objectCandidate) {
      return {
        d: objectCandidate != null && objectCandidate.selectedLayerIndices.length != 0
      };
    };
    const hasSource = function(source) {
      return {
        d: source != null
      };
    };
    const scheduleEnabled = function(scheduleTime) {
      return {
        d: scheduleTime != null && scheduleTime.requireSingleEditableLayer(false)
      };
    };
    const eventFlag = function(frame) {
      return {
        d: frame != null && frame.requireSingleEditableLayer(false) && !frame.layers[frame.selectedLayerIndices[0]].boundsRect.isEmpty()
      };
    };
    const itemFlag = function(candidate) {
      return {
        d: candidate != null && candidate.selectedLayerIndices.length != 0 && candidate.layers[candidate.selectedLayerIndices[0]].layerExtraData.vmsk != null
      };
    };
    const entries = toolContext.buildClipboardEditMenuEntries(true);
    const profileIndex = [];
    const selectionList = [];
    const assignmentData = [];
    const profileType = "assignProfile";
    const converterMode = "convertToProfile";
    const presenceCheck = function(ays, expectedAys, expectedAysResult) {
      return {
        BK: ays != null && ays.getStandardColorProfileIndex() == expectedAysResult,
        d: true
      };
    };
    for (item = 0; item < EditorDocument.iY.length; item++) {
      const profileConverter = EditorDocument.iY[item];
      profileIndex.push({
        name: profileConverter,
        evaluateMenuState: presenceCheck
      });
      const historyBatch = {
        classID: profileType,
        null: actionDescriptorFactory.createObjectReference("Dcmn", true)
      };
      historyBatch.profile = {
        t: "TEXT",
        v: EditorDocument.y5[item]
      };
      const subExpression = {
        classID: converterMode,
        null: actionDescriptorFactory.createObjectReference("Dcmn", true)
      };
      subExpression.T = {
        t: "TEXT",
        v: EditorDocument.y5[item]
      };
      selectionList.push({
        s: AppMessages.E.FB,
        M: {
          v3: profileType,
          Kg: historyBatch
        }
      });
      assignmentData.push({
        s: AppMessages.E.FB,
        M: {
          v3: converterMode,
          Kg: subExpression
        }
      });
    }
    items = [{
      name: [0, 0],
      items: [{
        name: [5, 3],
        XS: [presetModeRefList, profileIndexStateList, alpha._u],
        title: [11, 7],
        gV: true
      }, {
        name: [1, 0],
        XS: [profileIndexStateList, alpha.Sz],
        gV: true
      }, {
        name: [1, 11],
        gV: true,
        evaluateMenuState: hasSource
      }, {
        name: [
          "VAR0 VAR1",
          [1, 0],
          [0, 14]
        ],
        _b: true,
        sub: [{
          name: "From Any Folder"
        }, {
          name: [1, 19, 1],
          gV: true,
          XS: [presetModeRefList, profileIndexStateList, alpha.Sz]
        }, {
          name: [11, 0],
          gV: true
        }]
      }, {
        name: "Save ...",
        XS: [profileIndexStateList, alpha.ub],
        evaluateMenuState: function(storageItem, save) {
          let displayLabel = localizationTable.get([1, 2]);
          let flag = true;
          if (storageItem) {
            if (storageItem.parsedDocFieldState) displayLabel += " (" + localizationTable.get([6, 7, 1]) + ")";
            if (storageItem.oq) displayLabel += " (" + Storage.list[storageItem.oq[0]][0] + ")";
            flag = encodeOptions.To.indexOf(storageItem.sourceFileFormat) != -1;
            if (productVariant == 1) flag = storageItem.sourceFileFormat == "ai";
          }
          return {
            d: storageItem != null && (storageItem.oq != null || storageItem.nativeFileHandle != null && flag || storageItem.parsedDocFieldState != null || storageItem.activeSmartObjectRef != null && storageItem.activeSmartObjectRef.uK != null || save.ov.save != null),
            kP: displayLabel
          };
        }
      }, {
        name: [
          [1, 3],
          "Save as AI"
        ][productVariant],
        evaluateMenuState: function(leftOperand, rightOperand) {
          return {
            d: leftOperand != null && rightOperand.h6
          };
        }
      }, {
        name: [
          "VAR0 VAR1",
          [1, 2],
          [0, 14]
        ],
        evaluateMenuState: hasSource,
        sub: [{
          name: ["VAR0 VAR1", productVariant == 0 ? "PSD" : "AI", [1, 19, 2]],
          evaluateMenuState: function(nullableInput, sourceObject) {
            return {
              d: nullableInput != null && sourceObject.h6
            };
          }
        }, {
          name: ["VAR0 PSD/PSB", [1, 2]],
          gV: true,
          evaluateMenuState: function(candidateValue, candidateMetadata) {
            return {
              d: productVariant == 0 && candidateValue != null && candidateMetadata.h6
            };
          }
        }]
      }, {
        name: [1, 8],
        evaluateMenuState: hasSource,
        sub: (function() {
          let item2;
          const entries2 = encodeOptions.getAvailableEncodeFormats(0);
          const push2 = [];
          for (item2 = 0; item2 < entries2.length; item2++) push2.push({
            name: entries2[item2],
            XS: "." + entries2[item2].toLowerCase()
          });
          push2.push({
            name: [0, 14],
            sub: (function() {
              const entries3 = encodeOptions.getAvailableEncodeFormats(1);
              const pushValue = [];
              for (let item3 = 0; item3 < entries3.length; item3++) pushValue.push({
                name: entries3[item3],
                XS: "." + entries3[item3].toLowerCase()
              });
              return pushValue;
            })()
          });
          return push2;
        })()
      }, {
        name: [1, 4],
        gV: true,
        evaluateMenuState: hasSource,
        _b: true,
        XS: [profileIndexStateList, alpha.Jx]
      }, {
        name: [1, 9],
        gV: true,
        evaluateMenuState: hasSource
      }, {
        name: "Export Color Lookup",
        gV: true,
        evaluateMenuState: hasSource,
        _b: true
      }, {
        name: [1, 14],
        gV: true,
        evaluateMenuState: hasSource,
        _b: true
      }, {
        name: [1, 17],
        sub: [{
          name: "Batch",
          gV: true
        }, {
          name: "PDF Presentation",
          gV: true
        }, {
          name: "Convert Formats",
          gV: true
        }, {
          name: "Generate Mockups",
          gV: true,
          evaluateMenuState: hasSource
        }, {
          name: "Resize Images",
          gV: true,
          _b: true
        }, {
          name: "Crop and Straighten Photos",
          evaluateMenuState: hasSource
        }]
      }, {
        name: [1, 10],
        gV: true
      }],
      sB: [{
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "newproject"
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m.Ay
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m.Ay,
          anU: true
        }
      }, {
        sub: [{
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.Ay,
            undoSnapshotJson: true
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m._a,
            dm: "storwindow",
            symmetryAngleCount: 0
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m._a,
            dm: "camera"
          }
        }]
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m.Y0
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m.oL
        }
      }, {
        sub: [{
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m._a,
            dm: "storwindow",
            symmetryAngleCount: 1
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m._a,
            dm: "savepsb"
          }
        }]
      }, {
        sub: (function() {
          const items2 = encodeOptions.getAvailableEncodeFormats(0);
          const commands = [];
          for (let itemIndex = 0; itemIndex < items2.length; itemIndex++) commands.push({
            s: AppMessages.E.b,
            M: {
              S: AppMessages.m._a,
              dm: "saveforweb",
              cr: itemIndex
            }
          });
          commands.push({
            sub: (function() {
              const entriesCount = encodeOptions.getAvailableEncodeFormats(0).length;
              const entries2 = encodeOptions.getAvailableEncodeFormats(1);
              const push2 = [];
              for (let item2 = 0; item2 < entries2.length; item2++) push2.push({
                s: AppMessages.E.b,
                M: {
                  S: AppMessages.m._a,
                  dm: "saveforweb",
                  cr: entriesCount + item2
                }
              });
              return push2;
            })()
          });
          return commands;
        })()
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "saveforweb",
          cr: 3,
          aj4: true
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "eassets"
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "exlut"
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "finfo"
        }
      }, {
        sub: [{
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m._a,
            dm: "batch"
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m._a,
            dm: "pdfpres"
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m._a,
            dm: "cformat"
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m._a,
            dm: "mockups"
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m._a,
            dm: "resize"
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.cropToolId,
          M: {
            S: "cropAndStr"
          }
        }]
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "script"
        }
      }]
    }, {
      name: [0, 1],
      items: [{
        name: [2, 8],
        evaluateMenuState: hasSource
      }, {
        name: [2, 0],
        evaluateMenuState: hasSource,
        XS: [profileIndexRefList, profileIndexStateList, alpha.zZ]
      }, {
        name: [2, 1],
        evaluateMenuState: hasSource,
        XS: [profileIndexStateList, alpha.zZ],
        _b: true
      }, {
        name: [2, 11],
        XS: [profileIndexRefList, profileIndexStateList, alpha.dx],
        _b: true,
        gV: true,
        evaluateMenuState: function(options, target) {
          return {
            d: viewModel.isFadeTargetCompatible(options) && target.activeToolCode != TransformTool.Rz
          };
        }
      }, entries[0][0], entries[0][1], {
        name: [5, 7],
        XS: [profileIndexRefList, profileIndexStateList, alpha.ia],
        evaluateMenuState: function(source) {
          return {
            d: source != null && source.activeSelection != null
          };
        }
      }, entries[0][2], entries[0][3], {
        name: [2, 3],
        evaluateMenuState: scheduleEnabled,
        gV: true,
        XS: [profileIndexRefList, alpha.a6X]
      }, {
        name: [14, 9],
        evaluateMenuState: scheduleEnabled,
        gV: true,
        _b: true
      }, {
        name: [10, 48],
        evaluateMenuState: scheduleEnabled
      }, {
        name: [10, 46],
        evaluateMenuState: function(documentState) {
          return {
            d: TransformTool.s0.isTransformSelectionCompatible(documentState)
          };
        }
      }, {
        name: "Perspective Warp",
        evaluateMenuState: function(inputPath) {
          return {
            d: TransformTool.s0.isTransformSelectionCompatible(inputPath)
          };
        }
      }, {
        name: [10, 16],
        evaluateMenuState: hasSource,
        XS: [presetModeRefList, profileIndexStateList, alpha.e1]
      }, {
        name: [2, 4],
        evaluateMenuState: hasSource,
        sub: getTransform.buildTransformMenuDefinitions()
      }, {
        name: [2, 10, 1],
        evaluateMenuState: hasSource
      }, {
        name: [2, 10, 0],
        evaluateMenuState: hasSource,
        _b: true
      }, {
        name: "Assign Profile",
        sub: profileIndex
      }, {
        name: "Convert to Profile",
        sub: profileIndex,
        _b: true
      }, {
        name: [12, 87],
        evaluateMenuState: hasSource,
        sub: [{
          name: [12, 62],
          evaluateMenuState: hasSource
        }, {
          name: [9, 3],
          evaluateMenuState: hasSource
        }, {
          name: [10, 31],
          evaluateMenuState: function(source) {
            return {
              d: source != null && source.collectLayerEntries()[1].length != 0
            };
          }
        }]
      }, {
        name: [1, 15],
        gV: true
      }, {
        name: [12, 79],
        gV: true,
        XS: [profileIndexStateList, alpha.oT]
      }, {
        name: [1, 13],
        gV: true
      }],
      sB: [{
        s: AppMessages.E.B,
        U: TransformTool.historyPanelId,
        M: {
          S: "h_undoredo"
        }
      }, {
        s: AppMessages.E.B,
        U: TransformTool.historyPanelId,
        M: {
          S: "h_stepfwd"
        }
      }, {
        s: AppMessages.E.B,
        U: TransformTool.historyPanelId,
        M: {
          S: "h_stepbck"
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "afw_fade"
        }
      }, entries[1][0], entries[1][1], {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m.X9,
          Nl: true
        }
      }, entries[1][2], entries[1][3], {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "fill"
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "stroke"
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m.hF,
          U: TransformTool.Bf
        }
      }, {
        s: AppMessages.E.B,
        U: TransformTool.qg,
        M: {
          S: "start",
          activeFilterCode: "rigidTransform"
        }
      }, {
        s: AppMessages.E.B,
        U: TransformTool.qg,
        M: {
          S: "start",
          activeFilterCode: "perspectiveWarpTransform"
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m.hF,
          U: TransformTool.Rz
        }
      }, {
        sub: getTransform.buildTransformSubmenuItems()
      }, {
        s: AppMessages.E.FB,
        M: {
          v3: "align",
          Kg: {
            classID: "null",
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
            Usng: {
              t: "enum",
              v: {
                ADSt: "ADSContent"
              }
            },
            alignToCanvas: {
              t: "bool",
              v: false
            },
            Aply: {
              t: "enum",
              v: {
                projection: "Auto"
              }
            },
            vignette: {
              t: "bool",
              v: false
            },
            radialDistort: {
              t: "bool",
              v: false
            }
          }
        }
      }, {
        s: AppMessages.E.B,
        U: TransformTool.layersPanelId,
        M: {
          S: Layer.ayO
        }
      }, {
        sub: selectionList
      }, {
        sub: assignmentData
      }, {
        sub: [{
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.Rx,
            GJ: 0
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.Rx,
            GJ: 1
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.Rx,
            GJ: 2
          }
        }]
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "pmanager"
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "preferences"
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "locstor"
        }
      }]
    }, {
      name: [0, 2],
      items: [{
        name: [12, 36],
        evaluateMenuState: hasSource,
        _b: true,
        sub: [{
          name: "RGB",
          evaluateMenuState: function(payload) {
            if (payload == null) return {
              d: false
            };
            return {
              BK: payload.docExtraData.fcmy == null,
              d: true
            };
          }
        }, {
          name: "CMYK",
          _b: true,
          evaluateMenuState: function(add) {
            if (add == null) return {
              d: false
            };
            return {
              BK: add.docExtraData.fcmy != null,
              d: add.depth != 32
            };
          }
        }].concat(hasCompleteSettings ? [{
          name: "8 Bits/Channel",
          evaluateMenuState: function(depth) {
            if (depth == null) return {
              d: false
            };
            return {
              BK: depth.depth == 8,
              d: true
            };
          }
        }, {
          name: "16 Bits/Channel",
          evaluateMenuState: function(depthValue) {
            if (depthValue == null) return {
              d: false
            };
            return {
              BK: depthValue.depth == 16,
              d: true
            };
          }
        }, {
          name: "32 Bits/Channel",
          evaluateMenuState: function(resourceDepth) {
            if (resourceDepth == null) return {
              d: false
            };
            return {
              BK: resourceDepth.depth == 32,
              d: resourceDepth.docExtraData.fcmy != 1
            };
          }
        }] : [])
      }, {
        name: [3],
        evaluateMenuState: hasSource,
        _b: true,
        sub: (function() {
          const push2 = [];
          for (const key in adjustmentTypeDefinitions.names) {
            push2.push({
              name: adjustmentTypeDefinitions.names[key],
              gV: FilterEditorPanel[key] != null,
              XS: adjustmentTypeDefinitions.keys[key],
              _b: adjustmentTypeDefinitions.aeq.indexOf(key) != -1
            });
            if (key == "selc") {
              push2.push({
                name: [
                  "VAR0/VAR1",
                  [19, 6, 0],
                  [19, 6, 2]
                ],
                gV: true,
                _b: true
              });
              push2.push({
                name: [19, 7, 0],
                XS: [profileIndexStateList, profileIndexRefList, alpha.U7],
                evaluateMenuState: scheduleEnabled
              });
              push2.push({
                name: [4, 18],
                gV: true,
                evaluateMenuState: scheduleEnabled
              });
            }
          }
          return push2;
        })()
      }, {
        name: [4, 16, 0],
        evaluateMenuState: scheduleEnabled
      }, {
        name: [4, 16, 1],
        evaluateMenuState: scheduleEnabled
      }, {
        name: [4, 16, 2],
        evaluateMenuState: scheduleEnabled,
        _b: true
      }, {
        name: [11, 11, 1],
        evaluateMenuState: eventFlag,
        gV: true
      }, {
        name: [11, 11, 0],
        evaluateMenuState: eventFlag,
        gV: true
      }, {
        name: "Wavelet Decompose",
        evaluateMenuState: eventFlag,
        _b: true
      }, {
        name: [11, 3],
        evaluateMenuState: hasSource,
        gV: true,
        XS: [presetModeRefList, profileIndexStateList, alpha.ia]
      }, {
        name: [11, 10],
        evaluateMenuState: hasSource,
        gV: true,
        XS: [presetModeRefList, profileIndexStateList, alpha.xs]
      }, {
        name: [2, 4],
        evaluateMenuState: hasSource,
        sub: [{
          name: ["VAR0 90° ↻", [2, 5]]
        }, {
          name: ["VAR0 90° ↺", [2, 5]]
        }, {
          name: ["VAR0 180°", [2, 5]]
        }, {
          name: [
            [2, 6],
            [22, 4, 2]
          ]
        }, {
          name: [
            [2, 6],
            [22, 4, 3]
          ]
        }]
      }, {
        name: [11, 12, 1],
        evaluateMenuState: function(source) {
          return {
            d: source != null && source.activeSelection != null
          };
        }
      }, {
        name: [11, 12, 0],
        evaluateMenuState: hasSource,
        XS: [profileIndexStateList, alpha.kT],
        gV: true
      }, {
        name: [11, 12, 2],
        evaluateMenuState: hasSource,
        _b: true
      }, {
        name: [12, 53],
        evaluateMenuState: hasSource
      }, {
        name: [2, 12],
        evaluateMenuState: scheduleEnabled,
        gV: true,
        _b: true
      }, {
        name: [2, 14],
        evaluateMenuState: hasSource,
        gV: true
      }],
      sB: [{
        sub: [{
          s: AppMessages.E.B,
          U: TransformTool.moveToolId,
          M: {
            S: "fcmy",
            n: 0
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.moveToolId,
          M: {
            S: "fcmy",
            n: 1
          }
        }, {
          s: AppMessages.E.FB,
          M: {
            v3: "convertMode",
            Kg: {
              classID: "CnvM",
              Dpth: {
                t: "long",
                v: 8
              },
              Mrge: {
                t: "bool",
                v: false
              }
            }
          }
        }, {
          s: AppMessages.E.FB,
          M: {
            v3: "convertMode",
            Kg: {
              classID: "CnvM",
              Dpth: {
                t: "long",
                v: 16
              },
              Mrge: {
                t: "bool",
                v: false
              }
            }
          }
        }, {
          s: AppMessages.E.FB,
          M: {
            v3: "convertMode",
            Kg: {
              classID: "CnvM",
              Dpth: {
                t: "long",
                v: 32
              },
              Mrge: {
                t: "bool",
                v: false
              }
            }
          }
        }]
      }, {
        sub: (function() {
          const push2 = [];
          for (const nameKey in adjustmentTypeDefinitions.names) {
            push2.push({
              s: AppMessages.E.B,
              U: TransformTool.yc,
              M: {
                S: "start",
                Ma: nameKey
              }
            });
            if (nameKey == "selc") {
              push2.push({
                s: AppMessages.E.B,
                U: TransformTool.qg,
                M: {
                  S: "start",
                  activeFilterCode: "adaptCorrect"
                }
              });
              push2.push({
                s: AppMessages.E.FB,
                M: {
                  v3: "desaturate"
                }
              });
              push2.push({
                s: AppMessages.E.B,
                U: TransformTool.yc,
                M: {
                  S: "start",
                  Ma: "matc"
                }
              });
            }
          }
          return push2;
        })()
      }, {
        s: AppMessages.E.FB,
        M: {
          v3: "levels",
          Kg: {
            classID: "Lvls",
            Auto: {
              t: "bool",
              v: true
            }
          }
        }
      }, {
        s: AppMessages.E.FB,
        M: {
          v3: "levels",
          Kg: {
            classID: "Lvls",
            AuCo: {
              t: "bool",
              v: true
            }
          }
        }
      }, {
        s: AppMessages.E.FB,
        M: {
          v3: "levels",
          Kg: {
            classID: "Lvls",
            autoBlackWhite: {
              t: "bool",
              v: true
            },
            autoNeutrals: {
              t: "bool",
              v: true
            }
          }
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "rcolors"
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "vbitmap"
        }
      }, {
        s: AppMessages.E.B,
        U: TransformTool.layersPanelId,
        M: {
          S: Layer.a3g
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "csize"
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "isize"
        }
      }, {
        sub: [{
          s: AppMessages.E.FB,
          M: TransformTool.TransformTool.buildTransformEvent(true, 90)
        }, {
          s: AppMessages.E.FB,
          M: TransformTool.TransformTool.buildTransformEvent(true, -90)
        }, {
          s: AppMessages.E.FB,
          M: TransformTool.TransformTool.buildTransformEvent(true, -180)
        }, {
          s: AppMessages.E.FB,
          M: TransformTool.TransformTool.buildTransformEvent(false, "Hrzn")
        }, {
          s: AppMessages.E.FB,
          M: TransformTool.TransformTool.buildTransformEvent(false, "Vrtc")
        }]
      }, {
        s: AppMessages.E.FB,
        M: {
          v3: "crop",
          Kg: {
            __name: "Crop",
            classID: "Crop"
          }
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "trim"
        }
      }, {
        s: AppMessages.E.FB,
        M: {
          v3: "revealAll",
          Kg: {
            classID: "RvlA"
          }
        }
      }, {
        s: AppMessages.E.FB,
        M: {
          v3: "duplicate",
          Kg: {
            classID: "Dplc",
            null: actionDescriptorFactory.createObjectReference("Dcmn", true)
          }
        }
      }, {
        s: AppMessages.E.B,
        U: TransformTool.yc,
        M: {
          S: "start",
          Ma: "aply"
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "varsdats"
        }
      }]
    }, {
      name: [0, 3],
      items: [{
        name: [5, 3],
        evaluateMenuState: hasSource,
        sub: [{
          name: [0, 3],
          XS: [profileIndexRefList, profileIndexStateList, alpha._u]
        }, {
          name: [0, 4]
        }, {
          name: [1, 16, 0],
          gV: true
        }, {
          name: [1, 16, 3],
          gV: true,
          _b: true
        }, {
          name: [6, 49, 0],
          XS: [profileIndexStateList, alpha.Rd]
        }, {
          name: [6, 49, 1],
          XS: [profileIndexRefList, profileIndexStateList, alpha.Rd],
          evaluateMenuState: function(objectToValidate) {
            return {
              d: objectToValidate != null && objectToValidate.activeSelection != null && objectToValidate.requireSingleEditableLayer(false)
            };
          }
        }]
      }, {
        name: [6, 0],
        evaluateMenuState: alphaState
      }, {
        name: [11, 4],
        evaluateMenuState: alphaState
      }, {
        name: [5, 4],
        evaluateMenuState: alphaState,
        _b: true
      }, {
        name: "Text",
        evaluateMenuState: function(frame) {
          return {
            d: frame != null && frame.selectedLayerIndices.length != 0 && frame.layers[frame.selectedLayerIndices[0]].layerExtraData.TySh != null
          };
        },
        sub: [{
          name: [6, 40]
        }]
      }, {
        name: [11, 6],
        evaluateMenuState: alphaState,
        _b: true,
        sub: applyLayerEffects.buildLayerEffectsMenuItems(true)
      }, {
        name: [6, 48, 1],
        evaluateMenuState: hasSource,
        sub: [{
          name: [6, 48, 0, 0]
        }, {
          name: [6, 48, 0, 1]
        }, {
          name: [6, 48, 0, 2]
        }]
      }, {
        name: [6, 1],
        evaluateMenuState: hasSource,
        _b: true,
        sub: applyLayerEffects.buildLayerCreationMenuItems()
      }, {
        name: [6, 2],
        evaluateMenuState: hasSource,
        sub: [{
          name: [6, 4],
          evaluateMenuState: function(source) {
            return {
              d: source != null && source.selectedLayerIndices.length != 0 && source.layers[source.selectedLayerIndices[0]].getActiveMask() == null
            };
          }
        }, {
          name: [6, 5, 0],
          evaluateMenuState: function(inputRecord) {
            return {
              d: inputRecord != null && inputRecord.selectedLayerIndices.length != 0 && inputRecord.layers[inputRecord.selectedLayerIndices[0]].getActiveMask() == null
            };
          }
        }, {
          name: [6, 5, 1],
          evaluateMenuState: function(candidate) {
            return {
              d: candidate != null && candidate.selectedLayerIndices.length != 0 && candidate.layers[candidate.selectedLayerIndices[0]].getActiveMask() == null && candidate.activeSelection != null
            };
          }
        }, {
          name: [6, 5, 2],
          evaluateMenuState: function(item2) {
            return {
              d: item2 != null && item2.selectedLayerIndices.length != 0 && item2.layers[item2.selectedLayerIndices[0]].getActiveMask() == null && item2.activeSelection != null
            };
          }
        }, {
          name: [6, 5, 3],
          evaluateMenuState: function(candidate) {
            return {
              d: candidate != null && candidate.selectedLayerIndices.length != 0 && candidate.layers[candidate.selectedLayerIndices[0]].getActiveMask() == null
            };
          },
          _b: true
        }, {
          name: [5, 4],
          evaluateMenuState: function(object) {
            return {
              d: object != null && object.selectedLayerIndices.length != 0 && object.layers[object.selectedLayerIndices[0]].getActiveMask() != null
            };
          }
        }, {
          name: [5, 8],
          evaluateMenuState: function(source) {
            return {
              d: source != null && source.selectedLayerIndices.length != 0 && source.layers[source.selectedLayerIndices[0]].getActiveMask() != null && source.requireSingleEditableLayer(false, true)
            };
          }
        }, {
          name: [
            "VAR0/VAR1",
            [5, 5],
            [5, 6]
          ],
          evaluateMenuState: function(frame) {
            return {
              d: frame != null && frame.selectedLayerIndices.length != 0 && frame.layers[frame.selectedLayerIndices[0]].getActiveMask() != null
            };
          }
        }]
      }, {
        name: [6, 3],
        evaluateMenuState: hasSource,
        sub: [{
          name: [6, 4],
          evaluateMenuState: function(object) {
            return {
              d: object != null && object.selectedLayerIndices.length != 0 && object.layers[object.selectedLayerIndices[0]].layerExtraData.vmsk == null
            };
          }
        }, {
          name: [6, 5, 0],
          evaluateMenuState: function(objectCandidate) {
            return {
              d: objectCandidate != null && objectCandidate.selectedLayerIndices.length != 0 && objectCandidate.layers[objectCandidate.selectedLayerIndices[0]].layerExtraData.vmsk == null
            };
          }
        }, {
          name: [12, 76, 7],
          evaluateMenuState: function(source) {
            return {
              d: source != null && source.selectedLayerIndices.length != 0 && source.layers[source.selectedLayerIndices[0]].layerExtraData.vmsk == null
            };
          },
          _b: true
        }, {
          name: [5, 4],
          evaluateMenuState: itemFlag
        }, {
          name: [
            "VAR0/VAR1",
            [5, 5],
            [5, 6]
          ],
          evaluateMenuState: itemFlag
        }]
      }, selectionData.buildClippingMaskMenuItem(true), toolContext.buildLayerCopyPayload(true), {
        name: [6, 8],
        evaluateMenuState: selectionData.canRasterizeSelectedLayer
      }, {
        name: [6, 34],
        _b: true,
        evaluateMenuState: function(source) {
          if (source == null || source.selectedLayerIndices.length == 0) return {
            d: false
          };
          const record2 = source.layers[source.selectedLayerIndices[0]];
          return {
            d: record2.layerExtraData.lmfx != null && !record2.isLayerGroup()
          };
        }
      }, {
        name: [6, 9],
        evaluateMenuState: hasSource,
        _b: true,
        XS: [profileIndexStateList, alpha.ib]
      }, {
        name: [6, 55],
        evaluateMenuState: hasSource,
        sub: [{
          name: [6, 56, 0],
          XS: [profileIndexRefList, profileIndexStateList, alpha.Xl]
        }, {
          name: [6, 56, 1],
          XS: [profileIndexStateList, alpha.Xl]
        }, {
          name: [6, 56, 2],
          XS: [profileIndexStateList, alpha.$S]
        }, {
          name: [6, 56, 3],
          XS: [profileIndexRefList, profileIndexStateList, alpha.$S]
        }]
      }, {
        name: "Combine Shapes",
        evaluateMenuState: hasSource,
        _b: true,
        sub: [{
          name: [18, 1],
          fj: "set/union"
        }, {
          name: [18, 2],
          fj: "set/difference"
        }, {
          name: [18, 3],
          fj: "set/intersection"
        }, {
          name: [18, 4],
          fj: "set/xor"
        }]
      }, {
        name: [6, 58],
        evaluateMenuState: hasSource,
        _b: true,
        sub: [{
          name: ["Make Frames"]
        }, {
          name: ["Unmake Frames"]
        }, {
          name: [18, 5]
        }]
      }, {
        name: [6, 12, 0],
        XS: [profileIndexStateList, alpha.E],
        evaluateMenuState: selectionData.getMergeLayersMenuState
      }, {
        name: [6, 12, 1],
        evaluateMenuState: hasSource
      }, {
        name: [2, 13],
        evaluateMenuState: hasSource
      }],
      sB: [{
        sub: [{
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.makeLayer
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.makeLayerGroup
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m._a,
            dm: "newartb",
            symmetryAngleCount: 0
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m._a,
            dm: "newartb",
            symmetryAngleCount: 1
          }
        }, {
          s: AppMessages.E.FB,
          M: {
            v3: "copyToLayer"
          }
        }, {
          s: AppMessages.E.FB,
          M: {
            v3: "cutToLayer"
          }
        }]
      }, {
        s: AppMessages.E.B,
        U: TransformTool.layersPanelId,
        M: {
          S: Layer.kL
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "duplinto"
        }
      }, {
        s: AppMessages.E.B,
        U: TransformTool.layersPanelId,
        M: {
          S: Layer.lD
        }
      }, {
        sub: [{
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.Bh
          }
        }]
      }, {
        sub: applyLayerEffects.buildLayerEffectsMenuActions(true)
      }, {
        sub: [{
          s: AppMessages.E.B,
          U: TransformTool.rectangleToolId,
          M: {
            S: "newfill",
            EX: 0
          }
        }, {
          s: AppMessages.E.FB,
          M: TransformTool.ShapeToolBase.buildShapeLayerAction(1)
        }, {
          s: AppMessages.E.FB,
          M: TransformTool.ShapeToolBase.buildShapeLayerAction(2)
        }]
      }, {
        sub: applyLayerEffects.buildLayerCreationActions()
      }, {
        sub: [{
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.n9,
            symmetryAngleCount: "RvlA"
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.n9,
            symmetryAngleCount: "HdAl"
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.n9,
            symmetryAngleCount: "RvlS"
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.n9,
            symmetryAngleCount: "HdSl"
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.n9,
            symmetryAngleCount: "Trns"
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.b_
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.Qk
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.Fl
          }
        }]
      }, {
        sub: [{
          s: AppMessages.E.FB,
          M: TransformTool.PathToolBase.buildPathMaskAction(0)
        }, {
          s: AppMessages.E.FB,
          M: TransformTool.PathToolBase.buildPathMaskAction(1)
        }, {
          s: AppMessages.E.FB,
          M: TransformTool.PathToolBase.buildPathMaskAction(2)
        }, {
          s: AppMessages.E.FB,
          M: TransformTool.PathToolBase.buildPathMaskAction(3)
        }, {
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.lw
          }
        }]
      }, {
        s: AppMessages.E.B,
        U: TransformTool.layersPanelId,
        M: {
          S: Layer.Ko
        }
      }, toolContext.buildLayerCopyPayload(false), {
        s: AppMessages.E.FB,
        M: {
          v3: "rasterizeLayer",
          Kg: {
            classID: "rasterizeLayer",
            null: actionDescriptorFactory.createObjectReference("Lyr", true)
          }
        }
      }, {
        s: AppMessages.E.FB,
        M: {
          v3: "rasterizeLayer",
          Kg: {
            classID: "rasterizeLayer",
            null: actionDescriptorFactory.createObjectReference("Lyr", true),
            What: {
              t: "enum",
              v: {
                rasterizeItem: "layerStyle"
              }
            }
          }
        }
      }, {
        s: AppMessages.E.B,
        U: TransformTool.layersPanelId,
        M: {
          S: Layer.groupLayersAction
        }
      }, {
        sub: [{
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.Ku,
            yR: 0
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.Ku,
            yR: 1
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.Ku,
            yR: 2
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.Ku,
            yR: 3
          }
        }]
      }, {
        sub: [{
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.ce,
            Bp: 0
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.ce,
            Bp: 1
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.ce,
            Bp: 2
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.ce,
            Bp: 3
          }
        }]
      }, {
        sub: [{
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.$d,
            yR: "makeframes"
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.$d,
            yR: "unmakeframes"
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.$d,
            yR: "merge"
          }
        }]
      }, {
        s: AppMessages.E.FB,
        M: {
          v3: "mergeLayersNew",
          Kg: {
            __name: "Merge Layers",
            classID: "Mrg2"
          }
        }
      }, {
        s: AppMessages.E.FB,
        M: {
          v3: "flattenImage"
        }
      }, {
        s: AppMessages.E.B,
        U: TransformTool.qg,
        M: {
          S: "start",
          activeFilterCode: "defr"
        }
      }]
    }, toolContext.buildSelectionContextMenuEntries(false), (function() {
      const push2 = {
        name: [0, 6],
        items: [{
          name: [24, 18, 4],
          XS: [presetModeRefList, profileIndexStateList, alpha.dx],
          evaluateMenuState: hasSource,
          _b: true
        }],
        sB: [{
          s: AppMessages.E.B,
          U: TransformTool.qg,
          M: {
            S: "applylast"
          }
        }]
      };
      for (let item2 = 0; item2 < filterCatalog.filterCategoryEntries.length; item2++) {
        const record2 = filterCatalog.filterCategoryEntries[item2];
        const entries2 = record2.TJ;
        if (record2.k8 != null) {
          const optionsValue = {
            name: filterCatalog.names[record2.k8],
            gV: true,
            _b: record2._b,
            XS: record2.XS,
            evaluateMenuState: hasSource
          };
          if (record2.k8 == "VaPo") optionsValue.evaluateMenuState = scheduleEnabled;
          push2.items.push(optionsValue);
          push2.sB.push({
            s: AppMessages.E.B,
            U: TransformTool.qg,
            M: {
              S: "start",
              activeFilterCode: record2.k8
            }
          });
          continue;
        }
        const options = {
          name: record2.ql,
          sub: [],
          evaluateMenuState: hasSource
        };
        push2.items.push(options);
        const eventGroup = {
          sub: []
        };
        push2.sB.push(eventGroup);
        for (let itemIndex = 0; itemIndex < entries2.length; itemIndex++) {
          const entryKey = entries2[itemIndex];
          let entryDisplayName = filterCatalog.names[entryKey];
          if (entryKey == "blurbTransform") entryDisplayName = [24, 3, 12, itemIndex];
          const entryOptions = {
            name: entryDisplayName,
            gV: filterCatalog.createDefaultConfig(entryKey) != null
          };
          options.sub.push(entryOptions);
          const optionsValueValue = {
            s: AppMessages.E.B,
            U: TransformTool.qg,
            M: {
              S: "start",
              activeFilterCode: entryKey,
              aIm: itemIndex < 2 ? itemIndex : itemIndex + 1
            }
          };
          eventGroup.sub.push(optionsValueValue);
        }
      }
      return push2;
    })(), {
      name: [0, 7],
      items: [{
        name: [8, 0],
        evaluateMenuState: hasSource,
        XS: [profileIndexStateList, alpha.$s]
      }, {
        name: [8, 1],
        evaluateMenuState: hasSource,
        XS: [profileIndexStateList, alpha.RK]
      }, {
        name: [20, 3],
        evaluateMenuState: hasSource,
        XS: [profileIndexStateList, alpha.zz]
      }, {
        name: [20, 2],
        evaluateMenuState: hasSource,
        XS: [profileIndexStateList, alpha.cb]
      }, {
        name: [8, 14],
        evaluateMenuState: function(record2, unused) {
          return {
            d: record2 != null,
            BK: record2 != null && record2.isPatternPreviewEnabled
          };
        },
        _b: true
      }, {
        name: [12, 36],
        _b: true,
        sub: [{
          name: "Fullscreen",
          evaluateMenuState: function(unusedParam, unusedArgument) {
            return {
              BK: document.fullscreenElement != null
            };
          },
          _b: true
        }, {
          name: "Standard",
          evaluateMenuState: function(unusedParam, comparisonSource) {
            return {
              BK: comparisonSource.YV == 0
            };
          }
        }, {
          name: "Menu Bar and Canvas",
          evaluateMenuState: function(context, inputFlag) {
            return {
              BK: inputFlag.YV == 1
            };
          }
        }]
      }, {
        name: [8, 13],
        XS: [profileIndexStateList, alpha.Kb],
        evaluateMenuState: function(unusedParam, j2Container) {
          return {
            BK: j2Container.j2
          };
        }
      }, {
        name: [8, 12],
        _b: true,
        sub: [{
          name: [17, 2],
          evaluateMenuState: function(unusedBinding, objectState) {
            return {
              d: objectState.j2,
              BK: objectState.ra.showSelectionEdges
            };
          }
        }, {
          name: [8, 9],
          evaluateMenuState: function(unused, source) {
            return {
              d: source.j2,
              BK: source.ra.vectorPaths
            };
          }
        }, {
          name: [8, 2],
          evaluateMenuState: function(unusedParam, sourceRecord) {
            return {
              d: sourceRecord.j2,
              BK: sourceRecord.ra.documentGuidesList
            };
          },
          XS: [profileIndexStateList, alpha.XB]
        }, {
          name: [8, 4],
          evaluateMenuState: function(_, record2) {
            return {
              d: record2.j2,
              BK: record2.ra.showGrid
            };
          },
          XS: [profileIndexStateList, alpha.o$]
        }, {
          name: [8, 8],
          evaluateMenuState: function(unused, sourceObject) {
            return {
              d: sourceObject.j2,
              BK: sourceObject.ra.showPixelGrid
            };
          }
        }, {
          name: [8, 11, 0],
          evaluateMenuState: function(unused, sourceRecord) {
            return {
              d: sourceRecord.j2,
              BK: sourceRecord.ra.documentSlices
            };
          }
        }]
      }, {
        name: [8, 3],
        evaluateMenuState: function(unused, sourceObject) {
          return {
            BK: sourceObject.kz
          };
        },
        XS: [profileIndexStateList, alpha.J_],
        _b: true
      }, {
        name: [8, 5],
        evaluateMenuState: function(unusedBinding, objectWithW) {
          return {
            BK: objectWithW._w
          };
        }
      }, {
        name: [8, 6],
        _b: true,
        sub: [{
          name: [8, 2],
          evaluateMenuState: function(_unused, sourceRecord) {
            return {
              BK: sourceRecord.VB[0]
            };
          }
        }, {
          name: [8, 4],
          evaluateMenuState: function(unusedArg, payload) {
            return {
              BK: payload.VB[1]
            };
          }
        }, {
          name: [9, 1],
          evaluateMenuState: function(unusedBinding, record2) {
            return {
              BK: record2.VB[2]
            };
          }
        }, {
          name: [8, 11, 0],
          evaluateMenuState: function(unusedParam, source) {
            return {
              BK: source.VB[3]
            };
          }
        }, {
          name: [8, 7, 0],
          evaluateMenuState: function(context, source) {
            return {
              BK: source.VB[4]
            };
          }
        }]
      }, {
        name: [11, 15, 2],
        evaluateMenuState: function(eeConfig, unusedParam) {
          return {
            d: eeConfig != null,
            BK: eeConfig != null && eeConfig.guidesLocked
          };
        }
      }, {
        name: [11, 15, 0],
        evaluateMenuState: hasSource
      }, {
        name: [11, 14],
        evaluateMenuState: hasSource,
        gV: true
      }, {
        name: [11, 15, 1],
        evaluateMenuState: function(collectionHolder, unusedBinding) {
          return {
            d: collectionHolder != null && collectionHolder.selectedLayerIndices.length != 0
          };
        },
        _b: true
      }, {
        name: [8, 11, 2],
        evaluateMenuState: function(collectionHolder, ignored) {
          return {
            d: collectionHolder != null && collectionHolder.documentSlices.length != 0
          };
        }
      }],
      sB: [{
        s: AppMessages.E.B,
        U: TransformTool.zoomToolId,
        M: {
          S: "zoom",
          lz: true
        }
      }, {
        s: AppMessages.E.B,
        U: TransformTool.zoomToolId,
        M: {
          S: "zoom",
          lz: false
        }
      }, {
        s: AppMessages.E.B,
        U: TransformTool.zoomToolId,
        M: {
          S: "adapt",
          n: "fitscr"
        }
      }, {
        s: AppMessages.E.B,
        U: TransformTool.zoomToolId,
        M: {
          S: "adapt",
          n: "pixel"
        }
      }, {
        s: AppMessages.E.B,
        U: TransformTool.moveToolId,
        M: {
          S: "pview"
        }
      }, {
        sub: [{
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.MH,
            L_: true
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.MH,
            n: 0
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.MH,
            n: 1
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.MH,
            n: 2
          }
        }]
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m.Am,
          GJ: toolIdentifiers.m1
        }
      }, {
        sub: [{
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.Am,
            GJ: toolIdentifiers.KN
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.Am,
            GJ: toolIdentifiers.lM
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.Am,
            GJ: toolIdentifiers.k0
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.Am,
            GJ: toolIdentifiers.hz
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.Am,
            GJ: toolIdentifiers.b0
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.Am,
            GJ: toolIdentifiers.P7
          }
        }]
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m.Am,
          GJ: toolIdentifiers.vP
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m.Am,
          GJ: toolIdentifiers.av_
        }
      }, {
        sub: [{
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.Am,
            GJ: toolIdentifiers.DS,
            YY: 0
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.Am,
            GJ: toolIdentifiers.DS,
            YY: 1
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.Am,
            GJ: toolIdentifiers.DS,
            YY: 2
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.Am,
            GJ: toolIdentifiers.DS,
            YY: 3
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.Am,
            GJ: toolIdentifiers.DS,
            YY: 4
          }
        }]
      }, {
        s: AppMessages.E.B,
        U: TransformTool.moveToolId,
        M: {
          S: "lockguides"
        }
      }, {
        s: AppMessages.E.FB,
        M: {
          v3: "delete",
          Kg: {
            classID: "Dlt",
            null: actionDescriptorFactory.createObjectReference("Gd", true, "Al")
          }
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "addguides"
        }
      }, {
        s: AppMessages.E.B,
        U: TransformTool.moveToolId,
        M: {
          S: "gidsFromLayer"
        }
      }, {
        s: AppMessages.E.B,
        U: TransformTool.sliceToolId,
        M: {
          S: "deleteAll"
        }
      }]
    }, (function() {
      let record2;
      const items2 = {
        name: [0, 8],
        items: [{
          name: [0, 14],
          _b: true,
          sub: []
        }],
        sB: [{
          sub: []
        }]
      };
      for (let item2 = 0; item2 < pluginEntry.Jx.length; item2++) {
        record2 = pluginEntry.Jx[item2];
        const moduleKey = (function() {
          const recordNumber = record2.NX.panelIdentifier;
          return function(unusedParam, index) {
            return {
              BK: index.effectRowElements.indexOf(parseInt(recordNumber)) != -1
            };
          };
        })();
        (record2.B_ ? items2.items[0].sub : items2.items).push({
          name: record2.NX.name,
          evaluateMenuState: moduleKey
        });
        (record2.B_ ? items2.sB[0].sub : items2.sB).push({
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.Q3,
            dm: record2.NX.panelIdentifier
          }
        });
      }
      return items2;
    })(), (function() {
      let options;
      let secondarySection;
      let languageIndex;
      const push2 = {
        name: [0, 14],
        items: [],
        sB: []
      };
      options = {
        name: [0, 9],
        sub: []
      };
      push2.items.push(options);
      secondarySection = {
        sub: []
      };
      push2.sB.push(secondarySection);
      const supportedLanguages = localizationTable.getSortedLanguages();
      for (languageIndex = 0; languageIndex < supportedLanguages.length; languageIndex++) {
        const name = supportedLanguages[languageIndex];
        const languageCode = name.code;
        const languageName = localizationTable.findLanguageIndexByCode(languageCode);
        options.sub.push({
          name: name.name,
          XS: languageCode,
          evaluateMenuState: function(_unused, unusedParam) {
            return {
              BK: this.XS == localizationTable.getCurrentLanguageCode()
            };
          }
        });
        secondarySection.sub.push({
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.Am,
            GJ: toolIdentifiers.a4,
            lang: languageName
          }
        });
      }
      options.sub.push({
        name: [0, 12]
      });
      secondarySection.sub.push({
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m.d3,
          link: ""
        }
      });
      options = {
        name: [0, 15],
        sub: []
      };
      push2.items.push(options);
      secondarySection = {
        sub: []
      };
      push2.sB.push(secondarySection);
      for (languageIndex = 0; languageIndex < themeVars.CT.length; languageIndex++) {
        options.sub.push({
          name: themeVars.CT[languageIndex].name,
          evaluateMenuState: function(unusedParam, lookupReference) {
            return {
              BK: this.name == themeVars.CT[lookupReference.ff].name
            };
          }
        });
        secondarySection.sub.push({
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.Am,
            GJ: toolIdentifiers.N$,
            ff: languageIndex
          }
        });
      }
      push2.items.push({
        name: "Install OSPhoto",
        evaluateMenuState: function(unusedValue, sourceObject) {
          return {
            d: sourceObject.pq != null
          };
        }
      });
      push2.sB.push({
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m.z7
        }
      });
      if (productVariant == 0) {
        push2.items.push({
          name: [11, 13]
        });
        push2.sB.push({
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m._a,
            dm: "shortcuts"
          }
        });
        push2.items.push({
          name: [0, 16],
          evaluateMenuState: function(unused) {
            return {
              BK: webglState.CP,
              d: webglState.a4i
            };
          },
          _b: true
        });
        push2.sB.push({
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.aOG
          }
        });
      }
      push2.items.push({
        name: "",
        evaluateMenuState: function(unusedParam, aboutContext) {
          return aboutContext.o1 ? {
            kP: "About OSPhoto",
            d: true
          } : {
            kP: "",
            d: false
          };
        }
      });
      push2.sB.push({
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "about"
        }
      });
      return push2;
    })()];
    function selectionPanelItemResolver(sourceState, indexList) {
      const push2 = {
        name: sourceState.name,
        items: [],
        sB: []
      };
      for (let item2 = 0; item2 < indexList.length; item2++) {
        const record2 = indexList[item2];
        if (sourceState.items[record2] == null) break;
        push2.items.push(sourceState.items[record2]);
        push2.sB.push(sourceState.sB[record2]);
      }
      return push2;
    }
    record = [items[0], {
      name: [0, 1],
      items: [{
        name: [2, 8],
        evaluateMenuState: hasSource
      }, {
        name: [2, 0],
        evaluateMenuState: hasSource,
        XS: [profileIndexRefList, profileIndexStateList, alpha.zZ]
      }, {
        name: [2, 1],
        evaluateMenuState: hasSource,
        XS: [profileIndexStateList, alpha.zZ],
        _b: true
      }, entries[0][0], entries[0][1], {
        name: [5, 7],
        XS: [profileIndexRefList, profileIndexStateList, alpha.ia],
        evaluateMenuState: function(objectCandidate) {
          return {
            d: objectCandidate != null && objectCandidate.activeSelection != null
          };
        }
      }, entries[0][2], entries[0][3], {
        name: [10, 16],
        evaluateMenuState: hasSource,
        XS: [presetModeRefList, profileIndexStateList, alpha.e1]
      }, {
        name: [2, 4],
        evaluateMenuState: hasSource,
        sub: getTransform.buildTransformMenuDefinitions()
      }, {
        name: "Assign Profile",
        sub: profileIndex
      }, {
        name: "Convert to Profile",
        sub: profileIndex,
        _b: true
      }, {
        name: [12, 87],
        evaluateMenuState: hasSource,
        sub: [{
          name: [9, 3],
          evaluateMenuState: hasSource
        }, {
          name: [10, 31],
          evaluateMenuState: function(payload) {
            return {
              d: payload != null && payload.collectLayerEntries()[1].length != 0
            };
          }
        }]
      }, {
        name: [1, 15],
        gV: true
      }, {
        name: [12, 79],
        gV: true,
        XS: [profileIndexStateList, alpha.oT]
      }, {
        name: [1, 13],
        gV: true
      }],
      sB: [{
        s: AppMessages.E.B,
        U: TransformTool.historyPanelId,
        M: {
          S: "h_undoredo"
        }
      }, {
        s: AppMessages.E.B,
        U: TransformTool.historyPanelId,
        M: {
          S: "h_stepfwd"
        }
      }, {
        s: AppMessages.E.B,
        U: TransformTool.historyPanelId,
        M: {
          S: "h_stepbck"
        }
      }, entries[1][0], entries[1][1], {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m.X9,
          Nl: true
        }
      }, entries[1][2], entries[1][3], {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m.hF,
          U: TransformTool.Rz
        }
      }, {
        sub: getTransform.buildTransformSubmenuItems()
      }, {
        sub: selectionList
      }, {
        sub: assignmentData
      }, {
        sub: [{
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.Rx,
            GJ: 1
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.Rx,
            GJ: 2
          }
        }]
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "pmanager"
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "preferences"
        }
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m._a,
          dm: "locstor"
        }
      }]
    }, {
      name: "Object",
      items: [{
        name: [2, 4],
        evaluateMenuState: hasSource,
        _b: true,
        sub: [{
          name: [12, 54]
        }, {
          name: [2, 5]
        }, {
          name: "Reflect"
        }, {
          name: [12, 38]
        }]
      }, {
        name: [6, 9],
        evaluateMenuState: hasSource,
        _b: true,
        XS: [profileIndexStateList, alpha.ib]
      }, {
        name: [12, 76, 0],
        _b: true,
        sub: [{
          name: "Join",
          XS: [profileIndexStateList, alpha.Rd]
        }, {
          name: [24, 3, 0],
          XS: [presetModeRefList, profileIndexStateList, alpha.Rd]
        }]
      }, {
        name: [6, 6, 0],
        sub: [{
          name: [5, 5],
          XS: [profileIndexStateList, alpha.Z1]
        }, {
          name: [5, 6],
          XS: [presetModeRefList, profileIndexStateList, alpha.Z1]
        }]
      }, {
        name: "Compound Path",
        sub: [{
          name: "Make",
          evaluateMenuState: itemFlag
        }, {
          name: "Release",
          evaluateMenuState: itemFlag
        }]
      }, {
        name: [1, 16, 1],
        sub: [{
          name: "Fit to Artwork Bounds"
        }]
      }],
      sB: [{
        sub: [{
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m._a,
            dm: "transform",
            yR: 0
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m._a,
            dm: "transform",
            yR: 1
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m._a,
            dm: "transform",
            yR: 2
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m._a,
            dm: "transform",
            yR: 3
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m._a,
            dm: "transform",
            yR: 4
          }
        }]
      }, {
        s: AppMessages.E.B,
        U: TransformTool.layersPanelId,
        M: {
          S: Layer.groupLayersAction
        }
      }, {
        sub: [{
          s: AppMessages.E.B,
          U: TransformTool.directSelectToolId,
          M: {
            S: "join"
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.directSelectToolId,
          M: {
            S: "average"
          }
        }]
      }, {
        sub: [{
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.groupLayersAction,
            isClippingPathMask: true
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.groupLayersAction,
            isClippingPathMask: true,
            qh: true
          }
        }]
      }, {
        sub: [{
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.ce,
            Bp: 0
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.layersPanelId,
          M: {
            S: Layer.au$
          }
        }]
      }, {
        sub: [{
          s: AppMessages.E.B,
          U: TransformTool.QW,
          M: {
            S: "adapt"
          }
        }]
      }]
    }, {
      name: "Type",
      items: [{
        name: "Create Outlines"
      }],
      sB: [{
        s: AppMessages.E.B,
        U: TransformTool.layersPanelId,
        M: {
          S: Layer.Bh
        }
      }]
    }, {
      name: [0, 5],
      items: [{
        name: "Same",
        sub: [{
          name: [
            "VAR0 & VAR1",
            [12, 26],
            [14, 9]
          ]
        }, {
          name: [12, 26]
        }, {
          name: [12, 0]
        }, {
          name: [14, 9]
        }, {
          name: [19, 2, 5]
        }]
      }],
      sB: [{
        sub: [{
          s: AppMessages.E.B,
          U: TransformTool.moveToolId,
          M: {
            S: "ssame",
            n: [0, 1, 2]
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.moveToolId,
          M: {
            S: "ssame",
            n: [0]
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.moveToolId,
          M: {
            S: "ssame",
            n: [3]
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.moveToolId,
          M: {
            S: "ssame",
            n: [1]
          }
        }, {
          s: AppMessages.E.B,
          U: TransformTool.moveToolId,
          M: {
            S: "ssame",
            n: [2]
          }
        }]
      }]
    }, {
      name: [0, 7],
      items: [{
        name: "Outline View",
        evaluateMenuState: function(options, unusedParam) {
          return {
            BK: options && options.docExtraData.prvw == 0,
            d: options != null
          };
        },
        _b: true,
        XS: [profileIndexStateList, alpha.$b]
      }, {
        name: [8, 0],
        evaluateMenuState: hasSource,
        XS: [profileIndexStateList, alpha.$s]
      }, {
        name: [8, 1],
        evaluateMenuState: hasSource,
        XS: [profileIndexStateList, alpha.RK]
      }, {
        name: [12, 36],
        _b: true,
        sub: [{
          name: "Fullscreen",
          evaluateMenuState: function(unusedParam, _) {
            return {
              BK: document.fullscreenElement != null
            };
          },
          _b: true
        }, {
          name: "Standard",
          evaluateMenuState: function(unusedBinding, record2) {
            return {
              BK: record2.YV == 0
            };
          }
        }, {
          name: "Menu Bar and Canvas",
          evaluateMenuState: function(unusedParam, featureFlags) {
            return {
              BK: featureFlags.YV == 1
            };
          }
        }]
      }, {
        name: [8, 3],
        evaluateMenuState: function(unusedBinding, kzSource) {
          return {
            BK: kzSource.kz
          };
        },
        XS: [profileIndexStateList, alpha.J_]
      }],
      sB: [{
        s: AppMessages.E.B,
        U: TransformTool.zoomToolId,
        M: {
          S: "prvw"
        }
      }, {
        s: AppMessages.E.B,
        U: TransformTool.zoomToolId,
        M: {
          S: "zoom",
          lz: true
        }
      }, {
        s: AppMessages.E.B,
        U: TransformTool.zoomToolId,
        M: {
          S: "zoom",
          lz: false
        }
      }, {
        sub: [{
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.MH,
            L_: true
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.MH,
            n: 0
          }
        }, {
          s: AppMessages.E.b,
          M: {
            S: AppMessages.m.MH,
            n: 1
          }
        }]
      }, {
        s: AppMessages.E.b,
        M: {
          S: AppMessages.m.Am,
          GJ: toolIdentifiers.vP
        }
      }]
    }, selectionPanelItemResolver(items[7], [0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22]), items[8]];
    return productVariant == 0 ? items : record;
  })();
  document.body.appendChild(new AppController().rootDomElement);
}

// src/app/tool-controller.ts
import { isQuickMaskAction, localSettings, productVariant as productVariant2 } from "./core.js";
var AppController = class _AppController extends nameWindowConfig {
  static createDefaultToolMatrix() {
    let item;
    let itemIndex;
    const toolMatrix = productVariant2 == 0 ? [
      [{
        U: new TransformTool2.MoveTool(),
        xg: toolEntry
      }, {
        U: new TransformTool2.ArtboardTool(),
        xg: toolVariant
      }],
      [{
        U: new TransformTool2.RectangleSelectTool(),
        xg: toolSelectionType,
        ph: 0
      }, {
        U: new TransformTool2.EllipseSelectTool(),
        xg: selectionTool,
        ph: 0
      }],
      [{
        U: new TransformTool2.LassoAndMagicReplaceTool(),
        xg: lassoTool,
        ph: 0
      }, {
        U: new TransformTool2.PolygonalLassoTool(),
        xg: settingsPanel,
        ph: 0
      }, {
        U: new TransformTool2.MagneticLassoTool(),
        xg: lassoToolPrototype,
        ph: 0
      }],
      [{
        U: new TransformTool2.MagicWandTool(),
        xg: toolImplementation,
        ph: 0
      }, {
        U: new TransformTool2.QuickSelectTool(),
        xg: quickSelectTool,
        ph: 0
      }, {
        U: new TransformTool2.ObjectSelectionTool(),
        xg: objectSelectionTool,
        ph: 0
      }],
      [{
        U: new TransformTool2.CropTool(),
        xg: targetTool
      }, {
        U: new TransformTool2.PerspectiveCropTool(),
        xg: toolRegistryEntry
      }, {
        U: new TransformTool2.SliceToolBase(),
        xg: handler,
        ph: 0
      }, {
        U: new TransformTool2.SliceSelectTool(),
        xg: toolType,
        ph: 0
      }],
      [{
        U: new TransformTool2.EyedropperTool(),
        xg: toolTarget
      }, {
        U: new TransformTool2.ty(),
        xg: SelectTool,
        ph: 0
      }, {
        U: new TransformTool2.RulerTool(),
        xg: actionHandler
      }],
      [{
        U: new TransformTool2.SpotHealingBrushTool(),
        xg: brushTool,
        ph: 0
      }, {
        U: new TransformTool2.HealingBrushTool(),
        xg: healingBrushImplementation,
        ph: 0
      }, {
        U: new TransformTool2.LassoAndMagicReplaceTool(true),
        xg: toolOptionHandler,
        ph: 0
      }, {
        U: new TransformTool2.PatchContentToolBase(),
        xg: patchPanel,
        ph: 0
      }, {
        U: new TransformTool2.ContentAwareMoveTool(),
        xg: renderer,
        ph: 0
      }, {
        U: new TransformTool2.RedEyeTool(),
        xg: brushPrototype,
        ph: 0
      }],
      [{
        U: new TransformTool2.PaintbrushTool(),
        xg: paintbrushVariant,
        ph: 0
      }, {
        U: new TransformTool2.PencilTool(),
        xg: presetTool,
        ph: 0
      }, {
        U: new TransformTool2.ColorReplacementTool(),
        xg: brushToolClass,
        ph: 0
      }],
      [{
        U: new TransformTool2.SampledBrushToolBase(),
        xg: toolProvider,
        ph: 0
      }],
      [{
        U: new TransformTool2.EraserTool(),
        xg: brush,
        ph: 0
      }, {
        U: new TransformTool2.BackgroundEraserTool(),
        xg: toolConfig,
        ph: 0
      }, {
        U: new TransformTool2.BucketTool(true),
        xg: createTool,
        ph: 0
      }],
      [{
        U: new TransformTool2.GradientTool(),
        xg: toolClass,
        ph: 0
      }, {
        U: new TransformTool2.BucketTool(),
        xg: createTool,
        ph: 0
      }],
      [{
        U: new TransformTool2.BlurTool(),
        xg: brushToolFactory,
        ph: 0
      }, {
        U: new TransformTool2.SharpenTool(),
        xg: toolFactoryFn,
        ph: 0
      }, {
        U: new TransformTool2.SmudgeTool(),
        xg: smudgeToolClass,
        ph: 0
      }],
      [{
        U: new TransformTool2.DodgeTool(),
        xg: toolCtor,
        ph: 0
      }, {
        U: new TransformTool2.BurnTool(),
        xg: toolId,
        ph: 0
      }, {
        U: new TransformTool2.SpongeTool(),
        xg: toolDefinition,
        ph: 0
      }],
      [{
        U: new TransformTool2.TypeTool(),
        xg: commitTarget
      }, {
        U: new TransformTool2.VerticalTypeTool(),
        xg: commitTarget
      }],
      [{
        U: new TransformTool2.PenTool(0),
        xg: penToolFactory
      }, {
        U: new TransformTool2.FreeformPenTool(),
        xg: actionFactory
      }, {
        U: new TransformTool2.PenTool(1),
        xg: penToolFactory
      }, {
        U: new TransformTool2.PenTool(2),
        xg: penToolFactory
      }, {
        U: new TransformTool2.PenTool(3),
        xg: penToolFactory
      }, {
        U: new TransformTool2.PenTool(4),
        xg: penToolFactory
      }],
      [{
        U: new TransformTool2.PathComponentSelectTool(),
        xg: toolOptionKey
      }, {
        U: new TransformTool2.DirectSelectTool(),
        xg: selectionHandler
      }],
      [{
        U: new TransformTool2.RectangleShapeTool(),
        xg: rectangleToolFactory
      }, {
        U: new TransformTool2.EllipseShapeTool(),
        xg: CustomShapeToolOptions
      }, {
        U: new TransformTool2.LineShapeTool(),
        xg: shapeTool
      }, {
        U: new TransformTool2.ParametricShapeTool(),
        xg: toolFactory
      }, {
        U: new TransformTool2.CustomShapeTool(),
        xg: customShapeTool
      }],
      [{
        U: new TransformTool2.HandTool(),
        xg: toolIdentifier
      }, {
        U: new TransformTool2.RotateViewTool(),
        xg: RotateViewTool
      }],
      [{
        U: new TransformTool2.ZoomTool(),
        xg: toolHandler
      }]
    ] : [
      [{
        U: new TransformTool2.MoveTool(),
        xg: toolEntry
      }],
      [{
        U: new TransformTool2.DirectSelectTool(),
        xg: selectionHandler
      }],
      [{
        U: new TransformTool2.PenTool(0),
        xg: penToolFactory
      }],
      [{
        U: new TransformTool2.FreeformPenTool(),
        xg: actionFactory
      }],
      [{
        U: new TransformTool2.TypeTool(),
        xg: commitTarget
      }, {
        U: new TransformTool2.VerticalTypeTool(),
        xg: commitTarget
      }],
      [{
        U: new TransformTool2.LineShapeTool(),
        xg: shapeTool
      }],
      [{
        U: new TransformTool2.RectangleShapeTool(),
        xg: rectangleToolFactory
      }, {
        U: new TransformTool2.EllipseShapeTool(),
        xg: CustomShapeToolOptions
      }, {
        U: new TransformTool2.LineShapeTool(),
        xg: shapeTool
      }, {
        U: new TransformTool2.ParametricShapeTool(),
        xg: toolFactory
      }, {
        U: new TransformTool2.CustomShapeTool(),
        xg: customShapeTool
      }],
      [{
        U: new TransformTool2.Ft(),
        xg: toolIdentifier
      }],
      [{
        U: new TransformTool2.zI(),
        xg: toolClass
      }],
      [{
        U: new TransformTool2.EyedropperTool(),
        xg: toolTarget
      }],
      [{
        U: new TransformTool2.HandTool(),
        xg: toolIdentifier
      }, {
        U: new TransformTool2.RotateViewTool(),
        xg: RotateViewTool
      }],
      [{
        U: new TransformTool2.ZoomTool(),
        xg: toolHandler
      }]
    ];
    let toolsHtmlLog = "";
    let toolsHtml = "";
    if (productVariant2 == 0 && !dom2.isCapabilitySlotEnabled(1)) toolMatrix[6].splice(2, 1);
    const toolKeysById = [
      [KeyboardState2.Qf, KeyboardState2.nV, KeyboardState2.yn, KeyboardState2.a45, KeyboardState2.ia, KeyboardState2.xs, KeyboardState2.Rd, KeyboardState2.Xr, KeyboardState2.ub, KeyboardState2.E, KeyboardState2.ib, null, KeyboardState2.Sz, KeyboardState2.e1, KeyboardState2.Jx, KeyboardState2.m, KeyboardState2.U7, KeyboardState2.Kb, KeyboardState2.zZ],
      [KeyboardState2.Qf, KeyboardState2.m, KeyboardState2.Jx, null, KeyboardState2.e1, KeyboardState2.ash, KeyboardState2.nV, null, KeyboardState2.ib, KeyboardState2.xs, KeyboardState2.Kb, KeyboardState2.zZ]
    ][productVariant2];
    const toolCatalog = [{
      U: TransformTool2.zoomToolId,
      gE: false,
      XS: [KeyboardState2.CTRL_OR_ALT, KeyboardState2.SPACE]
    }, {
      U: TransformTool2.zoomToolId,
      gE: false,
      XS: [KeyboardState2.CTRL_OR_ALT],
      lB: [TransformTool2.handToolId]
    }, {
      U: TransformTool2.handToolId,
      gE: false,
      XS: [KeyboardState2.SPACE]
    }, {
      U: TransformTool2.sliceToolId,
      gE: true,
      XS: [KeyboardState2.CTRL],
      lB: [TransformTool2.sliceSelectToolId]
    }, {
      U: TransformTool2.sliceSelectToolId,
      gE: true,
      XS: [KeyboardState2.CTRL],
      lB: [TransformTool2.sliceToolId]
    }, {
      U: TransformTool2.directSelectToolId,
      gE: true,
      XS: [KeyboardState2.CTRL],
      lB: [TransformTool2.pathComponentSelectToolId, TransformTool2.penToolId, TransformTool2.freeformPenToolId]
    }];
    if (productVariant2 == 0) toolCatalog.push({
      U: TransformTool2.pathComponentSelectToolId,
      gE: true,
      XS: [KeyboardState2.CTRL],
      lB: [TransformTool2.directSelectToolId, TransformTool2.rectangleToolId, TransformTool2.ellipseToolId, TransformTool2.lineToolId, TransformTool2.polygonToolId, TransformTool2.customShapeToolId]
    });
    toolCatalog.push({
      U: TransformTool2.moveToolId,
      gE: true,
      XS: [KeyboardState2.CTRL]
    });
    const map = {
      awz: toolCatalog,
      n6: toolMatrix,
      $a: [],
      keys: toolKeysById,
      FI: [{
        U: new TransformTool2.FreeTransformTool(),
        xg: toolRegistryValue
      }, {
        U: new TransformTool2.TransformSelectionTool(),
        xg: transformSelectionTool
      }, {
        U: new TransformTool2.ContentAwareScaleTool(),
        xg: toolImpl
      }, {
        U: new TransformTool2.EyedropperTool(true),
        xg: toolTarget
      }, {
        U: new TransformTool2.$Q(),
        xg: ToolConstructor
      }, {
        U: new TransformTool2.PerspectiveWarpTool(),
        xg: toolActionHandler
      }, {
        U: new TransformTool2.BlurGalleryTool(),
        xg: targetHandler
      }],
      agx: [{
        U: new TransformTool2.LayersPanel()
      }, {
        U: new TransformTool2.History()
      }, {
        U: new TransformTool2.sr()
      }, {
        U: new TransformTool2.Hn()
      }, {
        U: new TransformTool2.W1()
      }, {
        U: new TransformTool2.FilterEditTool()
      }],
      map: {},
      aa_: null,
      pn: null,
      Sq: null
    };
    const entries = map.n6;
    for (item = 0; item < entries.length; item++) {
      const spliceValueValue = entries[item];
      if (FontManager == "---") continue;
      for (itemIndex = 0; itemIndex < spliceValueValue.length; itemIndex++)
        if (spliceValueValue[itemIndex].ph != null && spliceValueValue[itemIndex].ph != productVariant2) {
          spliceValueValue.splice(itemIndex, 1);
          itemIndex--;
        }
      if (spliceValueValue.length == 0) {
        entries.splice(item, 1);
        map.keys.splice(item, 1);
        item--;
      }
    }
    for (item = 0; item < map.n6.length; item++) {
      const toolGroup = map.n6[item];
      if (toolGroup == "---") continue;
      const selectedToolStateIndex = map.keys[item];
      for (itemIndex = 0; itemIndex < toolGroup.length; itemIndex++) {
        map.map[toolGroup[itemIndex].U.id] = toolGroup[itemIndex];
        toolGroup[itemIndex].toolGroupIndex = item;
        toolGroup[itemIndex].a5A = itemIndex;
        const toolPreferenceIndex = localizationTable2.get(toolGroup[itemIndex].U.name);
        toolsHtml += "<li>" + toolGroup[itemIndex].U.id + ": " + toolPreferenceIndex + "</li>";
        toolsHtmlLog += "	" + JSON.stringify(toolGroup[itemIndex].U.name) + ", " + (selectedToolStateIndex ? '"' + selectedToolStateIndex.VM + '"' : "null") + ", " + toolGroup[itemIndex].U.id + ", // " + toolPreferenceIndex + "\n";
      }
      map.$a[item] = 0;
    }
    for (item = 0; item < map.FI.length; item++) map.map[map.FI[item].U.id] = map.FI[item];
    for (item = 0; item < map.agx.length; item++) map.map[map.agx[item].U.id] = map.agx[item];
    try {
      let split = window.appLocalStorage.getItem("_ltools");
      if (split) {
        split = split.split(",");
        for (item = 0; item < split.length; item++) {
          const record = map.map[split[item]];
          if (record && record.toolGroupIndex != null) map.$a[record.toolGroupIndex] = record.a5A;
        }
      }
    } catch (value) {
      alert("could not load the tool preferences");
      console.log("Last tools: ", window.appLocalStorage.getItem("_ltools"));
    }
    return map;
  }
  constructor() {
    super();
    this.currentPointerState = {
      x: 0,
      y: 0,
      n7: false
    };
    this.oG = false;
    this.isEditorChromeShown = false;
    this.defaultServerConfig = null;
    this.nextLocalDocumentId = 0;
    this.isFreshUserSession = false;
    this.lastTimestampMs = 0;
    document.body.style.overscrollBehavior = "contain";
    window.onmessage = function(request) {
      let event;
      if (Storage2.isStorageIframeWindow(request.source)) return;
      if (request.data instanceof ArrayBuffer) {
        const codecId = encodeOptions2.detectFileFormat(request.data);
        const codec = encodeOptions2.getCodec(codecId);
        FileIoController.Ol({
          url: "file"
        }, request.data, this);
        if (codec == null) this.dispatchStatusNotification();
      } else if (request.data instanceof Object || request.data.startsWith("{") || request.data.startsWith("amp-") || request.data.startsWith("0=goog") || request.data.startsWith("3PCoo") || request.data.startsWith("ima://")) {
      } else if (request.data.startsWith("--ur ")) {
        let commandArguments = request.data.split(" ").pop();
        commandArguments = commandArguments.length == 0 ? [] : commandArguments.split(",");
        event = new AppEvent2(AppMessages2.E.b, true);
        event.data = {
          S: AppMessages2.m.Am,
          GJ: toolIdentifiers2.o7,
          nR: commandArguments
        };
        this.dispatchEvent(event);
      } else if (request.data.startsWith("--ot ")) {
        if (this.dialogWindowManager.getTopmostOverlayPanel()) this.dialogWindowManager.getTopmostOverlayPanel().close();
        this.fileImportManager.fetchOfflineStubResource(request.data.split(" ").pop());
      } else if (request.data.startsWith("--et ")) {
      } else {
        event = new AppEvent2(AppMessages2.E.b, true);
        event.data = {
          S: AppMessages2.m.ut,
          t4: request.data
        };
        this.dispatchEvent(event);
        this.dispatchStatusNotification();
      }
    }.bind(this);
    window.onbeforeunload = function(unusedParam) {
      this.clearAutosaveCacheForDocument();
      for (let itemIndex = 0; itemIndex < this.K_.length; itemIndex++)
        if (this.K_[itemIndex].isDirty()) {
          return this.K_[itemIndex].name;
        }
    }.bind(this);
    if (window.top == window.self) window.setInterval(this.autosaveModifiedDocuments.bind(this), 5 * 60 * 1e3);
    window.setInterval(function() {
      const document2 = this.Kf();
      if (document2 == null) return;
      const minutesSinceLastSave = (Date.now() - document2.lastSavedTimestampMs) / 6e4;
      if (this.appSettings.aaX == 1 && document2.docHistoryIndex != document2.lastSavedHistoryIndex && minutesSinceLastSave > 60) {
        const saveReminderMessage = "You haven't saved your work (" + document2.name + ") in " + Math.round(minutesSinceLastSave) + " minutes. To save it, press File - Save as PSD.";
        alert(saveReminderMessage, 7e3);
      }
    }.bind(this), 30 * 60 * 1e3);
    const alpha = this;
    if (window.indexedDB) {
      const onsuccess = {
        Va: window.indexedDB.open("pp", 1)
      };
      onsuccess.Va.onupgradeneeded = function(result) {
        const createObjectStore = result.target.result;
        const store = createObjectStore.createObjectStore("rsrc", {
          keyPath: "k"
        });
      };
      onsuccess.Va.onsuccess = function(event) {
        const transaction = alpha.appSettings.as.V5 = event.target.result;
        const get = transaction.transaction(["rsrc"], "readwrite").objectStore("rsrc");
        const onsuccessHandler = get.get("fs0");
        onsuccessHandler.onsuccess = function(event2) {
          if (event2.target.result) {
            const fset = alpha.appSettings.as.CV = event2.target.result.fset;
            for (const entryKey in fset) {
              if (!entryKey.endsWith(".jsx") && !entryKey.endsWith(".psd")) FileIoController.Ol({
                url: entryKey,
                a0e: true
              }, fset[entryKey], alpha);
              const splitValue = entryKey.split(".").pop();
              let onsuccessValue = "";
              for (const onsuccess2 in toolIdentifiers2.Bl)
                if (toolIdentifiers2.Bl[onsuccess2][0] == splitValue) onsuccessValue = onsuccess2;
              if (toolIdentifiers2.O_[onsuccessValue] && !entryKey.startsWith("_all_")) delete fset[entryKey];
            }
          }
        };
        const postMessage = new BroadcastChannel("pp-tabs");
        const knownIdList = [];
        postMessage.onmessage = function(message) {
          if (message.data == "id") postMessage.postMessage(alpha.appSettings.as.id);
          else knownIdList.push(message.data);
        };
        postMessage.postMessage("id");
        setTimeout(function() {
          const transactionValue = transaction.transaction(["rsrc"], "readwrite").objectStore("rsrc");
          const result = transactionValue.getAllKeys();
          result.onsuccess = function() {
            let onsuccessValueValue;
            const resultCollection = result.result;
            const filteredKeys = [];
            let recoveredCount = 0;
            for (onsuccessValueValue = 0; onsuccessValueValue < resultCollection.length; onsuccessValueValue++) {
              if (resultCollection[onsuccessValueValue] == "fs0") continue;
              if (knownIdList.indexOf(resultCollection[onsuccessValueValue]) != -1) continue;
              filteredKeys.push(resultCollection[onsuccessValueValue]);
            }
            for (onsuccessValueValue = 0; onsuccessValueValue < filteredKeys.length; onsuccessValueValue++) {
              const record = transactionValue.get(filteredKeys[onsuccessValueValue]);
              record.onsuccess = function(eventItem) {
                if (eventItem.target.result) {
                  const fileSet = eventItem.target.result.fset;
                  for (const fileUrl in fileSet) {
                    try {
                      FileIoController.Ol({
                        url: fileUrl,
                        a0e: true
                      }, fileSet[fileUrl], alpha);
                      const recoveredDocument = alpha.Kf();
                      recoveredDocument.lastSavedHistoryIndex = recoveredDocument.lastAutosavedHistoryIndex = -1;
                      alert("We have recovered an unsaved document.", 5e3);
                    } catch (recoveryError) {
                      console.log(recoveryError);
                    }
                  }
                  recoveredCount++;
                  if (recoveredCount == filteredKeys.length)
                    for (let documentIndex = 0; documentIndex < filteredKeys.length; documentIndex++) {
                      const deletedRecordValue = transactionValue.delete(filteredKeys[documentIndex]);
                    }
                }
              };
            }
          };
        }, 200);
      };
    }
    this.X = _AppController.createDefaultToolMatrix();
    this.appSettings = {
      X: this.X,
      aKN: false,
      activeToolCode: null,
      YV: 0,
      w7: {
        brushConfigSeed: [],
        brushPipelineSeed: [],
        list: [],
        Ks: null
      },
      jU: [],
      tB: [],
      X4: [],
      nr: [],
      tt: [],
      a2f: [],
      aw1: [],
      aDR: [],
      xA: [],
      sq: [binaryResourceCodec.createDefaultConfig()],
      layerCountMeta: [],
      x$: [],
      X3: null,
      jO: 0,
      RN: 1 - productVariant2,
      gd: sourceData.gd.createDefaultConfig(),
      abf: sourceData.gd.createDefaultConfig(),
      wo: {
        linkedResourceType: 1,
        k8: util.deepClone(sourceData.TV[0])
      },
      zL: sourceData.qs.createDefaultConfig(),
      avw: [].concat(null, sourceData.TV),
      an7: [].concat(null, sourceData.TV),
      jC: new FontManager(function(resourcePath) {
        const data = new AppEvent2(AppMessages2.E.b, true);
        data.data = {
          S: AppMessages2.m.kf,
          GJ: {
            url: localSettings.resolveResourceUrl("rsrc/fonts/" + resourcePath)
          }
        };
        this.dispatchEvent(data);
      }.bind(this)),
      textEditorStyleSpec: {
        eb: [],
        textCharStyleData: null,
        textParaStyleData: null
      },
      font: null,
      Ae: [],
      VV: [],
      aMm: {},
      strokeStepSpacing: 0,
      strokeFillColor: 16777215,
      kz: false,
      j2: true,
      ra: {
        documentGuidesList: true,
        showGrid: false,
        showSelectionEdges: true,
        vectorPaths: true,
        showPixelGrid: true,
        documentSlices: true,
        gridSpacing: 20,
        gridMajorInterval: 0,
        gridSubdivisions: 1,
        gridUnits: 0,
        gridStyle: 0,
        rulerUnitMode: 0,
        gridColor: 8421504,
        docGuideColor: 65535,
        smartGuideColor: 33023
      },
      _w: true,
      VB: [true, true, false, true, true],
      effectRowElements: DockedPanelBase.getDefaultDockedPanelIds(),
      ff: 1,
      h6: true,
      ov: {},
      o1: true,
      isDragActive: false,
      compact: false,
      aaX: 1,
      c7: 0,
      activePopupElement: true,
      WG: {},
      pq: null,
      as: {
        id: "ts" + Math.round(Math.random() * 16777215),
        alz: false,
        a8t: false,
        CV: {},
        hS: {},
        V5: null
      },
      asB: 0,
      atP: null,
      pB: null,
      a70: null,
      XY: null
    };
    FontManager.ur.BM(this);
    this.clipboardCopyMetadata = {
      contentRectBounds: new Rect(),
      BT: new Point()
    };
    this.appSettings.textEditorStyleSpec = textLayoutEngine.createDefaultTextStyle();
    this.topMenuBar = new toolContext();
    this.toolOptionsBar = new notificationCenter();
    this.toolControllerFieldState = new toolconfPanel();
    this.toolStripWidget = new onRangeAppend(this.X, true);
    this.rightSidebarDock = new pluginEntry();
    this.documentTabsPanel = new messageQueue(this);
    this.IU = dom2.createElement("div");
    this.isAdContainerMounted = false;
    this.boundLocaleReadyCallback = this.refreshChromeAfterLocaleTableReady.bind(this);
    dom2.addCssClass(this.documentTabsPanel.rootDomElement, "mainblock");
    this.topChromeHeaderBar.parent = this.topMenuBar.parent = this.toolOptionsBar.parent = this.toolStripWidget.parent = this.rightSidebarDock.parent = this.documentTabsPanel.parent = this;
    this.documentTabsPanel.bindEventListener(AppMessages2.E.i, this.switchActiveDocumentTab, this);
    this.documentTabsPanel.bindEventListener(AppMessages2.E.bG, this.closeDocumentTab, this);
    this.documentTabsPanel.bindEventListener("shuffleItems", this.remapOpenDocumentsFromTabShuffle, this);
    this.documentTabsPanel.bindEventListener(AppMessages2.E.aEX, this.requestDuplicateToDocument, this);
    this.bindEventListener("mouse", this.dispatchDocumentPointerGesture, this);
    this.bindEventListener(AppMessages2.E.B, this.dispatchPresetOrToolAction, this);
    this.bindEventListener(AppMessages2.E.FB, this.insertHistoryStepEntry, this);
    document.body.addEventListener("keydown", this.handleDocumentBodyKeyDown.bind(this), false);
    window.addEventListener("keyup", this.handleGlobalKeyUp.bind(this), false);
    window.addEventListener("paste", this.handleSystemPaste.bind(this), false);
    window.addEventListener("copy", this.handleSystemCopy.bind(this), false);
    window.addEventListener("wheel", function(event) {
      if (event.ctrlKey) event.preventDefault();
    }, {
      passive: false
    });
    window.addEventListener("beforeinstallprompt", function(event) {
      if (window.innerWidth > 400) event.preventDefault();
      this.appSettings.pq = event;
      const request = new AppEvent2(AppMessages2.E.b, true);
      request.data = {
        S: AppMessages2.m.Am,
        GJ: toolIdentifiers2.z7
      };
      this.dispatchEvent(request);
    }.bind(this));
    this.a7u = 0;
    this.K_ = [];
    this.fileImportManager = new FileIoController(exportFormatEncoder.Ol);
    this.fileImportManager.parent = this;
    const workspaceContainer = this.appShellContainer;
    const appendChild = this.widgetContainerEl = dom2.createElement("div");
    appendChild.appendChild(this.topMenuBar.rootDomElement);
    appendChild.appendChild(this.toolOptionsBar.rootDomElement);
    this.topChromeHeaderBar.setContentElement(appendChild);
    const workspaceRow = this.mainWorkspaceRowEl = dom2.createElement("div", "flexrow");
    workspaceContainer.appendChild(workspaceRow);
    workspaceRow.appendChild(this.toolStripWidget.rootDomElement);
    const mainContentPanel = this.mainContentContainer = dom2.createElement("div");
    workspaceRow.appendChild(mainContentPanel);
    mainContentPanel.appendChild(this.documentTabsPanel.rootDomElement);
    mainContentPanel.appendChild(this.rightSidebarDock.getCenterFooterPanelBlock().rootDomElement);
    workspaceRow.appendChild(this.rightSidebarDock.rootDomElement);
    this.fileImportManager.routeFileUrlForImport({
      url: localSettings.resolveAppUrl("rsrc/basic/basic.zip")
    });
    this.activateTool(productVariant2 == 0 ? TransformTool2.moveToolId : TransformTool2.moveToolId);
    setTimeout(this.bootstrapMainUiAfterAccountHydrate.bind(this), 1);
  }
  dispatchStatusNotification(message) {
    const data = new AppEvent2(AppMessages2.E.b);
    data.data = {
      S: AppMessages2.m.Ju,
      GJ: message ? message : "done"
    };
    this.dispatchEvent(data);
  }
  autosaveModifiedDocuments() {
    const sourceState = this.appSettings.as;
    let didSave = false;
    if (sourceState == null || sourceState.V5 == null) return;
    const items = this.K_;
    for (let item = 0; item < items.length; item++) {
      const currentItem = items[item];
      if (currentItem.lastAutosavedHistoryIndex != currentItem.docHistoryIndex && currentItem.depth == 8) {
        const timestamp = Date.now();
        const payload = encodeOptions2.encodeDocumentToFormat(currentItem, ["psd", "ai"][productVariant2], 0, 0, [true, false, true, false, true]);
        currentItem.lastAutosavedHistoryIndex = currentItem.docHistoryIndex;
        sourceState.hS[currentItem.name] = payload;
        didSave = true;
        console.log(Date.now() - timestamp, "saving " + currentItem.name, payload.byteLength);
      }
    }
    if (didSave) {
      const request = new AppEvent2(AppMessages2.E.b);
      request.data = {
        S: AppMessages2.m.Am,
        GJ: toolIdentifiers2.kN,
        aDU: true
      };
      this.dispatchEvent(request);
    }
  }
  bootstrapMainUiAfterAccountHydrate() {
    const globals = localSettings.loadLocalState();
    if (globals != null && globals.globals != null) this.applyUserGlobalPreferences(globals.globals);
    else {
      this.isFreshUserSession = true;
      const entries = localizationTable2.getNormalizedNavigatorLanguages();
      if (entries && entries.length != 0) {
        const entry = entries[0];
        localizationTable2.loadLanguageTableByCode(entry, this.boundLocaleReadyCallback);
      }
    }
    this.applyStartupLocationRoute();
    this.showMainEditorChrome();
    this.oG = true;
    this.dispatchStatusNotification();
  }
  showMainEditorChrome(_event) {
    this.isEditorChromeShown = true;
    if (!this.appSettings.activePopupElement) this.documentTabsPanel.activePopupElement = null;
    else if (this.K_.length == 0) this.documentTabsPanel.showEmptyPanelState();
    this.switchActiveTool(toolIdentifiers2.uW);
    this.updateLabels();
    this.updateViewportLayout();
    this.rightSidebarDock.updateView(this.Kf(), this.K_, this.appSettings);
  }
  applyUserGlobalPreferences(userPrefs) {
    const blend = this.appSettings;
    if (userPrefs.fc != null) {
      blend.strokeStepSpacing = userPrefs.fc;
      const fillColorPath = blend.textEditorStyleSpec.textCharStyleData.FillColor;
      if (fillColorPath) {
        const normalizedFillColorChannels = util.unpackInt24ToRgbObject(blend.strokeStepSpacing);
        fillColorPath.Values = [1, normalizedFillColorChannels.o / 255, normalizedFillColorChannels.f / 255, normalizedFillColorChannels.c / 255];
      }
    }
    if (userPrefs.bc != null) blend.strokeFillColor = userPrefs.bc;
    if (userPrefs.ru != null) blend.kz = userPrefs.ru == 1;
    if (userPrefs.ex != null) blend.j2 = userPrefs.ex == 1;
    if (userPrefs.favFam != null) blend.Ae = userPrefs.favFam;
    if (userPrefs.ff != null) blend.Ae = userPrefs.ff.split(",");
    if (userPrefs.rsrc != null) blend.VV = userPrefs.rsrc;
    if (userPrefs.rs != null) blend.VV = userPrefs.rs.split(",");
    if (userPrefs.fo != null) blend.textEditorStyleSpec.eb[0].Name = userPrefs.fo;
    if (userPrefs.panels != null) blend.effectRowElements = userPrefs.panels;
    if (userPrefs.pd != null) blend.effectRowElements = DockedPanelBase.applyPanelIdDeltas(userPrefs.pd);
    if (userPrefs.as != null) blend.aaX = userPrefs.as;
    if (userPrefs.co != null) {
      blend.c7 = userPrefs.co;
      if (blend.c7 != 0) alert("Edit > Preferences > Cursor Offset is not Zero.", 2500);
    }
    const slices = userPrefs.ep ? userPrefs.ep : userPrefs.eparams;
    if (slices) {
      const slicesColorState = blend.ra;
      if (slices.guides != null) slicesColorState.documentGuidesList = slices.guides;
      if (slices.grid != null) slicesColorState.showGrid = slices.grid;
      if (slices.gsize != null) slicesColorState.gridSpacing = slices.gsize;
      if (slices.gunits != null) slicesColorState.gridUnits = slices.gunits;
      if (slices.gtype != null) slicesColorState.gridStyle = slices.gtype;
      if (slices.runits != null) slicesColorState.rulerUnitMode = slices.runits;
      if (slices.gcol != null) slicesColorState.gridColor = slices.gcol;
      if (slices.gucol != null) slicesColorState.docGuideColor = slices.gucol;
      if (slices.glcol != null) slicesColorState.smartGuideColor = slices.glcol;
      if (slices.sels != null) slicesColorState.showSelectionEdges = slices.sels;
      if (slices.paths != null) slicesColorState.vectorPaths = slices.paths;
      if (slices.pgrid != null) slicesColorState.showPixelGrid = slices.pgrid;
      if (slices.slices != null) slicesColorState.documentSlices = slices.slices;
      if (slices.gc != null) slicesColorState.gridColor = slices.gc;
      if (slices.uc != null) slicesColorState.docGuideColor = slices.uc;
      if (slices.lc != null) slicesColorState.smartGuideColor = slices.lc;
      if (slices.gs != null) slicesColorState.gridSpacing = slices.gs;
      if (slices.gv != null) slicesColorState.gridMajorInterval = slices.gv;
      if (slices.gn != null) slicesColorState.gridSubdivisions = slices.gn;
      if (slices.gu != null) slicesColorState.gridUnits = slices.gu;
      if (slices.gt != null) slicesColorState.gridStyle = slices.gt;
      if (slices.ru != null) slicesColorState.rulerUnitMode = slices.ru;
      if (slices.gr != null) slicesColorState.showGrid = slices.gr == 1;
      if (slices.gd != null) slicesColorState.documentGuidesList = slices.gd == 1;
      if (slices.se != null) slicesColorState.showSelectionEdges = slices.se == 1;
      if (slices.pa != null) slicesColorState.vectorPaths = slices.pa == 1;
      if (slices.pg != null) slicesColorState.showPixelGrid = slices.pg == 1;
      if (slices.sl != null) slicesColorState.documentSlices = slices.sl == 1;
    }
    if (userPrefs.lang != null) localizationTable2.loadLanguageTableByCode(userPrefs.lang, this.boundLocaleReadyCallback);
    if (userPrefs.theme != null) blend.ff = userPrefs.theme;
    if (userPrefs.to) {
      const entries = userPrefs.to;
      for (let xPosition = 0; xPosition < entries.length; xPosition += 2) {
        const toolStateIndex = this.X.map[entries[xPosition]];
        if (toolStateIndex) toolStateIndex.U.restoreToolState(entries[xPosition + 1], null, this);
      }
    }
    if (userPrefs.topt || blend.aiD) {
      const defaultToolOptions = userPrefs.topt ? userPrefs.topt : {};
      const fallbackToolOptions = blend.aiD ? blend.aiD : {};
      for (const mapKeyCandidate in this.X.map) {
        if (Number(mapKeyCandidate) >= 103) continue;
        const restoreKey = "t" + mapKeyCandidate;
        if (defaultToolOptions[restoreKey] || fallbackToolOptions[restoreKey]) this.X.map[mapKeyCandidate].U.restoreToolState(defaultToolOptions[restoreKey], fallbackToolOptions[restoreKey], this);
      }
    }
  }
  applyStartupLocationRoute() {
    let pageUrl;
    let item;
    let pageRouteHandler;
    if (this.appSettings.aKN) return;
    this.appSettings.aKN = true;
    let routeMode = null;
    pageUrl = window.location.href;
    let indexValueValueValue = pageUrl.indexOf("=");
    const indexValue = pageUrl.indexOf("#");
    if (indexValueValueValue != -1) routeMode = pageUrl.substring(pageUrl.indexOf("?") + 1, indexValueValueValue);
    if (indexValue != -1 && indexValue != pageUrl.length - 1) {
      routeMode = "p";
      indexValueValueValue = indexValue;
    }
    if (indexValue != -1 && pageUrl[indexValue + 1] == "i") {
      this.fileImportManager.fetchOfflineStubResource(pageUrl.slice(indexValue + 2, indexValue + 10));
    } else if (pageUrl.slice(indexValue + 1).startsWith("audit")) {
    } else if (pageUrl.slice(indexValue + 1).startsWith("aifrw")) {
    } else if (pageUrl.slice(indexValue + 1).startsWith("nocdn")) {
    } else if (pageUrl.slice(indexValue + 1).startsWith("goog_rewarded")) {
    } else if (indexValue != -1 && pageUrl[indexValue + 1] == "t") {
      this.fileImportManager.fetchOfflineStubResource(pageUrl.slice(indexValue + 2, indexValue + 10).split("").reverse().join(""));
    } else if (routeMode == "p" || routeMode == "state") {
      let ids = pageUrl.substring(indexValueValueValue + 1, pageUrl.length);
      ids = JSON.parse(decodeURIComponent(ids));
      if (routeMode == "p") {
        if (ids.script == "alert(73)") this.appSettings.o1 = false;
        if (ids.script) TextLayout.ensureBidiWasmLoaded(this);
        if (ids.server) this.defaultServerConfig = ids.server;
        if (ids.resources)
          for (item = 0; item < ids.resources.length; item++) this.fileImportManager.routeFileUrlForImport({
            url: ids.resources[item]
          });
        if (ids.files)
          for (item = 0; item < ids.files.length; item++) this.fileImportManager.routeFileUrlForImport({
            url: ids.files[item],
            activeSmartObjectRef: {
              uK: ids.server,
              akB: ids.script
            }
          });
        let icons = ids.environment;
        if (icons == null) icons = {};
        if (icons.plugins != null) this.rightSidebarDock.registerPluginPanels(icons.plugins);
        if (icons.localsave != null) this.appSettings.h6 = icons.localsave;
        if (icons.customIO != null) this.appSettings.ov = icons.customIO;
        if (icons.vmode != null) {
          const vmode = icons.vmode;
          if (vmode == 1) this.appSettings.compact = true;
          if (vmode == 2) this.useMinimalWorkspaceOnOpen = true;
        }
        if (icons.intro != null && !this.appSettings.o1) this.appSettings.activePopupElement = icons.intro;
        if (icons.menus != null) this.appSettings.aeD = icons.menus;
        if (icons.tmnu != null) this.appSettings.aiD = icons.tmnu;
        if (icons.panels != null) this.appSettings.effectRowElements = icons.panels;
        if (icons.showtools != null) {
          const entries = icons.showtools;
          const showToolsIndex = entries.indexOf(this.appSettings.activeToolCode);
          this.appSettings.visibleToolIds = entries;
          if (showToolsIndex == -1) this.activateTool(entries[0]);
        }
        if (icons.phrases != null) localizationTable2.afc(icons.phrases);
        if (icons.autosave != null) {
          this.appSettings.aaX = 0;
          window.setInterval(function() {
            const requestPayload = new AppEvent2(AppMessages2.E.b);
            requestPayload.data = {
              S: AppMessages2.m.Y0
            };
            this.dispatchEvent(requestPayload);
          }.bind(this), icons.autosave * 1e3);
        }
        if (icons.icons != null) {
          for (const kind in icons.icons)
            if (icons.icons[kind].indexOf('"') == -1) {
              if ((kind == "logo" || kind == "bottom") && this.appSettings.o1) continue;
              PIMG[kind] = icons.icons[kind];
              PIMG["__" + kind] = true;
            }
        }
        this.applyUserGlobalPreferences(icons);
        if (ids.files == null && ids.script) {
          scriptEvaluator.runScript(ids.script, this);
          this.dispatchStatusNotification();
        }
      } else if (routeMode == "state") {
        pageRouteHandler = this.fileImportManager;
        if (ids.action == "create") {
          const createProjectRequest = new AppEvent2(AppMessages2.E.b);
          createProjectRequest.data = {
            S: AppMessages2.m._a,
            dm: "newproject",
            a8x: ids.folderId
          };
          this.dispatchEvent(createProjectRequest);
        }
        if (ids.action == "open") {
          alert("Google Drive integration is disabled in the offline build.");
        }
      }
    } else {
      const setConsumer = window.launchQueue;
      if (setConsumer) {
        pageRouteHandler = this.fileImportManager;
        setConsumer.setConsumer(function(fileInput) {
          const fileList = fileInput.files;
          const elements = [];
          for (let fileIndex = 0; fileIndex < fileList.length; fileIndex++) {
            const fileEntry = fileList[fileIndex];
            fileEntry.getFile().then(function(element) {
              elements.push(element);
              if (elements.length == fileList.length) pageRouteHandler.enqueueDroppedFiles(elements, null, null, null, fileList);
            });
          }
        });
      }
    }
  }
  updateLabels() {
    let itemIndex;
    const getElementsTagName = null;
    if (getElementsTagName) {
      const bits = false;
      const headingElement = getElementsTagName.getElementsByTagName("h1")[0];
      let count = 0;
      let openingTagCount = 0;
      let bias = 0;
      headingElement.textContent = "Free Online Photo Editor";
      const entries = getElementsTagName.getElementsByTagName("p");
      let slice = "OSPhoto: " + dom2.escapeHtml(localizationTable2.get([0, 17, 1]));
      const item = ["PSD", "AI", "PDF", "SVG", "CDR"];
      for (itemIndex = 0; itemIndex < item.length; itemIndex++) slice = slice.replace(item[itemIndex], "<b>" + item[itemIndex] + "</b>");
      if (!bits) slice += " (<b>Adobe Photoshop</b>, <b>Adobe Illustrator</b>, <b>PDF</b>,  <b>SVG</b>, <b>CorelDRAW</b>).";
      entries[0].innerHTML = slice;
      slice = localizationTable2.get([0, 17, 2]) + " " + localizationTable2.get([0, 17, 3]);
      for (itemIndex = 0; itemIndex < slice.length; itemIndex++) {
        const currentCharacter = slice[itemIndex];
        if (currentCharacter == "<") openingTagCount++;
        if (currentCharacter == ">") bias++;
      }
      if (!bits && openingTagCount * bias == 9) {
        const itemIndexValue = ["#", "#", "#"];
        for (itemIndex = 0; itemIndex < 3; itemIndex++) {
          const openingTagIndex = slice.indexOf("<", count);
          const indexValue = slice.indexOf(">", count);
          const record = slice.slice(0, openingTagIndex) + '<a href="' + itemIndexValue[itemIndex] + '" target="_blank">' + slice.slice(openingTagIndex + 1, indexValue) + "</a>";
          count = record.length;
          slice = record + slice.slice(indexValue + 1);
        }
        entries[1].innerHTML = slice;
      } else entries[1].innerHTML = localizationTable2.get([0, 17, 2]);
    }
    this.topChromeHeaderBar.updateLabels();
    this.topMenuBar.updateLabels();
    this.toolControllerFieldState.updateLabels();
    this.rightSidebarDock.updateLabels();
    this.toolStripWidget.updateLabels();
    this.dialogWindowManager.updateLabels();
    this.documentTabsPanel.updateLabels();
    for (const mapKey in this.X.map)
      if (this.X.map[mapKey].hu) this.X.map[mapKey].hu.updateLabels();
  }
  isPremiumUser() {
    return false;
  }
  resizeLayout(B, s) {
    B = Math.floor(B);
    s = Math.floor(s);
    const maxValue = Math.max(B, window.screen.width);
    const screenHeightCandidate = Math.max(s, window.screen.height);
    let count = 0;
    const isCompactViewport = Math.min(maxValue, screenHeightCandidate) < 500 || maxValue < 750;
    if (!isCompactViewport && window.hideCap && this.isEditorChromeShown) window.hideCap();
    nameWindowConfig.prototype.resizeLayout.call(this, B, s);
    if (dom2.isNodeInDocument(this.topMenuBar.rootDomElement)) count += 36;
    if (dom2.isNodeInDocument(this.toolOptionsBar.rootDomElement)) count += 38;
    this.topChromeHeaderBar.allowChromeLinksVisible = this.appSettings.o1 && this.isEditorChromeShown;
    this.topChromeHeaderBar.resizeLayout(B, count);
    const remainingHeight = s - count;
    if (dom2.isNodeInDocument(this.toolStripWidget.rootDomElement)) this.toolStripWidget.resizeLayout(B, remainingHeight);
    this.rightSidebarDock.resizeLayout(B, remainingHeight);
    const deltaWidth = B - this.toolStripWidget.getOuterWidth() - this.rightSidebarDock.getOuterWidth();
    const abj = this.rightSidebarDock.getCenterFooterPanelBlock();
    dom2.setStyle(abj.rootDomElement, "border-bottom-width:0px");
    const borderBottomWidth = abj.getPanelTabCount() == 0 ? 0 : 350;
    abj.resizeLayout(deltaWidth, borderBottomWidth);
    this.documentTabsPanel.resizeLayout(deltaWidth, remainingHeight - borderBottomWidth);
  }
  updateAdContainerLayout(width, height) {
  }
  handleSystemCopy(_event) {
    console.log("systemCopy");
  }
  handleSystemPaste(event) {
    if (dom2.isAsyncClipboardSupported()) return;
    console.log("systemPaste");
    if (!event.clipboardData) return;
    const ignoredValue = event.target.tagName.toLowerCase();
    const clipboardItems = event.clipboardData.items;
    if (clipboardItems == null) return;
    const bindCallback = this.storePastedBufferAndNotify.bind(this);
    for (let clipboardItem = 0; clipboardItem < clipboardItems.length; clipboardItem++) {
      const file = clipboardItems[clipboardItem];
      const imageFile = file.getAsFile();
      if (file.type.indexOf("image") != -1) {
        if (imageFile.size == this.appSettings.asB) return;
        this.appSettings.asB = imageFile.size;
        if (imageFile) {
          imageFile.name = "image.png";
          this.fileImportManager.enqueueDroppedFiles([imageFile], bindCallback);
        }
      }
    }
  }
  storePastedBufferAndNotify(buffer, state) {
    let panelOptions;
    const currentBufferViewConfig = {
      buffer,
      V: state
    };
    const panel2 = this.appSettings;
    if (dom2.isAsyncClipboardSupported()) {
      const historyView = this.clipboardCopyMetadata;
      const previousState = historyView.contentRectBounds;
      if (previousState.width == state.width && previousState.height == state.height) {
        currentBufferViewConfig.V = previousState;
        currentBufferViewConfig.BT = historyView.BT;
      }
    } else {
      if (panel2.pB) {
        panelOptions = new AppEvent2(AppMessages2.E.B, true);
        panelOptions.U = TransformTool2.historyPanelId;
        panelOptions.data = {
          S: "h_stepbck"
        };
        this.dispatchEvent(panelOptions);
      }
    }
    panel2.pB = currentBufferViewConfig;
    panelOptions = new AppEvent2(AppMessages2.E.b, true);
    panelOptions.data = {
      S: AppMessages2.m.H_,
      aJe: true
    };
    this.dispatchEvent(panelOptions);
  }
  alertEscapeOrConfirmCurrentAction() {
    if (this.dialogWindowManager.getTopmostOverlayPanel() != null) alert(localizationTable2.get([15, 7, 8]));
    else alert("Escape or Confirm the current action (in the top menu).");
  }
  dispatchPresetOrToolAction(data) {
    const toolState = this.Kf();
    if (toolState == null) {
      alert(localizationTable2.get([15, 7, 7]));
      return;
    }
    const isPointerTool = data.U == TransformTool2.handToolId || data.U == TransformTool2.zoomToolId;
    if (this.dialogWindowManager.isModalDialog() && data.bypassModalLock != true && !isPointerTool) {
      this.alertEscapeOrConfirmCurrentAction();
      return;
    }
    const map = this.X;
    const bits = this.appSettings.activeToolCode;
    let flag = data.U;
    if (flag == TransformTool2.typeCreateOrEditToolId && bits == TransformTool2.typeVerticalCreateOrEditToolId) flag = TransformTool2.typeVerticalCreateOrEditToolId;
    if (bits != flag && map.map[bits].U.isToolActive() && !isPointerTool && !((bits == TransformTool2.Iu || bits == TransformTool2.KC || bits == TransformTool2.GW) && flag == TransformTool2.qg)) {
      console.log("disabling", bits);
      map.map[bits].U.disable(toolState, this, this.appSettings, this.sp);
    }
    if (flag != TransformTool2.handToolId && flag != TransformTool2.zoomToolId) toolState.syncExpandedEditableLayer(true);
    const entries = this.X.map[flag].U;
    entries[flag == TransformTool2.marqueeRectToolId || flag == TransformTool2.marqueeEllipToolId || flag == TransformTool2.objectSelectToolId || flag == TransformTool2.lassoToolId || flag == TransformTool2.polygonalLassoToolId || flag == TransformTool2.magneticLassoToolId || flag == TransformTool2.quickSelectToolId || flag == TransformTool2.magicWandToolId ? "applySelectionAction" : "handleToolAction"](data.data, this, toolState, this.sp, this.appSettings);
  }
  insertHistoryStepEntry(data) {
    const ahaValue = this.appSettings;
    if (data.data.n2 != true) actionDescriptorFactory2.dispatchActionDescriptorCommand({
      v3: data.data.v3,
      Kg: data.data.Kg
    }, this, ahaValue, this.Kf());
    const stepIndexTuple = ahaValue.X3;
    const aha = ahaValue.x$;
    if (stepIndexTuple == null || data.data.asm) return;
    const options = {
      asG: false,
      Gv: "Step",
      ah8: 0,
      d: true,
      exp: false,
      v3: data.data.v3
    };
    if (stepIndexTuple[2] == null) stepIndexTuple[2] = aha[stepIndexTuple[0]].iA[stepIndexTuple[1]].iA.length - 1;
    if (data.data.Kg) options.Kg = data.data.Kg;
    aha[stepIndexTuple[0]].iA[stepIndexTuple[1]].iA.splice(stepIndexTuple[2] + 1, 0, options);
    stepIndexTuple[2]++;
    this.switchActiveTool(toolIdentifiers2.B);
  }
  handleAppCommandMessage(value) {
    let settings;
    let item;
    let entry;
    let noteData;
    let activeLayer;
    let documentBounds;
    let pixelBuffer;
    let formatEntry;
    let storageState;
    let index;
    let layerBuffer;
    let formatIdentifier;
    let scale;
    let selectedIndex;
    let currentTool;
    let track;
    let list;
    let resourceValue;
    let ratio;
    let temporarySwapValue;
    if (this.isDragActive) {
      value.data = 0;
      return value.J;
    }
    nameWindowConfig.prototype.handleAppCommandMessage.call(this, value);
    let originalViewportWidth = window.___osw;
    if (originalViewportWidth == window.innerWidth) originalViewportWidth = window.screen.width;
    if (originalViewportWidth && Math.abs(window.innerWidth - originalViewportWidth - 320) < 12) {
      alert("Something is changing our source code (Brave Shields, uBlock Origin, Ghostery, AdGuard ...). Many features will not work correctly.", 6e3);
      window.innerWidth = originalViewportWidth;
    }
    const actionType = value.data.S;
    settings = this.appSettings;
    if (productVariant2 == 0 && actionType == AppMessages2.m.om) {
      item = this.Kf();
      if (item.Hq) {
        item.Hq = false;
        audioOutputService.pause();
      } else {
        item.Hq = true;
        audioOutputService.Xi(item);
        audioOutputService.play(setTime.getTime(item.ym, "time"));
      }
      item.invalidateRenderRegion();
    }
    if (actionType == AppMessages2.m.NQ) actionDescriptorFactory2.executeActionDescriptorSteps(this.Kf(), this.appSettings.x$, value.data.brushDimensionSpec[0], value.data.brushDimensionSpec[1], this);
    if (actionType == AppMessages2.m.aM$) {
      this.duplicateToDocument(value.data.a4y);
    }
    if (actionType == AppMessages2.m.aLF) {
      this.updateLabels();
      this.updateViewportLayout();
    }
    if (actionType == AppMessages2.m.He) this.updateViewportLayout();
    if (actionType == AppMessages2.m.z7) {
      if (this.appSettings.pq) {
        this.appSettings.pq.prompt();
        this.appSettings.pq = null;
      }
    }
    if (actionType == AppMessages2.m.xq) this.documentTabsPanel.pushOrReplaceCursor(value.data.W2, value.data.push);
    if (actionType == AppMessages2.m.aGj) this.documentTabsPanel.acc();
    if (actionType == AppMessages2.m.acx) this.switchActiveDocumentTab(null, value.data.curveSegmentDirection);
    if (actionType == AppMessages2.m.d_) this.documentTabsPanel.removePanelTab(this.K_.indexOf(value.data.CQ ? value.data.CQ : this.Kf()));
    if (actionType == AppMessages2.m.MH) {
      const keyboardApi = navigator.keyboard;
      if (value.data.L_ && keyboardApi && keyboardApi.lock) keyboardApi.lock(["Escape"]);
      if (value.data.L_ && document.fullscreenEnabled) {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.body.requestFullscreen();
      } else if (value.data.L_ && document.body.webkitRequestFullScreen) document.body.webkitRequestFullScreen();
      if (value.data.n != null) this.setWorkspacePanelLayout(value.data.n);
    }
    if (actionType == AppMessages2.m.a03) {
      if (value.data.n7) this.sp.LL(value.data.agw);
      else this.sp.RT(value.data.agw);
      this.handleOverlayKeyInput(value.data.n7 ? "down" : "up");
    }
    if (actionType == AppMessages2.m.axR) {
      noteData = value.data.n;
      this.rightSidebarDock.registerPluginPanels([noteData]);
      this.updateLabels();
    }
    if (actionType == AppMessages2.m.Rx) {
      item = this.Kf();
      activeLayer = item.layers[item.selectedLayerIndices[0]];
      documentBounds = new Rect(0, 0, item.docWidth, item.docHeight);
      const selectionRegion = item.activeSelection ? item.activeSelection.V.clone() : documentBounds;
      pixelBuffer = util.allocatePixelBuffer(selectionRegion.getArea() * 4);
      util.copyRgbaPixelsInRect(item.getCompositeBuffer(), documentBounds, pixelBuffer, selectionRegion);
      const resourceUuid = EditorDocument2.generateRandomHexPrefix() + "-d71c-11e5-b1ae-a548a96e5f9f";
      entry = new AppEvent2(AppMessages2.E.b, true);
      if (value.data.GJ == 0) {
        const presetEntry = {
          name: "Default/" + item.name.split(".")[0],
          id: resourceUuid,
          IN: [pixelBuffer, selectionRegion]
        };
        entry.data = {
          S: AppMessages2.m.Am,
          activeSmartObjectRef: "add",
          GJ: toolIdentifiers2.Tv,
          VV: [presetEntry]
        };
        this.dispatchEvent(entry);
      }
      if (value.data.GJ == 1) {
        const normalBuffer = util.allocatePixelBuffer(selectionRegion.getArea() * 4);
        normalBuffer.fill(255);
        util.pixelCompositor.blendLayersWithMode("norm", pixelBuffer, selectionRegion, normalBuffer, selectionRegion, selectionRegion, 1);
        const maskBuffer = util.allocatePixelBuffer(selectionRegion.getArea());
        util.convertRgbaBufferToGrayscale(normalBuffer, maskBuffer);
        util.invertTransformOrBuffer(maskBuffer);
        let contentBounds = util.computeNonZeroMaskBounds(maskBuffer, selectionRegion);
        if (contentBounds.isEmpty()) contentBounds = selectionRegion;
        const croppedBuffer = util.allocatePixelBuffer(contentBounds.getArea());
        util.convertColorDepth(maskBuffer, selectionRegion, croppedBuffer, contentBounds);
        contentBounds.x = contentBounds.y = 0;
        const brushEntry = {
          contentRectBounds: contentBounds,
          id: resourceUuid,
          IN: [croppedBuffer, contentBounds]
        };
        const brushObject = brushPresetFactory.createBrushPreset(resourceUuid);
        const brushSettings = brushObject.Brsh.v;
        brushSettings.Dmtr.v.val = Math.max(contentBounds.width, contentBounds.height);
        brushSettings.Spcn.v.val = 10;
        entry.data = {
          S: AppMessages2.m.Am,
          activeSmartObjectRef: "add",
          GJ: toolIdentifiers2.jt,
          VV: {
            list: [{
              t: "Objc",
              v: brushObject
            }],
            brushPipelineSeed: [brushEntry],
            brushConfigSeed: []
          }
        };
        this.dispatchEvent(entry);
        entry.data = {
          S: AppMessages2.m.Am,
          GJ: toolIdentifiers2.ME,
          selectedPresetItem: brushObject
        };
        this.dispatchEvent(entry);
      }
      if (value.data.GJ == 2) {
        const layerList = item.collectLayerEntries();
        const targetLayer = layerList[0][layerList[1][0]];
        const presetDescriptor = {
          bx: "Default/" + activeLayer.getName(),
          p5: resourceUuid,
          h: targetLayer.add.vmsk.Y().h
        };
        const presetCanvas = util.vectorPathOperations.computePathBounds(presetDescriptor.h);
        const canvasContext = new Matrix2D(presetCanvas.width, 0, 0, presetCanvas.height, presetCanvas.x, presetCanvas.y);
        canvasContext.invertTransformOrBuffer();
        util.vectorPathOperations.transformPathPointsByMatrix(presetDescriptor.h, canvasContext);
        presetCanvas.x = presetCanvas.y = 0;
        presetDescriptor.zA = presetCanvas.clone();
        entry.data = {
          S: AppMessages2.m.Am,
          activeSmartObjectRef: "add",
          GJ: toolIdentifiers2.q9,
          VV: [presetDescriptor]
        };
        this.dispatchEvent(entry);
      }
    }
    if (actionType == AppMessages2.m.kf) this.fileImportManager.routeFileUrlForImport(value.data.GJ);
    if (actionType == AppMessages2.m.Ay) {
      const openFlag = value.data.anU;
      const saveFlag = value.data.p1;
      if (openFlag != true && saveFlag != true && this.dispatchCustomIoEntry("open")) return;
      let toolIndex = this.documentTabsPanel.getActiveDocumentTabIndex();
      if (saveFlag) toolIndex = -1 - toolIndex;
      this.fileImportManager.openFileInputDialog(openFlag || saveFlag ? toolIndex : null, value.data.axa, value.data.undoSnapshotJson);
    }
    if (actionType == AppMessages2.m.gb) {
      formatEntry = toolIdentifiers2.Bl[value.data.aES];
      pixelBuffer = this.encodeDocumentPresetForExport(value.data.aES, value.data.cQ);
      FileIoController.downloadBuffer(pixelBuffer, formatEntry[1] + "." + formatEntry[0]);
    }
    if (actionType == AppMessages2.m.es) {
      storageState = this.appSettings.as;
      const loadOnceFlag = value.data.a2_;
      if (storageState.V5 && !storageState.alz && !loadOnceFlag) {
        storageState.a8t = window.confirm('Load "' + value.data.UD + '" also next time you use the editor?\nManage it in Edit - Local Storage.');
        storageState.alz = true;
      }
      if ((storageState.a8t || loadOnceFlag) && storageState.V5) {
        storageState.CV[value.data.UD] = value.data.encodedOutputBytes;
        entry = new AppEvent2(AppMessages2.E.b);
        entry.data = {
          S: AppMessages2.m.Am,
          GJ: toolIdentifiers2.kN
        };
        this.dispatchEvent(entry);
      }
    }
    if (actionType == AppMessages2.m.avq) {
      item = this.Kf();
      let printHtml = "<!DOCTYPE HTML>";
      if (item == null) return;
      const imageDataUrl = encodeOptions2.encodeImageFrameBuffer(item.getCompositeBuffer().buffer, item.docWidth, item.docHeight);
      const printWindow = window.open();
      printHtml += "<head><script>setTimeout(function() {window.print();}, 10);<\/script></head>";
      printHtml += '<body><img src="' + imageDataUrl + '" /></body>';
      printHtml += "</html>";
      printWindow.document.write(printHtml);
    }
    if (actionType == AppMessages2.m.Y0) {
      item = this.Kf();
      let saveActionHandled = false;
      if (item == null) return;
      if (item.dirtyRenderBounds) {
        item.renderDirtyLayers();
      }
      const activeTool = this.getActiveToolInstance();
      if (activeTool.isToolActive()) activeTool.disable(item, this, this.appSettings, this.sp);
      if (value.data.aJ0) {
        if (!this.allowSketchOrXdPsdSaveForFreeUser(item, value.data.aJ0)) return;
        pixelBuffer = exportFormatEncoder.encodeDocumentForOuterEnvironment(item, value.data.aJ0, this.appSettings);
        this.dispatchStatusNotification(pixelBuffer);
        saveActionHandled = true;
      } else if (item.parsedDocFieldState) {
        if (this.K_.indexOf(item.parsedDocFieldState.BV) != -1) {
          pixelBuffer = new Uint8Array(encodeOptions2.getCodec("PSD").encode(item, null, null, [true, false]));
          entry = new AppEvent2(AppMessages2.E.B, true);
          entry.data = {
            S: Layer2.m8,
            currentDocument: item.parsedDocFieldState.BV,
            data: pixelBuffer,
            id: item.parsedDocFieldState.a8G,
            linkedResourcePath: item.name
          };
          entry.U = TransformTool2.layersPanelId;
          this.dispatchEvent(entry);
          alert("Smart Object updated");
        }
        saveActionHandled = true;
      } else if (this.appSettings.ov.save) {
        this.dispatchCustomIoEntry("save");
        saveActionHandled = true;
      } else if (item.oq) {
        if (item.oq[0] != 0 && !navigator.onLine) {
          alert("Go online to save this file.");
          return;
        }
        const saveStatus = exportFormatEncoder.encodeAndSaveToStorage(item);
        if (saveStatus == 1) {
          alert("Already saving another file. Try again later.");
          return;
        }
        saveActionHandled = true;
      } else if (item.activeSmartObjectRef && item.activeSmartObjectRef.uK) {
        if (!this.allowSketchOrXdPsdSaveForFreeUser(item, item.activeSmartObjectRef.uK.formats)) return;
        this.fileImportManager.scheduleSaveCallback(item, this.appSettings, exportFormatEncoder.postMultiFormatExportVersions);
        saveActionHandled = true;
      } else if (item.nativeFileHandle && (productVariant2 == 0 && encodeOptions2.To.indexOf(item.sourceFileFormat) != -1 || productVariant2 == 1 && encodeOptions2.adn.indexOf(item.sourceFileFormat) != -1)) {
        this.beginSaveToFileHandle();
        return;
      }
      if (saveActionHandled) {
        item.markDocumentSaved();
      } else {
        entry = new AppEvent2(AppMessages2.E.b, true);
        entry.data = {
          S: AppMessages2.m.oL
        };
        this.dispatchEvent(entry);
      }
    }
    if (actionType == AppMessages2.m.oL) {
      if (!this.appSettings.h6) {
        alert("function is disabled");
        return;
      }
      if (this.dispatchCustomIoEntry("saveAsPSD")) return;
      item = this.Kf();
      if (item == null) return;
      if (!this.allowSketchOrXdPsdSaveForFreeUser(item)) return;
      entry = new AppEvent2(AppMessages2.E.B, true);
      entry.data = {
        S: Layer2.eS
      };
      entry.U = TransformTool2.layersPanelId;
      this.dispatchEvent(entry);
      const layerCount = item.layers.length;
      const kind = "Your document has " + item.layers.length + " layers.";
      if (layerCount > 1 << 15) {
        alert(kind + " PSD files can have up to " + (1 << 15) + " layers.", 5e3);
        return;
      }
      if (layerCount > 8e3 && !confirm(kind + " Adobe Photoshop has a bug and crashes, when a PSD has more than 8000 layers. Do you want to proceed?")) return;
      const layerNestingData = {
        vm: []
      };
      item.root.findDeepestLayerPath([], layerNestingData);
      const mode = layerNestingData.vm;
      if (mode.length > 11 && !confirm("One layer is nested " + (mode.length - 1) + " times. Adobe Photoshop crashes, when a layer in a PSD is nested more than 10 times. Do you want to proceed?\n\nLongest nesting: " + mode.join(" 🠚 ") + ".")) return;
      let localValue = item.name.split(".");
      localValue.pop();
      localValue = localValue.join(".") + [".psd", ".ai"][productVariant2];
      let showSaveFilePicker = window.showSaveFilePicker;
      if (window.parent != window) showSaveFilePicker = null;
      if (dom2.getShowOpenFilePickerIfSupported() == null) showSaveFilePicker = null;
      if (showSaveFilePicker && !value.data.a2E) {
        const acceptTypes = [{
          "image/psd": [".psd"]
        }, {
          "application/pdf": [".ai"]
        }];
        const rate = {
          suggestedName: localValue,
          types: [{
            description: ["PSD", "AI"][productVariant2] + " Files",
            accept: acceptTypes.APP
          }]
        };
        showSaveFilePicker(rate).then(function(entity) {
          item.nativeFileHandle = entity;
          item.name = entity.name;
          item.panelsRefreshNeeded = true;
          item.sourceFileFormat = "psd";
          this.beginSaveToFileHandle();
        }.bind(this));
        return;
      }
      if (item.dirtyRenderBounds) {
        item.renderDirtyLayers();
      }
      formatIdentifier = ["PSD", "AI"][productVariant2];
      const imageCodec = encodeOptions2.getCodec(formatIdentifier);
      if (value.data.a2E) {
        pixelBuffer = item.sourceFileFormat == "psd" ? imageCodec.encode(item) : exportFormatEncoder.encodeDocumentFromFormatSpecifier(item, item.sourceFileFormat, this.appSettings);
        this.writeDocumentBufferToFileHandle(pixelBuffer, item, this);
      } else {
        pixelBuffer = imageCodec.encode(item);
        FileIoController.downloadBuffer(pixelBuffer, localValue);
        item.markDocumentSaved(true);
      }
    }
    if (actionType == AppMessages2.m.d3) window.open(value.data.link, "_blank");
    if (actionType == AppMessages2.m.eN) {
      if (this.dialogWindowManager.isModalDialog()) {
        this.alertEscapeOrConfirmCurrentAction();
        return;
      }
      item = this.Kf();
      activeLayer = item.layers[item.selectedLayerIndices[0]];
      noteData = item.buildLayerCopyPayload(activeLayer.layerExtraData.SoLd.Idnt.v);
      for (index = 0; index < this.K_.length; index++) {
        const bits = this.K_[index].parsedDocFieldState;
        if (bits != null && bits.a8G == noteData.mediaChunkFourCc && bits.BV == item) {
          this.documentTabsPanel.selectActivePanelTab(index);
          return;
        }
      }
      FileIoController.Ol({
        name: noteData.linkedResourcePath,
        parsedDocFieldState: {
          a8G: activeLayer.layerExtraData.SoLd.Idnt.v,
          BV: item
        }
      }, noteData.raw.buffer, this.fileImportManager);
    }
    if (actionType == AppMessages2.m.aLE) {
      item = this.Kf();
      activeLayer = item.layers[item.selectedLayerIndices[0]];
      noteData = item.buildLayerCopyPayload(activeLayer.layerExtraData.SoLd.Idnt.v);
      FileIoController.downloadBuffer(noteData.raw.buffer, noteData.linkedResourcePath);
    }
    if (actionType == AppMessages2.m.a5k) {
      console.log(value.data);
      FileIoController.Ol({
        name: value.data.oq[1].split("/").pop(),
        oq: value.data.oq
      }, value.data.sV, this.fileImportManager);
    }
    if (actionType == AppMessages2.m.azl) {
      item = this.Kf();
      item.oq = value.data.oq;
      item.name = item.oq[1].split("/").pop();
      entry = new AppEvent2(AppMessages2.E.b);
      entry.data = {
        S: AppMessages2.m.Y0
      };
      this.dispatchEvent(entry);
    }
    if (actionType == AppMessages2.m.ml) {
      this.handleCutCommand();
    }
    if (actionType == AppMessages2.m.X9) {
      this.handleCopyCommand(value.data.Nl, value.data.LB, value.data.Eu);
    }
    if (actionType == AppMessages2.m.H_) {
      this.handlePasteCommand(value.data.aJe, value.data.a3C, value.data.Eu);
    }
    if (actionType == AppMessages2.m.a7s) {
      const localResult = value.data.n;
      if (this.appSettings.activeToolCode == TransformTool2.typeCreateOrEditToolId && this.getActiveToolInstance().isToolActive()) {
        entry = new AppEvent2(AppMessages2.E.B, true);
        entry.U = TransformTool2.typeCreateOrEditToolId;
        entry.data = {
          S: "insertText",
          n: localResult
        };
        this.dispatchEvent(entry);
        return;
      }
      if (localResult.startsWith("vcb;")) {
        const pathData = JSON.parse(localResult.slice(4));
        pathData[0] = binaryResourceCodec.deserializePathRecordsFromJson(pathData[0]);
        entry = new AppEvent2(AppMessages2.E.B, true);
        entry.U = TransformTool2.pathComponentSelectToolId;
        entry.data = {
          S: "append",
          FS: "Paste Paths",
          S_: pathData
        };
        this.dispatchEvent(entry);
      } else if (localResult.startsWith("lrs;")) {
        const historyParts = localResult.split(";");
        const sourceDocumentIndex = Number(historyParts[1]);
        let clipboardLayerSelection;
        if (!Number.isInteger(sourceDocumentIndex) || sourceDocumentIndex < 0 || String(sourceDocumentIndex) != historyParts[1] || historyParts.length != 4) return;
        try {
          clipboardLayerSelection = JSON.parse(historyParts[2]);
        } catch (error) {
          return;
        }
        if (!Array.isArray(clipboardLayerSelection) || clipboardLayerSelection.length == 0) return;
        for (selectedIndex = 0; selectedIndex < clipboardLayerSelection.length; selectedIndex++) {
          const layerIndex = clipboardLayerSelection[selectedIndex];
          if (!Number.isInteger(layerIndex) || layerIndex < 0) return;
        }
        const clipboardSnapshot = FileIoController.getLayerClipboardSnapshot(historyParts[3], sourceDocumentIndex);
        if (clipboardSnapshot == null || clipboardLayerSelection.length != clipboardSnapshot.selection.length) return;
        for (selectedIndex = 0; selectedIndex < clipboardLayerSelection.length; selectedIndex++)
          if (clipboardLayerSelection[selectedIndex] != clipboardSnapshot.selection[selectedIndex]) return;
        const sourceDocument = clipboardSnapshot.sourceDocument;
        const localContext = this.Kf();
        if (sourceDocument == null || localContext == null) return;
        const valueItem = clipboardSnapshot.snapshotDocument.L3(null, sourceDocument != localContext);
        entry = new AppEvent2(AppMessages2.E.B, true);
        entry.data = {
          S: Layer2.hM,
          Z: valueItem,
          BV: sourceDocument,
          Dl: localContext
        };
        entry.U = TransformTool2.layersPanelId;
        this.dispatchEvent(entry);
      } else if (localResult.startsWith("<!--") || localResult.startsWith("<svg")) {
        const buffer = binaryReader.i1(localResult);
        const svgCodec = encodeOptions2.getCodec("svg");
        documentBounds = new EditorDocument2("image.psd");
        svgCodec.decode(buffer.buffer, documentBounds);
        if (this.K_.length != 0) {
          let valueEntry = documentBounds.layers;
          if (valueEntry.length == 3 && valueEntry[0].getName() == "</Layer group>" && valueEntry[2].isLayerGroup()) valueEntry = [valueEntry[1]];
          entry = new AppEvent2(AppMessages2.E.B, true);
          entry.U = TransformTool2.layersPanelId;
          entry.data = {
            S: Layer2.hM,
            Z: valueEntry,
            BV: documentBounds,
            Dl: this.Kf()
          };
          this.dispatchEvent(entry);
        } else this.addOpenedDocumentToWorkspace(documentBounds);
      }
    }
    if (actionType == AppMessages2.m.ut) {
      scriptEvaluator.runScript(value.data.t4, this);
    }
    if (actionType == AppMessages2.m.Ju) {
      if (window.parent != window) window.parent.postMessage(value.data.GJ, "*");
      this.rightSidebarDock.postPluginMessage(value.data.GJ);
    }
    if (actionType == AppMessages2.m.Q3) {
      const parsedValue = parseFloat(value.data.dm);
      if (this.appSettings.effectRowElements.indexOf(parsedValue) == -1) {
        entry = new AppEvent2(AppMessages2.E.b, true);
        entry.data = {
          S: AppMessages2.m.Am,
          GJ: toolIdentifiers2.fR,
          n: parsedValue,
          activeSmartObjectRef: "add"
        };
        this.dispatchEvent(entry);
      }
      this.rightSidebarDock.showPluginMemberInDock(value.data.dm);
    }
    if (actionType == AppMessages2.m.yr) {
      this.overlayNotificationManager.openCommandSearchPanel(this.Kf(), this.appSettings);
    }
    if (actionType == AppMessages2.m._a) {
      const actionNamePairs = "camera takePic newproject new eassets exportLayers".split(" ");
      for (index = 0; index < actionNamePairs.length; index += 2)
        if (value.data.dm == actionNamePairs[index] && this.dispatchCustomIoEntry(actionNamePairs[index + 1])) return;
      if (!this.appSettings.h6 && value.data.window == "saveforweb") {
        alert("function is disabled");
        return;
      }
      this.dialogWindowManager.showPanelWindow(value.data.dm, this.Kf(), value.data, this, this.sp);
    }
    if (actionType == AppMessages2.m.K9) {
      const exportFormat = this.appSettings.ov.exportAs;
      if (exportFormat) this.dispatchStatusNotification(value.data.data);
      else FileIoController.downloadBuffer(value.data.data, value.data.name);
    }
    if (actionType == AppMessages2.m.cY) {
      if (!this.dialogWindowManager.isModalDialog() || value.bypassModalLock) this.addOpenedDocumentToWorkspace(value.data.currentDocument);
    }
    if (actionType == AppMessages2.m.ZU) {
      if (isQuickMaskAction && encodeOptions2.detectFileFormat(value.data.currentDocument) == "mp4") {
        item = this.Kf();
        loadBlobMedia(new Blob([value.data.currentDocument])).then(function(aC) {
          if (item.docExtraData.vmap == null) item.docExtraData.vmap = {};
          item.docExtraData.vmap[value.data.brushPresetCategories + ".mp4"] = {
            raw: value.data.currentDocument,
            previewSourceInfo: aC
          };
          item.invalidateRenderRegion();
        });
        return;
      }
      if (productVariant2 != 0) {
        formatIdentifier = encodeOptions2.detectFileFormat(value.data.currentDocument);
        if ("jpg png tiff bmp psd tga".split(" ").indexOf(formatIdentifier) == -1) {
          alert("Only raster images can be inserted into vector documents.");
          return;
        }
      }
      this.documentTabsPanel.selectActivePanelTab(value.data.target);
      entry = new AppEvent2(AppMessages2.E.B, true);
      entry.data = {
        S: Layer2.x7,
        currentDocument: value.data.currentDocument,
        brushPresetCategories: value.data.brushPresetCategories,
        U$: value.data.U$
      };
      entry.U = TransformTool2.layersPanelId;
      this.dispatchEvent(entry);
      this.activateTool(TransformTool2.Rz);
    }
    if (actionType == AppMessages2.m.aOG) {
      webglState2.CP = !webglState2.CP;
      if (this.K_.length > 0) this.Kf().invalidateRenderRegion();
    }
    if (actionType == AppMessages2.m.a7A) {
      const globals = localSettings.loadLocalState();
      if (globals != null && globals.globals != null) this.applyUserGlobalPreferences(globals.globals);
      this.showMainEditorChrome();
    }
    if (actionType == AppMessages2.m.qD) {
      this.fileImportManager.enqueueDroppedFiles(value.data.data, null, value.data.accountTierState, value.data.IG, value.data.aM5);
    }
    if (actionType == AppMessages2.m.hF) {
      const previousTool = this.getActiveToolInstance();
      if (!this.dialogWindowManager.getTopmostOverlayPanel() != null) this.activateTool(value.data.U, value.data.Cz);
      currentTool = this.getActiveToolInstance();
      if (currentTool != previousTool && value.data.aG9) {
        const beginGesture = currentTool.beginToolGesture || currentTool.onGestureStart;
        if (beginGesture) beginGesture.call(currentTool, this.Kf(), this, this.appSettings, this.sp, this.currentPointerState);
      }
    }
    if (actionType == AppMessages2.m.xd) {
      if (this.X.aa_) this.activateTool(this.X.aa_);
    }
    if (actionType == AppMessages2.m.Yg) {
      const toolConfiguration = this.X.map[value.data.U].U;
      item = this.Kf();
      toolConfiguration.applyToolConfiguration(value.data, this, item, this.sp, this.appSettings);
      if (item) item.layerTreeDirty = true;
      this.persistUserGlobalSettings();
    }
    if (actionType == AppMessages2.m.U8) {
      track = this.X.map[value.data.U];
      this.ensureToolOptionsHudInitialized(track);
      track.hu.applyToolConfig(value.data);
    }
    if (actionType == AppMessages2.m.Am) {
      item = this.Kf();
      let pendingColorUpdateAction;
      const selectionHasNoTextLayer = !(item && item.selectedLayerIndices.length != 0 && item.layers[item.selectedLayerIndices[0]].layerExtraData.TySh);
      const id = value.data.GJ;
      let resourceItems = value.data.VV;
      settings = this.appSettings;
      if (value.data.activeSmartObjectRef == "set") {
        currentTool = TransformTool2.Y1[resourceItems[1].classID];
        if (settings.activeToolCode != currentTool) this.activateTool(currentTool);
        this.X.map[currentTool].hu.applyToolPresetOptions(resourceItems, settings);
      }
      if (value.data.activeSmartObjectRef == "add") {
        formatEntry = toolIdentifiers2.Bl[id];
        if (id == toolIdentifiers2.fR) {
          settings.effectRowElements.push(value.data.n);
          settings.effectRowElements.sort(function(aC, at) {
            return aC - at;
          });
        } else if (formatEntry == null) {
          if (resourceItems) settings.jC.aw6(resourceItems, value.data.a8I);
          if (item) item.viewportRepaintNeeded = true;
        } else {
          list = this.getDocumentPresetFieldForToolId(id);
          if (id == toolIdentifiers2.jt) {
            list.brushPipelineSeed = list.brushPipelineSeed.concat(resourceItems.brushPipelineSeed);
            list.brushConfigSeed = list.brushConfigSeed.concat(resourceItems.brushConfigSeed);
            list = list.list;
            resourceItems = resourceItems.list;
          }
          if (id == toolIdentifiers2.DG && item) {
            for (index = 0; index < resourceItems.length; index++) {
              const layerEffects = resourceItems[index].bq.Lefx;
              if (layerEffects) layerEffectProcessor.appendMissingStylePatterns(layerEffects, item, settings.tt);
            }
          }
          if (id == toolIdentifiers2.uI && resourceItems == null) {
            documentBounds = this.X.map[settings.activeToolCode].hu.buildToolPresetDescriptor();
            if (documentBounds == null) return;
            resourceItems = [documentBounds];
          }
          if (toolIdentifiers2.O_[id] && resourceItems[0][0] == "_all_") resourceItems = resourceItems[0][2];
          for (index = 0; index < resourceItems.length; index++) list.push(resourceItems[index]);
          if (id == toolIdentifiers2.q9) {
            const usedResourceNames = {};
            for (index = 0; index < list.length; index++) {
              let uniqueResourceName = list[index].bx;
              while (usedResourceNames[uniqueResourceName] != null) uniqueResourceName = list[index].bx = uniqueResourceName + "X";
              usedResourceNames[uniqueResourceName] = true;
            }
          }
          if (value.data.a8I != true) {
            if (list.length != resourceItems.length || id == toolIdentifiers2.JC || id == toolIdentifiers2.DG || id == toolIdentifiers2.Ir || id == toolIdentifiers2.B) alert(localizationTable2.get(formatEntry[3]) + " " + localizationTable2.get([23, 1]) + ".");
          }
        }
      }
      if (value.data.activeSmartObjectRef == "del") {
        if (id == toolIdentifiers2.fR) {
          settings.effectRowElements.splice(settings.effectRowElements.indexOf(value.data.n), 1);
        } else {
          formatEntry = toolIdentifiers2.Bl[id];
          const resourceRemovalIndices = value.data.cQ;
          list = this.getDocumentPresetFieldForToolId(id);
          if (id == toolIdentifiers2.jt) list = list.list;
          for (index = 0; index < resourceRemovalIndices.length; index++) list[resourceRemovalIndices[index]] = null;
          for (index = 0; index < list.length; index++)
            if (list[index] == null) {
              list.splice(index, 1);
              index--;
            }
          alert(localizationTable2.get(formatEntry[3]) + " deleted.");
        }
      }
      if (value.data.activeSmartObjectRef == "rnm") {
        formatEntry = toolIdentifiers2.Bl[id];
        list = this.getDocumentPresetFieldForToolId(id);
        if (id == toolIdentifiers2.jt) list = list.list;
        if (list[value.data.cQ[0]] == null) return;
        formatEntry[2].setItemName(list[value.data.cQ[0]], (value.data.aJ8 ? value.data.aJ8 : "") + value.data.n);
      }
      if ((value.data.activeSmartObjectRef != null || value.data.activeSmartObjectRef == "mdf") && toolIdentifiers2.O_[id]) {
        storageState = this.appSettings.as;
        formatEntry = toolIdentifiers2.Bl[id];
        if (storageState.V5 && window.top == window.self) {
          const storedResource = this.getDocumentPresetFieldForToolId(id);
          const encodedResource = SwatchPaletteCodec.serializePresetHierarchy(storedResource, formatEntry[2]);
          storageState.CV["_all_." + formatEntry[0]] = encodedResource.buffer;
          entry = new AppEvent2(AppMessages2.E.b);
          entry.data = {
            S: AppMessages2.m.Am,
            GJ: toolIdentifiers2.kN
          };
          this.dispatchEvent(entry);
        }
      }
      if (id == toolIdentifiers2.Rh) {
        resourceValue = value.data.n;
        settings.wo = resourceValue;
        settings.avw[resourceValue.linkedResourceType] = resourceValue.k8;
      }
      if (id == toolIdentifiers2.aG) {
        resourceValue = value.data.n;
        settings.zL = util.deepClone(resourceValue);
        const normalizedResource = sourceData.readStrokeStyle(resourceValue);
        settings.an7[normalizedResource.linkedResourceType] = normalizedResource.k8;
      }
      if (id == toolIdentifiers2.aY) {
        settings.gd = value.data.n;
        const colorSettings = sourceData.gd.createDefaultConfig();
        let hasCompleteSettings2 = true;
        for (documentBounds in colorSettings)
          if (settings.gd[documentBounds] == null) hasCompleteSettings2 = false;
        if (hasCompleteSettings2) settings.abf = util.deepClone(settings.gd);
      }
      if (id == toolIdentifiers2.We) {
        settings.jO = value.data.n;
      }
      if (id == toolIdentifiers2.T8) {
        settings.RN = value.data.n;
      }
      if (id == toolIdentifiers2.kV) {
        settings.textEditorStyleSpec = value.data.textEditorStyleSpec;
        const fillColor = settings.textEditorStyleSpec.textCharStyleData.FillColor;
        if (selectionHasNoTextLayer && fillColor) {
          const fillColorValues = fillColor.Values;
          const brushTexturePreset = {
            o: fillColorValues[1] * 255,
            f: fillColorValues[2] * 255,
            c: fillColorValues[3] * 255
          };
          const fillColorDescriptor = util.packRgbObjectToInt24(brushTexturePreset);
          if (settings.strokeStepSpacing != fillColorDescriptor) {
            settings.strokeStepSpacing = fillColorDescriptor;
            pendingColorUpdateAction = toolIdentifiers2.jZ;
          }
        }
      }
      if (id == toolIdentifiers2.ME) {
        layerBuffer = util.deepClone(value.data.selectedPresetItem);
        const useBrushSize = layerBuffer.useBrushSize;
        const textureSetting = layerBuffer.useTexture;
        if (useBrushSize && useBrushSize.v) {
          layerBuffer.Brsh.v.Dmtr.v.val = settings.w7.Ks.Brsh.v.Dmtr.v.val;
          useBrushSize.v = false;
        }
        if (textureSetting && textureSetting.v) {
          const valueObject = layerBuffer.Txtr.v;
          const texturePreset = layerEffectProcessor.findPatternByDescriptor(layerBuffer.Txtr.v, settings.w7.brushConfigSeed);
          const matchingTexturePreset = layerEffectProcessor.findPatternByDescriptor(layerBuffer.Txtr.v, settings.tt);
          if (texturePreset == null) settings.w7.brushConfigSeed.push(matchingTexturePreset);
        }
        settings.w7.Ks = layerBuffer;
        if (layerBuffer.Nm == null) {
          if (layerBuffer.Brsh && layerBuffer.Brsh.v.Nm) layerBuffer.Nm = JSON.parse(JSON.stringify(layerBuffer.Brsh.v.Nm));
          else return;
        }
        ratio = {
          v3: "select",
          Kg: {
            __name: "Select",
            classID: "slct",
            null: {
              t: "obj ",
              v: [{
                t: "name",
                v: {
                  classID: "Brsh",
                  val: layerBuffer.Nm.v.split("/").pop()
                }
              }]
            }
          }
        };
        track = this.getActiveToolInstance();
        track.toolState = track.v8 = this;
        track.track(ratio);
      }
      if (id == toolIdentifiers2.Eh) {
        settings.Ae = value.data.nR;
      }
      if (id == toolIdentifiers2.o7) {
        let resourceIds = value.data.nR;
        let wasAdded = true;
        let type = null;
        if (value.data.aEq) {
          resourceIds = settings.VV.slice(0);
          resourceIds.splice(resourceIds.indexOf(value.data.aEq), 1);
        }
        let largerList = resourceIds;
        let resourceCollection = settings.VV;
        if (resourceCollection.length > largerList.length) {
          temporarySwapValue = resourceCollection;
          resourceCollection = largerList;
          largerList = temporarySwapValue;
          wasAdded = false;
        }
        for (index = 0; index < largerList.length; index++)
          if (resourceCollection.indexOf(largerList[index]) == -1) type = largerList[index];
        alert((wasAdded ? "Resource added." : "Resource removed.") + " " + type);
        if (!wasAdded) {
          if (settings.aMm[type]) delete settings.aMm[type];
        }
        settings.VV = resourceIds;
      }
      if (id == toolIdentifiers2.jZ) {
        let valueState = "Clrs";
        if (value.data.yR < 2) {
          const colorValue = value.data.n;
          const colorDescriptor = value.data.yR == 0;
          const itemValue = util.gradientRenderer.dG(util.unpackInt24ToRgbObject(colorValue));
          if (colorDescriptor) settings.strokeStepSpacing = colorValue;
          else settings.strokeFillColor = colorValue;
          valueState = colorDescriptor ? "FrgC" : "BckC";
          ratio = {
            v3: "set",
            Kg: {
              __name: "Set",
              classID: "setd",
              T: {
                t: "Objc",
                v: itemValue
              }
            }
          };
        }
        if (value.data.yR == 2) {
          temporarySwapValue = settings.strokeStepSpacing;
          settings.strokeStepSpacing = settings.strokeFillColor;
          settings.strokeFillColor = temporarySwapValue;
          ratio = {
            v3: "exchange",
            Kg: {
              __name: "Exchange",
              classID: "Exch"
            }
          };
        }
        if (value.data.yR == 3) {
          settings.strokeStepSpacing = 0;
          settings.strokeFillColor = 16777215;
          if (item != null && item.selectedLayerIndices.length != 0 && item.layers[item.selectedLayerIndices[0]].layerEditTargetMode == 1) {
            temporarySwapValue = settings.strokeStepSpacing;
            settings.strokeStepSpacing = settings.strokeFillColor;
            settings.strokeFillColor = temporarySwapValue;
          }
          ratio = {
            v3: "reset",
            Kg: {
              __name: "Reset",
              classID: "Rset"
            }
          };
        }
        if (ratio) {
          ratio.Kg.null = {
            t: "obj ",
            v: [{
              t: "prop",
              v: {
                classID: "Clr",
                keyID: valueState
              }
            }]
          };
          track = this.getActiveToolInstance();
          track.toolState = track.v8 = this;
          track.track(ratio);
        }
      }
      if (id == toolIdentifiers2.vP) {
        settings.kz = !settings.kz;
        this.updateViewportLayout();
      }
      if (id == toolIdentifiers2.m1) {
        settings.j2 = !settings.j2;
        this.updateViewportLayout();
      }
      const localItem = settings.ra;
      if (id == toolIdentifiers2.KN) {
        localItem.showSelectionEdges = !localItem.showSelectionEdges;
        this.updateViewportLayout();
      }
      if (id == toolIdentifiers2.lM) {
        localItem.vectorPaths = !localItem.vectorPaths;
        this.updateViewportLayout();
      }
      if (id == toolIdentifiers2.k0) {
        localItem.documentGuidesList = !localItem.documentGuidesList;
        this.updateViewportLayout();
      }
      if (id == toolIdentifiers2.hz) {
        localItem.showGrid = !localItem.showGrid;
        this.updateViewportLayout();
      }
      if (id == toolIdentifiers2.b0) {
        localItem.showPixelGrid = !localItem.showPixelGrid;
        this.updateViewportLayout();
      }
      if (id == toolIdentifiers2.P7) {
        localItem.documentSlices = !localItem.documentSlices;
        this.updateViewportLayout();
      }
      if (id == toolIdentifiers2.Jv) {
        settings.ra = value.data.nR;
        this.updateViewportLayout();
      }
      if (id == toolIdentifiers2.av_) {
        settings._w = !settings._w;
        this.updateViewportLayout();
      }
      if (id == toolIdentifiers2.DS) {
        settings.VB[value.data.YY] = !settings.VB[value.data.YY];
        this.updateViewportLayout();
      }
      if (id == toolIdentifiers2.a4) {
        localizationTable2.setLanguage(value.data.lang, this.boundLocaleReadyCallback);
      }
      if (id == toolIdentifiers2.N$) {
        settings.ff = value.data.ff;
        this.updateLabels();
      }
      if (id == toolIdentifiers2.kN && settings.as.V5) {
        const resourceStore = settings.as.V5.transaction(["rsrc"], "readwrite").objectStore("rsrc");
        let resourceStoreRecord = {
          k: "fs0",
          fset: settings.as.CV
        };
        if (value.data.aDU) resourceStoreRecord = {
          k: settings.as.id,
          fset: settings.as.hS
        };
        const onerror = Object.keys(resourceStoreRecord.fset).length == 0 ? resourceStore.delete(resourceStoreRecord.k) : resourceStore.put(resourceStoreRecord);
        onerror.onerror = function(event) {
          console.log(event);
          alert("Storing failed. Browser says: " + event.target.error.message, 7e3);
        };
      }
      this.switchActiveTool(id);
      if (pendingColorUpdateAction) this.switchActiveTool(pendingColorUpdateAction);
    }
  }
  beginSaveToFileHandle() {
    const akq = this.Kf();
    console.log(akq.isSavingToFileHandle);
    if (akq.isSavingToFileHandle) return;
    akq.isSavingToFileHandle = true;
    const data = new AppEvent2(AppMessages2.E.b, true);
    data.data = {
      S: AppMessages2.m.zs,
      cS: "Saving ..."
    };
    this.dispatchEvent(data);
    setTimeout(function() {
      const source = new AppEvent2(AppMessages2.E.b, true);
      source.data = {
        S: AppMessages2.m.oL,
        a2E: true
      };
      this.dispatchEvent(source);
    }.bind(this), 20);
  }
  writeDocumentBufferToFileHandle(dataBuffer, createWritable, _unused) {
    createWritable.nativeFileHandle.createWritable().then(function(buffer) {
      buffer.write(dataBuffer);
      return buffer;
    }).then(function(connection) {
      return connection.close();
    }).then(function(dialogBinding) {
      createWritable.markDocumentSaved(createWritable.sourceFileFormat == "psd");
      createWritable.isSavingToFileHandle = false;
      const savingDialog = new AppEvent2(AppMessages2.E.b, true);
      savingDialog.data = {
        S: AppMessages2.m.Yu,
        cS: "Saving ..."
      };
      this.dispatchEvent(savingDialog);
    }.bind(this)).catch(function(context) {
      createWritable.isSavingToFileHandle = false;
      const request = new AppEvent2(AppMessages2.E.b, true);
      request.data = {
        S: AppMessages2.m.Yu,
        cS: "Saving ..."
      };
      this.dispatchEvent(request);
    }.bind(this));
  }
  loadUnseenConfiguredResources() {
    const alpha = this.appSettings;
    const entries = alpha.VV;
    const seenMap = alpha.aMm;
    for (let item = 0; item < entries.length; item++) {
      const record = entries[item];
      if (seenMap[record]) continue;
      seenMap[record] = true;
      this.fileImportManager.fetchOfflineStubResource(record, true);
    }
  }
  refreshChromeAfterLocaleTableReady() {
    this.updateLabels();
    this.updateViewportLayout();
  }
  dispatchCustomIoEntry(entryKey) {
    const entry = this.appSettings.ov[entryKey];
    if (entry) {
      const message = new AppEvent2(AppMessages2.E.b, true);
      message.data = {
        S: AppMessages2.m.ut,
        t4: entry
      };
      this.dispatchEvent(message);
    }
    return entry != null;
  }
  allowSketchOrXdPsdSaveForFreeUser(formatCode, entries) {
    return true;
  }
  getDocumentPresetFieldForToolId(lookupKey) {
    const fieldSource = this.appSettings;
    const lookupKeys = [toolIdentifiers2.jt, toolIdentifiers2.s7, toolIdentifiers2.iT, toolIdentifiers2.Ir, toolIdentifiers2.Tv, toolIdentifiers2.q9, toolIdentifiers2.DG, toolIdentifiers2.JC, toolIdentifiers2.B, toolIdentifiers2.uI, toolIdentifiers2.PM, toolIdentifiers2.mf];
    const entries = [fieldSource.w7, fieldSource.X4, fieldSource.nr, fieldSource.xA, fieldSource.tt, fieldSource.sq, fieldSource.layerCountMeta, fieldSource.a2f, fieldSource.x$, fieldSource.jU, fieldSource.tB, fieldSource.aw1];
    return entries[lookupKeys.indexOf(lookupKey)];
  }
  encodeDocumentPresetForExport(presetToolId, entries) {
    let item;
    let resolvedCollection = this.getDocumentPresetFieldForToolId(presetToolId);
    console.log(resolvedCollection);
    if (entries) {
      const blend = presetToolId == toolIdentifiers2.jt;
      const selectedItems = [];
      for (item = 0; item < entries.length; item++) selectedItems.push((blend ? resolvedCollection.list : resolvedCollection)[entries[item]]);
      resolvedCollection = blend ? {
        brushConfigSeed: resolvedCollection.brushConfigSeed,
        brushPipelineSeed: resolvedCollection.brushPipelineSeed,
        list: selectedItems
      } : selectedItems;
    }
    if (presetToolId == toolIdentifiers2.DG) {
      const patt = new EditorDocument2();
      for (item = 0; item < resolvedCollection.length; item++) {
        const lefxValue = resolvedCollection[item].bq.Lefx;
        if (lefxValue) layerEffectProcessor.addLayerEffectPatternsToDoc(lefxValue, patt, this.appSettings.tt);
      }
      resolvedCollection = {
        Sk: patt.docExtraData.Patt ? patt.docExtraData.Patt : [],
        jA: resolvedCollection
      };
    }
    if (presetToolId == toolIdentifiers2.uI) {
      const ignoredValue = this.appSettings.w7;
      resolvedCollection = {
        brushPipelineSeed: [],
        brushConfigSeed: [],
        list: resolvedCollection
      };
      console.log(resolvedCollection);
    }
    console.log(resolvedCollection);
    const record = toolIdentifiers2.Bl[presetToolId];
    return record[2].encodeFormatData(resolvedCollection);
  }
  handleCutCommand() {
    const toolState = this.handleCopyCommand();
    const akl = this.Kf();
    if (akl == null || akl.selectedLayerIndices.length == 0) return;
    const ignoredValue = akl.layers[akl.selectedLayerIndices[0]];
    let data = new AppEvent2(AppMessages2.E.B);
    if (toolState == 1) {
      data.U = TransformTool2.pathComponentSelectToolId;
      data.data = {
        S: "remove",
        FS: "Cut Paths"
      };
    } else {
      data = new AppEvent2(AppMessages2.E.FB);
      data.data = {
        v3: "delete"
      };
    }
    this.dispatchEvent(data);
  }
  handleCopyCommand(copyMerged, layerIndex, flag) {
    let data;
    let item;
    let alphaText;
    if (copyMerged == null) copyMerged = false;
    const a0u = this.appSettings;
    console.log("doCopy", copyMerged, layerIndex);
    const depth = this.Kf();
    if (a0u.activeToolCode == TransformTool2.typeCreateOrEditToolId && this.getActiveToolInstance().isToolActive()) {
      data = new AppEvent2(AppMessages2.E.B, true);
      data.U = TransformTool2.typeCreateOrEditToolId;
      data.data = {
        S: "copyText"
      };
      this.dispatchEvent(data);
      return;
    }
    if (depth == null || depth.selectedLayerIndices.length == 0 && !copyMerged) return;
    const record = depth.layers[layerIndex == null ? depth.selectedLayerIndices[0] : layerIndex];
    const entries = depth.collectLayerEntries();
    const entriesHead = entries[0];
    const pixel = entries[1];
    const vogk = entriesHead[pixel[0]];
    if (!copyMerged && vogk != null && vogk.add.vmsk.j.length != 0 && productVariant2 == 0) {
      const alpha = TransformTool2.PathToolBase.extractPathSelection(vogk.add.vmsk, vogk.add.vogk);
      if (dom2.isAsyncClipboardSupported()) {
        alpha[0] = binaryResourceCodec.serializePathRecordsToJson(alpha[0]);
        alphaText = "vcb;" + JSON.stringify(alpha);
        FileIoController.writeClipboardItem(new Blob([alphaText], {
          type: "text/plain"
        }));
      } else a0u.XY = alpha;
      return 1;
    } else if (depth.activeSelection == null) {
      if (dom2.isAsyncClipboardSupported()) {
        const sourceDocumentIndex = this.K_.indexOf(depth);
        const clipboardSnapshotToken = FileIoController.createLayerClipboardSnapshot(depth, sourceDocumentIndex);
        if (clipboardSnapshotToken == null) return;
        alphaText = "lrs;" + sourceDocumentIndex + ";" + JSON.stringify(depth.selectedLayerIndices) + ";" + clipboardSnapshotToken;
        FileIoController.writeClipboardItem(new Blob([alphaText], {
          type: "text/plain"
        }));
      }
    } else {
      let sourceMatrix;
      let blendMatrix;
      if (copyMerged) {
        const blend = new Rect(0, 0, depth.docWidth, depth.docHeight);
        blendMatrix = blend.intersectRect(depth.activeSelection.V);
        sourceMatrix = util.allocatePixelBuffer(blendMatrix.getArea() * 4, depth.depth);
        util.copyRgbaPixelsInRect(depth.getCompositeBuffer(), blend, sourceMatrix, blendMatrix);
        util.multiplyAlphaChannelByMaskInRect(depth.activeSelection.G, depth.activeSelection.V, sourceMatrix, blendMatrix);
      } else if (depth.selectedExtraChannelIndices.length != 0) {
        blendMatrix = depth.activeSelection.V.clone();
        sourceMatrix = util.allocatePixelBuffer(blendMatrix.getArea() * 4, depth.depth);
        const entry = depth.docExtraChannels[depth.selectedExtraChannelIndices[0]];
        const entryValue = entry.extractEffectiveMaskRect(blendMatrix);
        util.copyGrayscaleToRgbChannels(entryValue, sourceMatrix);
        util.copyChannelToRgbaBuffer(depth.activeSelection.G, sourceMatrix, 3);
      } else {
        const ratio = record.extractSelectedLayerPixels(depth, depth.activeSelection);
        if (ratio == null) {
          alert("Copied area is empty");
          return;
        }
        sourceMatrix = ratio.sV;
        blendMatrix = ratio.V;
      }
      const index = depth.A.activeChannelMask;
      const word = index[0] + index[1] + index[2];
      if (word == 1) {
        const indexValue = index.indexOf(1);
        for (item = 0; item < sourceMatrix.length; item += 4) sourceMatrix[item] = sourceMatrix[item + 1] = sourceMatrix[item + 2] = sourceMatrix[item + indexValue];
      }
      const grid = new Point(depth.docWidth, depth.docHeight);
      if (dom2.isAsyncClipboardSupported() && flag != true) {
        let depthValueValue = depth.depth;
        if (depthValueValue == 32) {
          depthValueValue = 8;
          sourceMatrix = encodeOptions2.preparePixelsForEncoding(sourceMatrix, depth.getIccColorProfile(), false, depth, depthValueValue);
        }
        const getCodecValue = encodeOptions2.getCodec("PNG").encodeRawPngFrame(sourceMatrix.buffer, blendMatrix.width, blendMatrix.height, depthValueValue);
        FileIoController.writeClipboardItem(new Blob([new Uint8Array(getCodecValue)], {
          type: "image/png"
        }));
        this.clipboardCopyMetadata = {
          contentRectBounds: blendMatrix,
          BT: grid
        };
      } else a0u.pB = {
        buffer: sourceMatrix,
        V: blendMatrix,
        BT: grid
      };
      a0u.atP = blendMatrix.clone();
      a0u.XY = null;
      data = new AppEvent2(AppMessages2.E.FB);
      data.data = {
        v3: "copyEvent",
        n2: true
      };
      this.dispatchEvent(data);
    }
  }
  handlePasteCommand(pastePayload, pasteFlagEnabled, flag) {
    let imageSource;
    let engine;
    if (pasteFlagEnabled) this.pendingPasteIntoSelection = true;
    console.log("doPaste");
    const alpha = this.appSettings;
    const buffer = alpha.pB;
    const ignoredValue = this.sp;
    let selectedOffsetItem;
    if (this.K_.length == 0) {
      if (!pastePayload && dom2.isAsyncClipboardSupported()) {
        FileIoController.readClipboardItems(this, null);
        return;
      }
      if (buffer) {
        imageSource = encodeOptions2.resolveCodecPrefix("image.psd", [{
          data: buffer.buffer.buffer,
          framePixelBounds: buffer.V
        }]);
        engine = new AppEvent2(AppMessages2.E.b);
        engine.data = {
          S: AppMessages2.m.cY,
          currentDocument: imageSource
        };
        this.dispatchEvent(engine);
      }
      return;
    }
    imageSource = this.Kf();
    if (alpha.activeToolCode == TransformTool2.typeCreateOrEditToolId && this.getActiveToolInstance().isToolActive()) {
      FileIoController.readClipboardItems(this, null);
      return;
    }
    const record = imageSource.layers[imageSource.selectedLayerIndices.length == 0 ? imageSource.layers.length - 1 : imageSource.selectedLayerIndices[0]];
    if (alpha.XY) {
      const selectedLayerIndex = imageSource.collectLayerEntries(true);
      const firstEntry = selectedLayerIndex[0];
      const entries = selectedLayerIndex[1];
      selectedOffsetItem = firstEntry[entries[0]];
    }
    engine = new AppEvent2(AppMessages2.E.B, true);
    if (alpha.XY != null && selectedOffsetItem != null) {
      engine.U = TransformTool2.pathComponentSelectToolId;
      engine.data = {
        S: "append",
        FS: "Paste Paths",
        S_: alpha.XY
      };
    } else if (!pastePayload && dom2.isAsyncClipboardSupported() && flag != true) {
      const ignoredInput = navigator.userAgent.toLowerCase();
      FileIoController.readClipboardItems(this, this.storePastedBufferAndNotify.bind(this));
      return;
    } else {
      if (buffer == null) return;
      if (imageSource.requireSingleEditableLayer(false) && (imageSource.A.activeChannelMask.join("") != "111" || imageSource.selectedExtraChannelIndices.length != 0 || record.layerEditTargetMode > 0 || record.boundsRect.isEmpty())) {
        engine.U = TransformTool2.paintbrushToolId;
        engine.data = {
          S: "draw",
          aLV: true,
          FS: [5, 2]
        };
      } else {
        engine.U = TransformTool2.layersPanelId;
        engine.data = {
          S: Layer2.kp,
          agK: this.pendingPasteIntoSelection
        };
        this.pendingPasteIntoSelection = false;
      }
      engine.data.pB = buffer;
      if (buffer.V.x == 0 && buffer.V.y == 0 && (imageSource.activeSelection == null || !imageSource.activeSelection.V.equals(buffer.V))) {
        const sourceTransform = imageSource.A.iA;
        let rate = imageSource.A.documentToViewportPoint(imageSource.docWidth / 2, imageSource.docHeight / 2);
        const blend = imageSource.docWidth - buffer.V.width;
        const ratio = imageSource.docHeight - buffer.V.height;
        if (sourceTransform.containsPoint(rate)) {
          const selectedLayerIndexValue = imageSource.getActiveArtboardLayerIndex();
          if (selectedLayerIndexValue == -1) {
            buffer.V.x = blend >> 1;
            buffer.V.y = ratio >> 1;
          } else {
            const item = imageSource.layers[selectedLayerIndexValue].getArtboardRect();
            buffer.V.x = Math.floor((item.width - buffer.V.width) / 2);
            buffer.V.y = Math.floor((item.height - buffer.V.height) / 2);
          }
        } else {
          rate = imageSource.A.canvasToDocumentPoint(sourceTransform.width / 2, sourceTransform.height / 2);
          console.log(rate);
          buffer.V.x = Math.max(0, Math.min(blend, Math.round(rate.x - buffer.V.width / 2)));
          buffer.V.y = Math.max(0, Math.min(ratio, Math.round(rate.y - buffer.V.height / 2)));
        }
      }
    }
    this.dispatchEvent(engine);
    engine = new AppEvent2(AppMessages2.E.FB);
    engine.data = {
      v3: "paste",
      n2: true
    };
    this.dispatchEvent(engine);
  }
  processOpenDocuments() {
    const layerContext = this.appSettings.jC;
    if (layerContext.hasPendingFonts()) return;
    for (let aaiValue = 0; aaiValue < this.K_.length; aaiValue++) {
      const record = this.K_[aaiValue];
      if (!pathRasterizer.ensureDocumentTextFontsReady(record, layerContext, this)) continue;
      if (record.needsTextRasterization) pathRasterizer.rasterizeDocumentTextLayers(record, layerContext, this);
      const linkedItems = record.docExtraData.lnk2;
      if (linkedItems)
        for (let item = 0; item < linkedItems.length; item++) {
          const aai = linkedItems[item];
          if (aai.needsTextRasterization) TransformTool2.LayersPanel.refreshLinkedSmartObjectLayers(record, aai.mediaChunkFourCc, aai, aai, layerContext);
        }
      if (record.postOpenInitialized) continue;
      record.postOpenInitialized = true;
      if (record.activeSmartObjectRef && record.activeSmartObjectRef.akB) scriptEvaluator.runScript(record.activeSmartObjectRef.akB, this);
      this.dispatchStatusNotification();
      const data = new AppEvent2(AppMessages2.E.B);
      data.U = TransformTool2.qg;
      data.data = {
        S: "start",
        activeFilterCode: "blurbTransform"
      };
      data.data = {
        S: "start",
        activeFilterCode: "rigidTransform"
      };
      data.data = {
        S: "start",
        activeFilterCode: "perspectiveWarpTransform"
      };
      const saveForWebRequest = new AppEvent2(AppMessages2.E.b);
      saveForWebRequest.data = {
        S: AppMessages2.m.Q3,
        dm: DockedPanelBase.J_.aO4
      };
      saveForWebRequest.data = {
        S: AppMessages2.m._a,
        dm: "saveforweb",
        yR: 2,
        layerHighlightColor: 16711935,
        cr: 6,
        index: [10, 0]
      };
    }
  }
  switchActiveTool(nextToolId) {
    this.loadUnseenConfiguredResources();
    const font = this.appSettings;
    const activeToolId = font.activeToolCode;
    let fontChanged = false;
    if (nextToolId == toolIdentifiers2.ME) {
      if (this.X.map[activeToolId].hu) this.X.map[activeToolId].hu.handleStateUpdate(font, nextToolId);
    } else
      for (const toolId2 in this.X.map)
        if (this.X.map[toolId2].hu) this.X.map[toolId2].hu.handleStateUpdate(font, nextToolId);
    if (nextToolId == toolIdentifiers2.MK) {
      if (activeToolId != TransformTool2.typeCreateOrEditToolId) this.X.map[TransformTool2.typeCreateOrEditToolId].U.updateToolMode(font, nextToolId);
      this.processOpenDocuments();
    }
    this.documentTabsPanel.handleStateUpdate(font, nextToolId);
    this.toolStripWidget.handleStateUpdate(font, nextToolId);
    this.dialogWindowManager.handleStateUpdate(font, nextToolId);
    if (productVariant2 == 1 && nextToolId == toolIdentifiers2.aY) {
      const data = new AppEvent2(AppMessages2.E.B, true);
      data.U = TransformTool2.layersPanelId;
      data.data = {
        S: Layer2.Jl
      };
      this.dispatchEvent(data);
    } else this.getActiveToolInstance().updateToolMode(font, nextToolId);
    this.rightSidebarDock.handleStateUpdate(font, nextToolId);
    this.topMenuBar.handleStateUpdate(font, nextToolId);
    if (productVariant2 == 1) this.toolControllerFieldState.handleStateUpdate(font, nextToolId);
    if (nextToolId == toolIdentifiers2.N$ || nextToolId == toolIdentifiers2.uW) {
      themeVars2.applyThemeCssVariables(font.ff);
      this.update(true);
    }
    const flag = font.textEditorStyleSpec;
    const fontValueValue = flag.textCharStyleData.Font;
    if (nextToolId == toolIdentifiers2.kV && fontValueValue != null && flag.eb[fontValueValue].Name != font.font) {
      font.font = flag.eb[fontValueValue].Name;
      fontChanged = true;
    }
    if ([toolIdentifiers2.fR, toolIdentifiers2.Eh, toolIdentifiers2.o7, toolIdentifiers2.jZ, toolIdentifiers2.vP, toolIdentifiers2.m1, toolIdentifiers2.Jv, toolIdentifiers2.k0, toolIdentifiers2.hz, toolIdentifiers2.KN, toolIdentifiers2.lM, toolIdentifiers2.b0, toolIdentifiers2.P7, toolIdentifiers2.a4, toolIdentifiers2.N$].indexOf(nextToolId) != -1 || fontChanged) this.persistUserGlobalSettings();
  }
  persistUserGlobalSettings() {
    if (!this.oG) return;
    const entries = [];
    const map = this.X.map;
    for (const mapKey in map) {
      const record = map[mapKey].U;
      if (record.serializeToolState && record.serializeToolState() != null) entries.push(parseInt(mapKey), record.serializeToolState());
    }
    const font = this.appSettings;
    const fixed = font.ra;
    const options = {};
    if (fixed.gridColor != 8421504) options.gc = fixed.gridColor;
    if (fixed.docGuideColor != 65535) options.uc = fixed.docGuideColor;
    if (fixed.smartGuideColor != 33023) options.lc = fixed.smartGuideColor;
    if (fixed.gridSpacing != 20) options.gs = parseFloat(fixed.gridSpacing.toFixed(2));
    if (fixed.gridMajorInterval != 0) options.gv = parseFloat(fixed.gridMajorInterval.toFixed(2));
    if (fixed.gridSubdivisions != 1) options.gn = fixed.gridSubdivisions;
    if (fixed.gridUnits != 0) options.gu = fixed.gridUnits;
    if (fixed.gridStyle != 0) options.gt = fixed.gridStyle;
    if (fixed.rulerUnitMode != 0) options.ru = fixed.rulerUnitMode;
    if (fixed.showGrid != false) options.gr = fixed.showGrid ? 1 : 0;
    if (fixed.documentGuidesList != true) options.gd = fixed.documentGuidesList ? 1 : 0;
    if (fixed.showSelectionEdges != true) options.se = fixed.showSelectionEdges ? 1 : 0;
    if (fixed.vectorPaths != true) options.pa = fixed.vectorPaths ? 1 : 0;
    if (fixed.showPixelGrid != true) options.pg = fixed.showPixelGrid ? 1 : 0;
    if (fixed.documentSlices != true) options.sl = fixed.documentSlices ? 1 : 0;
    const fontSettings = {};
    if (font.strokeStepSpacing != 0) fontSettings.fc = font.strokeStepSpacing;
    if (font.strokeFillColor != 16777215) fontSettings.bc = font.strokeFillColor;
    if (font.kz != false) fontSettings.ru = font.kz ? 1 : 0;
    if (font.j2 != true) fontSettings.ex = font.j2 ? 1 : 0;
    if (font.Ae.length != 0) fontSettings.ff = font.Ae.join(",");
    if (font.VV.length != 0) fontSettings.rs = font.VV.join(",");
    if (font.ff != 1) fontSettings.theme = font.ff;
    if (font.c7 != 0) fontSettings.co = font.c7;
    if (font.font != null && font.font != "DejaVuSans") fontSettings.fo = font.font;
    const ahiValue = DockedPanelBase.computePanelDockPersistenceDiff(font.effectRowElements);
    if (ahiValue.length != 0) fontSettings.pd = ahiValue;
    if (entries.length != 0) fontSettings.to = entries;
    if (localizationTable2.getCurrentLanguageCode() != "en") fontSettings.lang = localizationTable2.getCurrentLanguageCode();
    if (Object.keys(options).length != 0) fontSettings.ep = options;
    let globalConfig = localSettings.loadLocalState();
    if (globalConfig == null) globalConfig = {};
    globalConfig.globals = fontSettings;
    localSettings.saveLocalState(globalConfig);
  }
  syncModifierOverlayTool(toolId2) {
    const viewState = this.sp;
    const toolModel = this.currentPointerState;
    const alpha = this.appSettings.activeToolCode;
    if (alpha == null || this.X.map[alpha] == null) return;
    const toolActive = this.X.map[alpha].U;
    let bits = null;
    let shouldEnableTool = false;
    for (let item = 0; item < this.X.awz.length; item++) {
      const itemInGroup = this.X.awz[item];
      let flag = true;
      for (let targetToolId = 0; targetToolId < itemInGroup.XS.length; targetToolId++) {
        const groupIndex = itemInGroup.XS[targetToolId];
        if (!viewState.q(groupIndex)) flag = false;
      }
      if (flag && (!itemInGroup.gE || !toolActive.isToolActive()) && (itemInGroup.lB == null || itemInGroup.lB.indexOf(alpha) != -1)) {
        bits = itemInGroup.U;
        shouldEnableTool = itemInGroup.gE;
        break;
      }
    }
    if ((!toolModel.n7 || alpha == TransformTool2.lassoToolId || toolId2) && this.X.pn != bits && (bits != alpha || !shouldEnableTool)) {
      const toolInstance2 = this.Kf();
      if (this.X.pn != null && bits == null) this.getActiveToolInstance().disable(toolInstance2, this, this.appSettings, viewState, true);
      this.X.pn = bits;
      this.getActiveToolInstance().enable(toolInstance2, this, this.appSettings, viewState, bits != null && bits != alpha);
    }
  }
  disableActiveTool(_reason) {
    const mapKey = this.appSettings.activeToolCode;
    const disableKey = this.Kf();
    if (mapKey != null) {
      this.X.map[mapKey].U.disable(disableKey, this, this.appSettings, this.sp);
    }
  }
  ensureToolOptionsHudInitialized(sourceObject) {
    if (sourceObject.hu == null) {
      sourceObject.hu = new sourceObject.xg(sourceObject.U.id);
      sourceObject.hu.initializeToolOptionBar(sourceObject.U.id, sourceObject.U.toolIconPath);
      sourceObject.hu.handleStateUpdate(this.appSettings, toolIdentifiers2.uW);
      sourceObject.hu.updateLabels();
    }
  }
  activateTool(targetToolId, event) {
    for (let item = 0; item < this.K_.length; item++) this.K_[item].syncExpandedEditableLayer(true);
    if (targetToolId == TransformTool2.Rz && this.dialogWindowManager.getTopmostOverlayPanel()) return;
    const toolState = this.Kf();
    const blend = this.appSettings;
    if (this.X.map[targetToolId].U.canActivateTool(toolState, blend, event)) {
      this.disableActiveTool();
      if (targetToolId != blend.activeToolCode) this.X.aa_ = blend.activeToolCode ? blend.activeToolCode : TransformTool2.moveToolId;
      blend.activeToolCode = targetToolId;
      this.toolStripWidget.selectAndPromoteToolbarTool(blend.activeToolCode);
      const record = this.X.map[targetToolId];
      this.X.$a[record.toolGroupIndex] = record.a5A;
      this.ensureToolOptionsHudInitialized(record);
      this.toolOptionsBar.mountToolOptionsInConfbar(productVariant2 == 0 ? record.hu : this.toolControllerFieldState);
      const enable = record.U;
      enable.enable(toolState, this, this.appSettings, this.sp, false, event);
      if (toolState) toolState.layerTreeDirty = true;
      this.updateViewportLayout();
      this.topChromeHeaderBar.resetEmbeddedContentPosition();
    }
  }
  getActiveToolInstance(preferPrimary) {
    const map = this.X;
    const preferredKey = map.Sq;
    const flag = map.pn;
    let lookupKey = this.appSettings.activeToolCode;
    if (preferredKey) lookupKey = preferredKey;
    else if (flag && preferPrimary == null) lookupKey = flag;
    return map.map[lookupKey].U;
  }
  addOpenedDocumentToWorkspace(value) {
    let item;
    let record;
    let vmap;
    const ignoredValue = this.appSettings;
    const index = this.K_.indexOf(value);
    if (index != -1) {
      this.documentTabsPanel.selectActivePanelTab(index);
      return;
    }
    if (this.defaultServerConfig && (value.activeSmartObjectRef == null || value.activeSmartObjectRef.uK == null)) {
      value.activeSmartObjectRef = {
        uK: this.defaultServerConfig
      };
    }
    if (value.sourceUrl == null) {
      value.sourceUrl = "local," + this.nextLocalDocumentId + "," + value.name;
      this.nextLocalDocumentId++;
    }
    value.lastSavedTimestampMs = Date.now();
    if (productVariant2 == 1 && value.docExtraData.arts == null) value.convertDocumentToVectorMode();
    const push = [];
    for (item = 0; item < value.layers.length; item++) {
      record = value.layers[item];
      if (record.layerExtraData.SoLd != null) {
      }
      if (record.layerExtraData.PxSc != null) {
        const linkedResource = record.layerExtraData.PxSc;
        const lnkValue = linkedResource.frameReader.v.Lnk;
        if (isQuickMaskAction && lnkValue) {
          const listenerState = lnkValue.v.Nm.v;
          if (value.docExtraData.vmap == null) value.docExtraData.vmap = {};
          vmap = value.docExtraData.vmap;
          if (vmap[listenerState]) loadBlobMedia(new Blob([vmap[listenerState].raw])).then(function(newValue) {
            vmap[this.ayh].previewSourceInfo = newValue;
            value.invalidateRenderRegion();
          }.bind({
            ayh: listenerState
          }));
          else if (push.indexOf(listenerState) == -1) {
            push.push(listenerState);
            this.fileImportManager.routeFileUrlForImport({
              url: "images/" + listenerState
            });
          }
        }
      }
    }
    if (webglState2.CP) {
      webglState2.validateWebGlTextureLimits(Math.max(value.docWidth, value.docHeight), value.depth);
      for (item = 0; item < value.layers.length; item++) {
        record = value.layers[item];
        if (record.hasRelevantPixelData()) webglState2.validateWebGlTextureLimits(Math.max(record.boundsRect.width, record.boundsRect.height));
      }
    }
    value.Ji();
    value.rebuildAllLayerRenderNodes();
    if (value.hasPrecompositedBuffer) value.uploadCompositingBufferToGpu();
    else value.invalidateRenderRegion();
    value.hasPrecompositedBuffer = false;
    this.K_.push(value);
    this.documentTabsPanel.addPanelBlock(new toolOptionPanel(value));
    value.layerTreeDirty = true;
    value.viewportRepaintNeeded = true;
    this.processOpenDocuments();
    if (this.useMinimalWorkspaceOnOpen) this.setWorkspacePanelLayout(1);
    const data = new AppEvent2(AppMessages2.E.B);
    data.U = TransformTool2.yc;
    data.data = {
      S: "auto",
      aE2: 2
    };
  }
  Kf() {
    return this.K_[this.a7u];
  }
  hasNoOpenModalWindow() {
    return this.dialogWindowManager.getTopmostOverlayPanel() == null;
  }
  switchActiveDocumentTab(_event, navigationOffset) {
    this.disableActiveTool();
    const itemCount = this.K_.length;
    if (navigationOffset != null) this.documentTabsPanel.selectActivePanelTab((this.documentTabsPanel.getActiveDocumentTabIndex() + navigationOffset + itemCount) % itemCount);
    this.a7u = this.documentTabsPanel.getActiveDocumentTabIndex();
    const cyan = this.Kf();
    this.topMenuBar.syncTopbarDocumentContext(cyan, this.appSettings);
    if (productVariant2 == 1) this.toolControllerFieldState.syncToolConfigDisplay(cyan, this.appSettings);
    this.rightSidebarDock.updateView(cyan, this, this.appSettings);
    this.updateViewportLayout();
    if (cyan) cyan.layerTreeDirty = true;
  }
  closeDocumentTab(eventSlot) {
    this.disableActiveTool();
    const itemsAmount = this.K_;
    const selectedItemValue = itemsAmount[eventSlot.data.ne];
    itemsAmount.splice(eventSlot.data.ne, 1);
    if (itemsAmount.length == 0) {
      this.switchActiveDocumentTab(eventSlot);
      const temporaryNode = webglState2.getOffscreenCanvas();
      const overlayNode = toolOptionPanel.mO.FM;
      if (temporaryNode.parentNode) temporaryNode.parentNode.removeChild(temporaryNode);
      if (overlayNode.parentNode) overlayNode.parentNode.removeChild(overlayNode);
    }
    this.clearAutosaveCacheForDocument(selectedItemValue.name);
  }
  clearAutosaveCacheForDocument(targetKey) {
    const applicationState = this.appSettings.as;
    let removedAny = false;
    if (applicationState.V5 == null) return;
    for (const entryKey in applicationState.hS) {
      if (targetKey == null || entryKey == targetKey) {
        delete applicationState.hS[entryKey];
        removedAny = true;
      }
    }
    if (removedAny) {
      const notification = new AppEvent2(AppMessages2.E.b);
      notification.data = {
        S: AppMessages2.m.Am,
        GJ: toolIdentifiers2.kN,
        aDU: true
      };
      this.dispatchEvent(notification);
    }
  }
  remapOpenDocumentsFromTabShuffle(inputPayload) {
    const remappedEntries = [];
    const selectedKeys = inputPayload.data.akU;
    for (let entryIndex = 0; entryIndex < selectedKeys.length; entryIndex++) remappedEntries[entryIndex] = this.K_[selectedKeys[entryIndex]];
    this.K_ = remappedEntries;
    this.a7u = this.documentTabsPanel.getActiveDocumentTabIndex();
  }
  requestDuplicateToDocument(_event) {
    const documentContext = this.documentTabsPanel;
    const documentId = documentContext.getHoveredDocumentTabIndex();
    const documentManager = this.getActiveToolInstance();
    const ignoredValue = this.Kf();
    if (documentId == documentContext.getActiveDocumentTabIndex() || !documentManager.canDuplicateDocument()) return;
    this.duplicateToDocument(documentId, documentManager);
  }
  duplicateToDocument(sourceNode, prepareDocumentDuplicate) {
    console.log("dup2doc");
    const documentController = this.appSettings;
    const targetLayer = this.documentTabsPanel;
    const anchorLayer = this.Kf();
    const layerSpec = this.K_[sourceNode];
    let bufferLayer;
    const panelState = new AppEvent2(AppMessages2.E.B, true);
    panelState.U = TransformTool2.layersPanelId;
    if (anchorLayer.activeSelection == null) {
      panelState.data = {
        S: Layer2.hM,
        Z: anchorLayer.L3(null, true),
        BV: anchorLayer,
        Dl: layerSpec,
        acH: prepareDocumentDuplicate == null
      };
      this.dispatchEvent(panelState);
    } else bufferLayer = anchorLayer.layers[anchorLayer.selectedLayerIndices[0]].extractSelectedLayerPixels(anchorLayer, anchorLayer.activeSelection);
    let point = this.currentPointerState;
    const previousFlag = documentController.kz;
    documentController.kz = false;
    point = anchorLayer.A.canvasToDocumentPoint(point.x, point.y);
    if (prepareDocumentDuplicate) prepareDocumentDuplicate.prepareDocumentDuplicate(anchorLayer, this, documentController, this.sp);
    targetLayer.selectActivePanelTab(sourceNode);
    if (anchorLayer.activeSelection) {
      panelState.data = {
        S: Layer2.kp,
        pB: {
          buffer: bufferLayer.sV,
          V: bufferLayer.V
        }
      };
      this.dispatchEvent(panelState);
    }
    point = layerSpec.A.documentToViewportPoint(point.x, point.y);
    if (prepareDocumentDuplicate) prepareDocumentDuplicate.onGestureStart(layerSpec, this, documentController, this.sp, point);
    documentController.kz = previousFlag;
  }
  dispatchDocumentPointerGesture(action) {
    let activeTool;
    let data;
    let messagePayload;
    const history = this.Kf();
    activeTool = this.sp;
    const flag = this.appSettings;
    const actionEvent = action.HI;
    if (actionEvent) this.currentPointerState = actionEvent;
    if (actionEvent) actionEvent.y -= flag.c7;
    if (this.lastMultiTouchDownTime == null) this.lastMultiTouchDownTime = 0;
    if (action.action == "multidown") {
      this.layerControlsDivEl = action.Rs.length;
      this.lastMultiTouchDownTime = Date.now();
    }
    if (action.action == "up" && Date.now() - this.lastMultiTouchDownTime < 100) {
      data = new AppEvent2(AppMessages2.E.B);
      data.U = TransformTool2.historyPanelId;
      data.data = {
        S: this.layerControlsDivEl == 2 ? "h_stepbck" : "h_stepfwd"
      };
      this.dispatchEvent(data);
    }
    if (action.action.startsWith("multi")) {
      messagePayload = new AppEvent2(AppMessages2.E.B, true);
      messagePayload.data = {
        S: action.action,
        Rs: action.Rs
      };
      messagePayload.U = TransformTool2.zoomToolId;
      this.dispatchEvent(messagePayload);
      return;
    }
    const toolIndex = this.X.map[TransformTool2.moveToolId].U;
    if ((action.action == "down" || action.action == "rdown") && flag.activeToolCode != TransformTool2.moveToolId && this.X.pn != TransformTool2.moveToolId && toolIndex.canAutoActivateMoveTool(history, this, flag, activeTool, actionEvent)) {
      this.X.Sq = TransformTool2.moveToolId;
      toolIndex.enable(history, this, flag, activeTool, true);
    }
    if (action.action == "idown") {
      activeTool.LL("Space");
      this.syncModifierOverlayTool(true);
      action.action = "down";
    }
    const mask = this.dialogWindowManager.getTopmostOverlayPanel();
    const gestureTarget = mask != null && mask.supportsCanvasInput() && this.X.pn == null ? mask : this.getActiveToolInstance();
    if (action.action == "scroll") {
      const localValueAlt = !activeTool.q(KeyboardState2.CTRL) && action.xW;
      let scrollEnabled = activeTool.q(KeyboardState2.ALT);
      if (window.appLocalStorage.getItem("__zwh") == "1") scrollEnabled = !scrollEnabled;
      messagePayload = new AppEvent2(AppMessages2.E.B, true);
      messagePayload.data = {
        S: "scroll",
        GC: action.GC.Y(),
        HI: actionEvent,
        anE: localValueAlt
      };
      messagePayload.U = scrollEnabled || localValueAlt ? TransformTool2.zoomToolId : TransformTool2.handToolId;
      this.dispatchEvent(messagePayload);
    }
    if (mask != null && gestureTarget != mask && this.dialogWindowManager.isModalDialog() && gestureTarget.id != TransformTool2.handToolId && gestureTarget.id != TransformTool2.zoomToolId) return;
    if (action.action == "down") {
      const gestureState = gestureTarget.beginToolGesture || gestureTarget.onGestureStart;
      gestureState.call(gestureTarget, history, this, flag, activeTool, actionEvent);
    }
    if (action.action == "rdown") {
      if (productVariant2 == 1) {
      } else {
        const secondaryGestureHandler = gestureTarget.applySelectionMode || gestureTarget.handleSecondaryGesture || gestureTarget.onSecondaryGestureStart;
        if (secondaryGestureHandler) secondaryGestureHandler.call(gestureTarget, history, this, flag, activeTool, actionEvent);
      }
    }
    if (action.action == "move") {
      const moveGestureHandler = gestureTarget.updateToolGesture || gestureTarget.onGestureMove;
      moveGestureHandler.call(gestureTarget, history, this, flag, activeTool, actionEvent);
    }
    if (action.action == "up" || action.action == "iup" || action.action == "cancellast") {
      const finishGestureHandler = gestureTarget.finishToolGesture || gestureTarget.onGestureEnd;
      finishGestureHandler.call(gestureTarget, history, this, flag, activeTool, actionEvent, action.action == "cancellast");
    }
    if (action.action == "rup") {
      if (productVariant2 == 1) {
        if (this.vectorCanvasContextMenu == null) {
          const entries = toolContext.buildClipboardEditMenuEntries();
          const ignoredValue = function(source) {
            return {
              d: source != null
            };
          };
          activeTool = KeyboardState2;
          const toolParameters = activeTool.CTRL;
          entries[0][2]._b = true;
          this.vectorCanvasContextMenu = new ContextMenu2([entries[0][0], entries[0][1], entries[0][2], {
            name: [8, 0],
            XS: [toolParameters, activeTool.$s]
          }, {
            name: [8, 1],
            XS: [toolParameters, activeTool.RK],
            _b: true
          }, {
            name: [8, 3],
            evaluateMenuState: function(unusedParam, sourceObject) {
              return {
                BK: sourceObject.kz
              };
            },
            XS: [toolParameters, activeTool.J_],
            _b: true
          }, {
            name: "Outline View",
            evaluateMenuState: function(frame, unusedArg) {
              return {
                BK: frame && frame.docExtraData.prvw == 0,
                d: frame != null
              };
            },
            XS: [toolParameters, activeTool.$b]
          }], [entries[1][0], entries[1][1], entries[1][2], {
            s: AppMessages2.E.B,
            U: TransformTool2.zoomToolId,
            M: {
              S: "zoom",
              lz: true
            }
          }, {
            s: AppMessages2.E.B,
            U: TransformTool2.zoomToolId,
            M: {
              S: "zoom",
              lz: false
            }
          }, {
            s: AppMessages2.E.b,
            M: {
              S: AppMessages2.m.Am,
              GJ: toolIdentifiers2.vP
            }
          }, {
            s: AppMessages2.E.B,
            U: TransformTool2.zoomToolId,
            M: {
              S: "prvw"
            }
          }]);
        }
        const viewModel2 = this.vectorCanvasContextMenu;
        viewModel2.parent = this;
        viewModel2.updateLabels();
        viewModel2.update(history, flag);
        messagePayload = new AppEvent2(AppMessages2.E.b, true);
        messagePayload.data = {
          S: AppMessages2.m.ag,
          NX: viewModel2,
          x: actionEvent.Vt + 2,
          y: actionEvent.QM + 1
        };
        this.dispatchEvent(messagePayload);
      } else {
        const polygonalLassoTool = gestureTarget.id == TransformTool2.marqueeRectToolId || gestureTarget.id == TransformTool2.marqueeEllipToolId || gestureTarget.id == TransformTool2.objectSelectToolId || gestureTarget.id == TransformTool2.lassoToolId || gestureTarget.id == TransformTool2.polygonalLassoToolId || gestureTarget.id == TransformTool2.magneticLassoToolId || gestureTarget.id == TransformTool2.quickSelectToolId || gestureTarget.id == TransformTool2.magicWandToolId ? "restoreSelectionState" : gestureTarget.id == TransformTool2.penToolId || gestureTarget.id == TransformTool2.curvaturePenToolId || gestureTarget.id == TransformTool2.freeformPenToolId || gestureTarget.id == TransformTool2.pathComponentSelectToolId || gestureTarget.id == TransformTool2.directSelectToolId ? "selectPathPoint" : "handleToolContextAction";
        const record = gestureTarget[polygonalLassoTool] || gestureTarget.onContextGestureAction;
        if (record) record.call(gestureTarget, history, this, flag, activeTool, actionEvent);
      }
    }
    if (action.action == "iup") {
      activeTool.RT("Space");
      this.syncModifierOverlayTool(true);
    }
    if (action.action == "cancellast") {
      if (history && history.history.length != 0 && Date.now() - history.history[history.history.length - 1].recordTimestampMs < 200) {
        data = new AppEvent2(AppMessages2.E.B);
        data.U = TransformTool2.historyPanelId;
        data.data = {
          S: "h_stepbck"
        };
        this.dispatchEvent(data);
      }
    }
    const toolContextState = this.rightSidebarDock;
    if (action.action == "down") toolContextState.onGestureStart(history, this, flag, activeTool, actionEvent);
    if (action.action == "move") toolContextState.onGestureMove(history, this, flag, activeTool, actionEvent);
    if (action.action == "up") toolContextState.onGestureEnd(history, this, flag, activeTool, actionEvent);
    if (action.action == "down" || action.action == "up") {
      this.syncModifierOverlayTool();
    }
    if (action.action == "down" || action.action == "up" || action.action == "ctx") {
      history.layerTreeDirty = true;
    }
    if ((action.action == "up" || action.action == "rup") && this.X.Sq) {
      this.X.Sq = null;
      toolIndex.disable(history, this, flag, activeTool);
    }
    if (history && flag.kz) history.viewportRepaintNeeded = true;
  }
  stepAutoPanAndUpdate(_event) {
    const appState = this.Kf();
    const pointerPositionValue = this.currentPointerState;
    if (appState && this.getActiveToolInstance().supportsToolAutoPan(pointerPositionValue, this.sp)) {
      const timeScale = appState.A;
      const viewportWidth = timeScale.iA.width;
      const viewportHeight = timeScale.iA.height;
      let alpha = 0;
      let verticalPanDelta = 0;
      const blend = 16;
      if (pointerPositionValue.x < blend) alpha = blend - pointerPositionValue.x;
      if (pointerPositionValue.x > viewportWidth - blend) alpha = pointerPositionValue.x - (viewportWidth - blend);
      if (pointerPositionValue.y < blend) verticalPanDelta = blend - pointerPositionValue.y;
      if (pointerPositionValue.y > viewportHeight - blend) verticalPanDelta = pointerPositionValue.y - (viewportHeight - blend);
      const panSpeedMultiplier = this.sp.q(KeyboardState2.SHIFT) ? 8 : 1;
      if ((alpha != 0 || verticalPanDelta != 0) && (appState.docWidth * timeScale.viewportZoomScale > viewportWidth || appState.docHeight * timeScale.viewportZoomScale > viewportHeight)) {
        alpha = Math.min(5, alpha * 0.5) * panSpeedMultiplier;
        verticalPanDelta = Math.min(5, verticalPanDelta * 0.5) * panSpeedMultiplier;
        if (pointerPositionValue.x > blend) alpha = -alpha;
        if (pointerPositionValue.y > blend) verticalPanDelta = -verticalPanDelta;
        timeScale.e.x += alpha;
        timeScale.e.y += verticalPanDelta;
        this.dispatchDocumentPointerGesture({
          HI: this.currentPointerState,
          action: "move"
        });
        appState.panelsRefreshNeeded = true;
      }
    }
    this.update();
  }
  update(forceRepaint) {
    const activeDocument = this.Kf();
    if (activeDocument == null) return;
    if (productVariant2 != 0) {
      if (activeDocument.buffer) throw "e";
    }
    if (activeDocument.Hq) {
      setTime.setTime(activeDocument.ym, "time", audioOutputService.getTime());
      activeDocument.invalidateRenderRegion();
    }
    if (productVariant2 == 0 && activeDocument.ym && isQuickMaskAction) {
      activeDocument.updateVideoLayerFrames();
    }
    if (activeDocument.layerTreeDirty) {
      const toolMap = this.X.map;
      for (const contextData in toolMap) {
        if (toolMap[contextData].U.refreshToolState) toolMap[contextData].U.refreshToolState(activeDocument, this, this.appSettings, this.sp);
      }
      if (productVariant2 == 1) {
        toolMap[TransformTool2.penToolId].U.refreshToolState(activeDocument, this, this.appSettings, this.sp, true);
      }
    }
    if (activeDocument.dirtyRenderBounds && productVariant2 == 0) {
      if (webglState2.CP) webglState2.validateWebGlTextureLimits(Math.max(activeDocument.docWidth, activeDocument.docHeight));
    }
    if (activeDocument.dirtyRenderBounds && productVariant2 == 0) {
      activeDocument.renderDirtyLayers();
    }
    const bits = activeDocument.A;
    const previousTimestamp = this.lastTimestampMs;
    const currentTimestamp = this.lastTimestampMs = Date.now();
    if (activeDocument.dirtyRenderBounds || activeDocument.selectionOverlayDirty || activeDocument.viewportRepaintNeeded || activeDocument.panelsRefreshNeeded || forceRepaint || bits.animatedZoomScale != bits.viewportZoomScale || !bits.animatedPanOffset.equals(bits.e)) {
      const alpha = bits.animatedZoomScale;
      if (bits.animatedZoomScale != bits.viewportZoomScale) {
        const zoomStep = TransformTool2.ZoomTool.stepZoomLevel(bits.viewportZoomScale, bits.animatedZoomScale > bits.viewportZoomScale);
        const zoomRate = 0.12;
        if (bits.animatedZoomScale < bits.viewportZoomScale && bits.animatedZoomScale < zoomStep) bits.animatedZoomScale = zoomStep;
        if (bits.animatedZoomScale > bits.viewportZoomScale && bits.animatedZoomScale > zoomStep) bits.animatedZoomScale = zoomStep;
        const zoomIncrement = Math.abs(bits.viewportZoomScale - zoomStep) * (currentTimestamp - previousTimestamp) * 1e-3 / zoomRate;
        if (bits.animatedZoomScale < bits.viewportZoomScale) bits.animatedZoomScale = Math.min(bits.viewportZoomScale, bits.animatedZoomScale + zoomIncrement);
        else bits.animatedZoomScale = Math.max(bits.viewportZoomScale, bits.animatedZoomScale - zoomIncrement);
      }
      const gain = alpha == bits.viewportZoomScale ? 0 : (bits.animatedZoomScale - bits.viewportZoomScale) / (alpha - bits.viewportZoomScale);
      bits.animatedPanOffset.x = bits.e.x + gain * (bits.animatedPanOffset.x - bits.e.x);
      bits.animatedPanOffset.y = bits.e.y + gain * (bits.animatedPanOffset.y - bits.e.y);
      this.documentTabsPanel.updateView(activeDocument, this.K_, this.appSettings);
    }
    if ((activeDocument.dirtyRenderBounds || activeDocument.panelsRefreshNeeded || activeDocument.layerTreeDirty) && (!this.currentPointerState.n7 || activeDocument.forcePanelUpdateDuringDrag)) {
      if (activeDocument.layerTreeDirty) activeDocument.rebuildAllLayerRenderNodes();
      this.rightSidebarDock.updateView(activeDocument, this, this.appSettings);
      this.toolStripWidget.syncToolbarMaskModeIndicators(activeDocument, this.sp);
      if (productVariant2 == 1) this.toolControllerFieldState.updateView(activeDocument);
      activeDocument.hasUnsavedChanges = false;
    }
    activeDocument.forcePanelUpdateDuringDrag = false;
    activeDocument.layerTreeDirty = false;
    activeDocument.dirtyRenderBounds = null;
    activeDocument.selectionOverlayDirty = activeDocument.viewportRepaintNeeded = activeDocument.panelsRefreshNeeded = false;
  }
  handleDocumentBodyKeyDown(keyEvent) {
    const bits = keyEvent.target.tagName.toLowerCase();
    const ignoredInput = keyEvent.target.getAttribute("type");
    const abyValue = KeyboardState2;
    const ignoredValue = abyValue.matchesCode(keyEvent.code, abyValue.ENTER);
    if (!((bits == "input" || bits == "select" || bits == "button") && abyValue.matchesCode(keyEvent.code, abyValue.TAB))) {
      if (abyValue.isEditableShortcutEvent(keyEvent) && bits != "select") {
        keyEvent.preventDefault();
      }
      this.sp.LL(abyValue.normalizeEventCode(keyEvent), Boolean(keyEvent.repeat));
      this.handleOverlayKeyInput("down");
    }
  }
  handleGlobalKeyUp(keyEvent) {
    const modifierState = this.sp;
    if (keyEvent.key == " ") modifierState.cK();
    if (KeyboardState2.matchesCode(keyEvent.code, KeyboardState2.META)) modifierState.reset();
    modifierState.RT(KeyboardState2.normalizeEventCode(keyEvent));
    modifierState.ae3(keyEvent.getModifierState("CapsLock"));
    const targetTagName = keyEvent.target.tagName.toLowerCase();
    if (KeyboardState2.isEditableShortcutEvent(keyEvent) && targetTagName != "select") {
      keyEvent.preventDefault();
    }
    this.handleOverlayKeyInput("up");
  }
  handleOverlayKeyInput(timeScaleDirection) {
    const reset = this.sp;
    const layerIndex = this.Kf();
    const bits = layerIndex != null && layerIndex.selectedLayerIndices.length != 0;
    let toolAction;
    let data;
    let secondaryToolAction;
    let item;
    let blend;
    let updateToolInputState;
    let pixel;
    if (this.overlayNotificationManager.getTopmostOverlayPanel() != null) {
      if (reset.q(KeyboardState2.ESCAPE) || reset.q(KeyboardState2.ENTER)) {
        this.overlayNotificationManager.hideTopmostNotificationPanel();
      }
      return;
    }
    this.syncModifierOverlayTool();
    const flag = this.isGlobalShortcutAvailable(KeyboardState2.CTRL);
    const selectionState = reset.q(KeyboardState2.ALT);
    const includeSubLayers = reset.q(KeyboardState2.SHIFT);
    if (flag && reset.q(KeyboardState2.zZ) && timeScaleDirection == "down") {
      toolAction = new AppEvent2(AppMessages2.E.B);
      data = new AppEvent2(AppMessages2.E.b);
      toolAction.U = TransformTool2.historyPanelId;
      if (includeSubLayers) {
        toolAction.data = {
          S: "h_stepfwd"
        };
      } else {
        toolAction.data = {
          S: "h_stepbck"
        };
      }
      if (this.dialogWindowManager.getTopmostOverlayPanel() != null && this.dialogWindowManager.getTopmostOverlayPanel().isModalDialog()) {
      } else this.dispatchEvent(toolAction);
    }
    if (flag) {
      toolAction = new AppEvent2(AppMessages2.E.B);
      secondaryToolAction = new AppEvent2(AppMessages2.E.FB);
      data = new AppEvent2(AppMessages2.E.b);
      if (reset.q(KeyboardState2.xs) && reset.q(KeyboardState2.U7)) {
        data.data = {
          S: AppMessages2.m._a,
          dm: "storwindow"
        };
        this.dispatchEvent(data);
      }
      if (!selectionState && timeScaleDirection == "down")
        for (const indexInKeys in adjustmentTypeDefinitions2.keys) {
          const valueFlag = adjustmentTypeDefinitions2.keys[indexInKeys];
          let allLayersHaveAccess = true;
          for (item = 0; item < valueFlag.length; item++)
            if (!reset.q(valueFlag[item])) allLayersHaveAccess = false;
          if (allLayersHaveAccess) {
            toolAction.U = TransformTool2.yc;
            if (indexInKeys == "hue2" && includeSubLayers && layerIndex.layers[layerIndex.selectedLayerIndices[0]].layerExtraData.SoLd == null) toolAction.data = {
              S: "auto",
              aE2: 3
            };
            else toolAction.data = {
              S: "start",
              Ma: indexInKeys
            };
          }
        }
      if (reset.q(KeyboardState2.m)) {
        if (selectionState) {
          secondaryToolAction.data = {
            v3: "selectAllLayers",
            Kg: {
              classID: "null",
              null: actionDescriptorFactory2.createObjectReference("Lyr", true)
            }
          };
        } else if (includeSubLayers) {
        } else secondaryToolAction.data = TransformTool2.SelectionToolBase.buildSelectAllAction(true);
      }
      if (reset.q(KeyboardState2.ia)) {
        if (selectionState) data.data = {
          S: AppMessages2.m._a,
          dm: "csize"
        };
        else if (layerIndex) data.data = {
          S: AppMessages2.m.X9,
          Nl: includeSubLayers
        };
      }
      if (reset.q(KeyboardState2.HN) && layerIndex.activeSelection) {
        secondaryToolAction.data = TransformTool2.SelectionToolBase.buildSelectAllAction();
      }
      if (reset.q(KeyboardState2.E) && timeScaleDirection == "down") {
        if (includeSubLayers) secondaryToolAction.data = {
          v3: "mergeVisible"
        };
        else if (
          /** @type {{d: boolean}} */
          selectionData2.getMergeLayersMenuState(layerIndex).d
        ) secondaryToolAction.data = {
          v3: "mergeLayersNew",
          Kg: {
            __name: "Merge Layers",
            classID: "Mrg2"
          }
        };
      }
      if (reset.q(KeyboardState2.dx)) {
        if (includeSubLayers && this.appSettings.activeToolCode != TransformTool2.Rz) data.data = {
          S: AppMessages2.m._a,
          dm: "afw_fade"
        };
        else if (selectionState) {
          toolAction.U = TransformTool2.qg;
          toolAction.data = {
            S: "applylast"
          };
        } else data.data = {
          S: AppMessages2.m.yr
        };
      }
      if (reset.q(KeyboardState2.ib)) {
        if (selectionState) {
          if (layerIndex && layerIndex.isLayerDescendantVisible(layerIndex.selectedLayerIndices[0])) {
            toolAction.U = TransformTool2.layersPanelId;
            toolAction.data = {
              S: Layer2.Ko
            };
          }
        } else {
          toolAction.U = TransformTool2.layersPanelId;
          toolAction.data = {
            S: Layer2.groupLayersAction,
            qh: includeSubLayers
          };
        }
      }
      if (productVariant2 == 1 && reset.q(KeyboardState2.Z1)) {
        toolAction.U = TransformTool2.layersPanelId;
        toolAction.data = {
          S: Layer2.groupLayersAction,
          isClippingPathMask: true,
          qh: selectionState
        };
      }
      if (reset.q(KeyboardState2.Kb)) {
        data.data = {
          S: AppMessages2.m.Am,
          GJ: toolIdentifiers2.m1
        };
      }
      if (reset.q(KeyboardState2.xs)) {
        if (includeSubLayers) {
          toolAction.data = null;
          if (selectionState) data.data = {
            S: AppMessages2.m._a,
            dm: "finfo"
          };
          else secondaryToolAction.data = {
            v3: "inverse"
          };
        } else if (selectionState) data.data = {
          S: AppMessages2.m._a,
          dm: "isize"
        };
      }
      if (reset.q(KeyboardState2.Rd)) {
        if (productVariant2 == 1) {
          toolAction.U = TransformTool2.directSelectToolId;
          toolAction.data = {
            S: selectionState ? "average" : "join"
          };
        } else secondaryToolAction.data = {
          v3: (includeSubLayers ? "cut" : "copy") + "ToLayer"
        };
      }
      if (reset.q(KeyboardState2.oT)) {
        data.data = {
          S: AppMessages2.m._a,
          dm: "preferences"
        };
      }
      if (reset.q(KeyboardState2._u)) {
        if (includeSubLayers) {
          toolAction.U = TransformTool2.layersPanelId;
          toolAction.data = {
            S: Layer2.makeLayer
          };
        } else if (timeScaleDirection == "down") data.data = {
          S: AppMessages2.m._a,
          dm: "newproject"
        };
      }
      if (reset.q(KeyboardState2.Sz)) {
        if (selectionState) data.data = {
          S: AppMessages2.m._a,
          dm: "storwindow",
          symmetryAngleCount: 0
        };
        else {
          data.data = {
            S: AppMessages2.m.Ay
          };
          reset.reset();
        }
      }
      if (reset.q(KeyboardState2.Jx)) {
        data.data = {
          S: AppMessages2.m._a,
          dm: "saveforweb",
          cr: 3,
          aj4: true
        };
      }
      if (reset.q(KeyboardState2.J_)) {
        data.data = {
          S: AppMessages2.m.Am,
          GJ: toolIdentifiers2.vP
        };
      }
      if (reset.q(KeyboardState2.ub) && timeScaleDirection == "down") {
        if (includeSubLayers) {
          if (selectionState) data.data = {
            S: AppMessages2.m._a,
            dm: "saveforweb"
          };
          else data.data = {
            S: AppMessages2.m.oL
          };
        } else data.data = {
          S: AppMessages2.m.Y0
        };
      }
      if (reset.q(KeyboardState2.e1)) {
        if (includeSubLayers) {
          toolAction.U = TransformTool2.layersPanelId;
          toolAction.data = {
            S: Layer2.kL
          };
          this.dispatchEvent(toolAction);
          toolAction.U = TransformTool2.Rz;
          toolAction.data = {
            S: "again"
          };
        } else data.data = {
          S: AppMessages2.m.hF,
          U: TransformTool2.Rz
        };
      }
      const isModalDialogOpen = this.dialogWindowManager.getTopmostOverlayPanel() != null && this.dialogWindowManager.getTopmostOverlayPanel().isModalDialog();
      if (!isModalDialogOpen && reset.q(KeyboardState2.Qf) && timeScaleDirection == "down" && KeyboardState2.matchesCode(reset.lastKeyDownCode, KeyboardState2.Qf)) {
        if (!reset.lastKeyDownRepeat) {
          data.data = {
            S: AppMessages2.m.H_
          };
        }
        reset.RT(reset.lastKeyDownCode);
      }
      if (reset.q(KeyboardState2.a45)) {
        this.documentTabsPanel.requestCloseActivePanelItem();
      }
      if (reset.q(KeyboardState2.wH) && layerIndex && layerIndex.hasActiveDeselectableSelection()) {
        data.data = {
          S: AppMessages2.m.ml
        };
      }
      if (reset.q(KeyboardState2.$b) && layerIndex && productVariant2 == 1) {
        toolAction.U = TransformTool2.zoomToolId;
        toolAction.data = {
          S: "prvw"
        };
      }
      if (reset.q(KeyboardState2.$S) || reset.q(KeyboardState2.Xl)) {
        toolAction.U = TransformTool2.layersPanelId;
        toolAction.data = {
          S: Layer2.Ku,
          yR: 0
        };
        if (reset.q(KeyboardState2.$S)) toolAction.data.yR = includeSubLayers ? 3 : 2;
        else toolAction.data.yR = includeSubLayers ? 0 : 1;
      }
      if (reset.q(KeyboardState2.y1) && layerIndex && layerIndex.selectedLayerIndices.length != 0) {
        const record = layerIndex.layers[layerIndex.selectedLayerIndices[0]].isLayerVisible();
        secondaryToolAction.data = {
          v3: record ? "hide" : "show",
          Kg: {
            classID: "null",
            null: {
              t: "VlLs",
              v: [actionDescriptorFactory2.createObjectReference("Lyr", true)]
            }
          }
        };
      }
      if (reset.q(KeyboardState2.ENTER) && layerIndex) {
        let xPosition = 0;
        if (includeSubLayers) xPosition++;
        if (selectionState) xPosition += 2;
        toolAction.U = TransformTool2.marqueeRectToolId;
        toolAction.data = {
          S: "frompath",
          brushDimensionSpec: [null, 0, xPosition]
        };
      }
      if (reset.q(KeyboardState2.kT)) {
        secondaryToolAction.data = TransformTool2.CropTransformToolBase.buildTrimAction(0);
      }
      if (reset.q(KeyboardState2.TAB)) {
        const mergeStepIndex = this.K_.length;
        const rotateDirection = reset.q(KeyboardState2.SHIFT) ? -1 : 1;
        if (mergeStepIndex > 1) this.documentTabsPanel.selectActivePanelTab((this.documentTabsPanel.getActiveDocumentTabIndex() + mergeStepIndex + rotateDirection) % mergeStepIndex);
      }
      if (reset.q(KeyboardState2.XB)) {
        data.data = {
          S: AppMessages2.m.Am,
          GJ: toolIdentifiers2.k0
        };
      }
      if (reset.q(KeyboardState2.o$)) {
        data.data = {
          S: AppMessages2.m.Am,
          GJ: toolIdentifiers2.hz
        };
      }
      TransformTool2.ZoomTool.populateZoomAction(reset, toolAction);
      if (this.dialogWindowManager.getTopmostOverlayPanel() != null && this.dialogWindowManager.getTopmostOverlayPanel().isModalDialog()) {
      } else {
        if (toolAction.data) this.dispatchEvent(toolAction);
        if (secondaryToolAction.data) this.dispatchEvent(secondaryToolAction);
        if (data.data) this.dispatchEvent(data);
      }
    }
    if (!flag && selectionState) {
      let stepSelectMode;
      if (reset.q(KeyboardState2.$S)) stepSelectMode = "Bckw";
      if (reset.q(KeyboardState2.Xl)) stepSelectMode = "Frwr";
      if (reset.q(KeyboardState2.y1)) stepSelectMode = "Back";
      if (reset.q(KeyboardState2.kT)) stepSelectMode = "Frnt";
      if (stepSelectMode) {
        secondaryToolAction = new AppEvent2(AppMessages2.E.FB);
        secondaryToolAction.data = {
          v3: "select",
          Kg: {
            __name: "Select",
            classID: "slct",
            null: {
              t: "obj ",
              v: [{
                t: "Enmr",
                v: {
                  classID: "Lyr",
                  typeID: "Ordn",
                  enum: stepSelectMode
                }
              }]
            },
            MkVs: {
              t: "bool",
              v: false
            }
          }
        };
        this.dispatchEvent(secondaryToolAction);
      }
    }
    if (layerIndex && layerIndex.selectedLayerIndices.length != 0) {
      const layerRecord = layerIndex.layers[layerIndex.selectedLayerIndices[0]];
      const alpha = layerRecord.layerEditTargetMode;
      if (alpha == 1 || alpha == 3 || flag) {
        toolAction = new AppEvent2(AppMessages2.E.B);
        const alphaThresholdMode = alpha == 3 ? layerRecord.getSmartFilterEffectBuffer(layerIndex).userMask : layerRecord.getActiveMask();
        if (alphaThresholdMode) {
          const mask = alphaThresholdMode.isChannelVisible ? layerIndex.A.activeChannelMask.join("") == "111" ? 1 : 2 : 0;
          toolAction.U = TransformTool2.zoomToolId;
          if (alphaThresholdMode && reset.q(KeyboardState2.ESCAPE) && mask != 0) {
            toolAction.data = {
              S: "mskView",
              n: 0
            };
          }
          if (alphaThresholdMode && reset.q(KeyboardState2.ash)) {
            toolAction.data = {
              S: "mskView",
              n: mask == 1 ? 0 : 1
            };
          }
          if (alphaThresholdMode && reset.q(KeyboardState2.aEQ)) {
            toolAction.data = {
              S: "mskView",
              n: mask == 2 ? 0 : 2
            };
          }
          if (toolAction.data) this.dispatchEvent(toolAction);
        }
      }
    }
    blend = reset.zw();
    if (layerIndex && flag && 2 <= blend && blend <= 5) {
      let colorTable = [1, 1, 1];
      if (blend > 2) {
        colorTable = [0, 0, 0];
        colorTable[blend - 3] = 1;
      }
      const toolPayload = new AppEvent2(AppMessages2.E.B, true);
      toolPayload.U = TransformTool2.handToolId;
      toolPayload.data = {
        S: "setcls",
        activeChannelMask: colorTable
      };
      this.dispatchEvent(toolPayload);
    }
    if (!reset.q(KeyboardState2.CTRL) && !selectionState && timeScaleDirection == "down") {
      toolAction = new AppEvent2(AppMessages2.E.B);
      data = new AppEvent2(AppMessages2.E.b);
      updateToolInputState = this.X.map[this.appSettings.activeToolCode];
      let selectionOffset = -1;
      for (item = 0; item < this.X.keys.length; item++)
        if (this.X.keys[item] && this.isGlobalShortcutAvailable(this.X.keys[item])) selectionOffset = item;
      if (selectionOffset != -1) {
        let nextSelectionIndex = null;
        if (updateToolInputState.toolGroupIndex != selectionOffset) nextSelectionIndex = this.X.$a[selectionOffset];
        if (updateToolInputState.toolGroupIndex == selectionOffset && includeSubLayers) nextSelectionIndex = (updateToolInputState.a5A + 1) % this.X.n6[selectionOffset].length;
        if (nextSelectionIndex != null) {
          const toolCallback = this.X.n6[selectionOffset][nextSelectionIndex].U.id;
          const index = this.appSettings.visibleToolIds;
          if ((index == null || index.indexOf(parseInt(toolCallback)) != -1) && !this.currentPointerState.n7) data.data = {
            S: AppMessages2.m.hF,
            U: toolCallback
          };
        }
      }
      if (reset.q(KeyboardState2.Kb)) data.data = {
        S: AppMessages2.m.hF,
        U: TransformTool2.handToolId
      };
      if (reset.q(KeyboardState2.J_)) data.data = {
        S: AppMessages2.m.hF,
        U: TransformTool2.rotateViewToolId
      };
      if (reset.q(KeyboardState2.wH)) data.data = {
        S: AppMessages2.m.Am,
        GJ: toolIdentifiers2.jZ,
        yR: 2
      };
      if (reset.q(KeyboardState2.HN)) data.data = {
        S: AppMessages2.m.Am,
        GJ: toolIdentifiers2.jZ,
        yR: 3
      };
      if (data.data) this.dispatchEvent(data);
      if (reset.q(KeyboardState2.abF) && layerIndex && layerIndex.selectedLayerIndices.length == 1) {
        const layerRecord = layerIndex.layers[layerIndex.selectedLayerIndices[0]];
        toolAction.U = TransformTool2.layersPanelId;
        const toolbarTargetIndex = layerRecord.hasLayerStateFlag(0) || layerRecord.hasLayerStateFlag(1) || layerRecord.hasLayerStateFlag(2) || layerRecord.hasLayerStateFlag(31);
        toolAction.data = {
          S: Layer2.AE,
          nR: toolbarTargetIndex ? [
            [false, false, false, false],
            [0, 1, 2, 31]
          ] : [
            [true],
            [0]
          ]
        };
        this.dispatchEvent(toolAction);
      }
      blend = reset.zw();
      if (bits && blend != -1 && this.isGlobalShortcutAvailable(KeyboardState2.DIGITS[blend])) {
        pixel = layerIndex.selectedLayerIndices[0];
        const layerRecord = layerIndex.layers[pixel];
        const aiaValue = KeyboardState2.aia(Math.round(100 * layerRecord.layerOpacity / 255), blend);
        toolAction.U = TransformTool2.layersPanelId;
        toolAction.data = {
          S: Layer2.t_,
          nR: Math.round(255 * aiaValue / 100)
        };
        this.dispatchEvent(toolAction);
      }
      const valueMode = this.appSettings.YV;
      if (reset.q(KeyboardState2.TAB)) {
        data.data = {
          S: AppMessages2.m.MH,
          n: valueMode == 0 ? 1 : 0
        };
        this.dispatchEvent(data);
      }
      if (reset.q(KeyboardState2.dx) || reset.q(KeyboardState2.ESCAPE) && valueMode == 2) {
        const activationCoordinate = document.fullscreenElement != null == (valueMode == 2);
        data.data = {
          S: AppMessages2.m.MH,
          n: valueMode == 0 ? 2 : 0,
          L_: activationCoordinate
        };
        this.dispatchEvent(data);
      }
      if (reset.q(KeyboardState2.qL) && !this.currentPointerState.n7) {
        toolAction.U = TransformTool2.marqueeRectToolId;
        toolAction.data = {
          S: "qmask"
        };
        this.dispatchEvent(toolAction);
      }
    }
    if (!reset.q(KeyboardState2.CTRL) && !selectionState && includeSubLayers) {
      toolAction = new AppEvent2(AppMessages2.E.B);
      data = new AppEvent2(AppMessages2.E.b);
      if (reset.q(KeyboardState2.y1)) data.data = {
        S: AppMessages2.m._a,
        dm: "shortcuts"
      };
      if (reset.q(KeyboardState2.a6X)) data.data = {
        S: AppMessages2.m._a,
        dm: "fill"
      };
      if (reset.q(KeyboardState2.ahL)) data.data = {
        S: AppMessages2.m._a,
        dm: "sel_feather"
      };
      if (bits && (reset.q(KeyboardState2.$s) || reset.q(KeyboardState2.RK))) {
        pixel = layerIndex.selectedLayerIndices[0];
        const layerRecord = layerIndex.layers[pixel];
        const entries = blendModeHelper.Mn;
        const layerCountValue = entries.length;
        const gValue = entries.indexOf(layerRecord.layerBlendMode);
        toolAction.U = TransformTool2.layersPanelId;
        toolAction.data = {
          S: Layer2.WC,
          nR: (gValue + layerCountValue + (reset.q(KeyboardState2.$s) ? 1 : -1)) % layerCountValue
        };
        this.dispatchEvent(toolAction);
      }
      if (data.data) this.dispatchEvent(data);
    }
    toolAction = new AppEvent2(AppMessages2.E.B);
    const hasDynamicBrush = timeScaleDirection == "down" && (this.isGlobalShortcutAvailable(KeyboardState2.DELETE) || this.isGlobalShortcutAvailable(KeyboardState2.BACKSPACE));
    if ((flag || selectionState) && hasDynamicBrush) {
      toolAction = new AppEvent2(AppMessages2.E.FB);
      toolAction.data = TransformTool2.BrushToolBase.createFillAction(flag ? "BckC" : "FrgC");
      this.dispatchEvent(toolAction);
    } else if (this.dialogWindowManager.getTopmostOverlayPanel() == null && layerIndex && hasDynamicBrush && !this.currentPointerState.n7) {
      if (layerIndex.activeSelection != null) {
        toolAction = new AppEvent2(AppMessages2.E.FB);
        toolAction.data = {
          v3: "delete"
        };
      } else if (layerIndex.selectedLayerIndices.length != 0) {
        const layerRecord = layerIndex.layers[layerIndex.selectedLayerIndices[0]];
        if (layerRecord.layerEditTargetMode == 1) toolAction.data = {
          S: Layer2.b_
        };
        else if (layerRecord.layerEditTargetMode == 3) toolAction.data = {
          S: Layer2.g0
        };
        else toolAction.data = {
          S: Layer2.lD
        };
        toolAction.U = TransformTool2.layersPanelId;
      }
      this.dispatchEvent(toolAction);
    }
    if (this.dialogWindowManager.getTopmostOverlayPanel() != null) {
      if (reset.q(KeyboardState2.ESCAPE)) {
        this.dialogWindowManager.getTopmostOverlayPanel().aqc();
      } else {
        this.dialogWindowManager.getTopmostOverlayPanel().handleOverlayKeyInput(layerIndex, this, this.appSettings, reset);
      }
    }
    if (this.appSettings.activeToolCode == null) return;
    updateToolInputState = this.getActiveToolInstance();
    if (this.dialogWindowManager.getTopmostOverlayPanel() == null || this.X.pn) updateToolInputState.updateToolInputState(layerIndex, this, this.appSettings, reset);
  }
  isGlobalShortcutAvailable(toolKey) {
    const result = this.sp;
    const toolKeyHandler = this.X.map[this.appSettings.activeToolCode].U;
    const toolKeyGuard = this.dialogWindowManager.getTopmostOverlayPanel();
    const toolKeyContext = this.Kf();
    return result.q(toolKey) && !toolKeyHandler.handlesToolKey(toolKey, toolKeyContext) && (toolKeyGuard == null || !toolKeyGuard.interceptsDialogKey(toolKey, toolKeyContext));
  }
  setWorkspacePanelLayout(layoutSpec) {
    const appendChild = this.mainWorkspaceRowEl;
    const containerElement = this.mainContentContainer;
    const appendContainer = this.appShellContainer;
    this.appSettings.YV = layoutSpec;
    const elementToRemoveA = dom2.isNodeInDocument;
    const firstSiblingElement = this.topMenuBar.rootDomElement;
    if (elementToRemoveA(firstSiblingElement)) this.widgetContainerEl.removeChild(firstSiblingElement);
    const secondSiblingElement = this.toolOptionsBar.rootDomElement;
    if (elementToRemoveA(secondSiblingElement)) this.widgetContainerEl.removeChild(secondSiblingElement);
    const thirdSiblingElement = this.toolStripWidget.rootDomElement;
    if (elementToRemoveA(thirdSiblingElement)) appendChild.removeChild(thirdSiblingElement);
    if (elementToRemoveA(containerElement)) appendChild.removeChild(containerElement);
    const fourthSiblingElement = this.rightSidebarDock.rootDomElement;
    if (elementToRemoveA(fourthSiblingElement)) appendChild.removeChild(fourthSiblingElement);
    if (layoutSpec == 0) {
      this.widgetContainerEl.appendChild(firstSiblingElement);
      this.widgetContainerEl.appendChild(secondSiblingElement);
      appendContainer.appendChild(appendChild);
      appendChild.appendChild(thirdSiblingElement);
      appendChild.appendChild(containerElement);
      appendChild.appendChild(fourthSiblingElement);
    }
    if (layoutSpec == 1) {
      this.widgetContainerEl.appendChild(firstSiblingElement);
      appendChild.appendChild(containerElement);
    }
    if (layoutSpec == 2) {
      appendChild.appendChild(containerElement);
    }
    this.documentTabsPanel.setPanelHeaderMode(layoutSpec == 2 ? 1 : 0);
    this.updateViewportLayout();
  }
};

// src/main.ts
import "./core.js";
import "./core.js";
import "./core.js";
import "./core.js";
import "./core.js";
import "./core.js";
import "./core.js";
import "./core.js";
import "./core.js";
import "./core.js";
import "./engine.js";
import "./codecs.js";
import "./codecs.js";
import "./codecs.js";
import "./codecs.js";
import "./codecs.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./filters.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./filters.js";
import "./filters.js";
import "./codecs.js";
import "./codecs.js";
import "./codecs.js";
import "./codecs.js";
import "./tools.js";
import "./tools.js";
import "./tools.js";
import "./tools.js";
import "./tools.js";
import "./tools.js";
import "./tools.js";
import "./tools.js";
import "./tools.js";
import "./tools.js";
import "./tools.js";
import "./tools.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./filters.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./engine.js";
import "./ui.js";
import "./ui.js";
import "./ui.js";
import "./ui.js";
import "./ui.js";
import "./ui.js";
import "./ui.js";
import "./ui.js";
import "./ui.js";
import "./ui.js";
import "./ui.js";
import "./ui.js";
import "./ui.js";
import "./ui.js";
import "./ui.js";
import "./ui.js";
import "./ui.js";
import "./ui.js";
import "./ui.js";
bootApp();
export {
  AppController,
  ResizablePanel,
  bootApp,
  contextValue,
  highlightValue,
  onRangeAppend,
  pluginEntry,
  scrollbarPanel,
  toolContext,
  toolbarButton
};
