// osphoto-bundle-chunks-sha256: 6a39f422184f7f5e57267488360f54a8a7b5733f9d22221a786ed7e3fb325cfb
// src/app/tool-controller.ts
import { SwatchPaletteCodec, encodeOptions as encodeOptions2, loadBlobMedia, binaryReader } from "./codecs.js";
import { FontManager } from "./engine.js";
import { KeyboardState as KeyboardState3 } from "./core.js";
import { findKeyDescriptorForCode, isEditableTarget, keybindingManager as keybindingManager2 } from "./core.js";
import { clearSavedToolPresets, loadSavedToolPresets, saveToolPresets } from "./core.js";
import { Rect } from "./core.js";
import { localizationTable as localizationTable3 } from "./core.js";
import { Matrix2D } from "./core.js";
import { Point } from "./core.js";
import { actionDescriptorFactory as actionDescriptorFactory3 } from "./engine.js";
import { audioOutputService } from "./engine.js";
import { brushPresetFactory } from "./engine.js";
import { layerEffectProcessor } from "./engine.js";
import { Layer as Layer3 } from "./engine.js";
import { EditorDocument as EditorDocument2 } from "./engine.js";
import { pathRasterizer } from "./engine.js";
import { sourceData } from "./engine.js";
import { textLayoutEngine } from "./engine.js";
import { setTime } from "./engine.js";
import { toolIdentifiers as toolIdentifiers3 } from "./engine.js";
import { util } from "./engine.js";
import { webglState as webglState2 } from "./engine.js";
import { binaryResourceCodec } from "./filters.js";
import { TransformTool as TransformTool3 } from "./tools.js";
import { DockedPanelBase } from "./ui.js";
import { toolOptionPanel } from "./ui.js";
import { createDesktopFileHandle, exportFormatEncoder, FileIoController, toDesktopUint8Array } from "./ui.js";
import { Storage as Storage2 } from "./ui.js";
import { CustomShapeToolOptions, RotateViewTool, actionFactory, actionHandler, brush, brushPrototype, brushTool, brushToolClass, brushToolFactory, commitTarget, createTool, customShapeTool, handler, healingBrushImplementation, lassoTool, lassoToolPrototype, objectSelectionTool, paintbrushVariant, patchPanel, penToolFactory, presetTool, quickSelectTool, rectangleToolFactory, renderer, selectionHandler, selectionTool, settingsPanel, shapeTool, smudgeToolClass, targetTool, toolClass, toolConfig, toolCtor, toolDefinition, toolEntry, toolFactory, toolFactoryFn, toolHandler, toolId, toolIdentifier, toolImplementation, toolOptionKey, toolProvider, toolRegistryEntry, toolSelectionType, toolTarget, toolType, toolVariant } from "./ui.js";
import { ContextMenu as ContextMenu2, dom as dom2, AppMessages as AppMessages3, AppEvent as AppEvent3, themeVars as themeVars2 } from "./ui.js";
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
            d: storageItem != null && (storageItem.oq != null || storageItem.nativeFileHandle != null && flag || storageItem.parsedDocFieldState != null || storageItem.activeSmartObjectRef != null && storageItem.activeSmartObjectRef.uK != null),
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
        name: [11, 13],
        gV: true,
        XS: [presetModeRefList, profileIndexRefList, profileIndexStateList, alpha.oT]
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
          dm: "shortcuts"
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
  const appController2 = new AppController();
  document.body.appendChild(appController2.rootDomElement);
  return appController2;
}

// src/app/keybinding-catalog.ts
import { KeyboardState as KeyboardState2 } from "./core.js";
import {
  comboFromKeyDescriptors,
  keybindingManager
} from "./core.js";
import { localizationTable as localizationTable2 } from "./core.js";
import { actionDescriptorFactory as actionDescriptorFactory2 } from "./engine.js";
import { blendModeHelper } from "./engine.js";
import { Layer as Layer2 } from "./engine.js";
import { toolIdentifiers as toolIdentifiers2 } from "./engine.js";
import { TransformTool as TransformTool2 } from "./tools.js";
import { AppEvent as AppEvent2, AppMessages as AppMessages2 } from "./ui.js";
import { productVariant as productVariant2 } from "./core.js";
var menuBindingsById = /* @__PURE__ */ new Map();
var registeredToolMatrixRef = null;
var registeredMenuDataRef = null;
function slugifySegment(raw) {
  return raw.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "item";
}
function identifyKnownMenuAction(topIdx, menuItem, actionSpec, pathNames) {
  if (!actionSpec) return null;
  const s = actionSpec.s;
  const u = actionSpec.U;
  const m = actionSpec.M;
  if (s == AppMessages2.E.b && m) {
    if (m.S == AppMessages2.m._a) {
      switch (m.dm) {
        case "newproject":
          return {
            id: "menu:file/new",
            defaultBindings: ["Ctrl+Alt+N", "Ctrl+N"],
            photoshopBindings: ["Ctrl+N"],
            psCommandNames: ["New..."]
          };
        case "storwindow":
          if (m.symmetryAngleCount === 0) {
            return { id: "menu:file/open_storage", defaultBindings: ["Ctrl+Alt+O"] };
          }
          break;
        case "saveforweb":
          if (m.aj4 === true) {
            return {
              id: "menu:file/print",
              defaultBindings: ["Ctrl+P"],
              psCommandNames: ["Print..."]
            };
          }
          break;
        case "finfo":
          return {
            id: "menu:file/file_info",
            defaultBindings: ["Ctrl+Alt+Shift+I"],
            psCommandNames: ["File Info..."]
          };
        case "afw_fade":
          return {
            id: "menu:edit/fade",
            defaultBindings: ["Ctrl+Shift+F"],
            psCommandNames: ["Fade..."],
            specialBehavior: "fade"
          };
        case "fill":
          return {
            id: "menu:edit/fill",
            defaultBindings: ["Shift+F5"],
            psCommandNames: ["Fill..."]
          };
        case "preferences":
          return {
            id: "menu:edit/preferences",
            defaultBindings: ["Ctrl+K"],
            psCommandNames: ["General...", "Preferences..."]
          };
        case "shortcuts":
          return {
            id: "menu:edit/keyboard_shortcuts",
            defaultBindings: ["Ctrl+Alt+Shift+K", "Shift+,"],
            photoshopBindings: ["Ctrl+Alt+Shift+K"],
            psCommandNames: ["Keyboard Shortcuts..."]
          };
        case "csize":
          return {
            id: "menu:image/canvas_size",
            defaultBindings: ["Ctrl+Alt+C"],
            psCommandNames: ["Canvas Size..."]
          };
        case "isize":
          return {
            id: "menu:image/image_size",
            defaultBindings: ["Ctrl+Alt+I"],
            psCommandNames: ["Image Size..."]
          };
        case "trim":
          return {
            id: "menu:image/trim",
            defaultBindings: ["Ctrl+."],
            psCommandNames: ["Trim..."]
          };
        case "sel_feather":
          return {
            id: "menu:select/feather",
            defaultBindings: ["Shift+F6"],
            psCommandNames: ["Feather..."]
          };
        default:
          break;
      }
    }
    if (m.S == AppMessages2.m.Ay && !m.anU && !m.undoSnapshotJson) {
      return {
        id: "menu:file/open",
        defaultBindings: ["Ctrl+O"],
        psCommandNames: ["Open..."],
        specialBehavior: "open"
      };
    }
    if (m.S == AppMessages2.m.Y0) {
      return {
        id: "menu:file/save",
        defaultBindings: ["Ctrl+S"],
        psCommandNames: ["Save"],
        bypassEnabledCheck: true
      };
    }
    if (m.S == AppMessages2.m.oL) {
      return {
        id: "menu:file/save_as_psd",
        defaultBindings: ["Ctrl+Shift+S"],
        psCommandNames: ["Save As..."],
        bypassEnabledCheck: true
      };
    }
    if (m.S == AppMessages2.m.ml) {
      return {
        id: "menu:edit/cut",
        defaultBindings: ["Ctrl+X"],
        psCommandNames: ["Cut"]
      };
    }
    if (m.S == AppMessages2.m.X9) {
      if (m.Nl === true) {
        return {
          id: "menu:edit/copy_merged",
          defaultBindings: ["Ctrl+Shift+C"],
          psCommandNames: ["Copy Merged"]
        };
      }
      return {
        id: "menu:edit/copy",
        defaultBindings: ["Ctrl+C"],
        psCommandNames: ["Copy"]
      };
    }
    if (m.S == AppMessages2.m.H_) {
      return {
        id: "menu:edit/paste",
        defaultBindings: ["Ctrl+V"],
        repeatable: true,
        psCommandNames: ["Paste"],
        bypassEnabledCheck: true,
        specialBehavior: "paste"
      };
    }
    if (m.S == AppMessages2.m.hF && m.U == TransformTool2.Rz && m.Cz == null) {
      return {
        id: "menu:edit/free_transform",
        defaultBindings: ["Ctrl+Alt+T", "Ctrl+T"],
        photoshopBindings: ["Ctrl+T"],
        psCommandNames: ["Free Transform"]
      };
    }
    if (m.S == AppMessages2.m.Am) {
      if (m.GJ == toolIdentifiers2.m1) {
        return { id: "menu:view/extras", defaultBindings: ["Ctrl+H"], psCommandNames: ["Extras"] };
      }
      if (m.GJ == toolIdentifiers2.k0) {
        return { id: "menu:view/guides", defaultBindings: ["Ctrl+;"], psCommandNames: ["Guides"] };
      }
      if (m.GJ == toolIdentifiers2.hz) {
        return { id: "menu:view/grid", defaultBindings: ["Ctrl+'"], psCommandNames: ["Grid"] };
      }
      if (m.GJ == toolIdentifiers2.vP) {
        return { id: "menu:view/rulers", defaultBindings: ["Ctrl+R"], psCommandNames: ["Rulers"] };
      }
    }
  }
  if (s == AppMessages2.E.B && m) {
    if (u == TransformTool2.historyPanelId) {
      if (m.S == "h_stepbck") {
        return {
          id: "menu:edit/step_backward",
          defaultBindings: ["Ctrl+Z"],
          repeatable: true,
          psCommandNames: ["Undo", "Step Backward"]
        };
      }
      if (m.S == "h_stepfwd") {
        return {
          id: "menu:edit/step_forward",
          defaultBindings: ["Ctrl+Shift+Z"],
          repeatable: true,
          psCommandNames: ["Redo", "Step Forward"]
        };
      }
      if (m.S == "h_undoredo") {
        return {
          id: "menu:edit/undo_redo",
          defaultBindings: [],
          psCommandNames: ["Toggle Last State"]
        };
      }
    }
    if (u == TransformTool2.Rz && m.S == "again") {
      return {
        id: "menu:edit/transform_again",
        defaultBindings: ["Ctrl+Alt+Shift+T", "Ctrl+Shift+T"],
        photoshopBindings: ["Ctrl+Shift+T"],
        psCommandNames: ["Again"],
        specialBehavior: "transform_again"
      };
    }
    if (u == TransformTool2.yc && m.S == "start") {
      if (m.Ma == "levl") return { id: "menu:image/adjustments/levels", defaultBindings: ["Ctrl+L"], psCommandNames: ["Levels..."] };
      if (m.Ma == "curv") return { id: "menu:image/adjustments/curves", defaultBindings: ["Ctrl+M"], psCommandNames: ["Curves..."] };
      if (m.Ma == "hue2") return { id: "menu:image/adjustments/hue_saturation", defaultBindings: ["Ctrl+U"], psCommandNames: ["Hue/Saturation..."] };
      if (m.Ma == "blnc") return { id: "menu:image/adjustments/color_balance", defaultBindings: ["Ctrl+B"], psCommandNames: ["Color Balance..."] };
      if (m.Ma == "nvrt") return { id: "menu:image/adjustments/invert", defaultBindings: ["Ctrl+I"], psCommandNames: ["Invert"] };
    }
    if (u == TransformTool2.layersPanelId) {
      if (m.S == Layer2.makeLayer) {
        return {
          id: "menu:layer/new_layer",
          defaultBindings: ["Ctrl+Shift+N"],
          psCommandNames: ["Layer..."]
        };
      }
      if (m.S == Layer2.Ko) {
        return {
          id: "menu:layer/clipping_mask",
          defaultBindings: ["Ctrl+Alt+G"],
          psCommandNames: ["Create Clipping Mask", "Release Clipping Mask"],
          specialBehavior: "clipping_mask"
        };
      }
      if (m.S == Layer2.groupLayersAction && !m.isClippingPathMask) {
        return {
          id: "menu:layer/group_layers",
          defaultBindings: ["Ctrl+G"],
          psCommandNames: ["Group Layers"]
        };
      }
      if (m.S == Layer2.Ku) {
        if (m.yR === 0) return { id: "menu:layer/arrange_front", defaultBindings: ["Ctrl+Shift+]"], psCommandNames: ["Bring to Front"] };
        if (m.yR === 1) return { id: "menu:layer/arrange_forward", defaultBindings: ["Ctrl+]"], repeatable: true, psCommandNames: ["Bring Forward"] };
        if (m.yR === 2) return { id: "menu:layer/arrange_backward", defaultBindings: ["Ctrl+["], repeatable: true, psCommandNames: ["Send Backward"] };
        if (m.yR === 3) return { id: "menu:layer/arrange_back", defaultBindings: ["Ctrl+Shift+["], psCommandNames: ["Send to Back"] };
      }
    }
    if (u == TransformTool2.qg) {
      if (m.S == "applylast") {
        return {
          id: "menu:filter/last_filter",
          defaultBindings: ["Ctrl+Alt+F"],
          psCommandNames: ["Last Filter"]
        };
      }
      if (m.S == "start" && m.activeFilterCode == "Adobe Camera Raw Filter") {
        return {
          id: "menu:filter/camera_raw",
          defaultBindings: ["Ctrl+Shift+A"],
          psCommandNames: ["Camera Raw Filter"]
        };
      }
    }
    if (u == TransformTool2.zoomToolId) {
      if (m.S == "zoom" && m.lz === true) {
        return { id: "menu:view/zoom_in", defaultBindings: ["Ctrl++"], repeatable: true, psCommandNames: ["Zoom In"] };
      }
      if (m.S == "zoom" && m.lz === false) {
        return { id: "menu:view/zoom_out", defaultBindings: ["Ctrl+-"], repeatable: true, psCommandNames: ["Zoom Out"] };
      }
      if (m.S == "adapt" && m.n == "fitscr") {
        return { id: "menu:view/fit_on_screen", defaultBindings: ["Ctrl+0"], psCommandNames: ["Fit on Screen"] };
      }
      if (m.S == "adapt" && m.n == "pixel") {
        return { id: "menu:view/actual_pixels", defaultBindings: ["Ctrl+1"], psCommandNames: ["100%", "Actual Pixels"] };
      }
      if (m.S == "prvw" && productVariant2 == 1) {
        return { id: "menu:view/outline_view", defaultBindings: ["Ctrl+Y"] };
      }
    }
    if (u == TransformTool2.marqueeRectToolId && m.S == "qmask") {
      return null;
    }
  }
  if (s == AppMessages2.E.FB && m) {
    if (m.v3 == "desaturate") {
      return {
        id: "menu:image/adjustments/desaturate",
        defaultBindings: [],
        photoshopBindings: ["Ctrl+Shift+U"],
        psCommandNames: ["Desaturate"],
        specialBehavior: "desaturate"
      };
    }
    if (m.v3 == "copyToLayer") {
      return { id: "menu:layer/via_copy", defaultBindings: ["Ctrl+J"], psCommandNames: ["Layer Via Copy"] };
    }
    if (m.v3 == "cutToLayer") {
      return { id: "menu:layer/via_cut", defaultBindings: ["Ctrl+Shift+J"], psCommandNames: ["Layer Via Cut"] };
    }
    if (m.v3 == "mergeLayersNew") {
      return { id: "menu:layer/merge_layers", defaultBindings: ["Ctrl+E"], psCommandNames: ["Merge Layers", "Merge Down"] };
    }
    if (m.v3 == "inverse") {
      return { id: "menu:select/inverse", defaultBindings: ["Ctrl+Shift+I"], psCommandNames: ["Inverse"] };
    }
    if (m.v3 == "setd" && m.Kg && m.Kg.T && m.Kg.T.v && m.Kg.T.v.enum == "Al") {
      return { id: "menu:select/all", defaultBindings: ["Ctrl+A"], psCommandNames: ["All"] };
    }
    if (m.v3 == "setd" && m.Kg && m.Kg.T && m.Kg.T.v && m.Kg.T.v.enum == "None") {
      return { id: "menu:select/deselect", defaultBindings: ["Ctrl+D"], psCommandNames: ["Deselect"] };
    }
    if (m.v3 == "delete" && topIdx === 1) {
      return null;
    }
  }
  void menuItem;
  void pathNames;
  return null;
}
function registerKeybindingCatalog(menuData, toolMatrixRegistry) {
  registeredMenuDataRef = menuData;
  registeredToolMatrixRef = toolMatrixRegistry;
  menuBindingsById.clear();
  const usedIds = /* @__PURE__ */ new Set();
  const registerUniqueMenuAction = (topIdx, topMenuLabel, pathNames, menuItem, actionSpec, itemIndex) => {
    const label = localizationTable2.get(menuItem.name) || "";
    if (topIdx === menuData.length - 1 && pathNames.length >= 2 && pathNames[1] === localizationTable2.get([0, 9])) {
      return;
    }
    if (!label.trim()) return;
    if (actionSpec && actionSpec.s == AppMessages2.E.B && actionSpec.U == TransformTool2.marqueeRectToolId && actionSpec.M && actionSpec.M.S == "qmask") {
      menuItem.kbId = "tool:quick_mask";
      return;
    }
    if (actionSpec && actionSpec.s == AppMessages2.E.FB && actionSpec.M && actionSpec.M.v3 == "delete" && topIdx === 1) {
      menuItem.kbId = "tool:clear_or_delete";
      return;
    }
    if (actionSpec && actionSpec.s == AppMessages2.E.b && actionSpec.M && actionSpec.M.S == AppMessages2.m._a && actionSpec.M.dm == "shortcuts") {
      menuItem.kbId = "menu:edit/keyboard_shortcuts";
      if (!menuBindingsById.has("menu:edit/keyboard_shortcuts")) {
        menuBindingsById.set("menu:edit/keyboard_shortcuts", { menuItem, actionSpec, itemIndex });
      }
      if (!usedIds.has("menu:edit/keyboard_shortcuts")) {
        usedIds.add("menu:edit/keyboard_shortcuts");
        keybindingManager.registerAction({
          id: "menu:edit/keyboard_shortcuts",
          category: "app-menus",
          group: topMenuLabel,
          label,
          menuPath: pathNames,
          defaultBindings: ["Ctrl+Alt+Shift+K", "Shift+,"],
          photoshopBindings: ["Ctrl+Alt+Shift+K"],
          psCommandNames: ["Keyboard Shortcuts..."]
        });
      }
      return;
    }
    const known = identifyKnownMenuAction(topIdx, menuItem, actionSpec, pathNames);
    let actionId;
    let defaultBindings = [];
    let photoshopBindings;
    let repeatable = false;
    let psCommandNames;
    if (known) {
      actionId = known.id;
      defaultBindings = known.defaultBindings;
      photoshopBindings = known.photoshopBindings;
      repeatable = Boolean(known.repeatable);
      psCommandNames = known.psCommandNames;
    } else {
      const baseSlug = "menu:" + pathNames.map(slugifySegment).join("/");
      actionId = baseSlug;
      let suffix = 2;
      while (usedIds.has(actionId)) {
        actionId = baseSlug + "_" + suffix;
        suffix++;
      }
      if (menuItem.XS && !(typeof menuItem.XS === "string" && menuItem.XS.startsWith("."))) {
        const parsed = comboFromKeyDescriptors(menuItem.XS);
        if (parsed) defaultBindings = [parsed];
      }
    }
    menuItem.kbId = actionId;
    if (usedIds.has(actionId)) return;
    usedIds.add(actionId);
    const groupName = pathNames.length > 2 ? pathNames.slice(0, 2).join(" > ") : topMenuLabel;
    menuBindingsById.set(actionId, {
      menuItem,
      actionSpec,
      itemIndex,
      bypassEnabledCheck: known?.bypassEnabledCheck,
      specialBehavior: known?.specialBehavior
    });
    keybindingManager.registerAction({
      id: actionId,
      category: "app-menus",
      group: groupName,
      label,
      menuPath: pathNames,
      defaultBindings,
      photoshopBindings,
      repeatable,
      psCommandNames
    });
  };
  const walkMenuLevel = (topIdx, topMenuLabel, items, actions, parentPath) => {
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const act = actions ? actions[i] : null;
      const itemLabel = localizationTable2.get(item.name) || "";
      const nextPath = [...parentPath, itemLabel];
      if (item.sub) {
        walkMenuLevel(topIdx, topMenuLabel, item.sub, act ? act.sub : null, nextPath);
      } else {
        registerUniqueMenuAction(topIdx, topMenuLabel, nextPath, item, act, i);
      }
    }
  };
  for (let topIdx = 0; topIdx < menuData.length; topIdx++) {
    const topMenu = menuData[topIdx];
    const topLabel = localizationTable2.get(topMenu.name) || "Menu";
    walkMenuLevel(topIdx, topLabel, topMenu.items, topMenu.sB, [topLabel]);
  }
  keybindingManager.registerAction({
    id: "menu:file/export_as",
    category: "app-menus",
    group: localizationTable2.get([0, 0]) || "File",
    label: "Export As...",
    menuPath: [localizationTable2.get([0, 0]) || "File", "Export As..."],
    defaultBindings: ["Ctrl+Alt+Shift+S"],
    psCommandNames: ["Export As...", "Save for Web (Legacy)..."]
  });
  const panelActions = [
    {
      id: "panel:layers/ungroup_layers",
      category: "panel-menus",
      group: "Layers",
      label: "Ungroup Layers",
      defaultBindings: ["Ctrl+Shift+G"],
      psCommandNames: ["Ungroup Layers"]
    },
    {
      id: "panel:layers/merge_visible",
      category: "panel-menus",
      group: "Layers",
      label: "Merge Visible",
      defaultBindings: ["Ctrl+Shift+E"],
      psCommandNames: ["Merge Visible"]
    },
    {
      id: "panel:layers/select_all_layers",
      category: "panel-menus",
      group: "Layers",
      label: "Select All Layers",
      defaultBindings: ["Ctrl+Alt+A"],
      psCommandNames: ["All Layers"]
    },
    {
      id: "panel:layers/toggle_visibility",
      category: "panel-menus",
      group: "Layers",
      label: "Toggle Layer Visibility",
      defaultBindings: ["Ctrl+,"]
    },
    {
      id: "panel:layers/select_backward",
      category: "panel-menus",
      group: "Layers",
      label: "Select Backward Layer",
      defaultBindings: ["Alt+["],
      repeatable: true
    },
    {
      id: "panel:layers/select_forward",
      category: "panel-menus",
      group: "Layers",
      label: "Select Forward Layer",
      defaultBindings: ["Alt+]"],
      repeatable: true
    },
    {
      id: "panel:layers/select_bottom",
      category: "panel-menus",
      group: "Layers",
      label: "Select Bottom Layer",
      defaultBindings: ["Alt+,"]
    },
    {
      id: "panel:layers/select_top",
      category: "panel-menus",
      group: "Layers",
      label: "Select Top Layer",
      defaultBindings: ["Alt+."]
    },
    {
      id: "panel:layers/blend_mode_next",
      category: "panel-menus",
      group: "Layers",
      label: "Next Blend Mode",
      defaultBindings: ["Shift++"],
      repeatable: true
    },
    {
      id: "panel:layers/blend_mode_prev",
      category: "panel-menus",
      group: "Layers",
      label: "Previous Blend Mode",
      defaultBindings: ["Shift+-"],
      repeatable: true
    },
    {
      id: "panel:layers/lock_transparency",
      category: "panel-menus",
      group: "Layers",
      label: "Toggle Lock Transparency",
      defaultBindings: ["/"],
      psCommandNames: ["Toggle Preserve Transparency"]
    },
    // Channels — reconciled with docs/feature-ideas/KEYBINDS.md:
    // Unbound in OSPhoto Defaults; Ctrl+2..5 in Photoshop Classic.
    {
      id: "panel:channels/rgb",
      category: "panel-menus",
      group: "Channels",
      label: "View Composite RGB Channel",
      defaultBindings: [],
      photoshopBindings: ["Ctrl+2"]
    },
    {
      id: "panel:channels/red",
      category: "panel-menus",
      group: "Channels",
      label: "View Red Channel",
      defaultBindings: [],
      photoshopBindings: ["Ctrl+3"]
    },
    {
      id: "panel:channels/green",
      category: "panel-menus",
      group: "Channels",
      label: "View Green Channel",
      defaultBindings: [],
      photoshopBindings: ["Ctrl+4"]
    },
    {
      id: "panel:channels/blue",
      category: "panel-menus",
      group: "Channels",
      label: "View Blue Channel",
      defaultBindings: [],
      photoshopBindings: ["Ctrl+5"]
    },
    // Masks
    {
      id: "panel:masks/toggle_rubylith",
      category: "panel-menus",
      group: "Masks",
      label: "Toggle Mask Rubylith Overlay",
      defaultBindings: ["\\"]
    },
    {
      id: "panel:masks/toggle_view",
      category: "panel-menus",
      group: "Masks",
      label: "Toggle Mask Channel View",
      defaultBindings: ["`"]
    },
    // Paths
    {
      id: "panel:paths/make_selection",
      category: "panel-menus",
      group: "Paths",
      label: "Make Selection from Path",
      defaultBindings: ["Ctrl+Enter"]
    }
  ];
  keybindingManager.registerActions(panelActions);
  if (toolMatrixRegistry && toolMatrixRegistry.n6) {
    for (let groupIdx = 0; groupIdx < toolMatrixRegistry.n6.length; groupIdx++) {
      const group = toolMatrixRegistry.n6[groupIdx];
      const groupKeyDesc = toolMatrixRegistry.keys ? toolMatrixRegistry.keys[groupIdx] : null;
      for (let t = 0; t < group.length; t++) {
        const tool = group[t].U;
        let keyDesc = groupKeyDesc;
        if (keyDesc == KeyboardState2.Kb && t === 1) keyDesc = KeyboardState2.J_;
        const baseCombo = keyDesc ? comboFromKeyDescriptors([keyDesc]) : null;
        let defaultBindings = baseCombo ? [baseCombo] : [];
        let photoshopBindings;
        if (tool.id == TransformTool2.moveToolId) {
          defaultBindings = ["V", "Alt+T"];
          photoshopBindings = ["V"];
        }
        const toolName = localizationTable2.get(tool.name) || "Tool " + tool.id;
        keybindingManager.registerAction({
          id: "tool:" + tool.id,
          category: "tools",
          group: "Tools",
          label: toolName,
          defaultBindings,
          photoshopBindings,
          toolId: String(tool.id),
          toolGroupIndex: groupIdx,
          psCommandNames: [toolName, toolName + " Tool"]
        });
      }
    }
  }
  const toolControlActions = [
    {
      id: "tool:default_colors",
      category: "tools",
      group: "Tool Controls",
      label: localizationTable2.get([22, 7, 1]) || "Default Colors",
      defaultBindings: ["D"],
      psCommandNames: ["Default Foreground/Background Colors"]
    },
    {
      id: "tool:swap_colors",
      category: "tools",
      group: "Tool Controls",
      label: localizationTable2.get([22, 7, 0]) || "Swap Colors",
      defaultBindings: ["X"],
      psCommandNames: ["Switch Foreground/Background Colors"]
    },
    {
      id: "tool:quick_mask",
      category: "tools",
      group: "Tool Controls",
      label: localizationTable2.get([6, 6, 1]) || "Quick Mask Mode",
      defaultBindings: ["Q"],
      psCommandNames: ["Toggle Standard/Quick Mask Modes"]
    },
    {
      id: "tool:screen_mode",
      category: "tools",
      group: "Tool Controls",
      label: "Toggle Screen Mode",
      defaultBindings: ["F"],
      psCommandNames: ["Toggle Screen Modes"]
    },
    {
      id: "tool:toggle_ui",
      category: "tools",
      group: "Tool Controls",
      label: "Toggle Panels & Toolbars",
      defaultBindings: ["Tab"]
    },
    {
      id: "tool:brush_size_dec",
      category: "tools",
      group: "Tool Controls",
      label: "Decrease Brush Size",
      defaultBindings: ["["],
      repeatable: true,
      psCommandNames: ["Decrease Brush Size"]
    },
    {
      id: "tool:brush_size_inc",
      category: "tools",
      group: "Tool Controls",
      label: "Increase Brush Size",
      defaultBindings: ["]"],
      repeatable: true,
      psCommandNames: ["Increase Brush Size"]
    },
    {
      id: "tool:brush_hard_dec",
      category: "tools",
      group: "Tool Controls",
      label: "Decrease Brush Hardness",
      defaultBindings: ["Shift+["],
      repeatable: true,
      psCommandNames: ["Decrease Brush Hardness"]
    },
    {
      id: "tool:brush_hard_inc",
      category: "tools",
      group: "Tool Controls",
      label: "Increase Brush Hardness",
      defaultBindings: ["Shift+]"],
      repeatable: true,
      psCommandNames: ["Increase Brush Hardness"]
    },
    {
      id: "tool:fill_foreground",
      category: "tools",
      group: "Tool Controls",
      label: "Fill with Foreground Color",
      defaultBindings: ["Alt+Backspace", "Alt+Delete"]
    },
    {
      id: "tool:fill_background",
      category: "tools",
      group: "Tool Controls",
      label: "Fill with Background Color",
      defaultBindings: ["Ctrl+Backspace", "Ctrl+Delete"]
    },
    {
      id: "tool:clear_or_delete",
      category: "tools",
      group: "Tool Controls",
      label: localizationTable2.get([2, 2]) || "Clear / Delete",
      defaultBindings: ["Delete", "Backspace"]
    },
    {
      id: "tool:command_search",
      category: "tools",
      group: "Tool Controls",
      label: localizationTable2.get([12, 86]) || "Search Commands",
      defaultBindings: ["Ctrl+F"]
    }
  ];
  keybindingManager.registerActions(toolControlActions);
  const navActions = [
    {
      id: "nav:close_document",
      category: "navigation",
      group: "Document Tabs",
      label: "Close Active Document",
      defaultBindings: ["Ctrl+W"],
      psCommandNames: ["Close"]
    },
    {
      id: "nav:next_document",
      category: "navigation",
      group: "Document Tabs",
      label: "Next Document Tab",
      defaultBindings: ["Ctrl+Tab"]
    },
    {
      id: "nav:prev_document",
      category: "navigation",
      group: "Document Tabs",
      label: "Previous Document Tab",
      defaultBindings: ["Ctrl+Shift+Tab"]
    },
    {
      id: "nav:scroll_vertical",
      category: "navigation",
      group: "Canvas & Quick Tools",
      label: "Vertical Scroll",
      defaultBindings: [],
      readonlyDisplay: "Wheel"
    },
    {
      id: "nav:scroll_horizontal",
      category: "navigation",
      group: "Canvas & Quick Tools",
      label: "Horizontal Scroll",
      defaultBindings: [],
      readonlyDisplay: "Ctrl+Wheel"
    },
    {
      id: "nav:zoom_wheel",
      category: "navigation",
      group: "Canvas & Quick Tools",
      label: "Zoom Canvas",
      defaultBindings: [],
      readonlyDisplay: "Alt+Wheel"
    },
    {
      id: "nav:quick_move",
      category: "navigation",
      group: "Canvas & Quick Tools",
      label: localizationTable2.get([10, 11]) || "Quick Move Tool",
      defaultBindings: [],
      readonlyDisplay: "Hold Ctrl"
    },
    {
      id: "nav:quick_hand",
      category: "navigation",
      group: "Canvas & Quick Tools",
      label: localizationTable2.get([10, 7]) || "Quick Hand Tool",
      defaultBindings: [],
      readonlyDisplay: "Hold Space"
    },
    {
      id: "nav:quick_zoom",
      category: "navigation",
      group: "Canvas & Quick Tools",
      label: localizationTable2.get([10, 17]) || "Quick Zoom Tool",
      defaultBindings: [],
      readonlyDisplay: "Hold Ctrl+Space"
    }
  ];
  keybindingManager.registerActions(navActions);
  keybindingManager.loadFromStorage();
}
function refreshKeybindingCatalogLabels() {
  if (registeredMenuDataRef) {
    const walk = (items, parentPath) => {
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const label = localizationTable2.get(item.name) || "";
        const nextPath = [...parentPath, label];
        if (item.sub) {
          walk(item.sub, nextPath);
        } else if (item.kbId && label.trim() && item.kbId.startsWith("menu:")) {
          const groupName = nextPath.length > 2 ? nextPath.slice(0, 2).join(" > ") : nextPath[0] || "Menu";
          keybindingManager.updateActionLabel(item.kbId, label, groupName, nextPath);
        }
      }
    };
    for (let t = 0; t < registeredMenuDataRef.length; t++) {
      const top = registeredMenuDataRef[t];
      walk(top.items, [localizationTable2.get(top.name) || "Menu"]);
    }
  }
  if (registeredToolMatrixRef && registeredToolMatrixRef.n6) {
    for (let g = 0; g < registeredToolMatrixRef.n6.length; g++) {
      const group = registeredToolMatrixRef.n6[g];
      for (let t = 0; t < group.length; t++) {
        const tool = group[t].U;
        const label = localizationTable2.get(tool.name);
        if (label) keybindingManager.updateActionLabel("tool:" + tool.id, label);
      }
    }
  }
}
function dispatchKeybindingAction(controller, action, doc, kbState) {
  const appSettings = controller.appSettings;
  const hasSelectedLayer = doc != null && doc.selectedLayerIndices.length !== 0;
  const menuBinding = menuBindingsById.get(action.id);
  if (menuBinding) {
    const { menuItem, actionSpec, itemIndex, bypassEnabledCheck, specialBehavior } = menuBinding;
    if (specialBehavior === "paste") {
      if (!kbState.lastKeyDownRepeat) {
        const evt2 = new AppEvent2(AppMessages2.E.b);
        evt2.data = { S: AppMessages2.m.H_ };
        controller.dispatchEvent(evt2);
      }
      kbState.RT(kbState.lastKeyDownCode);
      return true;
    }
    if (specialBehavior === "fade" && appSettings.activeToolCode == TransformTool2.Rz) {
      return false;
    }
    if (specialBehavior === "clipping_mask") {
      if (!doc || doc.selectedLayerIndices.length === 0 || !doc.isLayerDescendantVisible(doc.selectedLayerIndices[0])) {
        return true;
      }
      const evt2 = new AppEvent2(AppMessages2.E.B);
      evt2.U = TransformTool2.layersPanelId;
      evt2.data = { S: Layer2.Ko };
      controller.dispatchEvent(evt2);
      return true;
    }
    if (specialBehavior === "transform_again") {
      if (!doc) return true;
      if (kbState.q(KeyboardState2.ALT)) {
        const dupEvt = new AppEvent2(AppMessages2.E.B);
        dupEvt.U = TransformTool2.layersPanelId;
        dupEvt.data = { S: Layer2.kL };
        controller.dispatchEvent(dupEvt);
      }
      const againEvt = new AppEvent2(AppMessages2.E.B);
      againEvt.U = TransformTool2.Rz;
      againEvt.data = { S: "again" };
      controller.dispatchEvent(againEvt);
      return true;
    }
    let effectiveSpec = actionSpec;
    if (!bypassEnabledCheck && menuItem.evaluateMenuState) {
      const state = menuItem.evaluateMenuState(doc, appSettings, itemIndex);
      if (state && state.d === false) {
        return true;
      }
      if (state && state.M != null) {
        effectiveSpec = state.M;
      }
    }
    if (!effectiveSpec) return false;
    const evt = new AppEvent2(effectiveSpec.s);
    evt.U = effectiveSpec.U;
    evt.data = effectiveSpec.M;
    controller.dispatchEvent(evt);
    if (specialBehavior === "open") {
      kbState.reset();
    }
    return true;
  }
  if (action.id === "menu:file/export_as") {
    if (!doc) return true;
    const evt = new AppEvent2(AppMessages2.E.b);
    evt.data = { S: AppMessages2.m._a, dm: "saveforweb" };
    controller.dispatchEvent(evt);
    return true;
  }
  if (action.id === "panel:layers/ungroup_layers") {
    if (!doc) return true;
    const evt = new AppEvent2(AppMessages2.E.B);
    evt.U = TransformTool2.layersPanelId;
    evt.data = { S: Layer2.groupLayersAction, qh: true };
    controller.dispatchEvent(evt);
    return true;
  }
  if (action.id === "panel:layers/merge_visible") {
    if (!doc) return true;
    const evt = new AppEvent2(AppMessages2.E.FB);
    evt.data = { v3: "mergeVisible" };
    controller.dispatchEvent(evt);
    return true;
  }
  if (action.id === "panel:layers/select_all_layers") {
    if (!doc) return true;
    const evt = new AppEvent2(AppMessages2.E.FB);
    evt.data = {
      v3: "selectAllLayers",
      Kg: { classID: "null", null: actionDescriptorFactory2.createObjectReference("Lyr", true) }
    };
    controller.dispatchEvent(evt);
    return true;
  }
  if (action.id === "panel:layers/toggle_visibility") {
    if (!hasSelectedLayer) return true;
    const isVis = doc.layers[doc.selectedLayerIndices[0]].isLayerVisible();
    const evt = new AppEvent2(AppMessages2.E.FB);
    evt.data = {
      v3: isVis ? "hide" : "show",
      Kg: {
        classID: "null",
        null: { t: "VlLs", v: [actionDescriptorFactory2.createObjectReference("Lyr", true)] }
      }
    };
    controller.dispatchEvent(evt);
    return true;
  }
  if (action.id === "panel:layers/select_backward" || action.id === "panel:layers/select_forward" || action.id === "panel:layers/select_bottom" || action.id === "panel:layers/select_top") {
    if (!doc) return true;
    const enumMap = {
      "panel:layers/select_backward": "Bckw",
      "panel:layers/select_forward": "Frwr",
      "panel:layers/select_bottom": "Back",
      "panel:layers/select_top": "Frnt"
    };
    const evt = new AppEvent2(AppMessages2.E.FB);
    evt.data = {
      v3: "select",
      Kg: {
        __name: "Select",
        classID: "slct",
        null: {
          t: "obj ",
          v: [{ t: "Enmr", v: { classID: "Lyr", typeID: "Ordn", enum: enumMap[action.id] } }]
        },
        MkVs: { t: "bool", v: false }
      }
    };
    controller.dispatchEvent(evt);
    return true;
  }
  if (action.id === "panel:layers/blend_mode_next" || action.id === "panel:layers/blend_mode_prev") {
    if (!hasSelectedLayer) return true;
    const layerRecord = doc.layers[doc.selectedLayerIndices[0]];
    const entries = blendModeHelper.Mn;
    const count = entries.length;
    const idx = entries.indexOf(layerRecord.layerBlendMode);
    const delta = action.id === "panel:layers/blend_mode_next" ? 1 : -1;
    const evt = new AppEvent2(AppMessages2.E.B);
    evt.U = TransformTool2.layersPanelId;
    evt.data = { S: Layer2.WC, nR: (idx + count + delta) % count };
    controller.dispatchEvent(evt);
    return true;
  }
  if (action.id === "panel:layers/lock_transparency") {
    if (!doc || doc.selectedLayerIndices.length !== 1) return true;
    const layerRecord = doc.layers[doc.selectedLayerIndices[0]];
    const hasAnyLock = layerRecord.hasLayerStateFlag(0) || layerRecord.hasLayerStateFlag(1) || layerRecord.hasLayerStateFlag(2) || layerRecord.hasLayerStateFlag(31);
    const evt = new AppEvent2(AppMessages2.E.B);
    evt.U = TransformTool2.layersPanelId;
    evt.data = {
      S: Layer2.AE,
      nR: hasAnyLock ? [[false, false, false, false], [0, 1, 2, 31]] : [[true], [0]]
    };
    controller.dispatchEvent(evt);
    return true;
  }
  if (action.id.startsWith("panel:channels/")) {
    if (!doc) return true;
    const maskMap = {
      "panel:channels/rgb": [1, 1, 1],
      "panel:channels/red": [1, 0, 0],
      "panel:channels/green": [0, 1, 0],
      "panel:channels/blue": [0, 0, 1]
    };
    const channelMask = maskMap[action.id];
    if (!channelMask) return false;
    const evt = new AppEvent2(AppMessages2.E.B, true);
    evt.U = TransformTool2.handToolId;
    evt.data = { S: "setcls", activeChannelMask: channelMask };
    controller.dispatchEvent(evt);
    return true;
  }
  if (action.id === "panel:masks/toggle_rubylith" || action.id === "panel:masks/toggle_view") {
    if (!hasSelectedLayer) return true;
    const layerRecord = doc.layers[doc.selectedLayerIndices[0]];
    const mode = layerRecord.layerEditTargetMode;
    const activeMask = mode == 3 ? layerRecord.getSmartFilterEffectBuffer(doc).userMask : layerRecord.getActiveMask();
    if (!activeMask) return true;
    const currentMaskView = activeMask.isChannelVisible ? doc.A.activeChannelMask.join("") == "111" ? 1 : 2 : 0;
    const targetMode = action.id === "panel:masks/toggle_rubylith" ? 1 : 2;
    const evt = new AppEvent2(AppMessages2.E.B);
    evt.U = TransformTool2.zoomToolId;
    evt.data = { S: "mskView", n: currentMaskView == targetMode ? 0 : targetMode };
    controller.dispatchEvent(evt);
    return true;
  }
  if (action.id === "panel:paths/make_selection") {
    if (!doc) return true;
    let opMode = 0;
    if (kbState.q(KeyboardState2.SHIFT)) opMode++;
    if (kbState.q(KeyboardState2.ALT)) opMode += 2;
    const evt = new AppEvent2(AppMessages2.E.B);
    evt.U = TransformTool2.marqueeRectToolId;
    evt.data = { S: "frompath", brushDimensionSpec: [null, 0, opMode] };
    controller.dispatchEvent(evt);
    return true;
  }
  if (action.id === "tool:default_colors") {
    const evt = new AppEvent2(AppMessages2.E.b);
    evt.data = { S: AppMessages2.m.Am, GJ: toolIdentifiers2.jZ, yR: 3 };
    controller.dispatchEvent(evt);
    return true;
  }
  if (action.id === "tool:swap_colors") {
    const evt = new AppEvent2(AppMessages2.E.b);
    evt.data = { S: AppMessages2.m.Am, GJ: toolIdentifiers2.jZ, yR: 2 };
    controller.dispatchEvent(evt);
    return true;
  }
  if (action.id === "tool:quick_mask") {
    if (controller.currentPointerState.n7) return true;
    const evt = new AppEvent2(AppMessages2.E.B);
    evt.U = TransformTool2.marqueeRectToolId;
    evt.data = { S: "qmask" };
    controller.dispatchEvent(evt);
    return true;
  }
  if (action.id === "tool:screen_mode") {
    const valueMode = appSettings.YV;
    const activationCoordinate = document.fullscreenElement != null == (valueMode == 2);
    const evt = new AppEvent2(AppMessages2.E.b);
    evt.data = { S: AppMessages2.m.MH, n: valueMode == 0 ? 2 : 0, L_: activationCoordinate };
    controller.dispatchEvent(evt);
    return true;
  }
  if (action.id === "tool:toggle_ui") {
    const valueMode = appSettings.YV;
    const evt = new AppEvent2(AppMessages2.E.b);
    evt.data = { S: AppMessages2.m.MH, n: valueMode == 0 ? 1 : 0 };
    controller.dispatchEvent(evt);
    return true;
  }
  if (action.id === "tool:fill_foreground" || action.id === "tool:fill_background") {
    if (!doc) return true;
    const evt = new AppEvent2(AppMessages2.E.FB);
    evt.data = TransformTool2.BrushToolBase.createFillAction(
      action.id === "tool:fill_background" ? "BckC" : "FrgC"
    );
    controller.dispatchEvent(evt);
    return true;
  }
  if (action.id === "tool:clear_or_delete") {
    if (controller.dialogWindowManager.getTopmostOverlayPanel() != null || !doc || controller.currentPointerState.n7) {
      return false;
    }
    if (doc.activeSelection != null) {
      const evt = new AppEvent2(AppMessages2.E.FB);
      evt.data = { v3: "delete" };
      controller.dispatchEvent(evt);
      return true;
    }
    if (doc.selectedLayerIndices.length !== 0) {
      const layerRecord = doc.layers[doc.selectedLayerIndices[0]];
      const evt = new AppEvent2(AppMessages2.E.B);
      evt.U = TransformTool2.layersPanelId;
      if (layerRecord.layerEditTargetMode == 1) evt.data = { S: Layer2.b_ };
      else if (layerRecord.layerEditTargetMode == 3) evt.data = { S: Layer2.g0 };
      else evt.data = { S: Layer2.lD };
      controller.dispatchEvent(evt);
      return true;
    }
    return false;
  }
  if (action.id === "tool:command_search") {
    const evt = new AppEvent2(AppMessages2.E.b);
    evt.data = { S: AppMessages2.m.yr };
    controller.dispatchEvent(evt);
    return true;
  }
  if (action.id === "tool:brush_size_dec" || action.id === "tool:brush_size_inc" || action.id === "tool:brush_hard_dec" || action.id === "tool:brush_hard_inc") {
    return true;
  }
  if (action.id === "nav:close_document") {
    controller.documentTabsPanel.requestCloseActivePanelItem();
    return true;
  }
  if (action.id === "nav:next_document" || action.id === "nav:prev_document") {
    const count = controller.K_.length;
    const delta = action.id === "nav:prev_document" ? -1 : 1;
    if (count > 1) {
      controller.documentTabsPanel.selectActivePanelTab(
        (controller.documentTabsPanel.getActiveDocumentTabIndex() + count + delta) % count
      );
    }
    return true;
  }
  return false;
}
function dispatchMatchedToolActions(controller, toolActions, cycleNext) {
  if (toolActions.length === 0 || controller.currentPointerState.n7) return false;
  const visibleToolIds = controller.appSettings.visibleToolIds;
  const eligible = toolActions.filter((item) => {
    if (!item.toolId) return false;
    return visibleToolIds == null || visibleToolIds.indexOf(parseInt(item.toolId, 10)) !== -1;
  });
  if (eligible.length === 0) return false;
  const activeToolId = String(controller.appSettings.activeToolCode);
  const currentIdx = eligible.findIndex((item) => item.toolId === activeToolId);
  let chosen = null;
  if (eligible.length === 1) {
    if (currentIdx === -1) chosen = eligible[0];
  } else if (currentIdx !== -1) {
    if (cycleNext) {
      chosen = eligible[(currentIdx + 1) % eligible.length];
    }
  } else {
    const groupIdx = eligible[0].toolGroupIndex;
    const allSameGroup = groupIdx != null && eligible.every((item) => item.toolGroupIndex === groupIdx);
    if (allSameGroup && controller.X && controller.X.$a && controller.X.n6[groupIdx]) {
      const groupActiveOffset = controller.X.$a[groupIdx];
      const groupActiveTool = controller.X.n6[groupIdx][groupActiveOffset]?.U;
      const matchInEligible = groupActiveTool ? eligible.find((item) => item.toolId === String(groupActiveTool.id)) : void 0;
      chosen = matchInEligible ?? eligible[0];
    } else {
      chosen = eligible[0];
    }
  }
  if (!chosen || !chosen.toolId) return false;
  const evt = new AppEvent2(AppMessages2.E.b);
  evt.data = { S: AppMessages2.m.hF, U: chosen.toolId };
  controller.dispatchEvent(evt);
  return true;
}

// src/app/tool-controller.ts
import { isQuickMaskAction, localSettings, productVariant as productVariant3 } from "./core.js";
var AppController = class _AppController extends nameWindowConfig {
  static createDefaultToolMatrix() {
    let item;
    let itemIndex;
    const toolMatrix = productVariant3 == 0 ? [
      [{
        U: new TransformTool3.MoveTool(),
        xg: toolEntry
      }, {
        U: new TransformTool3.ArtboardTool(),
        xg: toolVariant
      }],
      [{
        U: new TransformTool3.RectangleSelectTool(),
        xg: toolSelectionType,
        ph: 0
      }, {
        U: new TransformTool3.EllipseSelectTool(),
        xg: selectionTool,
        ph: 0
      }],
      [{
        U: new TransformTool3.LassoAndMagicReplaceTool(),
        xg: lassoTool,
        ph: 0
      }, {
        U: new TransformTool3.PolygonalLassoTool(),
        xg: settingsPanel,
        ph: 0
      }, {
        U: new TransformTool3.MagneticLassoTool(),
        xg: lassoToolPrototype,
        ph: 0
      }],
      [{
        U: new TransformTool3.MagicWandTool(),
        xg: toolImplementation,
        ph: 0
      }, {
        U: new TransformTool3.QuickSelectTool(),
        xg: quickSelectTool,
        ph: 0
      }, {
        U: new TransformTool3.ObjectSelectionTool(),
        xg: objectSelectionTool,
        ph: 0
      }],
      [{
        U: new TransformTool3.CropTool(),
        xg: targetTool
      }, {
        U: new TransformTool3.PerspectiveCropTool(),
        xg: toolRegistryEntry
      }, {
        U: new TransformTool3.SliceToolBase(),
        xg: handler,
        ph: 0
      }, {
        U: new TransformTool3.SliceSelectTool(),
        xg: toolType,
        ph: 0
      }],
      [{
        U: new TransformTool3.EyedropperTool(),
        xg: toolTarget
      }, {
        U: new TransformTool3.ty(),
        xg: SelectTool,
        ph: 0
      }, {
        U: new TransformTool3.RulerTool(),
        xg: actionHandler
      }],
      [{
        U: new TransformTool3.SpotHealingBrushTool(),
        xg: brushTool,
        ph: 0
      }, {
        U: new TransformTool3.HealingBrushTool(),
        xg: healingBrushImplementation,
        ph: 0
      }, {
        U: new TransformTool3.LassoAndMagicReplaceTool(true),
        xg: toolOptionHandler,
        ph: 0
      }, {
        U: new TransformTool3.PatchContentToolBase(),
        xg: patchPanel,
        ph: 0
      }, {
        U: new TransformTool3.ContentAwareMoveTool(),
        xg: renderer,
        ph: 0
      }, {
        U: new TransformTool3.RedEyeTool(),
        xg: brushPrototype,
        ph: 0
      }],
      [{
        U: new TransformTool3.PaintbrushTool(),
        xg: paintbrushVariant,
        ph: 0
      }, {
        U: new TransformTool3.PencilTool(),
        xg: presetTool,
        ph: 0
      }, {
        U: new TransformTool3.ColorReplacementTool(),
        xg: brushToolClass,
        ph: 0
      }],
      [{
        U: new TransformTool3.SampledBrushToolBase(),
        xg: toolProvider,
        ph: 0
      }],
      [{
        U: new TransformTool3.EraserTool(),
        xg: brush,
        ph: 0
      }, {
        U: new TransformTool3.BackgroundEraserTool(),
        xg: toolConfig,
        ph: 0
      }, {
        U: new TransformTool3.BucketTool(true),
        xg: createTool,
        ph: 0
      }],
      [{
        U: new TransformTool3.GradientTool(),
        xg: toolClass,
        ph: 0
      }, {
        U: new TransformTool3.BucketTool(),
        xg: createTool,
        ph: 0
      }],
      [{
        U: new TransformTool3.BlurTool(),
        xg: brushToolFactory,
        ph: 0
      }, {
        U: new TransformTool3.SharpenTool(),
        xg: toolFactoryFn,
        ph: 0
      }, {
        U: new TransformTool3.SmudgeTool(),
        xg: smudgeToolClass,
        ph: 0
      }],
      [{
        U: new TransformTool3.DodgeTool(),
        xg: toolCtor,
        ph: 0
      }, {
        U: new TransformTool3.BurnTool(),
        xg: toolId,
        ph: 0
      }, {
        U: new TransformTool3.SpongeTool(),
        xg: toolDefinition,
        ph: 0
      }],
      [{
        U: new TransformTool3.TypeTool(),
        xg: commitTarget
      }, {
        U: new TransformTool3.VerticalTypeTool(),
        xg: commitTarget
      }],
      [{
        U: new TransformTool3.PenTool(0),
        xg: penToolFactory
      }, {
        U: new TransformTool3.FreeformPenTool(),
        xg: actionFactory
      }, {
        U: new TransformTool3.PenTool(1),
        xg: penToolFactory
      }, {
        U: new TransformTool3.PenTool(2),
        xg: penToolFactory
      }, {
        U: new TransformTool3.PenTool(3),
        xg: penToolFactory
      }, {
        U: new TransformTool3.PenTool(4),
        xg: penToolFactory
      }],
      [{
        U: new TransformTool3.PathComponentSelectTool(),
        xg: toolOptionKey
      }, {
        U: new TransformTool3.DirectSelectTool(),
        xg: selectionHandler
      }],
      [{
        U: new TransformTool3.RectangleShapeTool(),
        xg: rectangleToolFactory
      }, {
        U: new TransformTool3.EllipseShapeTool(),
        xg: CustomShapeToolOptions
      }, {
        U: new TransformTool3.LineShapeTool(),
        xg: shapeTool
      }, {
        U: new TransformTool3.ParametricShapeTool(),
        xg: toolFactory
      }, {
        U: new TransformTool3.CustomShapeTool(),
        xg: customShapeTool
      }],
      [{
        U: new TransformTool3.HandTool(),
        xg: toolIdentifier
      }, {
        U: new TransformTool3.RotateViewTool(),
        xg: RotateViewTool
      }],
      [{
        U: new TransformTool3.ZoomTool(),
        xg: toolHandler
      }]
    ] : [
      [{
        U: new TransformTool3.MoveTool(),
        xg: toolEntry
      }],
      [{
        U: new TransformTool3.DirectSelectTool(),
        xg: selectionHandler
      }],
      [{
        U: new TransformTool3.PenTool(0),
        xg: penToolFactory
      }],
      [{
        U: new TransformTool3.FreeformPenTool(),
        xg: actionFactory
      }],
      [{
        U: new TransformTool3.TypeTool(),
        xg: commitTarget
      }, {
        U: new TransformTool3.VerticalTypeTool(),
        xg: commitTarget
      }],
      [{
        U: new TransformTool3.LineShapeTool(),
        xg: shapeTool
      }],
      [{
        U: new TransformTool3.RectangleShapeTool(),
        xg: rectangleToolFactory
      }, {
        U: new TransformTool3.EllipseShapeTool(),
        xg: CustomShapeToolOptions
      }, {
        U: new TransformTool3.LineShapeTool(),
        xg: shapeTool
      }, {
        U: new TransformTool3.ParametricShapeTool(),
        xg: toolFactory
      }, {
        U: new TransformTool3.CustomShapeTool(),
        xg: customShapeTool
      }],
      [{
        U: new TransformTool3.Ft(),
        xg: toolIdentifier
      }],
      [{
        U: new TransformTool3.zI(),
        xg: toolClass
      }],
      [{
        U: new TransformTool3.EyedropperTool(),
        xg: toolTarget
      }],
      [{
        U: new TransformTool3.HandTool(),
        xg: toolIdentifier
      }, {
        U: new TransformTool3.RotateViewTool(),
        xg: RotateViewTool
      }],
      [{
        U: new TransformTool3.ZoomTool(),
        xg: toolHandler
      }]
    ];
    let toolsHtmlLog = "";
    let toolsHtml = "";
    if (productVariant3 == 0 && !dom2.isCapabilitySlotEnabled(1)) toolMatrix[6].splice(2, 1);
    const toolKeysById = [
      [KeyboardState3.Qf, KeyboardState3.nV, KeyboardState3.yn, KeyboardState3.a45, KeyboardState3.ia, KeyboardState3.xs, KeyboardState3.Rd, KeyboardState3.Xr, KeyboardState3.ub, KeyboardState3.E, KeyboardState3.ib, null, KeyboardState3.Sz, KeyboardState3.e1, KeyboardState3.Jx, KeyboardState3.m, KeyboardState3.U7, KeyboardState3.Kb, KeyboardState3.zZ],
      [KeyboardState3.Qf, KeyboardState3.m, KeyboardState3.Jx, null, KeyboardState3.e1, KeyboardState3.ash, KeyboardState3.nV, null, KeyboardState3.ib, KeyboardState3.xs, KeyboardState3.Kb, KeyboardState3.zZ]
    ][productVariant3];
    const toolCatalog = [{
      U: TransformTool3.zoomToolId,
      gE: false,
      XS: [KeyboardState3.CTRL_OR_ALT, KeyboardState3.SPACE]
    }, {
      U: TransformTool3.zoomToolId,
      gE: false,
      XS: [KeyboardState3.CTRL_OR_ALT],
      lB: [TransformTool3.handToolId]
    }, {
      U: TransformTool3.handToolId,
      gE: false,
      XS: [KeyboardState3.SPACE]
    }, {
      U: TransformTool3.sliceToolId,
      gE: true,
      XS: [KeyboardState3.CTRL],
      lB: [TransformTool3.sliceSelectToolId]
    }, {
      U: TransformTool3.sliceSelectToolId,
      gE: true,
      XS: [KeyboardState3.CTRL],
      lB: [TransformTool3.sliceToolId]
    }, {
      U: TransformTool3.directSelectToolId,
      gE: true,
      XS: [KeyboardState3.CTRL],
      lB: [TransformTool3.pathComponentSelectToolId, TransformTool3.penToolId, TransformTool3.freeformPenToolId]
    }];
    if (productVariant3 == 0) toolCatalog.push({
      U: TransformTool3.pathComponentSelectToolId,
      gE: true,
      XS: [KeyboardState3.CTRL],
      lB: [TransformTool3.directSelectToolId, TransformTool3.rectangleToolId, TransformTool3.ellipseToolId, TransformTool3.lineToolId, TransformTool3.polygonToolId, TransformTool3.customShapeToolId]
    });
    toolCatalog.push({
      U: TransformTool3.moveToolId,
      gE: true,
      XS: [KeyboardState3.CTRL]
    });
    const map = {
      awz: toolCatalog,
      n6: toolMatrix,
      $a: [],
      keys: toolKeysById,
      FI: [{
        U: new TransformTool3.FreeTransformTool(),
        xg: toolRegistryValue
      }, {
        U: new TransformTool3.TransformSelectionTool(),
        xg: transformSelectionTool
      }, {
        U: new TransformTool3.ContentAwareScaleTool(),
        xg: toolImpl
      }, {
        U: new TransformTool3.EyedropperTool(true),
        xg: toolTarget
      }, {
        U: new TransformTool3.$Q(),
        xg: ToolConstructor
      }, {
        U: new TransformTool3.PerspectiveWarpTool(),
        xg: toolActionHandler
      }, {
        U: new TransformTool3.BlurGalleryTool(),
        xg: targetHandler
      }],
      agx: [{
        U: new TransformTool3.LayersPanel()
      }, {
        U: new TransformTool3.History()
      }, {
        U: new TransformTool3.sr()
      }, {
        U: new TransformTool3.Hn()
      }, {
        U: new TransformTool3.W1()
      }, {
        U: new TransformTool3.FilterEditTool()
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
        if (spliceValueValue[itemIndex].ph != null && spliceValueValue[itemIndex].ph != productVariant3) {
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
        const toolPreferenceIndex = localizationTable3.get(toolGroup[itemIndex].U.name);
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
    this.defaultToolPresets = [];
    this.desktopBridgeUnsubscribers = [];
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
        event = new AppEvent3(AppMessages3.E.b, true);
        event.data = {
          S: AppMessages3.m.Am,
          GJ: toolIdentifiers3.o7,
          nR: commandArguments
        };
        this.dispatchEvent(event);
      } else if (request.data.startsWith("--ot ")) {
        if (this.dialogWindowManager.getTopmostOverlayPanel()) this.dialogWindowManager.getTopmostOverlayPanel().close();
        this.fileImportManager.fetchOfflineStubResource(request.data.split(" ").pop());
      } else if (request.data.startsWith("--et ")) {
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
              for (const onsuccess2 in toolIdentifiers3.Bl)
                if (toolIdentifiers3.Bl[onsuccess2][0] == splitValue) onsuccessValue = onsuccess2;
              if (toolIdentifiers3.O_[onsuccessValue] && !entryKey.startsWith("_all_")) delete fset[entryKey];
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
      RN: 1 - productVariant3,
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
        const data = new AppEvent3(AppMessages3.E.b, true);
        data.data = {
          S: AppMessages3.m.kf,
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
    registerKeybindingCatalog(toolContext.data, this.X);
    this.topMenuBar = new toolContext();
    this.toolOptionsBar = new notificationCenter();
    this.toolControllerFieldState = new toolconfPanel();
    this.toolStripWidget = new onRangeAppend(this.X, true);
    this.rightSidebarDock = new pluginEntry();
    this.documentTabsPanel = new messageQueue(this);
    keybindingManager2.subscribe(() => {
      this.topMenuBar.updateLabels();
      this.toolStripWidget.updateLabels();
      this.dialogWindowManager.updateLabels();
    });
    this.IU = dom2.createElement("div");
    this.isAdContainerMounted = false;
    this.boundLocaleReadyCallback = this.refreshChromeAfterLocaleTableReady.bind(this);
    dom2.addCssClass(this.documentTabsPanel.rootDomElement, "mainblock");
    this.topChromeHeaderBar.parent = this.topMenuBar.parent = this.toolOptionsBar.parent = this.toolStripWidget.parent = this.rightSidebarDock.parent = this.documentTabsPanel.parent = this;
    this.documentTabsPanel.bindEventListener(AppMessages3.E.i, this.switchActiveDocumentTab, this);
    this.documentTabsPanel.bindEventListener(AppMessages3.E.bG, this.closeDocumentTab, this);
    this.documentTabsPanel.bindEventListener("shuffleItems", this.remapOpenDocumentsFromTabShuffle, this);
    this.documentTabsPanel.bindEventListener(AppMessages3.E.aEX, this.requestDuplicateToDocument, this);
    this.bindEventListener("mouse", this.dispatchDocumentPointerGesture, this);
    this.bindEventListener(AppMessages3.E.B, this.dispatchPresetOrToolAction, this);
    this.bindEventListener(AppMessages3.E.FB, this.insertHistoryStepEntry, this);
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
      const request = new AppEvent3(AppMessages3.E.b, true);
      request.data = {
        S: AppMessages3.m.Am,
        GJ: toolIdentifiers3.z7
      };
      this.dispatchEvent(request);
    }.bind(this));
    this.a7u = 0;
    this.K_ = [];
    this.fileImportManager = new FileIoController(exportFormatEncoder.Ol);
    this.fileImportManager.parent = this;
    this.setupDesktopBridgeListeners();
    const workspaceContainer = this.appShellContainer;
    const appendChild = this.widgetContainerEl = dom2.createElement("div");
    appendChild.appendChild(this.topMenuBar.rootDomElement);
    appendChild.appendChild(this.toolOptionsBar.rootDomElement);
    this.topChromeHeaderBar.setContentElement(appendChild);
    const workspaceRow = this.mainWorkspaceRowEl = dom2.createElement("div", "flexrow app-workspace-row");
    workspaceContainer.appendChild(workspaceRow);
    workspaceRow.appendChild(this.toolStripWidget.rootDomElement);
    const mainContentPanel = this.mainContentContainer = dom2.createElement("div", "app-main-content");
    workspaceRow.appendChild(mainContentPanel);
    mainContentPanel.appendChild(this.documentTabsPanel.rootDomElement);
    mainContentPanel.appendChild(this.rightSidebarDock.getCenterFooterPanelBlock().rootDomElement);
    workspaceRow.appendChild(this.rightSidebarDock.rootDomElement);
    this.fileImportManager.routeFileUrlForImport({
      url: localSettings.resolveAppUrl("rsrc/basic/basic.zip"),
      a0e: true
    });
    this.activateTool(productVariant3 == 0 ? TransformTool3.moveToolId : TransformTool3.moveToolId);
    setTimeout(this.bootstrapMainUiAfterAccountHydrate.bind(this), 1);
  }
  dispatchStatusNotification(message) {
    const data = new AppEvent3(AppMessages3.E.b);
    data.data = {
      S: AppMessages3.m.Ju,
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
        const payload = encodeOptions2.encodeDocumentToFormat(currentItem, ["psd", "ai"][productVariant3], 0, 0, [true, false, true, false, true]);
        currentItem.lastAutosavedHistoryIndex = currentItem.docHistoryIndex;
        sourceState.hS[currentItem.name] = payload;
        didSave = true;
        console.log(Date.now() - timestamp, "saving " + currentItem.name, payload.byteLength);
      }
    }
    if (didSave) {
      const request = new AppEvent3(AppMessages3.E.b);
      request.data = {
        S: AppMessages3.m.Am,
        GJ: toolIdentifiers3.kN,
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
      const entries = localizationTable3.getNormalizedNavigatorLanguages();
      if (entries && entries.length != 0) {
        const entry = entries[0];
        localizationTable3.loadLanguageTableByCode(entry, this.boundLocaleReadyCallback);
      }
    }
    this.applyStartupLocationRoute();
    this.showMainEditorChrome();
    this.oG = true;
    this.dispatchStatusNotification();
    const desktopBridge = window.osphotoDesktop;
    if (desktopBridge && typeof desktopBridge.notifyReady === "function") {
      try {
        desktopBridge.notifyReady();
      } catch (_err) {
      }
    }
  }
  setupDesktopBridgeListeners() {
    const desktopBridge = window.osphotoDesktop;
    if (!desktopBridge) return;
    if (typeof desktopBridge.onOpenFileRequest === "function") {
      const writeApprovedFile = typeof desktopBridge.writeApprovedFile === "function" ? desktopBridge.writeApprovedFile.bind(desktopBridge) : null;
      const unsubOpen = desktopBridge.onOpenFileRequest((openedFile) => {
        if (!openedFile || !openedFile.bytes || !openedFile.name) return;
        const bytes = toDesktopUint8Array(openedFile.bytes);
        const file = new File([bytes], openedFile.name);
        const handle = writeApprovedFile && openedFile.handleId ? createDesktopFileHandle(openedFile.handleId, openedFile.name, writeApprovedFile) : null;
        this.fileImportManager.enqueueDroppedFiles(
          [file],
          null,
          null,
          null,
          handle ? [handle] : void 0
        );
      });
      if (typeof unsubOpen === "function") {
        this.desktopBridgeUnsubscribers.push(unsubOpen);
      }
    }
    if (typeof desktopBridge.onDesktopCommand === "function") {
      const unsubCmd = desktopBridge.onDesktopCommand((command) => {
        this.handleDesktopCommand(command);
      });
      if (typeof unsubCmd === "function") {
        this.desktopBridgeUnsubscribers.push(unsubCmd);
      }
    }
  }
  handleDesktopCommand(command) {
    if (typeof command !== "string") return;
    const activeDoc = this.Kf();
    switch (command) {
      case "file-new": {
        const evt = new AppEvent3(AppMessages3.E.b, true);
        evt.data = { S: AppMessages3.m._a, dm: "newproject" };
        this.dispatchEvent(evt);
        return;
      }
      case "file-open": {
        const evt = new AppEvent3(AppMessages3.E.b, true);
        evt.data = { S: AppMessages3.m.Ay };
        this.dispatchEvent(evt);
        return;
      }
      case "file-save": {
        if (activeDoc == null) return;
        const evt = new AppEvent3(AppMessages3.E.b, true);
        evt.data = { S: AppMessages3.m.Y0 };
        this.dispatchEvent(evt);
        return;
      }
      case "file-save-as": {
        if (activeDoc == null) return;
        const evt = new AppEvent3(AppMessages3.E.b, true);
        evt.data = { S: AppMessages3.m.oL };
        this.dispatchEvent(evt);
        return;
      }
      case "file-close": {
        if (activeDoc == null) return;
        this.documentTabsPanel.requestCloseActivePanelItem();
        return;
      }
      case "edit-undo": {
        if (activeDoc == null) return;
        const evt = new AppEvent3(AppMessages3.E.B, true);
        evt.U = TransformTool3.historyPanelId;
        evt.data = { S: "h_stepbck" };
        this.dispatchEvent(evt);
        return;
      }
      case "edit-redo": {
        if (activeDoc == null) return;
        const evt = new AppEvent3(AppMessages3.E.B, true);
        evt.U = TransformTool3.historyPanelId;
        evt.data = { S: "h_stepfwd" };
        this.dispatchEvent(evt);
        return;
      }
      case "edit-cut": {
        if (activeDoc == null) return;
        const evt = new AppEvent3(AppMessages3.E.b, true);
        evt.data = { S: AppMessages3.m.ml };
        this.dispatchEvent(evt);
        return;
      }
      case "edit-copy": {
        if (activeDoc == null) return;
        const evt = new AppEvent3(AppMessages3.E.b, true);
        evt.data = { S: AppMessages3.m.X9 };
        this.dispatchEvent(evt);
        return;
      }
      case "edit-paste": {
        const evt = new AppEvent3(AppMessages3.E.b, true);
        evt.data = { S: AppMessages3.m.H_ };
        this.dispatchEvent(evt);
        return;
      }
      case "free-transform": {
        if (activeDoc == null || activeDoc.selectedLayerIndices.length === 0) return;
        const evt = new AppEvent3(AppMessages3.E.b, true);
        evt.data = { S: AppMessages3.m.hF, U: TransformTool3.Rz };
        this.dispatchEvent(evt);
        return;
      }
      case "view-zoom-in": {
        if (activeDoc == null) return;
        const evt = new AppEvent3(AppMessages3.E.B, true);
        evt.U = TransformTool3.zoomToolId;
        evt.data = { S: "zoom", lz: true };
        this.dispatchEvent(evt);
        return;
      }
      case "view-zoom-out": {
        if (activeDoc == null) return;
        const evt = new AppEvent3(AppMessages3.E.B, true);
        evt.U = TransformTool3.zoomToolId;
        evt.data = { S: "zoom", lz: false };
        this.dispatchEvent(evt);
        return;
      }
      case "view-fit-on-screen": {
        if (activeDoc == null) return;
        const evt = new AppEvent3(AppMessages3.E.B, true);
        evt.U = TransformTool3.zoomToolId;
        evt.data = { S: "adapt", n: "fitscr" };
        this.dispatchEvent(evt);
        return;
      }
      default:
        return;
    }
  }
  showMainEditorChrome(_event) {
    this.isEditorChromeShown = true;
    if (!this.appSettings.activePopupElement) this.documentTabsPanel.activePopupElement = null;
    else if (this.K_.length == 0) this.documentTabsPanel.showEmptyPanelState();
    this.switchActiveTool(toolIdentifiers3.uW);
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
    if (userPrefs.lang != null) localizationTable3.loadLanguageTableByCode(userPrefs.lang, this.boundLocaleReadyCallback);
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
        if (ids.server) this.defaultServerConfig = ids.server;
        if (ids.resources)
          for (item = 0; item < ids.resources.length; item++) this.fileImportManager.routeFileUrlForImport({
            url: ids.resources[item]
          });
        if (ids.files)
          for (item = 0; item < ids.files.length; item++) this.fileImportManager.routeFileUrlForImport({
            url: ids.files[item],
            activeSmartObjectRef: {
              uK: ids.server
            }
          });
        let icons = ids.environment;
        if (icons == null) icons = {};
        if (icons.plugins != null) this.rightSidebarDock.registerPluginPanels(icons.plugins);
        if (icons.localsave != null) this.appSettings.h6 = icons.localsave;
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
        if (icons.phrases != null) localizationTable3.afc(icons.phrases);
        if (icons.autosave != null) {
          this.appSettings.aaX = 0;
          window.setInterval(function() {
            const requestPayload = new AppEvent3(AppMessages3.E.b);
            requestPayload.data = {
              S: AppMessages3.m.Y0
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
      } else if (routeMode == "state") {
        pageRouteHandler = this.fileImportManager;
        if (ids.action == "create") {
          const createProjectRequest = new AppEvent3(AppMessages3.E.b);
          createProjectRequest.data = {
            S: AppMessages3.m._a,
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
      let slice = "OSPhoto: " + dom2.escapeHtml(localizationTable3.get([0, 17, 1]));
      const item = ["PSD", "AI", "PDF", "SVG", "CDR"];
      for (itemIndex = 0; itemIndex < item.length; itemIndex++) slice = slice.replace(item[itemIndex], "<b>" + item[itemIndex] + "</b>");
      if (!bits) slice += " (<b>Adobe Photoshop</b>, <b>Adobe Illustrator</b>, <b>PDF</b>,  <b>SVG</b>, <b>CorelDRAW</b>).";
      entries[0].innerHTML = slice;
      slice = localizationTable3.get([0, 17, 2]) + " " + localizationTable3.get([0, 17, 3]);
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
      } else entries[1].innerHTML = localizationTable3.get([0, 17, 2]);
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
    const deltaWidth = Math.max(0, B - this.toolStripWidget.getOuterWidth() - this.rightSidebarDock.getOuterWidth());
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
        panelOptions = new AppEvent3(AppMessages3.E.B, true);
        panelOptions.U = TransformTool3.historyPanelId;
        panelOptions.data = {
          S: "h_stepbck"
        };
        this.dispatchEvent(panelOptions);
      }
    }
    panel2.pB = currentBufferViewConfig;
    panelOptions = new AppEvent3(AppMessages3.E.b, true);
    panelOptions.data = {
      S: AppMessages3.m.H_,
      aJe: true
    };
    this.dispatchEvent(panelOptions);
  }
  alertEscapeOrConfirmCurrentAction() {
    if (this.dialogWindowManager.getTopmostOverlayPanel() != null) alert(localizationTable3.get([15, 7, 8]));
    else alert("Escape or Confirm the current action (in the top menu).");
  }
  dispatchPresetOrToolAction(data) {
    const toolState = this.Kf();
    if (toolState == null) {
      alert(localizationTable3.get([15, 7, 7]));
      return;
    }
    const isPointerTool = data.U == TransformTool3.handToolId || data.U == TransformTool3.zoomToolId;
    if (this.dialogWindowManager.isModalDialog() && data.bypassModalLock != true && !isPointerTool) {
      this.alertEscapeOrConfirmCurrentAction();
      return;
    }
    const map = this.X;
    const bits = this.appSettings.activeToolCode;
    let flag = data.U;
    if (flag == TransformTool3.typeCreateOrEditToolId && bits == TransformTool3.typeVerticalCreateOrEditToolId) flag = TransformTool3.typeVerticalCreateOrEditToolId;
    if (bits != flag && map.map[bits].U.isToolActive() && !isPointerTool && !((bits == TransformTool3.Iu || bits == TransformTool3.KC || bits == TransformTool3.GW) && flag == TransformTool3.qg)) {
      console.log("disabling", bits);
      map.map[bits].U.disable(toolState, this, this.appSettings, this.sp);
    }
    if (flag != TransformTool3.handToolId && flag != TransformTool3.zoomToolId) toolState.syncExpandedEditableLayer(true);
    const entries = this.X.map[flag].U;
    entries[flag == TransformTool3.marqueeRectToolId || flag == TransformTool3.marqueeEllipToolId || flag == TransformTool3.objectSelectToolId || flag == TransformTool3.lassoToolId || flag == TransformTool3.polygonalLassoToolId || flag == TransformTool3.magneticLassoToolId || flag == TransformTool3.quickSelectToolId || flag == TransformTool3.magicWandToolId ? "applySelectionAction" : "handleToolAction"](data.data, this, toolState, this.sp, this.appSettings);
  }
  insertHistoryStepEntry(data) {
    const ahaValue = this.appSettings;
    if (data.data.n2 != true) actionDescriptorFactory3.dispatchActionDescriptorCommand({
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
    this.switchActiveTool(toolIdentifiers3.B);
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
    if (productVariant3 == 0 && actionType == AppMessages3.m.om) {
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
    if (actionType == AppMessages3.m.NQ) actionDescriptorFactory3.executeActionDescriptorSteps(this.Kf(), this.appSettings.x$, value.data.brushDimensionSpec[0], value.data.brushDimensionSpec[1], this);
    if (actionType == AppMessages3.m.aM$) {
      this.duplicateToDocument(value.data.a4y);
    }
    if (actionType == AppMessages3.m.aLF) {
      this.updateLabels();
      this.updateViewportLayout();
    }
    if (actionType == AppMessages3.m.He) this.updateViewportLayout();
    if (actionType == AppMessages3.m.z7) {
      if (this.appSettings.pq) {
        this.appSettings.pq.prompt();
        this.appSettings.pq = null;
      }
    }
    if (actionType == AppMessages3.m.xq) this.documentTabsPanel.pushOrReplaceCursor(value.data.W2, value.data.push);
    if (actionType == AppMessages3.m.aGj) this.documentTabsPanel.acc();
    if (actionType == AppMessages3.m.acx) this.switchActiveDocumentTab(null, value.data.curveSegmentDirection);
    if (actionType == AppMessages3.m.d_) this.documentTabsPanel.removePanelTab(this.K_.indexOf(value.data.CQ ? value.data.CQ : this.Kf()));
    if (actionType == AppMessages3.m.MH) {
      const keyboardApi = navigator.keyboard;
      if (value.data.L_ && keyboardApi && keyboardApi.lock) keyboardApi.lock(["Escape"]);
      if (value.data.L_ && document.fullscreenEnabled) {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.body.requestFullscreen();
      } else if (value.data.L_ && document.body.webkitRequestFullScreen) document.body.webkitRequestFullScreen();
      if (value.data.n != null) this.setWorkspacePanelLayout(value.data.n);
    }
    if (actionType == AppMessages3.m.a03) {
      if (value.data.n7) this.sp.LL(value.data.agw);
      else this.sp.RT(value.data.agw);
      this.handleOverlayKeyInput(value.data.n7 ? "down" : "up");
    }
    if (actionType == AppMessages3.m.axR) {
      noteData = value.data.n;
      this.rightSidebarDock.registerPluginPanels([noteData]);
      this.updateLabels();
    }
    if (actionType == AppMessages3.m.Rx) {
      item = this.Kf();
      activeLayer = item.layers[item.selectedLayerIndices[0]];
      documentBounds = new Rect(0, 0, item.docWidth, item.docHeight);
      const selectionRegion = item.activeSelection ? item.activeSelection.V.clone() : documentBounds;
      pixelBuffer = util.allocatePixelBuffer(selectionRegion.getArea() * 4);
      util.copyRgbaPixelsInRect(item.getCompositeBuffer(), documentBounds, pixelBuffer, selectionRegion);
      const resourceUuid = EditorDocument2.generateRandomHexPrefix() + "-d71c-11e5-b1ae-a548a96e5f9f";
      entry = new AppEvent3(AppMessages3.E.b, true);
      if (value.data.GJ == 0) {
        const presetEntry = {
          name: "Default/" + item.name.split(".")[0],
          id: resourceUuid,
          IN: [pixelBuffer, selectionRegion]
        };
        entry.data = {
          S: AppMessages3.m.Am,
          activeSmartObjectRef: "add",
          GJ: toolIdentifiers3.Tv,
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
          S: AppMessages3.m.Am,
          activeSmartObjectRef: "add",
          GJ: toolIdentifiers3.jt,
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
          S: AppMessages3.m.Am,
          GJ: toolIdentifiers3.ME,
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
          S: AppMessages3.m.Am,
          activeSmartObjectRef: "add",
          GJ: toolIdentifiers3.q9,
          VV: [presetDescriptor]
        };
        this.dispatchEvent(entry);
      }
    }
    if (actionType == AppMessages3.m.kf) this.fileImportManager.routeFileUrlForImport(value.data.GJ);
    if (actionType == AppMessages3.m.Ay) {
      const openFlag = value.data.anU;
      const saveFlag = value.data.p1;
      let toolIndex = this.documentTabsPanel.getActiveDocumentTabIndex();
      if (saveFlag) toolIndex = -1 - toolIndex;
      this.fileImportManager.openFileInputDialog(openFlag || saveFlag ? toolIndex : null, value.data.axa, value.data.undoSnapshotJson);
    }
    if (actionType == AppMessages3.m.gb) {
      formatEntry = toolIdentifiers3.Bl[value.data.aES];
      pixelBuffer = this.encodeDocumentPresetForExport(value.data.aES, value.data.cQ);
      FileIoController.downloadBuffer(pixelBuffer, formatEntry[1] + "." + formatEntry[0]);
    }
    if (actionType == AppMessages3.m.es) {
      storageState = this.appSettings.as;
      const loadOnceFlag = value.data.a2_;
      if (storageState.V5 && !storageState.alz && !loadOnceFlag) {
        storageState.a8t = window.confirm('Load "' + value.data.UD + '" also next time you use the editor?\nManage it in Edit - Local Storage.');
        storageState.alz = true;
      }
      if ((storageState.a8t || loadOnceFlag) && storageState.V5) {
        storageState.CV[value.data.UD] = value.data.encodedOutputBytes;
        entry = new AppEvent3(AppMessages3.E.b);
        entry.data = {
          S: AppMessages3.m.Am,
          GJ: toolIdentifiers3.kN
        };
        this.dispatchEvent(entry);
      }
    }
    if (actionType == AppMessages3.m.avq) {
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
    if (actionType == AppMessages3.m.Y0) {
      item = this.Kf();
      let saveActionHandled = false;
      if (item == null) return;
      if (item.dirtyRenderBounds) {
        item.renderDirtyLayers();
      }
      const activeTool = this.getActiveToolInstance();
      if (activeTool.isToolActive()) activeTool.disable(item, this, this.appSettings, this.sp);
      if (item.parsedDocFieldState) {
        if (this.K_.indexOf(item.parsedDocFieldState.BV) != -1) {
          pixelBuffer = new Uint8Array(encodeOptions2.getCodec("PSD").encode(item, null, null, [true, false]));
          entry = new AppEvent3(AppMessages3.E.B, true);
          entry.data = {
            S: Layer3.m8,
            currentDocument: item.parsedDocFieldState.BV,
            data: pixelBuffer,
            id: item.parsedDocFieldState.a8G,
            linkedResourcePath: item.name
          };
          entry.U = TransformTool3.layersPanelId;
          this.dispatchEvent(entry);
          alert("Smart Object updated");
        }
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
      } else if (item.nativeFileHandle && (productVariant3 == 0 && encodeOptions2.To.indexOf(item.sourceFileFormat) != -1 || productVariant3 == 1 && encodeOptions2.adn.indexOf(item.sourceFileFormat) != -1)) {
        this.beginSaveToFileHandle();
        return;
      }
      if (saveActionHandled) {
        item.markDocumentSaved();
      } else {
        entry = new AppEvent3(AppMessages3.E.b, true);
        entry.data = {
          S: AppMessages3.m.oL
        };
        this.dispatchEvent(entry);
      }
    }
    if (actionType == AppMessages3.m.oL) {
      if (!this.appSettings.h6) {
        alert("function is disabled");
        return;
      }
      item = this.Kf();
      if (item == null) return;
      if (!this.allowSketchOrXdPsdSaveForFreeUser(item)) return;
      entry = new AppEvent3(AppMessages3.E.B, true);
      entry.data = {
        S: Layer3.eS
      };
      entry.U = TransformTool3.layersPanelId;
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
      localValue = localValue.join(".") + [".psd", ".ai"][productVariant3];
      const desktopBridge = window.osphotoDesktop;
      if (!value.data.a2E && desktopBridge && typeof desktopBridge.saveFileDialog === "function" && typeof desktopBridge.writeApprovedFile === "function") {
        const writeApprovedFile = desktopBridge.writeApprovedFile.bind(desktopBridge);
        const targetFormat = ["PSD", "AI"][productVariant3];
        const targetExt = ["psd", "ai"][productVariant3];
        desktopBridge.saveFileDialog({
          suggestedName: localValue,
          format: targetFormat
        }).then((res) => {
          if (!res || res.canceled || !res.handleId) return;
          const resolvedName = res.name || localValue;
          item.nativeFileHandle = createDesktopFileHandle(
            res.handleId,
            resolvedName,
            writeApprovedFile
          );
          item.name = resolvedName;
          item.panelsRefreshNeeded = true;
          item.sourceFileFormat = targetExt;
          this.beginSaveToFileHandle();
        }).catch(() => {
        });
        return;
      }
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
            description: ["PSD", "AI"][productVariant3] + " Files",
            accept: acceptTypes[productVariant3]
          }]
        };
        showSaveFilePicker(rate).then(function(entity) {
          item.nativeFileHandle = entity;
          item.name = entity.name;
          item.panelsRefreshNeeded = true;
          item.sourceFileFormat = ["psd", "ai"][productVariant3];
          this.beginSaveToFileHandle();
        }.bind(this)).catch(function() {
        });
        return;
      }
      if (item.dirtyRenderBounds) {
        item.renderDirtyLayers();
      }
      formatIdentifier = ["PSD", "AI"][productVariant3];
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
    if (actionType == AppMessages3.m.d3) window.open(value.data.link, "_blank");
    if (actionType == AppMessages3.m.eN) {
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
    if (actionType == AppMessages3.m.aLE) {
      item = this.Kf();
      activeLayer = item.layers[item.selectedLayerIndices[0]];
      noteData = item.buildLayerCopyPayload(activeLayer.layerExtraData.SoLd.Idnt.v);
      FileIoController.downloadBuffer(noteData.raw.buffer, noteData.linkedResourcePath);
    }
    if (actionType == AppMessages3.m.a5k) {
      console.log(value.data);
      FileIoController.Ol({
        name: value.data.oq[1].split("/").pop(),
        oq: value.data.oq
      }, value.data.sV, this.fileImportManager);
    }
    if (actionType == AppMessages3.m.azl) {
      item = this.Kf();
      item.oq = value.data.oq;
      item.name = item.oq[1].split("/").pop();
      entry = new AppEvent3(AppMessages3.E.b);
      entry.data = {
        S: AppMessages3.m.Y0
      };
      this.dispatchEvent(entry);
    }
    if (actionType == AppMessages3.m.ml) {
      this.handleCutCommand();
    }
    if (actionType == AppMessages3.m.X9) {
      this.handleCopyCommand(value.data.Nl, value.data.LB, value.data.Eu);
    }
    if (actionType == AppMessages3.m.H_) {
      this.handlePasteCommand(value.data.aJe, value.data.a3C, value.data.Eu);
    }
    if (actionType == AppMessages3.m.a7s) {
      const localResult = value.data.n;
      if (this.appSettings.activeToolCode == TransformTool3.typeCreateOrEditToolId && this.getActiveToolInstance().isToolActive()) {
        entry = new AppEvent3(AppMessages3.E.B, true);
        entry.U = TransformTool3.typeCreateOrEditToolId;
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
        entry = new AppEvent3(AppMessages3.E.B, true);
        entry.U = TransformTool3.pathComponentSelectToolId;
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
        entry = new AppEvent3(AppMessages3.E.B, true);
        entry.data = {
          S: Layer3.hM,
          Z: valueItem,
          BV: sourceDocument,
          Dl: localContext
        };
        entry.U = TransformTool3.layersPanelId;
        this.dispatchEvent(entry);
      } else if (localResult.startsWith("<!--") || localResult.startsWith("<svg")) {
        const buffer = binaryReader.i1(localResult);
        const svgCodec = encodeOptions2.getCodec("svg");
        documentBounds = new EditorDocument2("image.psd");
        svgCodec.decode(buffer.buffer, documentBounds);
        if (this.K_.length != 0) {
          let valueEntry = documentBounds.layers;
          if (valueEntry.length == 3 && valueEntry[0].getName() == "</Layer group>" && valueEntry[2].isLayerGroup()) valueEntry = [valueEntry[1]];
          entry = new AppEvent3(AppMessages3.E.B, true);
          entry.U = TransformTool3.layersPanelId;
          entry.data = {
            S: Layer3.hM,
            Z: valueEntry,
            BV: documentBounds,
            Dl: this.Kf()
          };
          this.dispatchEvent(entry);
        } else this.addOpenedDocumentToWorkspace(documentBounds);
      }
    }
    if (actionType == AppMessages3.m.Ju) {
      if (window.parent != window) window.parent.postMessage(value.data.GJ, "*");
      this.rightSidebarDock.postPluginMessage(value.data.GJ);
    }
    if (actionType == AppMessages3.m.Q3) {
      const parsedValue = parseFloat(value.data.dm);
      if (this.appSettings.effectRowElements.indexOf(parsedValue) == -1) {
        entry = new AppEvent3(AppMessages3.E.b, true);
        entry.data = {
          S: AppMessages3.m.Am,
          GJ: toolIdentifiers3.fR,
          n: parsedValue,
          activeSmartObjectRef: "add"
        };
        this.dispatchEvent(entry);
      }
      this.rightSidebarDock.showPluginMemberInDock(value.data.dm);
    }
    if (actionType == AppMessages3.m.yr) {
      this.overlayNotificationManager.openCommandSearchPanel(this.Kf(), this.appSettings);
    }
    if (actionType == AppMessages3.m._a) {
      if (!this.appSettings.h6 && value.data.window == "saveforweb") {
        alert("function is disabled");
        return;
      }
      this.dialogWindowManager.showPanelWindow(value.data.dm, this.Kf(), value.data, this, this.sp);
    }
    if (actionType == AppMessages3.m.K9) {
      FileIoController.downloadBuffer(value.data.data, value.data.name);
    }
    if (actionType == AppMessages3.m.cY) {
      if (!this.dialogWindowManager.isModalDialog() || value.bypassModalLock) this.addOpenedDocumentToWorkspace(value.data.currentDocument);
    }
    if (actionType == AppMessages3.m.ZU) {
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
      if (productVariant3 != 0) {
        formatIdentifier = encodeOptions2.detectFileFormat(value.data.currentDocument);
        if ("jpg png tiff bmp psd tga".split(" ").indexOf(formatIdentifier) == -1) {
          alert("Only raster images can be inserted into vector documents.");
          return;
        }
      }
      this.documentTabsPanel.selectActivePanelTab(value.data.target);
      entry = new AppEvent3(AppMessages3.E.B, true);
      entry.data = {
        S: Layer3.x7,
        currentDocument: value.data.currentDocument,
        brushPresetCategories: value.data.brushPresetCategories,
        U$: value.data.U$
      };
      entry.U = TransformTool3.layersPanelId;
      this.dispatchEvent(entry);
      this.activateTool(TransformTool3.Rz);
    }
    if (actionType == AppMessages3.m.aOG) {
      webglState2.CP = !webglState2.CP;
      if (this.K_.length > 0) this.Kf().invalidateRenderRegion();
    }
    if (actionType == AppMessages3.m.a7A) {
      const globals = localSettings.loadLocalState();
      if (globals != null && globals.globals != null) this.applyUserGlobalPreferences(globals.globals);
      this.showMainEditorChrome();
    }
    if (actionType == AppMessages3.m.qD) {
      this.fileImportManager.enqueueDroppedFiles(value.data.data, null, value.data.accountTierState, value.data.IG, value.data.aM5);
    }
    if (actionType == AppMessages3.m.hF) {
      const previousTool = this.getActiveToolInstance();
      if (!this.dialogWindowManager.getTopmostOverlayPanel() != null) this.activateTool(value.data.U, value.data.Cz);
      currentTool = this.getActiveToolInstance();
      if (currentTool != previousTool && value.data.aG9) {
        const beginGesture = currentTool.beginToolGesture || currentTool.onGestureStart;
        if (beginGesture) beginGesture.call(currentTool, this.Kf(), this, this.appSettings, this.sp, this.currentPointerState);
      }
    }
    if (actionType == AppMessages3.m.xd) {
      if (this.X.aa_) this.activateTool(this.X.aa_);
    }
    if (actionType == AppMessages3.m.Yg) {
      const toolConfiguration = this.X.map[value.data.U].U;
      item = this.Kf();
      toolConfiguration.applyToolConfiguration(value.data, this, item, this.sp, this.appSettings);
      if (item) item.layerTreeDirty = true;
      this.persistUserGlobalSettings();
    }
    if (actionType == AppMessages3.m.U8) {
      track = this.X.map[value.data.U];
      this.ensureToolOptionsHudInitialized(track);
      track.hu.applyToolConfig(value.data);
    }
    if (actionType == AppMessages3.m.Am) {
      item = this.Kf();
      let pendingColorUpdateAction;
      const selectionHasNoTextLayer = !(item && item.selectedLayerIndices.length != 0 && item.layers[item.selectedLayerIndices[0]].layerExtraData.TySh);
      const id = value.data.GJ;
      let resourceItems = value.data.VV;
      settings = this.appSettings;
      if (value.data.activeSmartObjectRef == "set") {
        currentTool = TransformTool3.Y1[resourceItems[1].classID];
        if (settings.activeToolCode != currentTool) this.activateTool(currentTool);
        this.X.map[currentTool].hu.applyToolPresetOptions(resourceItems, settings);
      }
      if (value.data.activeSmartObjectRef == "add") {
        formatEntry = toolIdentifiers3.Bl[id];
        if (id == toolIdentifiers3.fR) {
          settings.effectRowElements.push(value.data.n);
          settings.effectRowElements.sort(function(aC, at) {
            return aC - at;
          });
        } else if (formatEntry == null) {
          if (resourceItems) settings.jC.aw6(resourceItems, value.data.a8I);
          if (item) item.viewportRepaintNeeded = true;
        } else {
          list = this.getDocumentPresetFieldForToolId(id);
          if (id == toolIdentifiers3.jt) {
            list.brushPipelineSeed = list.brushPipelineSeed.concat(resourceItems.brushPipelineSeed);
            list.brushConfigSeed = list.brushConfigSeed.concat(resourceItems.brushConfigSeed);
            list = list.list;
            resourceItems = resourceItems.list;
          }
          if (id == toolIdentifiers3.DG && item) {
            for (index = 0; index < resourceItems.length; index++) {
              const layerEffects = resourceItems[index].bq.Lefx;
              if (layerEffects) layerEffectProcessor.appendMissingStylePatterns(layerEffects, item, settings.tt);
            }
          }
          if (id == toolIdentifiers3.uI && resourceItems == null) {
            documentBounds = this.X.map[settings.activeToolCode].hu.buildToolPresetDescriptor();
            if (documentBounds == null) return;
            resourceItems = [documentBounds];
          }
          if (toolIdentifiers3.O_[id] && resourceItems[0][0] == "_all_") resourceItems = resourceItems[0][2];
          if (id == toolIdentifiers3.uI && value.data.a8I == true && this.defaultToolPresets.length == 0) {
            this.defaultToolPresets = util.deepClone(resourceItems);
            const savedToolPresets = loadSavedToolPresets();
            if (savedToolPresets.hasSaved) {
              list.splice(0, list.length, ...savedToolPresets.presets);
            } else {
              for (index = 0; index < resourceItems.length; index++) list.push(resourceItems[index]);
            }
          } else {
            for (index = 0; index < resourceItems.length; index++) list.push(resourceItems[index]);
            if (id == toolIdentifiers3.uI && value.data.a8I != true) {
              saveToolPresets(settings.jU);
            }
          }
          if (id == toolIdentifiers3.q9) {
            const usedResourceNames = {};
            for (index = 0; index < list.length; index++) {
              let uniqueResourceName = list[index].bx;
              while (usedResourceNames[uniqueResourceName] != null) uniqueResourceName = list[index].bx = uniqueResourceName + "X";
              usedResourceNames[uniqueResourceName] = true;
            }
          }
          if (value.data.a8I != true) {
            if (list.length != resourceItems.length || id == toolIdentifiers3.JC || id == toolIdentifiers3.DG || id == toolIdentifiers3.Ir || id == toolIdentifiers3.B) alert(localizationTable3.get(formatEntry[3]) + " " + localizationTable3.get([23, 1]) + ".");
          }
        }
      }
      if (value.data.activeSmartObjectRef == "del") {
        if (id == toolIdentifiers3.fR) {
          settings.effectRowElements.splice(settings.effectRowElements.indexOf(value.data.n), 1);
        } else {
          formatEntry = toolIdentifiers3.Bl[id];
          const resourceRemovalIndices = value.data.cQ;
          list = this.getDocumentPresetFieldForToolId(id);
          if (id == toolIdentifiers3.jt) list = list.list;
          for (index = 0; index < resourceRemovalIndices.length; index++) list[resourceRemovalIndices[index]] = null;
          for (index = 0; index < list.length; index++)
            if (list[index] == null) {
              list.splice(index, 1);
              index--;
            }
          if (id == toolIdentifiers3.uI) {
            saveToolPresets(settings.jU);
          }
          alert(localizationTable3.get(formatEntry[3]) + " deleted.");
        }
      }
      if (value.data.activeSmartObjectRef == "rnm") {
        formatEntry = toolIdentifiers3.Bl[id];
        list = this.getDocumentPresetFieldForToolId(id);
        if (id == toolIdentifiers3.jt) list = list.list;
        if (list[value.data.cQ[0]] == null) return;
        formatEntry[2].setItemName(list[value.data.cQ[0]], (value.data.aJ8 ? value.data.aJ8 : "") + value.data.n);
        if (id == toolIdentifiers3.uI) {
          saveToolPresets(settings.jU);
        }
      }
      if (value.data.activeSmartObjectRef == "edit" && id == toolIdentifiers3.uI) {
        const presetIndex = value.data.presetIndex;
        if (typeof presetIndex == "number" && presetIndex >= 0 && presetIndex < settings.jU.length && typeof value.data.name == "string" && value.data.descriptor != null) {
          settings.jU[presetIndex] = [value.data.name, util.deepClone(value.data.descriptor)];
          saveToolPresets(settings.jU);
        }
      }
      if (value.data.activeSmartObjectRef == "reset_defaults" && id == toolIdentifiers3.uI) {
        clearSavedToolPresets();
        settings.jU.splice(0, settings.jU.length, ...util.deepClone(this.defaultToolPresets));
      }
      if ((value.data.activeSmartObjectRef != null || value.data.activeSmartObjectRef == "mdf") && toolIdentifiers3.O_[id]) {
        storageState = this.appSettings.as;
        formatEntry = toolIdentifiers3.Bl[id];
        if (storageState.V5 && window.top == window.self) {
          const storedResource = this.getDocumentPresetFieldForToolId(id);
          const encodedResource = SwatchPaletteCodec.serializePresetHierarchy(storedResource, formatEntry[2]);
          storageState.CV["_all_." + formatEntry[0]] = encodedResource.buffer;
          entry = new AppEvent3(AppMessages3.E.b);
          entry.data = {
            S: AppMessages3.m.Am,
            GJ: toolIdentifiers3.kN
          };
          this.dispatchEvent(entry);
        }
      }
      if (id == toolIdentifiers3.Rh) {
        resourceValue = value.data.n;
        settings.wo = resourceValue;
        settings.avw[resourceValue.linkedResourceType] = resourceValue.k8;
      }
      if (id == toolIdentifiers3.aG) {
        resourceValue = value.data.n;
        settings.zL = util.deepClone(resourceValue);
        const normalizedResource = sourceData.readStrokeStyle(resourceValue);
        settings.an7[normalizedResource.linkedResourceType] = normalizedResource.k8;
      }
      if (id == toolIdentifiers3.aY) {
        settings.gd = value.data.n;
        const colorSettings = sourceData.gd.createDefaultConfig();
        let hasCompleteSettings2 = true;
        for (documentBounds in colorSettings)
          if (settings.gd[documentBounds] == null) hasCompleteSettings2 = false;
        if (hasCompleteSettings2) settings.abf = util.deepClone(settings.gd);
      }
      if (id == toolIdentifiers3.We) {
        settings.jO = value.data.n;
      }
      if (id == toolIdentifiers3.T8) {
        settings.RN = value.data.n;
      }
      if (id == toolIdentifiers3.kV) {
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
            pendingColorUpdateAction = toolIdentifiers3.jZ;
          }
        }
      }
      if (id == toolIdentifiers3.ME) {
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
      if (id == toolIdentifiers3.Eh) {
        settings.Ae = value.data.nR;
      }
      if (id == toolIdentifiers3.o7) {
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
      if (id == toolIdentifiers3.jZ) {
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
      if (id == toolIdentifiers3.vP) {
        settings.kz = !settings.kz;
        this.updateViewportLayout();
      }
      if (id == toolIdentifiers3.m1) {
        settings.j2 = !settings.j2;
        this.updateViewportLayout();
      }
      const localItem = settings.ra;
      if (id == toolIdentifiers3.KN) {
        localItem.showSelectionEdges = !localItem.showSelectionEdges;
        this.updateViewportLayout();
      }
      if (id == toolIdentifiers3.lM) {
        localItem.vectorPaths = !localItem.vectorPaths;
        this.updateViewportLayout();
      }
      if (id == toolIdentifiers3.k0) {
        localItem.documentGuidesList = !localItem.documentGuidesList;
        this.updateViewportLayout();
      }
      if (id == toolIdentifiers3.hz) {
        localItem.showGrid = !localItem.showGrid;
        this.updateViewportLayout();
      }
      if (id == toolIdentifiers3.b0) {
        localItem.showPixelGrid = !localItem.showPixelGrid;
        this.updateViewportLayout();
      }
      if (id == toolIdentifiers3.P7) {
        localItem.documentSlices = !localItem.documentSlices;
        this.updateViewportLayout();
      }
      if (id == toolIdentifiers3.Jv) {
        settings.ra = value.data.nR;
        this.updateViewportLayout();
      }
      if (id == toolIdentifiers3.av_) {
        settings._w = !settings._w;
        this.updateViewportLayout();
      }
      if (id == toolIdentifiers3.DS) {
        settings.VB[value.data.YY] = !settings.VB[value.data.YY];
        this.updateViewportLayout();
      }
      if (id == toolIdentifiers3.a4) {
        localizationTable3.setLanguage(value.data.lang, this.boundLocaleReadyCallback);
      }
      if (id == toolIdentifiers3.N$) {
        settings.ff = value.data.ff;
        this.updateLabels();
      }
      if (id == toolIdentifiers3.kN && settings.as.V5) {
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
    const data = new AppEvent3(AppMessages3.E.b, true);
    data.data = {
      S: AppMessages3.m.zs,
      cS: "Saving ..."
    };
    this.dispatchEvent(data);
    setTimeout(function() {
      const source = new AppEvent3(AppMessages3.E.b, true);
      source.data = {
        S: AppMessages3.m.oL,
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
      const savingDialog = new AppEvent3(AppMessages3.E.b, true);
      savingDialog.data = {
        S: AppMessages3.m.Yu,
        cS: "Saving ..."
      };
      this.dispatchEvent(savingDialog);
    }.bind(this)).catch(function(context) {
      createWritable.isSavingToFileHandle = false;
      const request = new AppEvent3(AppMessages3.E.b, true);
      request.data = {
        S: AppMessages3.m.Yu,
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
    refreshKeybindingCatalogLabels();
    this.updateLabels();
    this.updateViewportLayout();
  }
  allowSketchOrXdPsdSaveForFreeUser(formatCode, entries) {
    return true;
  }
  getDocumentPresetFieldForToolId(lookupKey) {
    const fieldSource = this.appSettings;
    const lookupKeys = [toolIdentifiers3.jt, toolIdentifiers3.s7, toolIdentifiers3.iT, toolIdentifiers3.Ir, toolIdentifiers3.Tv, toolIdentifiers3.q9, toolIdentifiers3.DG, toolIdentifiers3.JC, toolIdentifiers3.B, toolIdentifiers3.uI, toolIdentifiers3.PM, toolIdentifiers3.mf];
    const entries = [fieldSource.w7, fieldSource.X4, fieldSource.nr, fieldSource.xA, fieldSource.tt, fieldSource.sq, fieldSource.layerCountMeta, fieldSource.a2f, fieldSource.x$, fieldSource.jU, fieldSource.tB, fieldSource.aw1];
    return entries[lookupKeys.indexOf(lookupKey)];
  }
  encodeDocumentPresetForExport(presetToolId, entries) {
    let item;
    let resolvedCollection = this.getDocumentPresetFieldForToolId(presetToolId);
    console.log(resolvedCollection);
    if (entries) {
      const blend = presetToolId == toolIdentifiers3.jt;
      const selectedItems = [];
      for (item = 0; item < entries.length; item++) selectedItems.push((blend ? resolvedCollection.list : resolvedCollection)[entries[item]]);
      resolvedCollection = blend ? {
        brushConfigSeed: resolvedCollection.brushConfigSeed,
        brushPipelineSeed: resolvedCollection.brushPipelineSeed,
        list: selectedItems
      } : selectedItems;
    }
    if (presetToolId == toolIdentifiers3.DG) {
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
    if (presetToolId == toolIdentifiers3.uI) {
      const ignoredValue = this.appSettings.w7;
      resolvedCollection = {
        brushPipelineSeed: [],
        brushConfigSeed: [],
        list: resolvedCollection
      };
      console.log(resolvedCollection);
    }
    console.log(resolvedCollection);
    const record = toolIdentifiers3.Bl[presetToolId];
    return record[2].encodeFormatData(resolvedCollection);
  }
  handleCutCommand() {
    const toolState = this.handleCopyCommand();
    const akl = this.Kf();
    if (akl == null || akl.selectedLayerIndices.length == 0) return;
    const ignoredValue = akl.layers[akl.selectedLayerIndices[0]];
    let data = new AppEvent3(AppMessages3.E.B);
    if (toolState == 1) {
      data.U = TransformTool3.pathComponentSelectToolId;
      data.data = {
        S: "remove",
        FS: "Cut Paths"
      };
    } else {
      data = new AppEvent3(AppMessages3.E.FB);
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
    if (a0u.activeToolCode == TransformTool3.typeCreateOrEditToolId && this.getActiveToolInstance().isToolActive()) {
      data = new AppEvent3(AppMessages3.E.B, true);
      data.U = TransformTool3.typeCreateOrEditToolId;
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
    if (!copyMerged && vogk != null && vogk.add.vmsk.j.length != 0 && productVariant3 == 0) {
      const alpha = TransformTool3.PathToolBase.extractPathSelection(vogk.add.vmsk, vogk.add.vogk);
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
      data = new AppEvent3(AppMessages3.E.FB);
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
        engine = new AppEvent3(AppMessages3.E.b);
        engine.data = {
          S: AppMessages3.m.cY,
          currentDocument: imageSource
        };
        this.dispatchEvent(engine);
      }
      return;
    }
    imageSource = this.Kf();
    if (alpha.activeToolCode == TransformTool3.typeCreateOrEditToolId && this.getActiveToolInstance().isToolActive()) {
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
    engine = new AppEvent3(AppMessages3.E.B, true);
    if (alpha.XY != null && selectedOffsetItem != null) {
      engine.U = TransformTool3.pathComponentSelectToolId;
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
        engine.U = TransformTool3.paintbrushToolId;
        engine.data = {
          S: "draw",
          aLV: true,
          FS: [5, 2]
        };
      } else {
        engine.U = TransformTool3.layersPanelId;
        engine.data = {
          S: Layer3.kp,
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
    engine = new AppEvent3(AppMessages3.E.FB);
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
          if (aai.needsTextRasterization) TransformTool3.LayersPanel.refreshLinkedSmartObjectLayers(record, aai.mediaChunkFourCc, aai, aai, layerContext);
        }
      if (record.postOpenInitialized) continue;
      record.postOpenInitialized = true;
      this.dispatchStatusNotification();
      const data = new AppEvent3(AppMessages3.E.B);
      data.U = TransformTool3.qg;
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
      const saveForWebRequest = new AppEvent3(AppMessages3.E.b);
      saveForWebRequest.data = {
        S: AppMessages3.m.Q3,
        dm: DockedPanelBase.J_.aO4
      };
      saveForWebRequest.data = {
        S: AppMessages3.m._a,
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
    if (nextToolId == toolIdentifiers3.ME) {
      if (this.X.map[activeToolId].hu) this.X.map[activeToolId].hu.handleStateUpdate(font, nextToolId);
    } else
      for (const toolId2 in this.X.map)
        if (this.X.map[toolId2].hu) this.X.map[toolId2].hu.handleStateUpdate(font, nextToolId);
    if (nextToolId == toolIdentifiers3.MK) {
      if (activeToolId != TransformTool3.typeCreateOrEditToolId) this.X.map[TransformTool3.typeCreateOrEditToolId].U.updateToolMode(font, nextToolId);
      this.processOpenDocuments();
    }
    this.documentTabsPanel.handleStateUpdate(font, nextToolId);
    this.toolStripWidget.handleStateUpdate(font, nextToolId);
    this.dialogWindowManager.handleStateUpdate(font, nextToolId);
    if (productVariant3 == 1 && nextToolId == toolIdentifiers3.aY) {
      const data = new AppEvent3(AppMessages3.E.B, true);
      data.U = TransformTool3.layersPanelId;
      data.data = {
        S: Layer3.Jl
      };
      this.dispatchEvent(data);
    } else this.getActiveToolInstance().updateToolMode(font, nextToolId);
    this.rightSidebarDock.handleStateUpdate(font, nextToolId);
    this.topMenuBar.handleStateUpdate(font, nextToolId);
    if (productVariant3 == 1) this.toolControllerFieldState.handleStateUpdate(font, nextToolId);
    if (nextToolId == toolIdentifiers3.N$ || nextToolId == toolIdentifiers3.uW) {
      themeVars2.applyThemeCssVariables(font.ff);
      this.update(true);
    }
    const flag = font.textEditorStyleSpec;
    const fontValueValue = flag.textCharStyleData.Font;
    if (nextToolId == toolIdentifiers3.kV && fontValueValue != null && flag.eb[fontValueValue].Name != font.font) {
      font.font = flag.eb[fontValueValue].Name;
      fontChanged = true;
    }
    if ([toolIdentifiers3.fR, toolIdentifiers3.Eh, toolIdentifiers3.o7, toolIdentifiers3.jZ, toolIdentifiers3.vP, toolIdentifiers3.m1, toolIdentifiers3.Jv, toolIdentifiers3.k0, toolIdentifiers3.hz, toolIdentifiers3.KN, toolIdentifiers3.lM, toolIdentifiers3.b0, toolIdentifiers3.P7, toolIdentifiers3.a4, toolIdentifiers3.N$].indexOf(nextToolId) != -1 || fontChanged) this.persistUserGlobalSettings();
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
    if (localizationTable3.getCurrentLanguageCode() != "en") fontSettings.lang = localizationTable3.getCurrentLanguageCode();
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
    if ((!toolModel.n7 || alpha == TransformTool3.lassoToolId || toolId2) && this.X.pn != bits && (bits != alpha || !shouldEnableTool)) {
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
      sourceObject.hu.handleStateUpdate(this.appSettings, toolIdentifiers3.uW);
      sourceObject.hu.updateLabels();
    }
  }
  activateTool(targetToolId, event) {
    for (let item = 0; item < this.K_.length; item++) this.K_[item].syncExpandedEditableLayer(true);
    if (targetToolId == TransformTool3.Rz && this.dialogWindowManager.getTopmostOverlayPanel()) return;
    const toolState = this.Kf();
    const blend = this.appSettings;
    if (targetToolId == TransformTool3.Rz && blend.activeToolCode == TransformTool3.Rz && event == null) return;
    if (this.X.map[targetToolId].U.canActivateTool(toolState, blend, event)) {
      this.disableActiveTool();
      if (targetToolId != blend.activeToolCode) this.X.aa_ = blend.activeToolCode ? blend.activeToolCode : TransformTool3.moveToolId;
      blend.activeToolCode = targetToolId;
      this.toolStripWidget.selectAndPromoteToolbarTool(blend.activeToolCode);
      const record = this.X.map[targetToolId];
      this.X.$a[record.toolGroupIndex] = record.a5A;
      this.ensureToolOptionsHudInitialized(record);
      this.toolOptionsBar.mountToolOptionsInConfbar(productVariant3 == 0 ? record.hu : this.toolControllerFieldState);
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
    if (productVariant3 == 1 && value.docExtraData.arts == null) value.convertDocumentToVectorMode();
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
    const data = new AppEvent3(AppMessages3.E.B);
    data.U = TransformTool3.yc;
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
    if (productVariant3 == 1) this.toolControllerFieldState.syncToolConfigDisplay(cyan, this.appSettings);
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
      const notification = new AppEvent3(AppMessages3.E.b);
      notification.data = {
        S: AppMessages3.m.Am,
        GJ: toolIdentifiers3.kN,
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
    const panelState = new AppEvent3(AppMessages3.E.B, true);
    panelState.U = TransformTool3.layersPanelId;
    if (anchorLayer.activeSelection == null) {
      panelState.data = {
        S: Layer3.hM,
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
        S: Layer3.kp,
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
      data = new AppEvent3(AppMessages3.E.B);
      data.U = TransformTool3.historyPanelId;
      data.data = {
        S: this.layerControlsDivEl == 2 ? "h_stepbck" : "h_stepfwd"
      };
      this.dispatchEvent(data);
    }
    if (action.action.startsWith("multi")) {
      messagePayload = new AppEvent3(AppMessages3.E.B, true);
      messagePayload.data = {
        S: action.action,
        Rs: action.Rs
      };
      messagePayload.U = TransformTool3.zoomToolId;
      this.dispatchEvent(messagePayload);
      return;
    }
    const toolIndex = this.X.map[TransformTool3.moveToolId].U;
    if ((action.action == "down" || action.action == "rdown") && flag.activeToolCode != TransformTool3.moveToolId && this.X.pn != TransformTool3.moveToolId && toolIndex.canAutoActivateMoveTool(history, this, flag, activeTool, actionEvent)) {
      this.X.Sq = TransformTool3.moveToolId;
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
      const localValueAlt = !activeTool.q(KeyboardState3.CTRL) && action.xW;
      let scrollEnabled = activeTool.q(KeyboardState3.ALT);
      if (window.appLocalStorage.getItem("__zwh") == "1") scrollEnabled = !scrollEnabled;
      messagePayload = new AppEvent3(AppMessages3.E.B, true);
      messagePayload.data = {
        S: "scroll",
        GC: action.GC.Y(),
        HI: actionEvent,
        anE: localValueAlt
      };
      messagePayload.U = scrollEnabled || localValueAlt ? TransformTool3.zoomToolId : TransformTool3.handToolId;
      this.dispatchEvent(messagePayload);
    }
    if (mask != null && gestureTarget != mask && this.dialogWindowManager.isModalDialog() && gestureTarget.id != TransformTool3.handToolId && gestureTarget.id != TransformTool3.zoomToolId) return;
    if (action.action == "down") {
      const gestureState = gestureTarget.beginToolGesture || gestureTarget.onGestureStart;
      gestureState.call(gestureTarget, history, this, flag, activeTool, actionEvent);
    }
    if (action.action == "rdown") {
      if (productVariant3 == 1) {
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
      if (productVariant3 == 1) {
        if (this.vectorCanvasContextMenu == null) {
          const entries = toolContext.buildClipboardEditMenuEntries();
          const ignoredValue = function(source) {
            return {
              d: source != null
            };
          };
          activeTool = KeyboardState3;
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
            s: AppMessages3.E.B,
            U: TransformTool3.zoomToolId,
            M: {
              S: "zoom",
              lz: true
            }
          }, {
            s: AppMessages3.E.B,
            U: TransformTool3.zoomToolId,
            M: {
              S: "zoom",
              lz: false
            }
          }, {
            s: AppMessages3.E.b,
            M: {
              S: AppMessages3.m.Am,
              GJ: toolIdentifiers3.vP
            }
          }, {
            s: AppMessages3.E.B,
            U: TransformTool3.zoomToolId,
            M: {
              S: "prvw"
            }
          }]);
        }
        const viewModel2 = this.vectorCanvasContextMenu;
        viewModel2.parent = this;
        viewModel2.updateLabels();
        viewModel2.update(history, flag);
        messagePayload = new AppEvent3(AppMessages3.E.b, true);
        messagePayload.data = {
          S: AppMessages3.m.ag,
          NX: viewModel2,
          x: actionEvent.Vt + 2,
          y: actionEvent.QM + 1
        };
        this.dispatchEvent(messagePayload);
      } else {
        const polygonalLassoTool = gestureTarget.id == TransformTool3.marqueeRectToolId || gestureTarget.id == TransformTool3.marqueeEllipToolId || gestureTarget.id == TransformTool3.objectSelectToolId || gestureTarget.id == TransformTool3.lassoToolId || gestureTarget.id == TransformTool3.polygonalLassoToolId || gestureTarget.id == TransformTool3.magneticLassoToolId || gestureTarget.id == TransformTool3.quickSelectToolId || gestureTarget.id == TransformTool3.magicWandToolId ? "restoreSelectionState" : gestureTarget.id == TransformTool3.penToolId || gestureTarget.id == TransformTool3.curvaturePenToolId || gestureTarget.id == TransformTool3.freeformPenToolId || gestureTarget.id == TransformTool3.pathComponentSelectToolId || gestureTarget.id == TransformTool3.directSelectToolId ? "selectPathPoint" : "handleToolContextAction";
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
        data = new AppEvent3(AppMessages3.E.B);
        data.U = TransformTool3.historyPanelId;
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
      const panSpeedMultiplier = this.sp.q(KeyboardState3.SHIFT) ? 8 : 1;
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
    if (productVariant3 != 0) {
      if (activeDocument.buffer) throw "e";
    }
    if (activeDocument.Hq) {
      setTime.setTime(activeDocument.ym, "time", audioOutputService.getTime());
      activeDocument.invalidateRenderRegion();
    }
    if (productVariant3 == 0 && activeDocument.ym && isQuickMaskAction) {
      activeDocument.updateVideoLayerFrames();
    }
    if (activeDocument.layerTreeDirty) {
      const toolMap = this.X.map;
      for (const contextData in toolMap) {
        if (toolMap[contextData].U.refreshToolState) toolMap[contextData].U.refreshToolState(activeDocument, this, this.appSettings, this.sp);
      }
      if (productVariant3 == 1) {
        toolMap[TransformTool3.penToolId].U.refreshToolState(activeDocument, this, this.appSettings, this.sp, true);
      }
    }
    if (activeDocument.dirtyRenderBounds && productVariant3 == 0) {
      if (webglState2.CP) webglState2.validateWebGlTextureLimits(Math.max(activeDocument.docWidth, activeDocument.docHeight));
    }
    if (activeDocument.dirtyRenderBounds && productVariant3 == 0) {
      activeDocument.renderDirtyLayers();
    }
    const bits = activeDocument.A;
    const previousTimestamp = this.lastTimestampMs;
    const currentTimestamp = this.lastTimestampMs = Date.now();
    if (activeDocument.dirtyRenderBounds || activeDocument.selectionOverlayDirty || activeDocument.viewportRepaintNeeded || activeDocument.panelsRefreshNeeded || forceRepaint || bits.animatedZoomScale != bits.viewportZoomScale || !bits.animatedPanOffset.equals(bits.e)) {
      const alpha = bits.animatedZoomScale;
      if (bits.animatedZoomScale != bits.viewportZoomScale) {
        const zoomStep = TransformTool3.ZoomTool.stepZoomLevel(bits.viewportZoomScale, bits.animatedZoomScale > bits.viewportZoomScale);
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
      if (productVariant3 == 1) this.toolControllerFieldState.updateView(activeDocument);
      activeDocument.hasUnsavedChanges = false;
    }
    activeDocument.forcePanelUpdateDuringDrag = false;
    activeDocument.layerTreeDirty = false;
    activeDocument.dirtyRenderBounds = null;
    activeDocument.selectionOverlayDirty = activeDocument.viewportRepaintNeeded = activeDocument.panelsRefreshNeeded = false;
  }
  handleDocumentBodyKeyDown(keyEvent) {
    if (keybindingManager2.isRecordingActive()) return;
    if (isEditableTarget(keyEvent.target)) return;
    const bits = keyEvent.target && keyEvent.target.tagName ? keyEvent.target.tagName.toLowerCase() : "";
    const abyValue = KeyboardState3;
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
    if (KeyboardState3.matchesCode(keyEvent.code, KeyboardState3.META)) modifierState.reset();
    modifierState.RT(KeyboardState3.normalizeEventCode(keyEvent));
    modifierState.ae3(keyEvent.getModifierState("CapsLock"));
    if (keybindingManager2.isRecordingActive() || isEditableTarget(keyEvent.target)) return;
    const targetTagName = keyEvent.target && keyEvent.target.tagName ? keyEvent.target.tagName.toLowerCase() : "";
    if (KeyboardState3.isEditableShortcutEvent(keyEvent) && targetTagName != "select") {
      keyEvent.preventDefault();
    }
    this.handleOverlayKeyInput("up");
  }
  handleOverlayKeyInput(timeScaleDirection) {
    const reset = this.sp;
    const layerIndex = this.Kf();
    const bits = layerIndex != null && layerIndex.selectedLayerIndices.length != 0;
    if (this.overlayNotificationManager.getTopmostOverlayPanel() != null) {
      if (reset.q(KeyboardState3.ESCAPE) || reset.q(KeyboardState3.ENTER)) {
        this.overlayNotificationManager.hideTopmostNotificationPanel();
      }
      return;
    }
    this.syncModifierOverlayTool();
    const ctrlDown = reset.q(KeyboardState3.CTRL);
    const altDown = reset.q(KeyboardState3.ALT);
    const shiftDown = reset.q(KeyboardState3.SHIFT);
    const topDialog = this.dialogWindowManager.getTopmostOverlayPanel();
    const isModalDialogOpen = topDialog != null && topDialog.isModalDialog();
    if (timeScaleDirection == "down" && !keybindingManager2.isRecordingActive()) {
      if (layerIndex && layerIndex.selectedLayerIndices.length != 0) {
        const layerRecord = layerIndex.layers[layerIndex.selectedLayerIndices[0]];
        const alpha = layerRecord.layerEditTargetMode;
        if (reset.q(KeyboardState3.ESCAPE) && (alpha == 1 || alpha == 3 || ctrlDown)) {
          const activeMask = alpha == 3 ? layerRecord.getSmartFilterEffectBuffer(layerIndex).userMask : layerRecord.getActiveMask();
          if (activeMask) {
            const maskView = activeMask.isChannelVisible ? layerIndex.A.activeChannelMask.join("") == "111" ? 1 : 2 : 0;
            if (maskView != 0) {
              const maskEvt = new AppEvent3(AppMessages3.E.B);
              maskEvt.U = TransformTool3.zoomToolId;
              maskEvt.data = { S: "mskView", n: 0 };
              this.dispatchEvent(maskEvt);
            }
          }
        }
      }
      if (!ctrlDown && !altDown && topDialog == null && reset.q(KeyboardState3.ESCAPE) && this.appSettings.YV == 2) {
        const fsEvt = new AppEvent3(AppMessages3.E.b);
        fsEvt.data = {
          S: AppMessages3.m.MH,
          n: 0,
          L_: document.fullscreenElement != null
        };
        this.dispatchEvent(fsEvt);
      }
      if (productVariant3 == 1 && ctrlDown && !isModalDialogOpen && KeyboardState3.matchesCode(reset.lastKeyDownCode, KeyboardState3.Z1)) {
        const clipPathEvt = new AppEvent3(AppMessages3.E.B);
        clipPathEvt.U = TransformTool3.layersPanelId;
        clipPathEvt.data = {
          S: Layer3.groupLayersAction,
          isClippingPathMask: true,
          qh: altDown
        };
        this.dispatchEvent(clipPathEvt);
      }
      const activeToolHandler = this.X.map[this.appSettings.activeToolCode].U;
      const lastDesc = findKeyDescriptorForCode(reset.lastKeyDownCode);
      const blockedByCtrl = ctrlDown && (activeToolHandler.handlesToolKey(KeyboardState3.CTRL, layerIndex) || topDialog != null && topDialog.interceptsDialogKey(KeyboardState3.CTRL, layerIndex));
      const blockedByKey = lastDesc != null && (activeToolHandler.handlesToolKey(lastDesc, layerIndex) || topDialog != null && topDialog.interceptsDialogKey(lastDesc, layerIndex));
      let handledByKeybinding = false;
      if (!blockedByCtrl && !blockedByKey) {
        const match = keybindingManager2.matchActionsForKeyEvent(reset.lastKeyDownCode, ctrlDown, altDown, shiftDown);
        if (match.exact.length > 0) {
          const toolActions = match.exact.filter((item) => item.category === "tools" && item.toolId != null);
          const nonToolActions = match.exact.filter((item) => !(item.category === "tools" && item.toolId != null));
          if (nonToolActions.length > 0) {
            for (let i = 0; i < nonToolActions.length; i++) {
              const actionDef = nonToolActions[i];
              if (isModalDialogOpen && !actionDef.allowInModalDialog) continue;
              if (reset.lastKeyDownRepeat && !actionDef.repeatable) {
                handledByKeybinding = true;
                break;
              }
              if (dispatchKeybindingAction(this, actionDef, layerIndex, reset)) {
                handledByKeybinding = true;
                break;
              }
            }
          } else if (toolActions.length > 0 && !isModalDialogOpen && !reset.lastKeyDownRepeat) {
            handledByKeybinding = dispatchMatchedToolActions(this, toolActions, false);
          }
        } else if (match.shiftCycleTools.length > 0 && !isModalDialogOpen && !reset.lastKeyDownRepeat) {
          handledByKeybinding = dispatchMatchedToolActions(this, match.shiftCycleTools, true);
        }
      }
      if (!handledByKeybinding && !ctrlDown && !altDown && !isModalDialogOpen && bits) {
        const digitIdx = reset.zw();
        if (digitIdx != -1 && this.isGlobalShortcutAvailable(KeyboardState3.DIGITS[digitIdx])) {
          const selectedIdx = layerIndex.selectedLayerIndices[0];
          const layerRecord = layerIndex.layers[selectedIdx];
          const nextOpacity = KeyboardState3.aia(Math.round(100 * layerRecord.layerOpacity / 255), digitIdx);
          const opacityEvt = new AppEvent3(AppMessages3.E.B);
          opacityEvt.U = TransformTool3.layersPanelId;
          opacityEvt.data = {
            S: Layer3.t_,
            nR: Math.round(255 * nextOpacity / 100)
          };
          this.dispatchEvent(opacityEvt);
        }
      }
    }
    if (topDialog != null && !keybindingManager2.isRecordingActive()) {
      if (reset.q(KeyboardState3.ESCAPE)) {
        topDialog.aqc();
      } else {
        topDialog.handleOverlayKeyInput(layerIndex, this, this.appSettings, reset);
      }
    }
    if (this.appSettings.activeToolCode == null) return;
    const activeToolInstance = this.getActiveToolInstance();
    if (topDialog == null || this.X.pn) activeToolInstance.updateToolInputState(layerIndex, this, this.appSettings, reset);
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

// src/app/native-automation-runtime.ts
import { encodeOptions as encodeOptions3, parseBuffer } from "./codecs.js";
import { GradientPresetCodec, SwatchPaletteCodec as SwatchPaletteCodec2, createCubeLut } from "./codecs.js";
import { psdCodec } from "./codecs.js";
import { xmpMetadataHelper } from "./codecs.js";
import { AppEvent as AppEvent4, AppMessages as AppMessages4 } from "./core.js";
import { FontManager as FontManager2 } from "./engine.js";
import { KeyboardState as KeyboardState4 } from "./core.js";
import { Rect as Rect2 } from "./core.js";
import { Matrix2D as Matrix2D2 } from "./core.js";
import { Point as Point2 } from "./core.js";
import {
  actionDescriptorFactory as actionDescriptorFactory4
} from "./engine.js";
import { adjustmentTypeDefinitions as adjustmentTypeDefinitions2 } from "./engine.js";
import { blendModeHelper as blendModeHelper2 } from "./engine.js";
import { brushPresetFactory as brushPresetFactory2 } from "./engine.js";
import { cssColorUtil } from "./engine.js";
import { filterGalleryKernels } from "./engine.js";
import { HistoryRecord } from "./engine.js";
import { imageWarp } from "./engine.js";
import { layerEffectProcessor as layerEffectProcessor2 } from "./engine.js";
import { layerStructureTypes } from "./engine.js";
import { morphologicalExpand } from "./engine.js";
import { Layer as Layer4, MaskChannel } from "./engine.js";
import { EditorDocument as EditorDocument3 } from "./engine.js";
import { pathRasterizer as pathRasterizer2 } from "./engine.js";
import { pixelCompositor } from "./engine.js";
import { imageScaleOps, toneCurveOps } from "./engine.js";
import { sourceData as sourceData2 } from "./engine.js";
import { TextLayout } from "./engine.js";
import { textLayoutEngine as textLayoutEngine2 } from "./engine.js";
import { toolIdentifiers as toolIdentifiers4 } from "./engine.js";
import { util as util2 } from "./engine.js";
import { vectorPathOps } from "./engine.js";
import { webglState as webglState3 } from "./engine.js";
import {
  adjustmentBuilder,
  adjustmentCatalog,
  effectCatalog,
  filterCatalog as filterCatalog2,
  processorConfig,
  regionProcessor
} from "./filters.js";
import { TransformTool as TransformTool4 } from "./tools.js";
import { exportFormatEncoder as exportFormatEncoder2, FileIoController as FileIoController2 } from "./ui.js";
var TRUSTED_AUTOMATION_OPT_IN_HOOK = "__osphotoAutomationOptIn";
var LOOPBACK_HOSTS = /* @__PURE__ */ new Set(["127.0.0.1", "localhost", "[::1]"]);
var ALLOWED_PROTOCOLS = /* @__PURE__ */ new Set(["http:", "https:"]);
var ADVISORY_EXACT_MESSAGES = /* @__PURE__ */ new Set([
  "For a better result, press the button again.",
  "Smart Object updated",
  "Metadata saved!",
  "stacking images",
  "Re-arranging artboards",
  "EXT_texture_norm16 missing, Disabling WebGL"
]);
var ADVISORY_PREFIXES = [
  "Will be applied to ",
  "Converting ",
  "Deleted ",
  "File scaled down ",
  "Re-arranging artboards",
  "stacking images"
];
var FAILURE_PATTERNS = [
  "No selection",
  "There is no selection",
  "Select an area",
  "Select a layer",
  "Select one object",
  "Select two or more",
  "More than one layer",
  "Selected area is empty",
  "Empty layer",
  "does not exist",
  "Cloud AI",
  "Unknown action",
  "too large radius",
  "Make a path first",
  "No paths selected",
  "Unlink masks",
  "Unsupported format",
  "Content-Aware Scale requires",
  "You can not transform",
  "Fonts not loaded",
  "No layer selected",
  "No layer is selected",
  "No similarity found",
  "is not editable",
  "must be rasterized",
  "Layer is empty"
];
function isAdvisoryMessage(msg) {
  const trimmed = msg.trim();
  if (ADVISORY_EXACT_MESSAGES.has(trimmed)) return true;
  if (trimmed.includes("➡")) return true;
  if (trimmed.endsWith(", Disabling WebGL")) return true;
  for (const prefix of ADVISORY_PREFIXES) {
    if (trimmed.startsWith(prefix)) return true;
  }
  return false;
}
function isKnownFailureMessage(msg) {
  for (const pattern of FAILURE_PATTERNS) {
    if (msg.includes(pattern)) return true;
  }
  return false;
}
function inferActionableHint(notice) {
  if (notice.kind === "rasterizeRefusal") {
    return "Target layer is not an editable raster layer — call doc.layers.rasterize(target) first.";
  }
  const msg = notice.message;
  if (msg.includes("Select an area to heal") || msg.includes("No selection") || msg.includes("no selection")) {
    return "Create a selection first via doc.selection.rect(...) / ellipse(...) / polygon(...) / magicWand(...).";
  }
  if (msg.includes("Cloud AI")) {
    return "Cloud AI features are disabled offline. Use local alternatives such as doc.selection.magicWand(), doc.selection.colorRange(), or doc.retouch.contentAwareFill().";
  }
  if (msg.includes("Unlink masks")) {
    return "Unlink the layer mask before transforming the Smart Object.";
  }
  if (msg.includes("Empty layer") || msg.includes("Layer is empty")) {
    return "Select or pass a non-empty target layer with pixel data.";
  }
  if (notice.kind === "confirm") {
    return 'Operation required confirmation and was denied in automation mode (pass onConfirm: "accept" if intentional).';
  }
  return void 0;
}
function throwEngineAlertMarker(payload) {
  throw new Error(`__OSPHOTO_ENGINE_ALERT__:${JSON.stringify(payload)}`);
}
var TRANSACTION_SENTINEL_OWNER = {
  getHistoryCost() {
    return 0;
  },
  applyHistoryUndo() {
  },
  applyHistoryRedo() {
  }
};
var TRANSACTION_COMPOSITE_OWNER = {
  getHistoryCost(rawData) {
    const data = rawData;
    if (!data || !Array.isArray(data.subRecords)) return 0;
    let total = 0;
    for (const rec of data.subRecords) {
      total += rec.calculateHistoryCost();
    }
    return total;
  },
  applyHistoryUndo(rawData, doc) {
    const data = rawData;
    if (!data || !Array.isArray(data.subRecords)) return;
    for (let i = data.subRecords.length - 1; i >= 0; i--) {
      const rec = data.subRecords[i];
      const owner = rec.__osphotoHistoryOwner_U_sae2;
      if (!owner || typeof owner.applyHistoryUndo !== "function") continue;
      const beforeIdx = doc.docHistoryIndex;
      const beforeLen = doc.history.length;
      owner.applyHistoryUndo(rec.data, doc);
      if (doc.docHistoryIndex !== beforeIdx || doc.history.length !== beforeLen) {
        throw new Error(
          `Transaction composite undo invariant violated by sub-record ${i} ("${String(rec.name)}")`
        );
      }
    }
  },
  applyHistoryRedo(rawData, doc) {
    const data = rawData;
    if (!data || !Array.isArray(data.subRecords)) return;
    for (let i = 0; i < data.subRecords.length; i++) {
      const rec = data.subRecords[i];
      const owner = rec.__osphotoHistoryOwner_U_sae2;
      if (!owner || typeof owner.applyHistoryRedo !== "function") continue;
      const beforeIdx = doc.docHistoryIndex;
      const beforeLen = doc.history.length;
      owner.applyHistoryRedo(rec.data, doc);
      if (doc.docHistoryIndex !== beforeIdx || doc.history.length !== beforeLen) {
        throw new Error(
          `Transaction composite redo invariant violated by sub-record ${i} ("${String(rec.name)}")`
        );
      }
    }
  }
};
function isTrustedLocalAutomationContext(win, nav) {
  if (!win || !nav) return false;
  if (win.top !== win.self) return false;
  if (nav.webdriver !== true) return false;
  const loc = win.location;
  if (!loc) return false;
  if (!ALLOWED_PROTOCOLS.has(loc.protocol)) return false;
  return LOOPBACK_HOSTS.has(loc.hostname);
}
function hasActiveFileIo(app) {
  const mgr = app.fileImportManager;
  if (!mgr) return false;
  if (mgr.isProcessingFileQueue || mgr.isReadingDroppedFile) return true;
  if (Array.isArray(mgr.pendingFileQueue) && mgr.pendingFileQueue.length > 0) return true;
  if (Array.isArray(mgr.pendingDropCallbacks) && mgr.pendingDropCallbacks.length > 0) return true;
  const readers = mgr.activeFileReadersById;
  if (readers && typeof readers === "object") {
    for (const key of Object.keys(readers)) {
      if (Number(readers[key]) > 0) return true;
    }
  }
  return false;
}
function hasPendingFonts(app) {
  const fontMgr = app.appSettings && app.appSettings.jC;
  return Boolean(
    fontMgr && typeof fontMgr.hasPendingFonts === "function" && fontMgr.hasPendingFonts() || TextLayout.IC === 1
  );
}
function toArrayBufferCopy(bytes) {
  if (bytes instanceof ArrayBuffer) {
    return bytes.slice(0);
  }
  const view = new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const copy = new Uint8Array(view.byteLength);
  copy.set(view);
  return copy.buffer;
}
function summarizeDocument(doc) {
  if (!doc) return null;
  const composite = doc.buffer;
  return {
    name: String(doc.name ?? ""),
    width: doc.docWidth,
    height: doc.docHeight,
    depth: doc.depth,
    layerCount: Array.isArray(doc.layers) ? doc.layers.length : 0,
    selectedLayerIndices: Array.isArray(doc.selectedLayerIndices) ? doc.selectedLayerIndices.slice(0) : [],
    historyIndex: doc.docHistoryIndex,
    historyLength: Array.isArray(doc.history) ? doc.history.length : 0,
    lastSavedHistoryIndex: doc.lastSavedHistoryIndex,
    dirty: doc.isDirty(),
    dirtyRenderBounds: doc.dirtyRenderBounds != null,
    compositeByteLength: composite ? composite.byteLength : 0
  };
}
function scheduleFrame(cb) {
  if (typeof requestAnimationFrame === "function") {
    requestAnimationFrame(() => cb());
  } else {
    queueMicrotask(cb);
  }
}
function createNativeAutomationRuntime(app) {
  const modules = Object.freeze({
    AppEvent: AppEvent4,
    AppMessages: AppMessages4,
    EditorDocument: EditorDocument3,
    KeyboardState: KeyboardState4,
    Layer: Layer4,
    MaskChannel,
    HistoryRecord,
    Rect: Rect2,
    Point: Point2,
    Matrix2D: Matrix2D2,
    TransformTool: TransformTool4,
    actionDescriptorFactory: actionDescriptorFactory4,
    adjustmentTypeDefinitions: adjustmentTypeDefinitions2,
    brushPresetFactory: brushPresetFactory2,
    toolIdentifiers: toolIdentifiers4,
    layerEffectProcessor: layerEffectProcessor2,
    layerStructureTypes,
    sourceData: sourceData2,
    util: util2,
    encodeOptions: encodeOptions3,
    parseBuffer,
    exportFormatEncoder: exportFormatEncoder2,
    FileIoController: FileIoController2,
    webglState: webglState3,
    pixelCompositor,
    imageScaleOps,
    imageWarp,
    filterCatalog: filterCatalog2,
    effectCatalog,
    processorConfig,
    regionProcessor,
    filterGalleryKernels,
    morphologicalExpand,
    adjustmentCatalog,
    adjustmentBuilder,
    cssColorUtil,
    TextLayout,
    textLayoutEngine: textLayoutEngine2,
    blendModeHelper: blendModeHelper2,
    toneCurveOps,
    xmpMetadataHelper,
    vectorPathOps,
    pathRasterizer: pathRasterizer2,
    FontManager: FontManager2,
    SwatchPaletteCodec: SwatchPaletteCodec2,
    GradientPresetCodec,
    createCubeLut,
    psdCodec
  });
  const activeTransactions = /* @__PURE__ */ new WeakMap();
  let nextTxSeq = 1;
  function isIdle() {
    return Boolean(app.oG) && !hasActiveFileIo(app) && !hasPendingFonts(app);
  }
  function getCompletionState(doc) {
    const activeDoc = doc !== void 0 ? doc : app.Kf() ?? null;
    const pendingFileIo = hasActiveFileIo(app);
    const pendingFonts = hasPendingFonts(app);
    const ready = Boolean(app.oG);
    return {
      ready,
      idle: ready && !pendingFileIo && !pendingFonts,
      openDocumentCount: Array.isArray(app.K_) ? app.K_.length : 0,
      pendingFileIo,
      pendingFonts,
      doc: summarizeDocument(activeDoc)
    };
  }
  function flush(doc) {
    app.processOpenDocuments();
    const targetDoc = doc !== void 0 ? doc : app.Kf() ?? null;
    if (targetDoc) {
      if (targetDoc.layerTreeDirty) {
        targetDoc.rebuildAllLayerRenderNodes();
      }
      if (targetDoc.dirtyRenderBounds) {
        targetDoc.renderDirtyLayers();
      }
    }
    app.update(true);
    if (targetDoc) {
      targetDoc.getCompositeBuffer();
    }
    return getCompletionState(targetDoc);
  }
  function waitForIdle(options) {
    const timeoutMs = options?.timeoutMs ?? 15e3;
    const deadline = Date.now() + timeoutMs;
    return new Promise((resolve, reject) => {
      const check = () => {
        if (isIdle()) {
          resolve(getCompletionState());
          return;
        }
        if (Date.now() >= deadline) {
          const state = getCompletionState();
          reject(
            new Error(
              `Timed out after ${timeoutMs}ms waiting for OSPhoto idle state (ready=${state.ready}, pendingFileIo=${state.pendingFileIo}, pendingFonts=${state.pendingFonts})`
            )
          );
          return;
        }
        scheduleFrame(check);
      };
      check();
    });
  }
  async function waitForReady(options) {
    await waitForIdle(options);
    return flush();
  }
  function runWithAutomationCapture(fn, doc, options) {
    const onConfirm = options?.onConfirm ?? "deny";
    const allowAlerts = Boolean(options?.allowAlerts);
    const isMutating = options?.isMutating ?? true;
    const alerts = [];
    const warnings = [];
    const hasWindow = typeof window !== "undefined";
    const prevAlert = hasWindow ? window.alert : void 0;
    const prevConfirm = hasWindow ? window.confirm : void 0;
    const prevDispatchEvent = app.dispatchEvent;
    const prevBreakOnDeniedStop = Boolean(actionDescriptorFactory4.breakOnDeniedStopConfirm);
    actionDescriptorFactory4.breakOnDeniedStopConfirm = true;
    const historyIndexBefore = doc ? doc.docHistoryIndex : null;
    if (hasWindow) {
      window.alert = ((msg, durationMs) => {
        const text = String(msg ?? "");
        const notice = {
          kind: "alert",
          message: text,
          ...typeof durationMs === "number" ? { durationMs } : {}
        };
        alerts.push(notice);
        if (isAdvisoryMessage(text)) {
          warnings.push(text);
        }
      });
      window.confirm = ((msg) => {
        const text = String(msg ?? "");
        const accepted = onConfirm === "accept";
        alerts.push({
          kind: "confirm",
          message: text,
          confirmReturned: accepted
        });
        return accepted;
      });
    }
    app.dispatchEvent = function(event) {
      const evData = event?.data;
      if (doc && activeTransactions.has(doc) && evData && evData.S === "h_clear") {
        throw new Error("Clearing document history (h_clear) is not permitted inside an active doc.transaction()");
      }
      if (evData && evData.S === AppMessages4.m._a && evData.dm === "confirm") {
        const msg = String(evData.n ?? "Confirmation required");
        const isRasterize = typeof evData.dialogCallbackFn === "function" && evData.dialogCallbackFn.toString().includes("rasterizeLayer");
        if (isRasterize) {
          alerts.push({
            kind: "rasterizeRefusal",
            message: msg,
            confirmReturned: false
          });
          return;
        }
        const accepted = onConfirm === "accept";
        alerts.push({
          kind: "confirm",
          message: msg,
          confirmReturned: accepted
        });
        if (accepted && typeof evData.dialogCallbackFn === "function") {
          evData.dialogCallbackFn();
        }
        return;
      }
      prevDispatchEvent.call(this, event);
    };
    let value;
    try {
      value = fn();
    } finally {
      if (hasWindow) {
        if (prevAlert !== void 0) window.alert = prevAlert;
        if (prevConfirm !== void 0) window.confirm = prevConfirm;
      }
      app.dispatchEvent = prevDispatchEvent;
      actionDescriptorFactory4.breakOnDeniedStopConfirm = prevBreakOnDeniedStop;
    }
    const historyIndexAfter = doc ? doc.docHistoryIndex : null;
    const historyMoved = historyIndexBefore !== null && historyIndexAfter !== null && historyIndexAfter !== historyIndexBefore;
    if (!allowAlerts && alerts.length > 0) {
      for (const notice of alerts) {
        if (notice.kind === "rasterizeRefusal") {
          throwEngineAlertMarker({
            message: `OSPhoto refused operation: ${notice.message}`,
            engineMessage: notice.message,
            action: options?.actionLabel,
            hint: inferActionableHint(notice),
            mutationMayHaveOccurred: historyMoved,
            alerts
          });
        }
        if (notice.kind === "confirm" && notice.confirmReturned === false) {
          throwEngineAlertMarker({
            message: `OSPhoto confirmation denied: ${notice.message}`,
            engineMessage: notice.message,
            action: options?.actionLabel,
            hint: inferActionableHint(notice),
            mutationMayHaveOccurred: historyMoved,
            alerts
          });
        }
        if (notice.kind === "alert" && !isAdvisoryMessage(notice.message)) {
          const isFailure = isKnownFailureMessage(notice.message);
          if (isMutating && (!historyMoved || isFailure)) {
            throwEngineAlertMarker({
              message: `OSPhoto engine alert: ${notice.message}`,
              engineMessage: notice.message,
              action: options?.actionLabel,
              hint: inferActionableHint(notice) ?? `Engine refused operation (${notice.message})`,
              mutationMayHaveOccurred: historyMoved,
              alerts
            });
          } else {
            warnings.push(notice.message);
          }
        }
      }
    }
    return {
      value,
      historyIndexBefore,
      historyIndexAfter,
      alerts,
      warnings
    };
  }
  function dispatchAndFlush(event, doc, options) {
    const targetDoc = doc !== void 0 ? doc : app.Kf() ?? null;
    const captured = runWithAutomationCapture(
      () => {
        app.dispatchEvent(event);
        return flush(targetDoc);
      },
      targetDoc,
      options
    );
    const receipt = {
      historyIndexBefore: captured.historyIndexBefore,
      historyIndexAfter: captured.value.doc ? captured.value.doc.historyIndex : captured.historyIndexAfter,
      completion: captured.value
    };
    if (captured.alerts.length > 0) receipt.alerts = captured.alerts;
    if (captured.warnings.length > 0) receipt.warnings = captured.warnings;
    return receipt;
  }
  function dispatchActionDescriptor(step, doc, options) {
    const targetDoc = doc !== void 0 ? doc : app.Kf() ?? null;
    if (!targetDoc) {
      throw new Error(`Cannot dispatch action "${step.v3}": no active document`);
    }
    const idx = Array.isArray(app.K_) ? app.K_.indexOf(targetDoc) : -1;
    if (idx !== -1 && app.Kf() !== targetDoc) {
      app.documentTabsPanel.selectActivePanelTab(idx);
    }
    const ev = new AppEvent4(AppMessages4.E.FB, true);
    ev.data = {
      v3: step.v3,
      Kg: step.Kg ?? null
    };
    return dispatchAndFlush(ev, targetDoc, {
      ...options,
      actionLabel: options?.actionLabel ?? step.v3
    });
  }
  function resolveLayerTarget(doc, target) {
    if (target == null) {
      const active = doc.selectedLayerIndices[0] ?? -1;
      if (active >= 0 && active < doc.layers.length) return active;
      throw new Error(
        `__OSPHOTO_LAYER_NOT_FOUND__:${JSON.stringify({
          target: null,
          documentName: doc.name,
          availableLayers: doc.layers.map((l) => l.getName())
        })}`
      );
    }
    if (typeof target === "number") {
      if (Number.isInteger(target) && target >= 0 && target < doc.layers.length) {
        return target;
      }
      throw new Error(
        `__OSPHOTO_LAYER_NOT_FOUND__:${JSON.stringify({
          target,
          documentName: doc.name,
          availableLayers: doc.layers.map((l) => l.getName())
        })}`
      );
    }
    if (typeof target === "object" && "id" in target) {
      const id = target.id;
      if (typeof id !== "number" || !Number.isInteger(id) || id <= 0) {
        throw new Error(
          `__OSPHOTO_LAYER_NOT_FOUND__:${JSON.stringify({
            target,
            documentName: doc.name,
            availableLayers: doc.layers.map((l) => l.getName())
          })}`
        );
      }
      const matches = [];
      for (let i = 0; i < doc.layers.length; i++) {
        const layer = doc.layers[i];
        if (layer.layerExtraData?.lsct === layerStructureTypes.NZ) continue;
        if (layer.layerExtraData?.lyid === id) {
          matches.push(i);
        }
      }
      if (matches.length === 1) return matches[0];
      if (matches.length > 1) {
        throw new Error(
          `__OSPHOTO_AMBIGUOUS_LAYER_ID__:${JSON.stringify({
            id,
            indices: matches,
            documentName: doc.name
          })}`
        );
      }
      throw new Error(
        `__OSPHOTO_LAYER_NOT_FOUND__:${JSON.stringify({
          target,
          documentName: doc.name,
          availableLayers: doc.layers.map((l) => l.getName())
        })}`
      );
    }
    const nameStr = String(target);
    const found = doc.layers.findIndex((l) => l.getName() === nameStr);
    if (found >= 0) return found;
    throw new Error(
      `__OSPHOTO_LAYER_NOT_FOUND__:${JSON.stringify({
        target,
        documentName: doc.name,
        availableLayers: doc.layers.map((l) => l.getName())
      })}`
    );
  }
  function hasActiveTransaction(doc) {
    return activeTransactions.has(doc);
  }
  function beginTransaction(doc, name) {
    if (activeTransactions.has(doc)) {
      throw new Error(`Document "${doc.name}" already has an active transaction`);
    }
    const tokenId = `tx-${nextTxSeq++}`;
    const sentinel = new HistoryRecord(
      `__osphoto_tx_sentinel__:${name}`,
      TRANSACTION_SENTINEL_OWNER,
      true
    );
    const prevSuppressCompaction = Boolean(doc.suppressHistoryCompaction);
    const prevDocHistoryIndex = doc.docHistoryIndex;
    const prevLastSavedHistoryIndex = doc.lastSavedHistoryIndex;
    const prevRedoTail = prevDocHistoryIndex >= -1 && prevDocHistoryIndex + 1 < doc.history.length ? doc.history.slice(prevDocHistoryIndex + 1) : [];
    doc.suppressHistoryCompaction = true;
    doc.pushHistory(sentinel);
    activeTransactions.set(doc, {
      tokenId,
      name,
      sentinel,
      prevSuppressCompaction,
      prevRedoTail,
      prevDocHistoryIndex,
      prevLastSavedHistoryIndex
    });
    return tokenId;
  }
  function commitTransaction(doc, tokenId) {
    const state = activeTransactions.get(doc);
    if (!state || state.tokenId !== tokenId) {
      throw new Error(`No matching active transaction (${tokenId}) on document "${doc.name}"`);
    }
    activeTransactions.delete(doc);
    doc.suppressHistoryCompaction = state.prevSuppressCompaction;
    const sentinelIdx = doc.history.indexOf(state.sentinel);
    if (sentinelIdx === -1) {
      throw new Error(
        `Transaction "${state.name}" sentinel was evicted or cleared before commit (mutationMayHaveOccurred=true)`
      );
    }
    const subRecords = doc.history.slice(sentinelIdx + 1, doc.docHistoryIndex + 1);
    if (subRecords.length === 0) {
      doc.history.splice(sentinelIdx, doc.history.length - sentinelIdx, ...state.prevRedoTail);
      doc.docHistoryIndex = state.prevDocHistoryIndex;
      doc.lastSavedHistoryIndex = state.prevLastSavedHistoryIndex;
      doc.panelsRefreshNeeded = true;
      return {
        name: state.name,
        subRecordCount: 0,
        completion: flush(doc)
      };
    }
    const composite = new HistoryRecord(state.name, TRANSACTION_COMPOSITE_OWNER, false);
    const compositeData = { subRecords };
    composite.data = compositeData;
    const replaceCount = doc.history.length - sentinelIdx;
    doc.history.splice(sentinelIdx, replaceCount, composite);
    doc.docHistoryIndex = sentinelIdx;
    if (doc.lastSavedHistoryIndex > sentinelIdx) {
      doc.lastSavedHistoryIndex = -1;
    }
    let nonExemptCount = 0;
    for (let i = doc.history.length - 1; i >= 0; i--) {
      if (doc.history[i].__osphotoHistoryCost_aq7_r22) continue;
      nonExemptCount++;
      if (nonExemptCount === 40) {
        doc.docHistoryIndex -= i;
        if (doc.lastSavedHistoryIndex >= 0) {
          doc.lastSavedHistoryIndex = doc.lastSavedHistoryIndex >= i ? doc.lastSavedHistoryIndex - i : -1;
        }
        doc.history = doc.history.slice(i);
        break;
      }
    }
    doc.panelsRefreshNeeded = true;
    return {
      name: state.name,
      subRecordCount: subRecords.length,
      completion: flush(doc)
    };
  }
  function rollbackTransaction(doc, tokenId) {
    const state = activeTransactions.get(doc);
    if (!state || state.tokenId !== tokenId) {
      throw new Error(`No matching active transaction (${tokenId}) on document "${doc.name}"`);
    }
    activeTransactions.delete(doc);
    doc.suppressHistoryCompaction = state.prevSuppressCompaction;
    const sentinelIdx = doc.history.indexOf(state.sentinel);
    if (sentinelIdx === -1) {
      throw new Error(
        `Transaction "${state.name}" rollback failed: sentinel was evicted or cleared (mutationMayHaveOccurred=true)`
      );
    }
    while (doc.docHistoryIndex > sentinelIdx) {
      const rec = doc.history[doc.docHistoryIndex];
      const owner = rec.__osphotoHistoryOwner_U_sae2;
      if (owner && typeof owner.applyHistoryUndo === "function") {
        const beforeIdx = doc.docHistoryIndex;
        const beforeLen = doc.history.length;
        owner.applyHistoryUndo(rec.data, doc);
        if (doc.docHistoryIndex !== beforeIdx || doc.history.length !== beforeLen) {
          throw new Error(
            `Transaction "${state.name}" rollback invariant violated by record "${String(rec.name)}"`
          );
        }
      }
      doc.docHistoryIndex--;
    }
    doc.history.splice(sentinelIdx, doc.history.length - sentinelIdx, ...state.prevRedoTail);
    doc.docHistoryIndex = state.prevDocHistoryIndex;
    doc.lastSavedHistoryIndex = state.prevLastSavedHistoryIndex;
    doc.layerTreeDirty = true;
    doc.panelsRefreshNeeded = true;
    return flush(doc);
  }
  async function openBuffer(bytes, name, options) {
    const arrayBuffer = toArrayBufferCopy(bytes);
    const prevCount = Array.isArray(app.K_) ? app.K_.length : 0;
    runWithAutomationCapture(
      () => {
        exportFormatEncoder2.decodeAndDispatchImportedFile(
          { name },
          arrayBuffer,
          app.fileImportManager
        );
      },
      null,
      { isMutating: false, allowAlerts: true, onConfirm: "deny", actionLabel: `openBuffer(${name})` }
    );
    await waitForIdle(options);
    const nextCount = Array.isArray(app.K_) ? app.K_.length : 0;
    const openedDoc = app.Kf();
    if (!openedDoc || nextCount <= prevCount) {
      throw new Error(`Failed to open document buffer "${name}" (openDocumentCount=${nextCount})`);
    }
    const completion = flush(openedDoc);
    return { doc: openedDoc, completion };
  }
  function closeDocument(doc) {
    const targetDoc = doc !== void 0 ? doc : app.Kf() ?? null;
    if (targetDoc && Array.isArray(app.K_) && app.K_.indexOf(targetDoc) !== -1) {
      const closeEv = new AppEvent4(AppMessages4.E.b, true);
      closeEv.data = {
        S: AppMessages4.m.d_,
        CQ: targetDoc
      };
      app.dispatchEvent(closeEv);
    }
    return flush(app.Kf() ?? null);
  }
  function exportBytes(format, options) {
    const targetDoc = options?.doc !== void 0 ? options.doc : app.Kf() ?? null;
    if (!targetDoc) {
      throw new Error(`Cannot export ${format}: no active document`);
    }
    const normalizedFormat = format.trim().toUpperCase();
    const targetWidth = options?.width ?? targetDoc.docWidth;
    const targetHeight = options?.height ?? targetDoc.docHeight;
    flush(targetDoc);
    const captured = runWithAutomationCapture(
      () => encodeOptions3.encodeDocumentToFormat(
        targetDoc,
        normalizedFormat,
        targetWidth,
        targetHeight,
        options?.formatOptions,
        app.appSettings
      ),
      targetDoc,
      { isMutating: false, allowAlerts: true, onConfirm: "deny", actionLabel: `export(${normalizedFormat})` }
    );
    const encoded = captured.value;
    if (!(encoded instanceof ArrayBuffer) || encoded.byteLength === 0) {
      throw new Error(`Encoder returned empty buffer for format ${normalizedFormat}`);
    }
    if (options?.markSaved) {
      targetDoc.markDocumentSaved(normalizedFormat === "PSD");
      app.update(true);
    }
    const outBytes = new Uint8Array(encoded);
    return {
      bytes: outBytes,
      byteLength: outBytes.byteLength,
      format: normalizedFormat,
      width: targetWidth,
      height: targetHeight,
      completion: getCompletionState(targetDoc)
    };
  }
  function runToolGesture(doc, req) {
    if (!doc) {
      throw new Error("runToolGesture requires an open EditorDocument");
    }
    if (!Array.isArray(req.points) || req.points.length === 0) {
      throw new Error("runToolGesture requires at least one document point");
    }
    for (let i = 0; i < req.points.length; i++) {
      const pt = req.points[i];
      if (!pt || !Number.isFinite(pt.x) || !Number.isFinite(pt.y)) {
        throw new Error(`runToolGesture point[${i}] must have finite x and y`);
      }
      if (pt.pressure !== void 0 && (!Number.isFinite(pt.pressure) || pt.pressure < 0 || pt.pressure > 1)) {
        throw new Error(`runToolGesture point[${i}].pressure must be in 0..1`);
      }
    }
    const dialogMgr = app.dialogWindowManager;
    if (dialogMgr && typeof dialogMgr.isModalDialog === "function" && dialogMgr.isModalDialog()) {
      throw new Error("Cannot run tool gesture while a modal dialog is open");
    }
    const toolEntry2 = app.X?.map?.[String(req.toolId)];
    const toolInst = toolEntry2?.U;
    if (!toolInst) {
      throw new Error(`Unknown OSPhoto toolId "${req.toolId}"`);
    }
    const tabIdx = Array.isArray(app.K_) ? app.K_.indexOf(doc) : -1;
    if (tabIdx !== -1 && app.Kf() !== doc) {
      app.documentTabsPanel.selectActivePanelTab(tabIdx);
    }
    const vp = doc.A;
    const prevZoom = vp.viewportZoomScale;
    const prevPanX = vp.e.x;
    const prevPanY = vp.e.y;
    const prevRot = vp.viewRotationRadians;
    const prevC7 = app.appSettings.c7;
    const prevToolId = app.appSettings.activeToolCode;
    vp.viewportZoomScale = 1;
    vp.e.setCoords(0, 0);
    vp.viewRotationRadians = 0;
    app.appSettings.c7 = 0;
    const switchTool = (targetToolId) => {
      if (String(app.appSettings.activeToolCode) === String(targetToolId)) return;
      const ev = new AppEvent4(AppMessages4.E.b, true);
      ev.data = { S: AppMessages4.m.hF, U: targetToolId };
      app.dispatchEvent(ev);
    };
    try {
      switchTool(req.toolId);
      const kb = new KeyboardState4();
      if (req.modifiers?.shift) kb.LL(KeyboardState4.SHIFT.Ll[0]);
      if (req.modifiers?.alt) kb.LL(KeyboardState4.ALT.Ll[0]);
      if (req.modifiers?.ctrl) kb.LL(KeyboardState4.CTRL.Ll[0]);
      const stepPx = req.stepPx !== void 0 && Number.isFinite(req.stepPx) && req.stepPx > 0 ? req.stepPx : 2;
      const samples = [];
      const first = req.points[0];
      samples.push({ x: first.x, y: first.y, pressure: first.pressure ?? 1 });
      for (let i = 1; i < req.points.length; i++) {
        const a = req.points[i - 1];
        const b = req.points[i];
        const pA = a.pressure ?? 1;
        const pB = b.pressure ?? 1;
        const dist = Math.hypot(b.x - a.x, b.y - a.y);
        const steps = Math.max(1, Math.ceil(dist / stepPx));
        for (let s = 1; s <= steps; s++) {
          const t = s / steps;
          samples.push({
            x: a.x + (b.x - a.x) * t,
            y: a.y + (b.y - a.y) * t,
            pressure: pA + (pB - pA) * t
          });
        }
      }
      const toPointer = (sample, down) => {
        const viewPt = vp.documentToViewportPoint(sample.x, sample.y);
        return {
          x: viewPt.x,
          y: viewPt.y,
          ZG: sample.pressure,
          n7: down,
          aKt: "mouse"
        };
      };
      const captured = runWithAutomationCapture(
        () => {
          const startFn = toolInst.beginToolGesture || toolInst.onGestureStart;
          const moveFn = toolInst.updateToolGesture || toolInst.onGestureMove;
          const endFn = toolInst.finishToolGesture || toolInst.onGestureEnd;
          const p0 = toPointer(samples[0], true);
          if (startFn) {
            startFn.call(toolInst, doc, app, app.appSettings, kb, p0);
          }
          for (let i = 1; i < samples.length; i++) {
            if (moveFn) {
              moveFn.call(toolInst, doc, app, app.appSettings, kb, toPointer(samples[i], true));
            }
          }
          const pLast = toPointer(samples[samples.length - 1], false);
          if (endFn) {
            endFn.call(toolInst, doc, app, app.appSettings, kb, pLast, false);
          }
        },
        doc,
        {
          isMutating: req.isMutating ?? true,
          allowAlerts: req.allowAlerts,
          onConfirm: req.onConfirm,
          actionLabel: req.actionLabel ?? `toolGesture(${req.toolId})`
        }
      );
      const completion = flush(doc);
      return {
        historyIndexBefore: captured.historyIndexBefore,
        historyIndexAfter: captured.historyIndexAfter,
        completion,
        ...captured.alerts.length > 0 ? { alerts: captured.alerts } : {},
        ...captured.warnings.length > 0 ? { warnings: captured.warnings } : {}
      };
    } finally {
      vp.viewportZoomScale = prevZoom;
      vp.e.setCoords(prevPanX, prevPanY);
      vp.viewRotationRadians = prevRot;
      app.appSettings.c7 = prevC7;
      doc.viewportRepaintNeeded = true;
      if (prevToolId !== void 0 && prevToolId !== null) {
        switchTool(String(prevToolId));
      }
    }
  }
  return Object.freeze({
    version: "stage14-v1",
    capabilities: Object.freeze(["native-runtime-v1", "cli-sdk-v1", "pillow-compat-v1", "tool-gesture-v1"]),
    app,
    modules,
    isIdle,
    getCompletionState,
    waitForIdle,
    waitForReady,
    flush,
    dispatchAndFlush,
    dispatchActionDescriptor,
    runToolGesture,
    runWithCapture: runWithAutomationCapture,
    resolveLayerTarget,
    beginTransaction,
    commitTransaction,
    rollbackTransaction,
    hasActiveTransaction,
    openBuffer,
    closeDocument,
    exportBytes
  });
}
function maybeAttachTrustedLocalAutomationRuntime(app, win, nav) {
  const targetWin = win ?? (typeof window !== "undefined" ? window : void 0);
  const targetNav = nav ?? (typeof navigator !== "undefined" ? navigator : void 0);
  if (!targetWin) return false;
  const desc = Object.getOwnPropertyDescriptor(targetWin, TRUSTED_AUTOMATION_OPT_IN_HOOK);
  if (!desc || typeof desc.value !== "function" || !desc.configurable) {
    return false;
  }
  const registrar = desc.value;
  delete targetWin.__osphotoAutomationOptIn;
  if (!isTrustedLocalAutomationContext(targetWin, targetNav)) {
    return false;
  }
  const runtime = createNativeAutomationRuntime(app);
  registrar(runtime);
  return true;
}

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
import "./ui.js";
var appController = bootApp();
maybeAttachTrustedLocalAutomationRuntime(appController);
export {
  AppController,
  ResizablePanel,
  TRUSTED_AUTOMATION_OPT_IN_HOOK,
  bootApp,
  contextValue,
  createNativeAutomationRuntime,
  dispatchKeybindingAction,
  dispatchMatchedToolActions,
  highlightValue,
  isTrustedLocalAutomationContext,
  maybeAttachTrustedLocalAutomationRuntime,
  onRangeAppend,
  pluginEntry,
  refreshKeybindingCatalogLabels,
  registerKeybindingCatalog,
  scrollbarPanel,
  toolContext,
  toolbarButton
};
