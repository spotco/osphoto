// src/app/boot-config.ts
var productVariant = typeof window !== "undefined" && window.location ? new URLSearchParams(window.location.search).get("mode") === "vector" ? 1 : 0 : 0;
var hasCompleteSettings = true;
var isQuickMaskAction = false;
if (typeof window !== "undefined") {
  let setItemValue;
  try {
    setItemValue = window.localStorage;
  } catch (localStorageAccessError) {
  }
  let storageValues = {};
  if (setItemValue) {
    const getItemValueValue = setItemValue.getItem("_osphoto");
    if (getItemValueValue) storageValues = JSON.parse(getItemValueValue);
    else {
      const storageKeys = "0_uid 0_provider 0_token 0_stateLocal capShown localFonts __glm dpiUnit swfPrms lpOpt".split(" ");
      for (let keyIndex = 0; keyIndex < storageKeys.length; keyIndex++) {
        const getItemValueValueValue = setItemValue.getItem(storageKeys[keyIndex]);
        if (getItemValueValueValue != null) storageValues[storageKeys[keyIndex]] = getItemValueValueValue;
      }
    }
  }
  window.appLocalStorage = {
    setItem: function(localState, alpha) {
      storageValues[localState] = alpha;
      if (setItemValue) setItemValue.setItem("_osphoto", JSON.stringify(storageValues));
    },
    getItem: function(storageKey) {
      return storageValues[storageKey];
    },
    removeItem: function(storageKey) {
      delete storageValues[storageKey];
      if (setItemValue) setItemValue.setItem("_osphoto", JSON.stringify(storageValues));
    }
  };
  if (productVariant == 0) {
    const setCapVisibility = function(shouldShowCap) {
      const capEl = typeof document !== "undefined" ? document.getElementById("cap") : null;
      if (capEl) capEl.setAttribute("style", shouldShowCap ? "" : "display:none;");
      window.appLocalStorage.setItem("capShown", "" + shouldShowCap);
    };
    window.showCap = function() {
      setCapVisibility(true);
    };
    window.hideCap = function() {
      setCapVisibility(false);
    };
    if (window.appLocalStorage.getItem("capShown") == "false" || window.self != window.top) {
    } else window.showCap();
  }
}
var localSettings = {
  storagePrefix: 0,
  loadLocalState: function() {
    const serializedState = window.appLocalStorage.getItem(localSettings.storagePrefix + "_stateLocal");
    if (serializedState == null) return null;
    try {
      return JSON.parse(serializedState);
    } catch (error) {
      return null;
    }
  },
  saveLocalState: function(stateSnapshot, onSaved) {
    window.appLocalStorage.setItem(localSettings.storagePrefix + "_stateLocal", JSON.stringify(stateSnapshot));
    if (typeof onSaved === "function") setTimeout(onSaved, 1);
  },
  resolveAppUrl: function(url) {
    return url;
  },
  resolveResourceUrl: function(url) {
    return url;
  }
};

// src/core/byte-buffer-writer.ts
var ByteBufferWriter = class {
  constructor() {
    this.size = 16;
    this.data = new Uint8Array(16);
  }
  ensureCapacity(startIndex, itemCount) {
    if (startIndex + itemCount <= this.size) return;
    const currentSize = this.size;
    while (startIndex + itemCount > this.size) this.size *= 2;
    const nextBuffer = new Uint8Array(this.size);
    for (let i = 0; i < currentSize; i++) nextBuffer[i] = this.data[i];
    this.data = nextBuffer;
  }
};

// src/core/app-events.ts
var AppEvent = class {
  constructor(frame, shouldBubble) {
    if (!shouldBubble) shouldBubble = false;
    this.J = frame;
    this.target = null;
    this.currentTarget = null;
    this.bubbles = shouldBubble;
    this.U = null;
    this.bypassModalLock = false;
  }
};
var AppMessages = {
  E: {
    B: "0",
    b: "1",
    FB: "1.5",
    i: "2",
    bG: "3",
    aEX: "4"
  },
  m: {
    He: "10",
    ag: "11",
    qQ: "12",
    g6: "13",
    xq: "14",
    aGj: "14.1",
    kf: "15",
    Ay: "16",
    oL: "17",
    Fq: "18",
    Y0: "19",
    avq: "19.5",
    eN: "20",
    aLE: "20.1",
    a5k: "20.5",
    azl: "20.6",
    ml: "21",
    X9: "22",
    H_: "23",
    Q3: "24",
    _a: "25",
    K9: "26",
    cY: "27",
    ZU: "28",
    axR: "28.5",
    aOG: "29",
    qD: "30",
    hF: "31",
    xd: "32",
    Yg: "33",
    U8: "34",
    Am: "35",
    a03: "35.5",
    d3: "37",
    aLF: "38",
    zs: "39",
    Yu: "40",
    Ju: "41.5",
    z7: "42",
    Rx: "43",
    acx: "43.5",
    d_: "44",
    aM$: "45",
    gb: "46",
    es: "47",
    yr: "48",
    NQ: "49",
    a7s: "50",
    MH: "51",
    om: "52",
    QL: "53",
    Cd: "54",
    wM: "55"
  }
};
var EventDispatcher = class {
  constructor() {
    this.eventListenersByType = {};
    this.listenerContextsByType = {};
  }
  hasEventListener(eventType) {
    const entry = this.eventListenersByType[eventType];
    if (entry == null) return false;
    return entry.length > 0;
  }
  addEventListener(eventType, listener) {
    this.bindEventListener(eventType, listener, null);
  }
  bindEventListener(eventType, listener, listenerContext) {
    if (this.eventListenersByType[eventType] == null) {
      this.eventListenersByType[eventType] = [];
      this.listenerContextsByType[eventType] = [];
    }
    this.eventListenersByType[eventType].push(listener);
    this.listenerContextsByType[eventType].push(listenerContext);
  }
  removeEventListener(eventType, listener) {
    const listeners = this.eventListenersByType[eventType];
    if (listeners == null) return;
    const listenerIndex = listeners.indexOf(listener);
    if (listenerIndex < 0) return;
    const listenerRecords = this.listenerContextsByType[eventType];
    listeners.splice(listenerIndex, 1);
    listenerRecords.splice(listenerIndex, 1);
  }
  dispatchEvent(event) {
    event.currentTarget = this;
    if (event.target == null) event.target = this;
    const entries = this.eventListenersByType[event.J];
    if (entries == null) return;
    const contextHandlers = this.listenerContextsByType[event.J];
    for (let i = 0; i < entries.length; i++) {
      if (contextHandlers[i] == null) entries[i](event);
      else entries[i].call(contextHandlers[i], event);
    }
  }
};

// src/core/panel-ids.ts
var PANEL_IDS = {
  Xj: "0",
  aqq: "1",
  bB: "2",
  a64: "3",
  aBI: "4",
  HH: "5",
  CSS: "6",
  jt: "7",
  agL: "8",
  a8h: "9",
  aEN: "10",
  a5R: "11",
  aJc: "12",
  jZ: "13",
  uI: "14",
  afj: "15",
  aJF: "16",
  lM: "17",
  aje: "18",
  ah3: "19",
  ah1: "20",
  DG: "21",
  a19: "22",
  anN: "23",
  ajb: "24",
  awC: "25",
  azr: "26",
  aen: "27",
  tG: "28",
  aO4: "29",
  xU: "40"
};

// src/core/runtime-bridges.ts
var BASE64_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function formatByteSize(byteCount) {
  const binaryStr = byteCount.toString(2);
  let bitIndex = 0;
  while (bitIndex + 10 < binaryStr.length) bitIndex += 10;
  let formatted = (byteCount / Math.pow(2, bitIndex)).toFixed(1);
  if (formatted.endsWith(".0")) formatted = formatted.slice(0, -2);
  const unit = "B KB MB GB TB PB".split(" ")[Math.floor(bitIndex / 10)];
  return formatted + " " + unit;
}
function bufferToBase64(sourceBuffer) {
  const byteArray = sourceBuffer instanceof Uint8Array ? sourceBuffer : ArrayBuffer.isView(sourceBuffer) ? new Uint8Array(sourceBuffer.buffer, sourceBuffer.byteOffset, sourceBuffer.byteLength) : new Uint8Array(sourceBuffer);
  const length = byteArray.length;
  const remainderBytes = length % 3;
  const fullTripletByteCount = length - remainderBytes;
  const chunks = [];
  for (let i = 0; i < fullTripletByteCount; i += 3) {
    const b0 = byteArray[i];
    const b1 = byteArray[i + 1];
    const b2 = byteArray[i + 2];
    chunks.push(
      BASE64_ALPHABET[b0 >> 2] + BASE64_ALPHABET[(b0 & 3) << 4 | b1 >> 4] + BASE64_ALPHABET[(b1 & 15) << 2 | b2 >> 6] + BASE64_ALPHABET[b2 & 63]
    );
  }
  if (remainderBytes === 1) {
    const b0 = byteArray[fullTripletByteCount];
    chunks.push(BASE64_ALPHABET[b0 >> 2] + BASE64_ALPHABET[(b0 & 3) << 4] + "==");
  } else if (remainderBytes === 2) {
    const b0 = byteArray[fullTripletByteCount];
    const b1 = byteArray[fullTripletByteCount + 1];
    chunks.push(
      BASE64_ALPHABET[b0 >> 2] + BASE64_ALPHABET[(b0 & 3) << 4 | b1 >> 4] + BASE64_ALPHABET[(b1 & 15) << 2] + "="
    );
  }
  return chunks.join("");
}
function buildGuidePointGroups(guideLists) {
  const guides = [];
  const selectionFlags = [];
  for (let axis = 0; axis < 2; axis++) {
    for (let i = 0; i < guideLists[axis].length; i++) {
      guides.push([axis, guideLists[axis][i]]);
      selectionFlags.push(-1);
    }
  }
  return [guides, selectionFlags];
}
function writeTransformMatrix(entries) {
  const transformMatrix = {
    t: "VlLs",
    v: []
  };
  for (let i = 0; i < entries.length; i++) {
    transformMatrix.v.push({ t: "doub", v: entries[i] });
  }
  return transformMatrix;
}
var downloadBufferBridge = () => {
};
function setDownloadBufferBridge(fn) {
  downloadBufferBridge = fn;
}
var loadRemoteFileBridge = () => void 0;
function setLoadRemoteFileBridge(fn) {
  loadRemoteFileBridge = fn;
}
var exportFormatLoadBridge = () => void 0;
function setExportFormatLoadBridge(fn) {
  exportFormatLoadBridge = fn;
}
var clipboardWriteBridge = () => void 0;
function setClipboardWriteBridge(fn) {
  clipboardWriteBridge = fn;
}
var toolRegistryBridge = {};
function registerToolRegistryBridge(registry) {
  Object.assign(toolRegistryBridge, registry);
}
var contextMenuCtorBridge = null;
function setContextMenuCtorBridge(ctor) {
  contextMenuCtorBridge = ctor;
}
var filterEditorPanelBridge = null;
function setFilterEditorPanelBridge(ctor) {
  filterEditorPanelBridge = ctor;
}

// src/core/point-vector.ts
var _Point = class _Point {
  constructor(xCoordinate, yCoordinate) {
    if (!xCoordinate) xCoordinate = 0;
    if (!yCoordinate) yCoordinate = 0;
    this.x = xCoordinate;
    this.y = yCoordinate;
  }
  add(otherPoint) {
    return new _Point(this.x + otherPoint.x, this.y + otherPoint.y);
  }
  Y() {
    return new _Point(this.x, this.y);
  }
  copyFrom(sourcePoint) {
    this.x = sourcePoint.x;
    this.y = sourcePoint.y;
  }
  equals(otherPoint) {
    return this.x == otherPoint.x && this.y == otherPoint.y;
  }
  normalize(targetLength) {
    const length = Math.sqrt(this.x * this.x + this.y * this.y);
    this.x *= targetLength / length;
    this.y *= targetLength / length;
  }
  offset(deltaX, deltaY) {
    this.x += deltaX;
    this.y += deltaY;
  }
  setCoords(xCoordinate, yCoordinate) {
    this.x = xCoordinate;
    this.y = yCoordinate;
  }
  subtractPoint(offsetPoint) {
    return new _Point(this.x - offsetPoint.x, this.y - offsetPoint.y);
  }
  static euclideanDistance(firstPoint, secondPoint) {
    return _Point.euclideanNorm(firstPoint.x - secondPoint.x, firstPoint.y - secondPoint.y);
  }
  static interpolatePoints(startPoint, endPoint, interpolationFactor) {
    return new _Point(
      startPoint.x + interpolationFactor * (endPoint.x - startPoint.x),
      startPoint.y + interpolationFactor * (endPoint.y - startPoint.y)
    );
  }
  static fromPolar(radius, angle) {
    return new _Point(radius * Math.cos(angle), radius * Math.sin(angle));
  }
  static euclideanNorm(deltaX, deltaY) {
    return Math.sqrt(deltaX * deltaX + deltaY * deltaY);
  }
};
_Point.ug = {
  create() {
    const float32Array = new Float32Array(4);
    return float32Array;
  },
  add(leftOperand, rightOperand, result) {
    result[0] = leftOperand[0] + rightOperand[0];
    result[1] = leftOperand[1] + rightOperand[1];
    result[2] = leftOperand[2] + rightOperand[2];
    result[3] = leftOperand[3] + rightOperand[3];
  },
  set(sourceComponents, destinationComponents) {
    destinationComponents[0] = sourceComponents[0];
    destinationComponents[1] = sourceComponents[1];
    destinationComponents[2] = sourceComponents[2];
    destinationComponents[3] = sourceComponents[3];
  }
};
_Point.Ct = {
  create(sourceMatrix) {
    const resultMatrix = new Float32Array(16);
    resultMatrix[0] = resultMatrix[5] = resultMatrix[10] = resultMatrix[15] = 1;
    if (sourceMatrix) _Point.Ct.set(sourceMatrix, resultMatrix);
    return resultMatrix;
  },
  set(sourceArray, targetArray) {
    targetArray[0] = sourceArray[0];
    targetArray[1] = sourceArray[1];
    targetArray[2] = sourceArray[2];
    targetArray[3] = sourceArray[3];
    targetArray[4] = sourceArray[4];
    targetArray[5] = sourceArray[5];
    targetArray[6] = sourceArray[6];
    targetArray[7] = sourceArray[7];
    targetArray[8] = sourceArray[8];
    targetArray[9] = sourceArray[9];
    targetArray[10] = sourceArray[10];
    targetArray[11] = sourceArray[11];
    targetArray[12] = sourceArray[12];
    targetArray[13] = sourceArray[13];
    targetArray[14] = sourceArray[14];
    targetArray[15] = sourceArray[15];
  },
  multiply(B, s, k) {
    const firstOutputFirstInputCoefficient = B[0];
    const secondOutputFirstInputCoefficient = B[1];
    const thirdOutputFirstInputCoefficient = B[2];
    const fourthOutputFirstInputCoefficient = B[3];
    const firstOutputSecondInputCoefficient = B[4];
    const secondOutputSecondInputCoefficient = B[5];
    const thirdOutputSecondInputCoefficient = B[6];
    const fourthOutputSecondInputCoefficient = B[7];
    const firstOutputThirdInputCoefficient = B[8];
    const secondOutputThirdInputCoefficient = B[9];
    const thirdOutputThirdInputCoefficient = B[10];
    const matrixCoefficient = B[11];
    const firstOutputFourthInputCoefficient = B[12];
    const secondOutputFourthInputCoefficient = B[13];
    const thirdOutputFourthInputCoefficient = B[14];
    const fourthOutputFourthInputCoefficient = B[15];
    let firstInputComponent = s[0];
    let secondInputComponent = s[1];
    let thirdInputComponent = s[2];
    let fourthInputComponent = s[3];
    k[0] = firstInputComponent * firstOutputFirstInputCoefficient + secondInputComponent * firstOutputSecondInputCoefficient + thirdInputComponent * firstOutputThirdInputCoefficient + fourthInputComponent * firstOutputFourthInputCoefficient;
    k[1] = firstInputComponent * secondOutputFirstInputCoefficient + secondInputComponent * secondOutputSecondInputCoefficient + thirdInputComponent * secondOutputThirdInputCoefficient + fourthInputComponent * secondOutputFourthInputCoefficient;
    k[2] = firstInputComponent * thirdOutputFirstInputCoefficient + secondInputComponent * thirdOutputSecondInputCoefficient + thirdInputComponent * thirdOutputThirdInputCoefficient + fourthInputComponent * thirdOutputFourthInputCoefficient;
    k[3] = firstInputComponent * fourthOutputFirstInputCoefficient + secondInputComponent * fourthOutputSecondInputCoefficient + thirdInputComponent * matrixCoefficient + fourthInputComponent * fourthOutputFourthInputCoefficient;
    firstInputComponent = s[4];
    secondInputComponent = s[5];
    thirdInputComponent = s[6];
    fourthInputComponent = s[7];
    k[4] = firstInputComponent * firstOutputFirstInputCoefficient + secondInputComponent * firstOutputSecondInputCoefficient + thirdInputComponent * firstOutputThirdInputCoefficient + fourthInputComponent * firstOutputFourthInputCoefficient;
    k[5] = firstInputComponent * secondOutputFirstInputCoefficient + secondInputComponent * secondOutputSecondInputCoefficient + thirdInputComponent * secondOutputThirdInputCoefficient + fourthInputComponent * secondOutputFourthInputCoefficient;
    k[6] = firstInputComponent * thirdOutputFirstInputCoefficient + secondInputComponent * thirdOutputSecondInputCoefficient + thirdInputComponent * thirdOutputThirdInputCoefficient + fourthInputComponent * thirdOutputFourthInputCoefficient;
    k[7] = firstInputComponent * fourthOutputFirstInputCoefficient + secondInputComponent * fourthOutputSecondInputCoefficient + thirdInputComponent * matrixCoefficient + fourthInputComponent * fourthOutputFourthInputCoefficient;
    firstInputComponent = s[8];
    secondInputComponent = s[9];
    thirdInputComponent = s[10];
    fourthInputComponent = s[11];
    k[8] = firstInputComponent * firstOutputFirstInputCoefficient + secondInputComponent * firstOutputSecondInputCoefficient + thirdInputComponent * firstOutputThirdInputCoefficient + fourthInputComponent * firstOutputFourthInputCoefficient;
    k[9] = firstInputComponent * secondOutputFirstInputCoefficient + secondInputComponent * secondOutputSecondInputCoefficient + thirdInputComponent * secondOutputThirdInputCoefficient + fourthInputComponent * secondOutputFourthInputCoefficient;
    k[10] = firstInputComponent * thirdOutputFirstInputCoefficient + secondInputComponent * thirdOutputSecondInputCoefficient + thirdInputComponent * thirdOutputThirdInputCoefficient + fourthInputComponent * thirdOutputFourthInputCoefficient;
    k[11] = firstInputComponent * fourthOutputFirstInputCoefficient + secondInputComponent * fourthOutputSecondInputCoefficient + thirdInputComponent * matrixCoefficient + fourthInputComponent * fourthOutputFourthInputCoefficient;
    firstInputComponent = s[12];
    secondInputComponent = s[13];
    thirdInputComponent = s[14];
    fourthInputComponent = s[15];
    k[12] = firstInputComponent * firstOutputFirstInputCoefficient + secondInputComponent * firstOutputSecondInputCoefficient + thirdInputComponent * firstOutputThirdInputCoefficient + fourthInputComponent * firstOutputFourthInputCoefficient;
    k[13] = firstInputComponent * secondOutputFirstInputCoefficient + secondInputComponent * secondOutputSecondInputCoefficient + thirdInputComponent * secondOutputThirdInputCoefficient + fourthInputComponent * secondOutputFourthInputCoefficient;
    k[14] = firstInputComponent * thirdOutputFirstInputCoefficient + secondInputComponent * thirdOutputSecondInputCoefficient + thirdInputComponent * thirdOutputThirdInputCoefficient + fourthInputComponent * thirdOutputFourthInputCoefficient;
    k[15] = firstInputComponent * fourthOutputFirstInputCoefficient + secondInputComponent * fourthOutputSecondInputCoefficient + thirdInputComponent * matrixCoefficient + fourthInputComponent * fourthOutputFourthInputCoefficient;
    return k;
  },
  inverse(B, s) {
    const firstRowFirstColumnEntry = B[0];
    const firstRowSecondColumnEntry = B[1];
    const firstRowThirdColumnEntry = B[2];
    const firstRowFourthColumnEntry = B[3];
    const secondRowFirstColumnEntry = B[4];
    const secondRowSecondColumnEntry = B[5];
    const secondRowThirdColumnEntry = B[6];
    const secondRowFourthColumnEntry = B[7];
    const thirdRowFirstColumnEntry = B[8];
    const thirdRowSecondColumnEntry = B[9];
    const thirdRowThirdColumnEntry = B[10];
    const thirdRowFourthColumnEntry = B[11];
    const fourthRowFirstColumnEntry = B[12];
    const fourthRowSecondColumnEntry = B[13];
    const fourthRowThirdColumnEntry = B[14];
    const fourthRowFourthColumnEntry = B[15];
    const firstTwoRowsFirstAndSecondColumnsMinor = firstRowFirstColumnEntry * secondRowSecondColumnEntry - firstRowSecondColumnEntry * secondRowFirstColumnEntry;
    const firstTwoRowsFirstAndThirdColumnsMinor = firstRowFirstColumnEntry * secondRowThirdColumnEntry - firstRowThirdColumnEntry * secondRowFirstColumnEntry;
    const firstTwoRowsOuterColumnsMinor = firstRowFirstColumnEntry * secondRowFourthColumnEntry - firstRowFourthColumnEntry * secondRowFirstColumnEntry;
    const firstTwoRowsSecondAndThirdColumnsMinor = firstRowSecondColumnEntry * secondRowThirdColumnEntry - firstRowThirdColumnEntry * secondRowSecondColumnEntry;
    const twoByTwoMinor = firstRowSecondColumnEntry * secondRowFourthColumnEntry - firstRowFourthColumnEntry * secondRowSecondColumnEntry;
    const firstTwoRowsThirdAndFourthColumnsMinor = firstRowThirdColumnEntry * secondRowFourthColumnEntry - firstRowFourthColumnEntry * secondRowThirdColumnEntry;
    const lastTwoRowsFirstAndSecondColumnsMinor = thirdRowFirstColumnEntry * fourthRowSecondColumnEntry - thirdRowSecondColumnEntry * fourthRowFirstColumnEntry;
    const lastTwoRowsFirstAndThirdColumnsMinor = thirdRowFirstColumnEntry * fourthRowThirdColumnEntry - thirdRowThirdColumnEntry * fourthRowFirstColumnEntry;
    const lastTwoRowsOuterColumnsMinor = thirdRowFirstColumnEntry * fourthRowFourthColumnEntry - thirdRowFourthColumnEntry * fourthRowFirstColumnEntry;
    const lastTwoRowsSecondAndThirdColumnsMinor = thirdRowSecondColumnEntry * fourthRowThirdColumnEntry - thirdRowThirdColumnEntry * fourthRowSecondColumnEntry;
    const lastTwoRowsSecondAndFourthColumnsMinor = thirdRowSecondColumnEntry * fourthRowFourthColumnEntry - thirdRowFourthColumnEntry * fourthRowSecondColumnEntry;
    const bottomRightMinor = thirdRowThirdColumnEntry * fourthRowFourthColumnEntry - thirdRowFourthColumnEntry * fourthRowThirdColumnEntry;
    let determinantReciprocal = firstTwoRowsFirstAndSecondColumnsMinor * bottomRightMinor - firstTwoRowsFirstAndThirdColumnsMinor * lastTwoRowsSecondAndFourthColumnsMinor + firstTwoRowsOuterColumnsMinor * lastTwoRowsSecondAndThirdColumnsMinor + firstTwoRowsSecondAndThirdColumnsMinor * lastTwoRowsOuterColumnsMinor - twoByTwoMinor * lastTwoRowsFirstAndThirdColumnsMinor + firstTwoRowsThirdAndFourthColumnsMinor * lastTwoRowsFirstAndSecondColumnsMinor;
    if (!determinantReciprocal) {
      return null;
    }
    determinantReciprocal = 1 / determinantReciprocal;
    s[0] = (secondRowSecondColumnEntry * bottomRightMinor - secondRowThirdColumnEntry * lastTwoRowsSecondAndFourthColumnsMinor + secondRowFourthColumnEntry * lastTwoRowsSecondAndThirdColumnsMinor) * determinantReciprocal;
    s[1] = (firstRowThirdColumnEntry * lastTwoRowsSecondAndFourthColumnsMinor - firstRowSecondColumnEntry * bottomRightMinor - firstRowFourthColumnEntry * lastTwoRowsSecondAndThirdColumnsMinor) * determinantReciprocal;
    s[2] = (fourthRowSecondColumnEntry * firstTwoRowsThirdAndFourthColumnsMinor - fourthRowThirdColumnEntry * twoByTwoMinor + fourthRowFourthColumnEntry * firstTwoRowsSecondAndThirdColumnsMinor) * determinantReciprocal;
    s[3] = (thirdRowThirdColumnEntry * twoByTwoMinor - thirdRowSecondColumnEntry * firstTwoRowsThirdAndFourthColumnsMinor - thirdRowFourthColumnEntry * firstTwoRowsSecondAndThirdColumnsMinor) * determinantReciprocal;
    s[4] = (secondRowThirdColumnEntry * lastTwoRowsOuterColumnsMinor - secondRowFirstColumnEntry * bottomRightMinor - secondRowFourthColumnEntry * lastTwoRowsFirstAndThirdColumnsMinor) * determinantReciprocal;
    s[5] = (firstRowFirstColumnEntry * bottomRightMinor - firstRowThirdColumnEntry * lastTwoRowsOuterColumnsMinor + firstRowFourthColumnEntry * lastTwoRowsFirstAndThirdColumnsMinor) * determinantReciprocal;
    s[6] = (fourthRowThirdColumnEntry * firstTwoRowsOuterColumnsMinor - fourthRowFirstColumnEntry * firstTwoRowsThirdAndFourthColumnsMinor - fourthRowFourthColumnEntry * firstTwoRowsFirstAndThirdColumnsMinor) * determinantReciprocal;
    s[7] = (thirdRowFirstColumnEntry * firstTwoRowsThirdAndFourthColumnsMinor - thirdRowThirdColumnEntry * firstTwoRowsOuterColumnsMinor + thirdRowFourthColumnEntry * firstTwoRowsFirstAndThirdColumnsMinor) * determinantReciprocal;
    s[8] = (secondRowFirstColumnEntry * lastTwoRowsSecondAndFourthColumnsMinor - secondRowSecondColumnEntry * lastTwoRowsOuterColumnsMinor + secondRowFourthColumnEntry * lastTwoRowsFirstAndSecondColumnsMinor) * determinantReciprocal;
    s[9] = (firstRowSecondColumnEntry * lastTwoRowsOuterColumnsMinor - firstRowFirstColumnEntry * lastTwoRowsSecondAndFourthColumnsMinor - firstRowFourthColumnEntry * lastTwoRowsFirstAndSecondColumnsMinor) * determinantReciprocal;
    s[10] = (fourthRowFirstColumnEntry * twoByTwoMinor - fourthRowSecondColumnEntry * firstTwoRowsOuterColumnsMinor + fourthRowFourthColumnEntry * firstTwoRowsFirstAndSecondColumnsMinor) * determinantReciprocal;
    s[11] = (thirdRowSecondColumnEntry * firstTwoRowsOuterColumnsMinor - thirdRowFirstColumnEntry * twoByTwoMinor - thirdRowFourthColumnEntry * firstTwoRowsFirstAndSecondColumnsMinor) * determinantReciprocal;
    s[12] = (secondRowSecondColumnEntry * lastTwoRowsFirstAndThirdColumnsMinor - secondRowFirstColumnEntry * lastTwoRowsSecondAndThirdColumnsMinor - secondRowThirdColumnEntry * lastTwoRowsFirstAndSecondColumnsMinor) * determinantReciprocal;
    s[13] = (firstRowFirstColumnEntry * lastTwoRowsSecondAndThirdColumnsMinor - firstRowSecondColumnEntry * lastTwoRowsFirstAndThirdColumnsMinor + firstRowThirdColumnEntry * lastTwoRowsFirstAndSecondColumnsMinor) * determinantReciprocal;
    s[14] = (fourthRowSecondColumnEntry * firstTwoRowsFirstAndThirdColumnsMinor - fourthRowFirstColumnEntry * firstTwoRowsSecondAndThirdColumnsMinor - fourthRowThirdColumnEntry * firstTwoRowsFirstAndSecondColumnsMinor) * determinantReciprocal;
    s[15] = (thirdRowFirstColumnEntry * firstTwoRowsSecondAndThirdColumnsMinor - thirdRowSecondColumnEntry * firstTwoRowsFirstAndThirdColumnsMinor + thirdRowThirdColumnEntry * firstTwoRowsFirstAndSecondColumnsMinor) * determinantReciprocal;
    return s;
  },
  transformVec2(transformMatrix, sourceVector, outputVector) {
    const firstComponent = sourceVector[0];
    const secondComponent = sourceVector[1];
    outputVector[0] = firstComponent * transformMatrix[0] + secondComponent * transformMatrix[4] + transformMatrix[12];
    outputVector[1] = firstComponent * transformMatrix[1] + secondComponent * transformMatrix[5] + transformMatrix[13];
  },
  transformVec4(matrix, xWeights, out) {
    const xScale = xWeights[0];
    const yScale = xWeights[1];
    const zScale = xWeights[2];
    const wScale = xWeights[3];
    out[0] = matrix[0] * xScale + matrix[4] * yScale + matrix[8] * zScale + matrix[12] * wScale;
    out[1] = matrix[1] * xScale + matrix[5] * yScale + matrix[9] * zScale + matrix[13] * wScale;
    out[2] = matrix[2] * xScale + matrix[6] * yScale + matrix[10] * zScale + matrix[14] * wScale;
    out[3] = matrix[3] * xScale + matrix[7] * yScale + matrix[11] * zScale + matrix[15] * wScale;
  }
};
var Point = _Point;

// src/core/layout-rect.ts
var _Rect = class _Rect {
  constructor(xCoordinate, yCoordinate, width, height) {
    if (!xCoordinate) xCoordinate = 0;
    if (!yCoordinate) yCoordinate = 0;
    if (!width) width = 0;
    if (!height) height = 0;
    this.x = xCoordinate;
    this.y = yCoordinate;
    this.width = width;
    this.height = height;
  }
  getArea() {
    return this.width * this.height;
  }
  clone() {
    return new _Rect(this.x, this.y, this.width, this.height);
  }
  contains(xCoordinate, yCoordinate) {
    return xCoordinate >= this.x && xCoordinate <= this.x + this.width && yCoordinate >= this.y && yCoordinate <= this.y + this.height;
  }
  containsPoint(point) {
    return this.contains(point.x, point.y);
  }
  containsRect(otherRect) {
    return this.x <= otherRect.x && this.y <= otherRect.y && otherRect.x + otherRect.width <= this.x + this.width && otherRect.y + otherRect.height <= this.y + this.height;
  }
  copyFrom(sourceRect) {
    this.x = sourceRect.x;
    this.y = sourceRect.y;
    this.width = sourceRect.width;
    this.height = sourceRect.height;
  }
  equals(otherRect) {
    return this.x == otherRect.x && this.y == otherRect.y && this.width == otherRect.width && this.height == otherRect.height;
  }
  inflate(deltaX, deltaY) {
    this.x -= deltaX;
    this.y -= deltaY;
    this.width += 2 * deltaX;
    this.height += 2 * deltaY;
  }
  inflateByPoint(point) {
    this.inflate(point.x, point.y);
  }
  intersectRect(otherRectangle) {
    const maxValue = Math.max(this.x, otherRectangle.x);
    const maxY = Math.max(this.y, otherRectangle.y);
    const minValue = Math.min(this.x + this.width, otherRectangle.x + otherRectangle.width);
    const minY = Math.min(this.y + this.height, otherRectangle.y + otherRectangle.height);
    if (minValue < maxValue || minY < maxY) return new _Rect();
    return new _Rect(maxValue, maxY, minValue - maxValue, minY - maxY);
  }
  intersectsRect(rect) {
    if (rect.y + rect.height < this.y || rect.x > this.x + this.width || rect.y > this.y + this.height || rect.x + rect.width < this.x) {
      return false;
    }
    return true;
  }
  isEmpty() {
    return this.width <= 0 || this.height <= 0;
  }
  offset(deltaX, deltaY) {
    this.x += deltaX;
    this.y += deltaY;
  }
  offsetByPoint(point) {
    this.offset(point.x, point.y);
  }
  resetToZero() {
    this.x = this.y = this.width = this.height = 0;
  }
  setCoords(x, y, width, height) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
  }
  unionWith(otherRect) {
    if (this.isEmpty()) return otherRect.clone();
    if (otherRect.isEmpty()) return this.clone();
    const combined = this.clone();
    combined.expandToIncludeRect(otherRect);
    return combined;
  }
  expandToIncludeRect(bounds) {
    if (bounds.isEmpty()) return;
    if (this.isEmpty()) {
      this.copyFrom(bounds);
      return;
    }
    this.extendToIncludePoint(bounds.x, bounds.y);
    this.extendToIncludePoint(bounds.x + bounds.width, bounds.y + bounds.height);
  }
  extendToIncludePoint(pointX, pointY) {
    const minX = Math.min(this.x, pointX);
    const minY = Math.min(this.y, pointY);
    this.width = Math.max(this.x + this.width, pointX) - minX;
    this.height = Math.max(this.y + this.height, pointY) - minY;
    this.x = minX;
    this.y = minY;
  }
  collapseToPoint(x, y) {
    this.x = x;
    this.y = y;
    this.width = this.height = 0;
  }
};
_Rect.Q7 = new Float32Array(2);
var Rect = _Rect;

// src/core/matrix-transform.ts
var Matrix2D = class _Matrix2D {
  constructor(scaleX, skewY, skewX, scaleY, translateX, translateY) {
    if (typeof scaleX === "undefined") {
      this._ = 1;
      this.c = 0;
      this.matrixSkewX = 0;
      this.matrixScaleY = 1;
      this.matrixTx = 0;
      this.matrixTy = 0;
      return;
    }
    this._ = scaleX;
    this.c = skewY ?? 0;
    this.matrixSkewX = skewX ?? 0;
    this.matrixScaleY = scaleY ?? 0;
    this.matrixTx = translateX ?? 0;
    this.matrixTy = translateY ?? 0;
  }
  getScaleFactor() {
    return Math.sqrt(Math.abs(this._ * this.matrixScaleY - this.c * this.matrixSkewX));
  }
  snapNearZeroComponents() {
    const normalizeNearZero = (magnitude) => Math.abs(magnitude) < 1e-9 ? 0 : magnitude;
    this._ = normalizeNearZero(this._);
    this.c = normalizeNearZero(this.c);
    this.matrixSkewX = normalizeNearZero(this.matrixSkewX);
    this.matrixScaleY = normalizeNearZero(this.matrixScaleY);
    this.matrixTx = normalizeNearZero(this.matrixTx);
    this.matrixTy = normalizeNearZero(this.matrixTy);
  }
  transformPoint(point) {
    return new Point(
      point.x * this._ + point.y * this.matrixSkewX + this.matrixTx,
      point.x * this.c + point.y * this.matrixScaleY + this.matrixTy
    );
  }
  translate(deltaX, deltaY) {
    this.matrixTx += deltaX;
    this.matrixTy += deltaY;
  }
  rotate(angleRadians) {
    const rotationMatrix = new _Matrix2D(
      Math.cos(angleRadians),
      -Math.sin(angleRadians),
      Math.sin(angleRadians),
      Math.cos(angleRadians),
      0,
      0
    );
    this.concat(rotationMatrix);
  }
  scale(scaleX, scaleY) {
    const scaleTransform = new _Matrix2D(scaleX, 0, 0, scaleY, 0, 0);
    this.concat(scaleTransform);
  }
  concat(other) {
    this.copyFrom(
      new _Matrix2D(
        this._ * other._ + this.c * other.matrixSkewX,
        this._ * other.c + this.c * other.matrixScaleY,
        this.matrixSkewX * other._ + this.matrixScaleY * other.matrixSkewX,
        this.matrixSkewX * other.c + this.matrixScaleY * other.matrixScaleY,
        this.matrixTx * other._ + this.matrixTy * other.matrixSkewX + other.matrixTx,
        this.matrixTx * other.c + this.matrixTy * other.matrixScaleY + other.matrixTy
      )
    );
  }
  invertTransformOrBuffer() {
    const determinant = this._ * this.matrixScaleY - this.c * this.matrixSkewX;
    this.copyFrom(
      new _Matrix2D(
        this.matrixScaleY / determinant,
        -this.c / determinant,
        -this.matrixSkewX / determinant,
        this._ / determinant,
        (this.matrixSkewX * this.matrixTy - this.matrixScaleY * this.matrixTx) / determinant,
        (this.c * this.matrixTx - this._ * this.matrixTy) / determinant
      )
    );
  }
  Y() {
    return new _Matrix2D(
      this._,
      this.c,
      this.matrixSkewX,
      this.matrixScaleY,
      this.matrixTx,
      this.matrixTy
    );
  }
  copyFrom(source) {
    this._ = source._;
    this.c = source.c;
    this.matrixSkewX = source.matrixSkewX;
    this.matrixScaleY = source.matrixScaleY;
    this.matrixTx = source.matrixTx;
    this.matrixTy = source.matrixTy;
  }
  static toArray(matrix) {
    return [
      matrix._,
      matrix.c,
      matrix.matrixSkewX,
      matrix.matrixScaleY,
      matrix.matrixTx,
      matrix.matrixTy
    ];
  }
  static fromArray(inputArray) {
    return new _Matrix2D(
      inputArray[0],
      inputArray[1],
      inputArray[2],
      inputArray[3],
      inputArray[4],
      inputArray[5]
    );
  }
};

// src/core/localization-table.ts
var localizationTable = {
  NO: 0,
  gO: {},
  getLanguageTableAtIndex(tableIndex) {
    const entries = LNG.tables;
    let entry = entries[tableIndex];
    if (entry == null) entry = entries[0];
    if (typeof entry == "string") {
      entry = entries[tableIndex] = localizationTable.Q2(entry);
    }
    return entry;
  },
  Q2(encodedTable) {
    const stack = [];
    let tokenStart = 0;
    let cursor = 0;
    let current = [];
    const totalLength = encodedTable.length;
    while (cursor != totalLength) {
      const ch = encodedTable[cursor];
      if (ch == "[") {
        stack.push(current);
        current = [];
        cursor = tokenStart = cursor + 1;
      } else if (ch == "]") {
        current.push(tokenStart == cursor ? null : encodedTable.substring(tokenStart, cursor));
        const completed = current;
        const parent = stack.pop();
        if (parent != null) {
          parent.push(completed);
          current = parent;
        }
        cursor = tokenStart = cursor + 1;
      } else if (ch == ";") {
        if (encodedTable[cursor - 1] != "]") {
          current.push(tokenStart == cursor ? null : encodedTable.substring(tokenStart, cursor));
        }
        cursor = tokenStart = cursor + 1;
      } else {
        cursor++;
      }
    }
    return current;
  },
  get(entries) {
    if (typeof entries == "string") return entries;
    const firstType = typeof entries[0];
    if (firstType == "number") {
      for (let count = 1; count < entries.length; count++) {
        if (typeof entries[count] != "number") {
          console.log(entries);
          throw "e";
        }
      }
      return localizationTable.lookupLocalizedText(entries) ?? "";
    }
    const tupleEntries = entries;
    let containerString = localizationTable.get(tupleEntries[0]);
    for (let count = 1; count < tupleEntries.length; count++) {
      const resolvedArg = localizationTable.get(tupleEntries[count]);
      const placeholderIndex = containerString.indexOf("VAR" + (count - 1));
      containerString = containerString.slice(0, placeholderIndex) + resolvedArg + containerString.slice(placeholderIndex + 4);
    }
    return containerString;
  },
  lookupLocalizedText(requestObject) {
    const serializedData = JSON.stringify(requestObject);
    if (localizationTable.gO[serializedData] != null) return localizationTable.gO[serializedData];
    const fallbackCandidate = localizationTable.getLanguageTableAtIndex(0);
    const primaryCandidate = localizationTable.getLanguageTableAtIndex(localizationTable.NO);
    let resolved = localizationTable.resolveLocalizedTextAtKeyPath(requestObject, primaryCandidate);
    if (resolved == null) {
      resolved = localizationTable.resolveLocalizedTextAtKeyPath(requestObject, fallbackCandidate);
    }
    return resolved;
  },
  resolveLocalizedTextAtKeyPath(items, entries) {
    let current = entries;
    for (let idx = 0; idx < items.length; idx++) {
      if (!Array.isArray(current)) return null;
      current = current[items[idx]];
      if (current == null) return null;
      if (typeof current == "string") break;
    }
    if (Array.isArray(current)) current = current[0];
    if (typeof current != "string") return null;
    return current.split("::")[0];
  },
  getNormalizedNavigatorLanguages() {
    const languages = Array.from(navigator.languages);
    for (let item = 0; item < languages.length; item++) {
      if (languages[item] == "zh-HK" || languages[item] == "zh-TW" || languages[item] == "zh-MO") {
        languages[item] = "zh-CHT";
      }
    }
    return languages;
  },
  getSortedLanguages() {
    const preferredLangs = localizationTable.getNormalizedNavigatorLanguages();
    const compareLanguages = (leftLang, rightLang) => {
      const leftCode = leftLang.code;
      const rightCode = rightLang.code;
      if (leftCode == "en") return -1;
      if (rightCode == "en") return 1;
      const leftPreferred = preferredLangs.indexOf(leftCode) != -1;
      const rightPreferred = preferredLangs.indexOf(rightCode) != -1;
      if (leftPreferred && rightPreferred) return leftCode > rightCode ? 1 : -1;
      if (leftPreferred) return -1;
      if (rightPreferred) return 1;
      return leftCode > rightCode ? 1 : -1;
    };
    const languageList = LNG.langs.slice(0);
    languageList.sort(compareLanguages);
    return languageList;
  },
  setLanguage(languageIndex, onLoaded) {
    localizationTable.NO = languageIndex;
    if (LNG.tables[languageIndex]) {
      onLoaded();
    } else {
      const request = new XMLHttpRequest();
      const langFile = languageIndex === 0 ? "en.js" : languageIndex + ".js";
      request.open("GET", "code/lang/" + langFile);
      request.onreadystatechange = function() {
        LNG.tables[languageIndex] = request.responseText;
        onLoaded();
      };
      request.send();
    }
  },
  loadLanguageTableByCode(languageCode, onLoaded) {
    let code = languageCode;
    for (let attempt = 0; attempt < 2; attempt++) {
      let foundLanguage = false;
      for (let item = 0; item < LNG.langs.length; item++) {
        if (LNG.langs[item].code == code) {
          localizationTable.setLanguage(item, onLoaded);
          foundLanguage = true;
        }
      }
      if (foundLanguage) break;
      code = code.split("-")[0];
    }
  },
  getCurrentLanguageCode() {
    return LNG.langs[localizationTable.NO].code;
  },
  afc(entries) {
    for (let idx = 0; idx < entries.length; idx += 2) {
      const value = entries[idx + 1];
      if (typeof value == "string" && value.indexOf(">") == -1) {
        localizationTable.gO[JSON.stringify(entries[idx])] = value;
      }
    }
  },
  findLanguageIndexByCode(languageCode) {
    let result = -1;
    const langs = LNG.langs;
    for (let idx = 0; idx < langs.length; idx++) {
      if (langs[idx].code == languageCode) result = idx;
    }
    return result;
  }
};

// src/core/key-code-helper.ts
var SPECIAL_KEY_CODES = {
  "+": "NumpadAdd",
  "-": "NumpadSubtract",
  ".": "Period",
  ";": "Semicolon"
};
var _KeyboardState = class _KeyboardState {
  static isMacPlatform() {
    return navigator.userAgent.toLowerCase().indexOf("mac") != -1;
  }
  constructor(enableKernel) {
    this.FA = {};
    this.afS = false;
    this.K6 = 0;
    this.lastKeyDownCode = "";
    this.lastKeyDownRepeat = false;
    this.cK();
    if (enableKernel != true) window.__kb = this;
  }
  cK() {
    const keyboard = navigator.keyboard;
    if (keyboard && window.top == window.self) {
      keyboard.getLayoutMap().then(function(layoutMap) {
        _KeyboardState.xJ = layoutMap;
      });
    }
  }
  ae3(capsLockState) {
    this.afS = capsLockState;
  }
  aHG() {
    return this.afS;
  }
  a9Q(eventModifiers) {
    const modifierPairs = [
      ["shiftKey", _KeyboardState.SHIFT],
      ["altKey", _KeyboardState.ALT],
      ["ctrlKey", _KeyboardState.CTRL]
    ];
    for (let pairIndex = 0; pairIndex < modifierPairs.length; pairIndex++) {
      const [modifierName, modifierConfig] = modifierPairs[pairIndex];
      const pressedFlag = eventModifiers[modifierName];
      const targetGroup = this.q(modifierConfig);
      if (!pressedFlag && targetGroup) {
        for (let index = 0; index < modifierConfig.Ll.length; index++) {
          this.RT(modifierConfig.Ll[index]);
        }
      }
    }
  }
  LL(keyCode, isRepeat = false) {
    this.lastKeyDownCode = keyCode;
    this.lastKeyDownRepeat = isRepeat;
    if (!this.FA[keyCode]) {
      this.FA[keyCode] = true;
      this.K6++;
    }
  }
  RT(keyCode) {
    if (this.FA[keyCode]) {
      delete this.FA[keyCode];
      this.K6--;
    }
    if (this.K6 <= 0 || _KeyboardState.matchesCode(keyCode, _KeyboardState.META)) this.reset();
  }
  q(descriptor) {
    for (let keyGroupIndex = 0; keyGroupIndex < descriptor.Ll.length; keyGroupIndex++) {
      if (this.FA[descriptor.Ll[keyGroupIndex]]) return true;
    }
    return false;
  }
  reset() {
    this.FA = {};
    this.K6 = 0;
    this.lastKeyDownCode = "";
    this.lastKeyDownRepeat = false;
  }
  e5(rotationRadians) {
    const movementMagnitude = this.q(_KeyboardState.SHIFT) ? 10 : 1;
    let horizontalDelta = 0;
    let verticalDelta = 0;
    if (this.q(_KeyboardState.ARROW_LEFT)) horizontalDelta = -movementMagnitude;
    else if (this.q(_KeyboardState.ARROW_RIGHT)) horizontalDelta = movementMagnitude;
    else if (this.q(_KeyboardState.ARROW_UP)) verticalDelta = -movementMagnitude;
    else if (this.q(_KeyboardState.ARROW_DOWN)) verticalDelta = movementMagnitude;
    let movementVector = new Point(horizontalDelta, verticalDelta);
    if (rotationRadians != null) {
      const rotationTransform = new Matrix2D();
      rotationTransform.rotate(rotationRadians);
      movementVector = rotationTransform.transformPoint(movementVector);
      if (Math.abs(movementVector.x) < Math.abs(movementVector.y)) movementVector.x = 0;
      else movementVector.y = 0;
      movementVector.x = Math.round(movementVector.x);
      movementVector.y = Math.round(movementVector.y);
    }
    return movementVector;
  }
  zw() {
    const digitKeys = _KeyboardState.DIGITS;
    for (let digitIndex = 0; digitIndex < 10; digitIndex++) {
      if (this.q(digitKeys[digitIndex])) return digitIndex;
    }
    return -1;
  }
  static matchesCode(keyCode, descriptor) {
    return descriptor.Ll.indexOf(keyCode) != -1;
  }
  static matchesEvent(event, descriptor) {
    return _KeyboardState.matchesCode(_KeyboardState.normalizeEventCode(event), descriptor);
  }
  static isEditableShortcutEvent(event) {
    const codeValue = event.code;
    if (codeValue == "") return false;
    const isKeyMatch = _KeyboardState.matchesCode;
    if (event.altKey && !event.shiftKey && !event.ctrlKey) {
      const excludedAltKeys = _KeyboardState.DIGITS.concat([
        _KeyboardState.$s,
        _KeyboardState.RK,
        _KeyboardState.$S,
        _KeyboardState.Xl
      ]);
      for (let idx = 0; idx < excludedAltKeys.length; idx++) {
        if (isKeyMatch(codeValue, excludedAltKeys[idx])) return false;
      }
    }
    if (codeValue == "KeyQ" && event.metaKey) return false;
    if (codeValue == "KeyH" && event.metaKey && event.altKey) return false;
    return _KeyboardState.aK1.indexOf(codeValue) == -1 || Boolean(event.shiftKey) && (codeValue == "F5" || codeValue == "F6");
  }
  static preventZoomKeydown(event) {
    if (event.ctrlKey && (_KeyboardState.matchesCode(event.code, _KeyboardState.$s) || _KeyboardState.matchesCode(event.code, _KeyboardState.RK))) {
      event.preventDefault();
    }
  }
  static preventZoomShortcuts(target) {
    target.addEventListener("keydown", _KeyboardState.preventZoomKeydown, false);
  }
  static formatShortcut(entries) {
    if (typeof entries == "string") return entries;
    const isMacPlatform = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
    if (entries == null) return "";
    const keyLabels = [];
    for (let keyIndex = 0; keyIndex < entries.length; keyIndex++) {
      const entry = entries[keyIndex];
      let keyLabel;
      if (typeof entry == "string") {
        keyLabel = entry;
      } else if (isMacPlatform && entry.ih) {
        keyLabel = entry.ih;
      } else {
        keyLabel = entry.VM ?? "";
      }
      keyLabels.push(keyLabel);
    }
    if (isMacPlatform || keyLabels.length == 1) return keyLabels.join(" ");
    const popValue = keyLabels.pop();
    return keyLabels.join("+") + " + " + popValue;
  }
  static normalizeEventCode(event) {
    if (_KeyboardState.xJ == null && window.__kb) window.__kb.cK();
    let keyCode = event.code;
    const keyMap = _KeyboardState.xJ;
    const mappedLayoutChar = keyMap ? keyMap.get(keyCode) : void 0;
    if (mappedLayoutChar) {
      const lowerChar = mappedLayoutChar.toLowerCase();
      const characterCode2 = lowerChar.charCodeAt(0);
      if (97 <= characterCode2 && characterCode2 <= 122) {
        keyCode = "Key" + lowerChar.toUpperCase();
      } else if (SPECIAL_KEY_CODES[lowerChar]) {
        keyCode = SPECIAL_KEY_CODES[lowerChar];
      }
      return keyCode;
    }
    const lowerKey = event.key.toLowerCase();
    const characterCode = lowerKey.charCodeAt(0);
    if (lowerKey.length == 1) {
      if (97 <= characterCode && characterCode <= 122) {
        keyCode = "Key" + lowerKey.toUpperCase();
      } else if (SPECIAL_KEY_CODES[lowerKey]) {
        keyCode = SPECIAL_KEY_CODES[lowerKey];
      }
    }
    if (lowerKey == "control" && keyCode != "") keyCode = "ControlLeft";
    return keyCode;
  }
  static aia(bias, digit) {
    let result = 0;
    let adjustedBias = bias;
    if (Date.now() - _KeyboardState.ab7 > 1e3) {
      result = digit == 0 ? 100 : digit * 10;
    } else {
      if (adjustedBias % 10 != 0) adjustedBias *= 10;
      result = (adjustedBias + digit) % 100;
    }
    _KeyboardState.ab7 = Date.now();
    return result;
  }
};
_KeyboardState.xJ = null;
_KeyboardState.ab7 = 0;
_KeyboardState.aK1 = "ZoomToggle BrightnessDown BrightnessUp AudioVolumeMute AudioVolumeDown AudioVolumeUp LaunchApplication1 F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 Enter Shift Escape KeyV".split(
  " "
);
_KeyboardState.NO_TOUCH = { nm: "No Touch", Ll: ["NoTouch"] };
_KeyboardState.ENTER = { VM: "Enter", Ll: ["Enter", "NumpadEnter"] };
_KeyboardState.NUMPAD_ENTER = { VM: "Enter", Ll: ["NumpadEnter"] };
_KeyboardState.SHIFT = { VM: "Shift", ih: "⇧", Ll: ["ShiftLeft", "ShiftRight"] };
_KeyboardState.META = { VM: "Meta", Ll: ["MetaLeft", "MetaRight", "OSLeft", "OSRight"] };
_KeyboardState.CTRL = {
  VM: "Ctrl",
  ih: "⌘",
  Ll: _KeyboardState.isMacPlatform() ? ["MetaLeft", "MetaRight", "OSLeft", "OSRight"] : ["ControlLeft", "ControlRight"]
};
_KeyboardState.ALT = { VM: "Alt", ih: "⌥", Ll: ["AltLeft", "AltRight"] };
_KeyboardState.CTRL_OR_ALT = {
  VM: "CtrlOrAlt",
  Ll: _KeyboardState.CTRL.Ll.concat(_KeyboardState.ALT.Ll)
};
_KeyboardState.ESCAPE = { VM: "Escape", Ll: ["Escape"] };
_KeyboardState.SPACE = { VM: "Space", Ll: ["Space"] };
_KeyboardState.TAB = { VM: "Tab", Ll: ["Tab"] };
_KeyboardState.HOME = { VM: "Home", Ll: ["Home"] };
_KeyboardState.END = { VM: "End", Ll: ["End"] };
_KeyboardState.ARROW_LEFT = { VM: "Left", Ll: ["ArrowLeft"] };
_KeyboardState.ARROW_UP = { VM: "Up", Ll: ["ArrowUp"] };
_KeyboardState.ARROW_RIGHT = { VM: "Right", Ll: ["ArrowRight"] };
_KeyboardState.ARROW_DOWN = { VM: "Down", Ll: ["ArrowDown"] };
_KeyboardState.$s = { VM: "+", Ll: ["NumpadAdd", "Equal"] };
_KeyboardState.RK = { VM: "-", Ll: ["NumpadSubtract", "Minus"] };
_KeyboardState.XB = { VM: ";", Ll: ["Semicolon"] };
_KeyboardState.aod = { VM: "Dead", Ll: ["Dead"] };
_KeyboardState.aCg = { VM: "=", Ll: ["Equal"] };
_KeyboardState.BACKSPACE = { VM: "Backspace", Ll: ["Backspace"] };
_KeyboardState.DELETE = { VM: "Delete", Ll: ["Delete"] };
_KeyboardState.ash = { VM: "Backslash", Ll: ["Backslash", "IntlBackslash"] };
_KeyboardState.abF = { VM: "Slash", Ll: ["NumpadDivide", "Slash"] };
_KeyboardState.aEQ = { VM: "Backquote", Ll: ["Backquote"] };
_KeyboardState.$S = { VM: "[", Ll: ["BracketLeft"] };
_KeyboardState.Xl = { VM: "]", Ll: ["BracketRight"] };
_KeyboardState.kT = { VM: ".", Ll: ["Period"] };
_KeyboardState.y1 = { VM: ",", Ll: ["Comma"] };
_KeyboardState.o$ = { VM: "'", Ll: ["Quote"] };
_KeyboardState.m = { VM: "A", Ll: ["KeyA"] };
_KeyboardState.Xr = { VM: "B", Ll: ["KeyB"] };
_KeyboardState.ia = { VM: "C", Ll: ["KeyC"] };
_KeyboardState.HN = { VM: "D", Ll: ["KeyD"] };
_KeyboardState.E = { VM: "E", Ll: ["KeyE"] };
_KeyboardState.dx = { VM: "F", Ll: ["KeyF"] };
_KeyboardState.ib = { VM: "G", Ll: ["KeyG"] };
_KeyboardState.Kb = { VM: "H", Ll: ["KeyH"] };
_KeyboardState.xs = { VM: "I", Ll: ["KeyI"] };
_KeyboardState.Rd = { VM: "J", Ll: ["KeyJ"] };
_KeyboardState.oT = { VM: "K", Ll: ["KeyK"] };
_KeyboardState.yn = { VM: "L", Ll: ["KeyL"] };
_KeyboardState.nV = { VM: "M", Ll: ["KeyM"] };
_KeyboardState._u = { VM: "N", Ll: ["KeyN"] };
_KeyboardState.Sz = { VM: "O", Ll: ["KeyO"] };
_KeyboardState.Jx = { VM: "P", Ll: ["KeyP"] };
_KeyboardState.qL = { VM: "Q", Ll: ["KeyQ"] };
_KeyboardState.J_ = { VM: "R", Ll: ["KeyR"] };
_KeyboardState.ub = { VM: "S", Ll: ["KeyS"] };
_KeyboardState.e1 = { VM: "T", Ll: ["KeyT"] };
_KeyboardState.U7 = { VM: "U", Ll: ["KeyU"] };
_KeyboardState.Qf = { VM: "V", Ll: ["KeyV"] };
_KeyboardState.a45 = { VM: "W", Ll: ["KeyW"] };
_KeyboardState.wH = { VM: "X", Ll: ["KeyX"] };
_KeyboardState.$b = { VM: "Y", Ll: ["KeyY"] };
_KeyboardState.zZ = { VM: "Z", Ll: ["KeyZ"] };
_KeyboardState.zz = { VM: "0", Ll: ["Numpad0", "Digit0"] };
_KeyboardState.cb = { VM: "1", Ll: ["Numpad1", "Digit1"] };
_KeyboardState.aoZ = { VM: "2", Ll: ["Numpad2", "Digit2"] };
_KeyboardState.ahk = { VM: "3", Ll: ["Numpad3", "Digit3"] };
_KeyboardState.ano = { VM: "4", Ll: ["Numpad4", "Digit4"] };
_KeyboardState.aOS = { VM: "5", Ll: ["Numpad5", "Digit5"] };
_KeyboardState.a75 = { VM: "6", Ll: ["Numpad6", "Digit6"] };
_KeyboardState.Z1 = { VM: "7", Ll: ["Numpad7", "Digit7"] };
_KeyboardState.arl = { VM: "8", Ll: ["Numpad8", "Digit8"] };
_KeyboardState.adY = { VM: "9", Ll: ["Numpad9", "Digit9"] };
_KeyboardState.DIGITS = [
  _KeyboardState.zz,
  _KeyboardState.cb,
  _KeyboardState.aoZ,
  _KeyboardState.ahk,
  _KeyboardState.ano,
  _KeyboardState.aOS,
  _KeyboardState.a75,
  _KeyboardState.Z1,
  _KeyboardState.arl,
  _KeyboardState.adY
];
_KeyboardState.a8E = { VM: "F1", Ll: ["F1"] };
_KeyboardState.a61 = { VM: "F2", Ll: ["F2"] };
_KeyboardState.aHC = { VM: "F3", Ll: ["F3"] };
_KeyboardState.a9p = { VM: "FF", Ll: ["F4"] };
_KeyboardState.a6X = { VM: "F5", Ll: ["F5"] };
_KeyboardState.ahL = { VM: "F6", Ll: ["F6"] };
_KeyboardState.aJZ = { VM: "F7", Ll: ["F7"] };
_KeyboardState.a5W = { VM: "F8", Ll: ["F8"] };
_KeyboardState.afQ = { VM: "F9", Ll: ["F9"] };
_KeyboardState.aiw = { VM: "F10", Ll: ["F10"] };
_KeyboardState.aL_ = { VM: "F11", Ll: ["F11"] };
_KeyboardState.ask = { VM: "F12", Ll: ["F12"] };
var KeyboardState = _KeyboardState;
if (KeyboardState.isMacPlatform()) {
  KeyboardState.aK1.push("ControlLeft", "ControlRight");
}

// src/core/tool-presets.ts
var TOOL_PRESETS_STORAGE_KEY = "_tool_presets_v1";
var TOOL_CLASS_LABELS = {
  paintbrushTool: "Brush",
  PbTl: "Brush",
  pencilTool: "Pencil",
  PcTl: "Pencil",
  eraserTool: "Eraser",
  typeCreateOrEditTool: "Type",
  typeVerticalCreateOrEditTool: "Vertical Type",
  cloneStampTool: "Clone Stamp",
  dodgeTool: "Dodge",
  burnInTool: "Burn",
  saturationTool: "Sponge",
  blurTool: "Blur",
  sharpenTool: "Sharpen",
  smudgeTool: "Smudge",
  gradientTool: "Gradient",
  bucketTool: "Paint Bucket"
};
var BLEND_MODE_LABELS = {
  Nrml: "Normal",
  normal: "Normal",
  Dslv: "Dissolve",
  dissolve: "Dissolve",
  Drkn: "Darken",
  darken: "Darken",
  Mltp: "Multiply",
  multiply: "Multiply",
  CBrn: "Color Burn",
  colorBurn: "Color Burn",
  linearBurn: "Linear Burn",
  darkerColor: "Darker Color",
  Lghn: "Lighten",
  lighten: "Lighten",
  Scrn: "Screen",
  screen: "Screen",
  CDdg: "Color Dodge",
  colorDodge: "Color Dodge",
  linearDodge: "Linear Dodge",
  lighterColor: "Lighter Color",
  Ovrl: "Overlay",
  overlay: "Overlay",
  SftL: "Soft Light",
  softLight: "Soft Light",
  HrdL: "Hard Light",
  hardLight: "Hard Light",
  vividLight: "Vivid Light",
  linearLight: "Linear Light",
  pinLight: "Pin Light",
  hardMix: "Hard Mix",
  Dfrn: "Difference",
  difference: "Difference",
  Xclu: "Exclusion",
  exclusion: "Exclusion",
  blendSubtraction: "Subtract",
  blendDivide: "Divide",
  H: "Hue",
  hue: "Hue",
  Strt: "Saturation",
  saturation: "Saturation",
  Clr: "Color",
  color: "Color",
  Lmns: "Luminosity",
  luminosity: "Luminosity"
};
var ALIGN_LABELS = {
  Left: "Left",
  Rght: "Right",
  Cntr: "Center"
};
var VALID_DESCRIPTOR_VALUE_TYPES = /* @__PURE__ */ new Set([
  "Objc",
  "VlLs",
  "obj ",
  "UntF",
  "doub",
  "bool",
  "long",
  "comp",
  "TEXT",
  "enum",
  "tdta",
  "ObAr",
  "Pth ",
  "Clss",
  "type",
  "rele",
  "prop",
  "Enmr",
  "name",
  "indx",
  "Idnt",
  "alis"
]);
function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function readDescriptorField(obj, key) {
  const field = obj[key];
  if (!isPlainObject(field)) return void 0;
  return field.v;
}
function readUnitNumber(obj, key) {
  const raw = readDescriptorField(obj, key);
  if (typeof raw === "number" && Number.isFinite(raw)) return raw;
  if (isPlainObject(raw) && typeof raw.val === "number" && Number.isFinite(raw.val)) {
    return raw.val;
  }
  return null;
}
function readBoolField(obj, key) {
  return readDescriptorField(obj, key) === true;
}
function formatRgbHex(r, g, b) {
  const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
  const hex = (n) => clamp(n).toString(16).padStart(2, "0");
  return "#" + hex(r) + hex(g) + hex(b);
}
function readColorHex(colorObj) {
  if (!isPlainObject(colorObj)) return null;
  const rd = readUnitNumber(colorObj, "Rd");
  const grn = readUnitNumber(colorObj, "Grn");
  const bl = readUnitNumber(colorObj, "Bl");
  if (rd != null && grn != null && bl != null) {
    return formatRgbHex(rd, grn, bl);
  }
  return null;
}
function formatNumber(n) {
  const rounded = Math.round(n * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}
function getToolClassDisplayName(classID) {
  return TOOL_CLASS_LABELS[classID] ?? classID;
}
function summarizeToolPreset(entry) {
  if (!Array.isArray(entry) || entry.length < 2 || !isPlainObject(entry[1])) {
    return "";
  }
  const desc = entry[1];
  const classID = typeof desc.classID === "string" ? desc.classID : "";
  const parts = [];
  if (classID) {
    parts.push(getToolClassDisplayName(classID));
  }
  const brsh = readDescriptorField(desc, "Brsh");
  if (isPlainObject(brsh)) {
    const diameter = readUnitNumber(brsh, "Dmtr");
    if (diameter != null) parts.push(`${formatNumber(diameter)}px`);
    const hardness = readUnitNumber(brsh, "Hrdn");
    if (hardness != null) parts.push(`Hard ${formatNumber(hardness)}%`);
    const roundness = readUnitNumber(brsh, "Rndn");
    if (roundness != null && Math.round(roundness) !== 100) {
      parts.push(`Round ${formatNumber(roundness)}%`);
    }
    const angle = readUnitNumber(brsh, "Angl");
    if (angle != null && Math.round(angle) !== 0) {
      parts.push(`${formatNumber(angle)}°`);
    }
    const md = readDescriptorField(desc, "Md");
    if (isPlainObject(md) && typeof md.BlnM === "string") {
      parts.push(BLEND_MODE_LABELS[md.BlnM] ?? md.BlnM);
    }
    const opacity = readUnitNumber(desc, "Opct");
    if (opacity != null) parts.push(`Opacity ${formatNumber(opacity)}%`);
    const flow = readUnitNumber(desc, "flow");
    if (flow != null) parts.push(`Flow ${formatNumber(flow)}%`);
    const dynamics = [];
    const szVr = readDescriptorField(desc, "szVr");
    if (readBoolField(desc, "useTipDynamics") && isPlainObject(szVr)) {
      const control = readUnitNumber(szVr, "bVTy");
      const jitter = readUnitNumber(szVr, "jitter");
      if (control === 2) dynamics.push("Pressure Size");
      else if (jitter != null && jitter > 0) dynamics.push(`Size Jitter ${formatNumber(jitter)}%`);
    }
    const opVr = readDescriptorField(desc, "opVr");
    if (readBoolField(desc, "usePaintDynamics") && isPlainObject(opVr)) {
      const control = readUnitNumber(opVr, "bVTy");
      if (control === 2) dynamics.push("Pressure Opacity");
    }
    if (readBoolField(desc, "useScatter")) {
      dynamics.push("Scatter");
    }
    if (readBoolField(desc, "useTexture")) {
      dynamics.push("Texture");
    }
    if (dynamics.length > 0) {
      parts.push(dynamics.join(" + "));
    }
    const fgHex = readColorHex(readDescriptorField(desc, "FrgC"));
    if (fgHex) parts.push(`Color ${fgHex}`);
    return parts.join(" · ");
  }
  const charOpts = readDescriptorField(desc, "textToolCharacterOptions");
  const txtS = isPlainObject(charOpts) ? readDescriptorField(charOpts, "TxtS") : void 0;
  if (isPlainObject(txtS)) {
    const fontName = readDescriptorField(txtS, "fontPostScriptName");
    if (typeof fontName === "string" && fontName.length > 0) {
      parts.push(fontName);
    }
    const size = readUnitNumber(txtS, "Sz");
    if (size != null) {
      parts.push(`${formatNumber(size)}pt`);
    }
    if (readBoolField(txtS, "syntheticBold")) parts.push("Bold");
    if (readBoolField(txtS, "syntheticItalic")) parts.push("Italic");
    const tracking = readUnitNumber(txtS, "Trck");
    if (tracking != null && tracking !== 0) {
      parts.push(`Track ${tracking > 0 ? "+" : ""}${formatNumber(tracking)}`);
    }
    const paraOpts = readDescriptorField(desc, "textToolParagraphOptions");
    const paraStyle = isPlainObject(paraOpts) ? readDescriptorField(paraOpts, "paragraphStyle") : void 0;
    if (isPlainObject(paraStyle)) {
      const algn = readDescriptorField(paraStyle, "Algn");
      if (isPlainObject(algn) && typeof algn.Alg === "string") {
        parts.push(ALIGN_LABELS[algn.Alg] ?? algn.Alg);
      }
    }
    const textColor = readColorHex(readDescriptorField(txtS, "Clr"));
    if (textColor) parts.push(`Color ${textColor}`);
    return parts.join(" · ");
  }
  return parts.join(" · ");
}
function formatToolPresetTooltip(entry) {
  if (!Array.isArray(entry) || entry.length < 2) return "";
  const rawName = typeof entry[0] === "string" ? entry[0].split("=").pop() ?? "" : "";
  const summary = summarizeToolPreset(entry);
  if (rawName && summary) return `${rawName}
${summary}`;
  return rawName || summary;
}
function validateDescriptorFieldValue(field, path, depth) {
  if (depth > 16) return `Descriptor nesting too deep at ${path}.`;
  if (!isPlainObject(field)) return `Field ${path} must be an object with { "t", "v" }.`;
  if (typeof field.t !== "string" || !VALID_DESCRIPTOR_VALUE_TYPES.has(field.t)) {
    return `Field ${path} has unsupported descriptor type "${String(field.t)}".`;
  }
  const t = field.t;
  const v = field.v;
  switch (t) {
    case "bool":
      if (typeof v !== "boolean") return `Field ${path} ("bool") must have a boolean "v".`;
      return null;
    case "long":
    case "doub":
    case "comp":
      if (typeof v !== "number" || !Number.isFinite(v)) {
        return `Field ${path} ("${t}") must have a finite numeric "v".`;
      }
      return null;
    case "TEXT":
      if (typeof v !== "string") return `Field ${path} ("TEXT") must have a string "v".`;
      return null;
    case "UntF":
      if (!isPlainObject(v) || typeof v.type !== "string" || v.type.length === 0 || typeof v.val !== "number" || !Number.isFinite(v.val)) {
        return `Field ${path} ("UntF") must have { "type": string, "val": number }.`;
      }
      return null;
    case "enum": {
      if (!isPlainObject(v)) return `Field ${path} ("enum") must have an object "v".`;
      const keys = Object.keys(v);
      if (keys.length !== 1 || typeof v[keys[0]] !== "string") {
        return `Field ${path} ("enum") must have exactly one string key/value pair.`;
      }
      return null;
    }
    case "Objc":
      return validateDescriptorObject(v, path, depth + 1);
    case "VlLs":
    case "obj ": {
      if (!Array.isArray(v)) return `Field ${path} ("${t}") must have an array "v".`;
      for (let i = 0; i < v.length; i++) {
        const err = validateDescriptorFieldValue(v[i], `${path}[${i}]`, depth + 1);
        if (err) return err;
      }
      return null;
    }
    default:
      if (v === void 0) return `Field ${path} ("${t}") is missing "v".`;
      return null;
  }
}
function validateDescriptorObject(value, path, depth) {
  if (depth > 16) return `Descriptor nesting too deep at ${path}.`;
  if (!isPlainObject(value)) return `${path} must be a JSON object.`;
  if (typeof value.classID !== "string" || value.classID.trim().length === 0) {
    return `${path} must include a non-empty string "classID".`;
  }
  for (const key of Object.keys(value)) {
    if (key === "classID" || key === "__name") continue;
    const err = validateDescriptorFieldValue(value[key], `${path}.${key}`, depth + 1);
    if (err) return err;
  }
  return null;
}
function validateToolPresetDescriptor(value) {
  const err = validateDescriptorObject(value, "descriptor", 0);
  if (err) return { ok: false, error: err };
  const cloned = JSON.parse(JSON.stringify(value));
  return { ok: true, descriptor: cloned };
}
function parseToolPresetDescriptorJson(rawJson) {
  let parsed;
  try {
    parsed = JSON.parse(rawJson);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return { ok: false, error: `Invalid JSON: ${message}` };
  }
  return validateToolPresetDescriptor(parsed);
}
function formatToolPresetDescriptorJson(descriptor) {
  return JSON.stringify(descriptor, null, 2);
}
function cloneDescriptorWithColorOption(descriptor, includeColor) {
  const cloned = JSON.parse(JSON.stringify(descriptor));
  if (!includeColor && "FrgC" in cloned) {
    delete cloned.FrgC;
  }
  return cloned;
}
function resolveStorage(explicit) {
  if (explicit !== void 0) return explicit;
  if (typeof window !== "undefined") {
    const winWithStorage = window;
    if (winWithStorage.appLocalStorage) return winWithStorage.appLocalStorage;
    try {
      if (window.localStorage) return window.localStorage;
    } catch {
      return null;
    }
  }
  return null;
}
function loadSavedToolPresets(storage) {
  const store = resolveStorage(storage);
  if (!store) return { hasSaved: false, presets: [] };
  let raw = null;
  try {
    raw = store.getItem(TOOL_PRESETS_STORAGE_KEY);
  } catch {
    return { hasSaved: false, presets: [] };
  }
  if (raw == null) return { hasSaved: false, presets: [] };
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { hasSaved: false, presets: [] };
  }
  if (!isPlainObject(parsed) || parsed.version !== 1 || !Array.isArray(parsed.presets)) {
    return { hasSaved: false, presets: [] };
  }
  const validated = [];
  for (const item of parsed.presets) {
    if (!Array.isArray(item) || item.length < 2 || typeof item[0] !== "string") continue;
    const check = validateToolPresetDescriptor(item[1]);
    if (check.ok) {
      validated.push([item[0], check.descriptor]);
    }
  }
  return { hasSaved: true, presets: validated };
}
function saveToolPresets(presets, storage) {
  const store = resolveStorage(storage);
  if (!store) return false;
  try {
    const payload = JSON.stringify({
      version: 1,
      presets
    });
    store.setItem(TOOL_PRESETS_STORAGE_KEY, payload);
    return true;
  } catch {
    return false;
  }
}
function clearSavedToolPresets(storage) {
  const store = resolveStorage(storage);
  if (!store) return false;
  try {
    store.removeItem(TOOL_PRESETS_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

// src/core/binary-reader.ts
var binaryReader = function binaryReader2() {
};
binaryReader.uint32ToFourCharString = function(inputBytes) {
  let aeoValue = "";
  for (let aeo = 3; aeo >= 0; aeo--) aeoValue += String.fromCharCode(inputBytes >> aeo * 8 & 255);
  return aeoValue;
};
binaryReader.fourCharacterCodeToInteger = function(entries) {
  let result = 0;
  for (let index = entries.length - 1; index >= 0; index--) result |= entries.charCodeAt(index) << (3 - index) * 8;
  return result;
};
binaryReader.indexOf = function(entries, blend, alpha, searchEndIndex) {
  if (alpha == null) alpha = 0;
  if (searchEndIndex == null) searchEndIndex = entries.length;
  searchEndIndex = Math.min(searchEndIndex, entries.length);
  for (let result = alpha; result < searchEndIndex; result++)
    if (entries[result] == blend) return result;
  return -1;
};
binaryReader.findByteSequence = function(alpha, entries, blend) {
  if (blend == null) blend = 0;
  const entryCount = entries.length;
  const searchLimit = alpha.length - entryCount;
  if (typeof entries == "string") {
    const push = [];
    for (var item = 0; item < entryCount; item++) push.push(entries.charCodeAt(item));
    entries = push;
  }
  if (entries.length > 0) {
    const record = entries[0];
    for (var item = blend; item < searchLimit; item++)
      if (alpha[item] == record) {
        let matchFound = true;
        for (let count = 1; count < entryCount; count++)
          if (entries[count] != alpha[item + count]) {
            matchFound = false;
            break;
          }
        if (matchFound) return item;
      }
  }
  return -1;
};
binaryReader.readEscapedUtf16BE = function(entries, cursor, alpha) {
  const push = [];
  let a0a = "";
  while (cursor < alpha) {
    const record = entries[cursor++];
    if (record == "\\".charCodeAt(0)) push.push(entries[cursor++]);
    else push.push(record);
  }
  for (let xPosition = 0; xPosition < push.length; xPosition += 2) a0a += String.fromCharCode(push[xPosition] << 8 | push[xPosition + 1]);
  return a0a;
};
binaryReader.writeEscapedUtf16BEBytes = function(entries, result, charCode) {
  const uint8ArrayBuffer = new Uint8Array(2);
  for (let item = 0; item < charCode.length; item++) {
    binaryReader.writeUint16BE(uint8ArrayBuffer, 0, charCode.charCodeAt(item));
    if (uint8ArrayBuffer[0] == ")".charCodeAt(0) || uint8ArrayBuffer[0] == "(".charCodeAt(0) || uint8ArrayBuffer[0] == "\\".charCodeAt(0)) {
      entries[result] = "\\".charCodeAt(0);
      result++;
    }
    entries[result] = uint8ArrayBuffer[0];
    result++;
    if (uint8ArrayBuffer[1] == ")".charCodeAt(0) || uint8ArrayBuffer[1] == "(".charCodeAt(0) || uint8ArrayBuffer[1] == "\\".charCodeAt(0)) {
      entries[result] = "\\".charCodeAt(0);
      result++;
    }
    entries[result] = uint8ArrayBuffer[1];
    result++;
  }
  return result;
};
binaryReader.writeEscapedUtf16BE = function(data, frameId, entries) {
  data.ensureCapacity(frameId, 4 * entries.length);
  return binaryReader.writeEscapedUtf16BEBytes(data.data, frameId, entries);
};
binaryReader.readUtf16LE = function(entries, byteOffset, alpha) {
  let result = "";
  for (let item = 0; item < alpha; item++) {
    const record = entries[byteOffset++] | entries[byteOffset++] << 8;
    result += String.fromCharCode(record);
  }
  return result;
};
binaryReader.readUtf16BeString = function(entries, byteOffset, alpha) {
  let result = "";
  for (let item = 0; item < alpha; item++) {
    const record = entries[byteOffset++] << 8 | entries[byteOffset++];
    result += String.fromCharCode(record);
  }
  return result;
};
binaryReader.writeUtf16LeStringBytes = function(outputBuffer, baseOffset, entries) {
  for (let item = 0; item < entries.length; item++) {
    const charCodeValue = entries.charCodeAt(item);
    binaryReader.writeUint16LittleEndian(outputBuffer, baseOffset + 2 * item, charCodeValue);
  }
};
binaryReader.writeUtf16BeBytes = function(outputBuffer, startOffset, entries) {
  for (let item = 0; item < entries.length; item++) {
    const charCodeValue = entries.charCodeAt(item);
    binaryReader.writeUint16BE(outputBuffer, startOffset + 2 * item, charCodeValue);
  }
};
binaryReader.writeUtf16BeToBuffer = function(data, threshold, entries) {
  data.ensureCapacity(threshold, 2 * entries.length);
  binaryReader.writeUtf16BeBytes(data.data, threshold, entries);
};
binaryReader.decodeUtf8CodePoints = function(entries, alpha, endIndex) {
  const codePoints = [];
  let bits = 0;
  let count = 0;
  endIndex += alpha;
  while (alpha < endIndex) {
    bits = entries[alpha++];
    if ((bits & 128) == 0) count = bits;
    else if ((bits & 224) == 192) {
      count = (bits & 31) << 6;
      bits = entries[alpha++];
      count |= bits & 63;
    } else if ((bits & 240) == 224) {
      count = (bits & 15) << 12;
      bits = entries[alpha++];
      count |= (bits & 63) << 6;
      bits = entries[alpha++];
      count |= bits & 63;
    } else if ((bits & 248) == 240) {
      count = (bits & 7) << 18;
      bits = entries[alpha++];
      count |= (bits & 63) << 12;
      bits = entries[alpha++];
      count |= (bits & 63) << 6;
      bits = entries[alpha++];
      count |= bits & 63;
    } else throw "e";
    codePoints.push(count);
  }
  return codePoints;
};
binaryReader.a7f = typeof window !== "undefined" && window.TextDecoder ? new window.TextDecoder("utf8") : null;
binaryReader.IK = function(entries, flag, bits) {
  if (flag == null) flag = 0;
  if (bits == null) bits = entries.length;
  if (binaryReader.a7f && flag == 0 && bits == entries.length) return binaryReader.a7f.decode(entries);
  const join = binaryReader.decodeUtf8CodePoints(entries, flag, bits);
  const joinLength = join.length;
  for (let item = 0; item < joinLength; item++) join[item] = String.fromCharCode(join[item]);
  return join.join("");
};
binaryReader.aGv = typeof window !== "undefined" && window.TextEncoder ? new window.TextEncoder() : null;
binaryReader.i1 = function(entries) {
  if (binaryReader.aGv) return binaryReader.aGv.encode(entries);
  const slice = new Uint8Array(entries.length * 4);
  const encodedLength = binaryReader.writeUtf8(entries, slice, 0);
  return slice.slice(0, encodedLength);
};
binaryReader.writeUtf8 = function(charCode, entries, outputOffset) {
  const sourceLength = charCode.length;
  let xPosition = 0;
  for (let item = 0; item < sourceLength; item++) {
    const charCodeValue = charCode.charCodeAt(item);
    if ((charCodeValue & 4294967295 - (1 << 7) + 1) == 0) {
      entries[outputOffset + xPosition] = charCodeValue;
      xPosition++;
    } else if ((charCodeValue & 4294967295 - (1 << 11) + 1) == 0) {
      entries[outputOffset + xPosition] = 192 | charCodeValue >> 6;
      entries[outputOffset + xPosition + 1] = 128 | charCodeValue >> 0 & 63;
      xPosition += 2;
    } else if ((charCodeValue & 4294967295 - (1 << 16) + 1) == 0) {
      entries[outputOffset + xPosition] = 224 | charCodeValue >> 12;
      entries[outputOffset + xPosition + 1] = 128 | charCodeValue >> 6 & 63;
      entries[outputOffset + xPosition + 2] = 128 | charCodeValue >> 0 & 63;
      xPosition += 3;
    } else if ((charCodeValue & 4294967295 - (1 << 21) + 1) == 0) {
      entries[outputOffset + xPosition] = 240 | charCodeValue >> 18;
      entries[outputOffset + xPosition + 1] = 128 | charCodeValue >> 12 & 63;
      entries[outputOffset + xPosition + 2] = 128 | charCodeValue >> 6 & 63;
      entries[outputOffset + xPosition + 3] = 128 | charCodeValue >> 0 & 63;
      xPosition += 4;
    } else throw "e";
  }
  return xPosition;
};
binaryReader.readUtf8StringRecord = function(buffer, offset) {
  const recordLength = binaryReader.readUnsignedInt32(buffer, offset);
  const payload = binaryReader.IK(buffer, offset + 4, recordLength - 1);
  return {
    curveOptBlendFactor: payload,
    PP: 4 + recordLength
  };
};
binaryReader.readLengthPrefixedUtf16LE = function(sourceArgument, offset) {
  const lookupResult = binaryReader.readUint32LittleEndian(sourceArgument, offset);
  const result = binaryReader.readUtf16LE(sourceArgument, offset + 4, lookupResult);
  return result;
};
binaryReader.readLengthPrefixedUtf16BeString = function(source, offset) {
  const length = binaryReader.readUnsignedInt32(source, offset);
  const result = binaryReader.readUtf16BeString(source, offset + 4, length);
  return result;
};
binaryReader.readUtf16BeStringTrimNull = function(buffer, offset) {
  const length = binaryReader.readUnsignedInt32(buffer, offset);
  const result = binaryReader.readUtf16BeString(buffer, offset + 4, length - 1);
  return result;
};
binaryReader.readLengthPrefixedUtf16LeStringTrimNull = function(source, startOffset) {
  const endPosition = binaryReader.readUint32LittleEndian(source, startOffset);
  const extractedSegment = binaryReader.readUtf16LE(source, startOffset + 4, endPosition - 1);
  return extractedSegment;
};
binaryReader.writeLengthPrefixedUtf16LeBytes = function(startOffset, offset, entries) {
  binaryReader.writeUint32LittleEndian(startOffset, offset, entries.length);
  offset += 4;
  binaryReader.writeUtf16LeStringBytes(startOffset, offset, entries);
};
binaryReader.writeLengthPrefixedUtf16BeBytes = function(sourceHandle, offset, entries) {
  binaryReader.writeUint32BE(sourceHandle, offset, entries.length);
  offset += 4;
  binaryReader.writeUtf16BeBytes(sourceHandle, offset, entries);
};
binaryReader.writeLengthPrefixedUtf16Be = function(data, frameOrValue, entries) {
  data.ensureCapacity(frameOrValue, 4 + 2 * entries.length);
  binaryReader.writeLengthPrefixedUtf16BeBytes(data.data, frameOrValue, entries);
};
binaryReader.writeLengthPrefixedUtf16LeToBuffer = function(data, selector, entries) {
  data.ensureCapacity(selector, 4 + 2 * entries.length);
  binaryReader.writeLengthPrefixedUtf16LeBytes(data.data, selector, entries);
};
binaryReader.readByteCharArray = function(entries, startIndex, alpha) {
  const push = [];
  for (let item = 0; item < alpha; item++) push.push(String.fromCharCode(entries[startIndex + item]));
  return push;
};
binaryReader.findAsciiSubstring = function(sourceText, patternText, patternLength) {
  const ignoredValue = false;
  const maxIndex = sourceText.length - patternLength.length;
  for (let startIndex = patternText; startIndex < maxIndex; startIndex++) {
    for (let patternOffset = 0; patternOffset < patternLength.length; patternOffset++) {
      if (sourceText[startIndex + patternOffset] != patternLength.charCodeAt(patternOffset)) break;
      if (patternOffset == patternLength.length - 1) return startIndex;
    }
  }
};
binaryReader.rs = function(sourceText, separator, alpha) {
  let split = binaryReader.readAsciiString(sourceText, separator, 4);
  if (alpha) split = split.split("").reverse().join("");
  return split;
};
binaryReader.readAsciiString = function(entries, startIndex, alpha) {
  let result = "";
  for (let item = 0; item < alpha; item++) result += String.fromCharCode(entries[startIndex + item]);
  return result;
};
binaryReader.writeAsciiString = function(entries, startIndex, charCode) {
  for (let item = 0; item < charCode.length; item++) entries[startIndex + item] = charCode.charCodeAt(item);
};
binaryReader.writeAsciiStringToBuffer = function(data, source, entries) {
  data.ensureCapacity(source, entries.length);
  binaryReader.writeAsciiString(data.data, source, entries);
};
binaryReader.formatBytesAsPaddedDecimals = function(sourceArrayChannel, startIndex, itemCountValue) {
  let formattedOutput = "";
  for (let offsetAmount = 0; offsetAmount < itemCountValue; offsetAmount++) {
    const element = sourceArrayChannel[startIndex + offsetAmount];
    if (element < 10) formattedOutput += "  ";
    else if (element < 100) formattedOutput += " ";
    formattedOutput += element + ", ";
  }
  return formattedOutput;
};
binaryReader.readUnsignedInt16 = function(entries, offset) {
  return entries[offset] << 8 | entries[offset + 1];
};
binaryReader.writeUint16BE = function(entries, offset, bits) {
  entries[offset] = bits >> 8 & 255;
  entries[offset + 1] = bits & 255;
};
binaryReader.writeUint16BEToWriter = function(data, vectorSource, secondaryOperand) {
  data.ensureCapacity(vectorSource, 4);
  binaryReader.writeUint16BE(data.data, vectorSource, secondaryOperand);
};
binaryReader.readFixed16x16 = function(buffer, offset) {
  const integerPart = binaryReader.readUnsignedInt16(buffer, offset);
  const bias = binaryReader.readUnsignedInt16(buffer, offset + 2);
  return integerPart + bias * (1 / 65536);
};
binaryReader.writeFixed16x16 = function(outputBuffer, byteOffset, yPosition) {
  const integerPosition = Math.floor(yPosition);
  const floorValue = Math.floor((yPosition - integerPosition) * 65536);
  binaryReader.writeUint16BE(outputBuffer, byteOffset, integerPosition);
  binaryReader.writeUint16BE(outputBuffer, byteOffset + 2, floorValue);
};
binaryReader.readUint16LE = function(entries, offsetIndex) {
  return entries[offsetIndex + 1] << 8 | entries[offsetIndex];
};
binaryReader.writeUint16LittleEndian = function(entries, offset, bits) {
  entries[offset + 1] = bits >> 8 & 255;
  entries[offset] = bits & 255;
};
binaryReader.writeUint16LeToWriter = function(data, firstArgument, thirdArgument) {
  data.ensureCapacity(firstArgument, 4);
  binaryReader.writeUint16LittleEndian(data.data, firstArgument, thirdArgument);
};
binaryReader.readInt16BE = function(entries, startIndex) {
  binaryReader.bR[0] = entries[startIndex + 1];
  binaryReader.bR[1] = entries[startIndex];
  return binaryReader.SP[0];
};
binaryReader.readInt16LE = function(entries, startIndex) {
  binaryReader.bR[0] = entries[startIndex];
  binaryReader.bR[1] = entries[startIndex + 1];
  return binaryReader.SP[0];
};
binaryReader.TC = binaryReader.writeUint16BE;
binaryReader.hU = binaryReader.writeUint16BEToWriter;
binaryReader.readBigEndianInteger = function(entries, startIndex) {
  binaryReader.Xd[0] = entries[startIndex + 3];
  binaryReader.Xd[1] = entries[startIndex + 2];
  binaryReader.Xd[2] = entries[startIndex + 1];
  binaryReader.Xd[3] = entries[startIndex];
  return binaryReader.rS[0];
};
binaryReader.writeInt32LE = function(entries, offset, alpha) {
  binaryReader.rS[0] = alpha;
  entries[offset + 3] = binaryReader.Xd[0];
  entries[offset + 2] = binaryReader.Xd[1];
  entries[offset + 1] = binaryReader.Xd[2];
  entries[offset + 0] = binaryReader.Xd[3];
};
binaryReader.writeInt32LEToWriter = function(data, offset, length) {
  data.ensureCapacity(offset, 4);
  binaryReader.writeInt32LE(data.data, offset, length);
};
binaryReader.copyFourByteSlice = function(entries, sourceIndex, items, destinationIndex) {
  items[destinationIndex + 0] = entries[sourceIndex + 0];
  items[destinationIndex + 1] = entries[sourceIndex + 1];
  items[destinationIndex + 2] = entries[sourceIndex + 2];
  items[destinationIndex + 3] = entries[sourceIndex + 3];
};
binaryReader.readUint32LittleEndian = function(firstArgument, secondArgument) {
  binaryReader.copyFourByteSlice(firstArgument, secondArgument, binaryReader.Xd, 0);
  return binaryReader.amq[0];
};
binaryReader.writeUint32LittleEndian = function(firstArgument, secondArgument, alpha) {
  binaryReader.amq[0] = alpha;
  binaryReader.copyFourByteSlice(binaryReader.Xd, 0, firstArgument, secondArgument);
};
binaryReader.writeUint32LEToBuffer = function(data, frameIndex, targetIndex) {
  data.ensureCapacity(frameIndex, 4);
  binaryReader.writeUint32LittleEndian(data.data, frameIndex, targetIndex);
};
binaryReader.readInt32LE = function(B, s) {
  binaryReader.copyFourByteSlice(B, s, binaryReader.Xd, 0);
  return binaryReader.rS[0];
};
binaryReader.writeInt32LittleEndian = function(B, s, firstIndexedEntry) {
  binaryReader.rS[0] = firstIndexedEntry;
  binaryReader.copyFourByteSlice(binaryReader.Xd, 0, B, s);
};
binaryReader.writeInt32LittleEndianToWriter = function(source, key, callback) {
  source.ensureCapacity(key, 4);
  binaryReader.writeInt32LittleEndian(source.data, key, callback);
};
binaryReader.readUnsignedInt32 = function(entries, byteOffset) {
  const packedInteger = entries[byteOffset] * (256 * 256 * 256) + (entries[byteOffset + 1] << 16 | entries[byteOffset + 2] << 8 | entries[byteOffset + 3]);
  return packedInteger;
};
binaryReader.writeUint32BE = function(entries, offset, alpha) {
  entries[offset] = alpha >> 24 & 255;
  entries[offset + 1] = alpha >> 16 & 255;
  entries[offset + 2] = alpha >> 8 & 255;
  entries[offset + 3] = alpha >> 0 & 255;
};
binaryReader.writeUint32BEToByteBuffer = function(data, propertyKey, propertyValue) {
  data.ensureCapacity(propertyKey, 4);
  binaryReader.writeUint32BE(data.data, propertyKey, propertyValue);
};
binaryReader.readBigEndianUint64 = function(buffer, offset) {
  return binaryReader.readUnsignedInt32(buffer, offset) << 32 | binaryReader.readUnsignedInt32(buffer, offset + 4);
};
binaryReader.writeUint64BE = function(target, offset, bits) {
  binaryReader.writeUint32BE(target, offset, bits >> 16 >> 16);
  binaryReader.writeUint32BE(target, offset + 4, bits & 4294967295);
};
binaryReader.writeUint64ToBuffer = function(data, propertyKey, propertyValue) {
  data.ensureCapacity(propertyKey, 8);
  binaryReader.writeUint64BE(data.data, propertyKey, propertyValue);
};
binaryReader.readUint64LittleEndian = function(buffer, offset) {
  return binaryReader.readUint32LittleEndian(buffer, offset + 4) | binaryReader.readUint32LittleEndian(buffer, offset) << 32;
};
binaryReader.readFloat64BE = function(entries, byteOffset) {
  const byteArray = new Uint8Array(8);
  for (let item = 0; item < 8; item++) byteArray[item] = entries[byteOffset + 7 - item];
  const arrayValue = new Float64Array(byteArray.buffer);
  return arrayValue[0];
};
binaryReader.readUint16LittleEndian = function(sourceBytes, sourceOffset) {
  const scratchBytes = binaryReader.aFf;
  scratchBytes[0] = sourceBytes[sourceOffset + 0];
  scratchBytes[1] = sourceBytes[sourceOffset + 1];
  scratchBytes[2] = sourceBytes[sourceOffset + 2];
  scratchBytes[3] = sourceBytes[sourceOffset + 3];
  scratchBytes[4] = sourceBytes[sourceOffset + 4];
  scratchBytes[5] = sourceBytes[sourceOffset + 5];
  scratchBytes[6] = sourceBytes[sourceOffset + 6];
  scratchBytes[7] = sourceBytes[sourceOffset + 7];
  return binaryReader.adw[0];
};
binaryReader.writeFloat64BEBytes = function(entries, offset, alpha) {
  const floatView = new Float64Array(1);
  floatView[0] = alpha;
  const bytes = new Uint8Array(floatView.buffer);
  for (var item = 0; item < 4; item++) {
    const record = bytes[item];
    bytes[item] = bytes[7 - item];
    bytes[7 - item] = record;
  }
  for (var item = 0; item < 8; item++) entries[offset + item] = bytes[item];
};
binaryReader.writeFloat64BE = function(data, sourceValue, targetIndex) {
  data.ensureCapacity(sourceValue, 8);
  binaryReader.writeFloat64BEBytes(data.data, sourceValue, targetIndex);
};
binaryReader.readFloat32BigEndian = function(entries, offset) {
  binaryReader.Xd[0] = entries[offset + 3];
  binaryReader.Xd[1] = entries[offset + 2];
  binaryReader.Xd[2] = entries[offset + 1];
  binaryReader.Xd[3] = entries[offset + 0];
  return binaryReader.t8[0];
};
binaryReader.readFloat32LE = function(entries, offset) {
  binaryReader.Xd[0] = entries[offset + 0];
  binaryReader.Xd[1] = entries[offset + 1];
  binaryReader.Xd[2] = entries[offset + 2];
  binaryReader.Xd[3] = entries[offset + 3];
  return binaryReader.t8[0];
};
binaryReader.writeFloat32BigEndian = function(entries, offset, alpha) {
  binaryReader.t8[0] = alpha;
  entries[offset + 0] = binaryReader.Xd[3];
  entries[offset + 1] = binaryReader.Xd[2];
  entries[offset + 2] = binaryReader.Xd[1];
  entries[offset + 3] = binaryReader.Xd[0];
};
binaryReader.writeFloat32BigEndianToWriter = function(container, source, transformer) {
  container.ensureCapacity(source, 4);
  binaryReader.writeFloat32BigEndian(container.data, source, transformer);
};
binaryReader.writeFloat32LittleEndian = function(entries, offset, alpha) {
  binaryReader.t8[0] = alpha;
  entries[offset + 0] = binaryReader.Xd[0];
  entries[offset + 1] = binaryReader.Xd[1];
  entries[offset + 2] = binaryReader.Xd[2];
  entries[offset + 3] = binaryReader.Xd[3];
};
binaryReader.writeFloat32LEToBuffer = function(dataContainer, source, callback) {
  dataContainer.ensureCapacity(source, 4);
  binaryReader.writeFloat32LittleEndian(dataContainer.data, source, callback);
};
binaryReader.readUnsignedFixed24 = function(firstHelperArgument, secondHelperArgument) {
  const rawInteger = binaryReader.readBigEndianInteger(firstHelperArgument, secondHelperArgument);
  const normalizedResult = rawInteger * (1 / (1 << 24));
  return normalizedResult;
};
binaryReader.readInt32LEAsFixed24 = function(firstArgument, secondArgument) {
  const scaledResult = binaryReader.readInt32LE(firstArgument, secondArgument);
  const normalizedResult = scaledResult * (1 / (1 << 24));
  return normalizedResult;
};
binaryReader.writeFixed24BE = function(sourceBuffer, sourceLength, randomValue) {
  const randomInteger = Math.floor(randomValue * (1 << 24));
  binaryReader.writeInt32LE(sourceBuffer, sourceLength, randomInteger);
};
binaryReader.writeFixed24ToBuffer = function(buffer, source, key) {
  buffer.ensureCapacity(source, 4);
  binaryReader.writeFixed24BE(buffer.data, source, key);
};
binaryReader.readPascalString = function(entries, entryIndex) {
  let oddLength = entries[entryIndex];
  const derivedValue = binaryReader.readAsciiString(entries, entryIndex + 1, oddLength);
  oddLength += 1 - oddLength % 2;
  return {
    textStyleFontName: derivedValue,
    length: oddLength + 1
  };
};
binaryReader.writePascalStringAt = function(entries, index, alpha) {
  let result = alpha.length;
  entries[index] = result;
  binaryReader.writeAsciiString(entries, index + 1, alpha);
  if (result % 2 == 0) {
    entries[index + 1 + result] = 0;
    ++result;
  }
  return result + 1;
};
binaryReader.writePascalStringToBuffer = function(data, frame, entries) {
  data.ensureCapacity(frame, entries.length + 2);
  return binaryReader.writePascalStringAt(data.data, frame, entries);
};
binaryReader.parseAffineMatrix = function(source, offset, alpha) {
  const blend = alpha ? binaryReader.readUint16LittleEndian : binaryReader.readFloat64BE;
  const result = new Matrix2D();
  result._ = blend(source, offset + 0 * 8);
  result.c = blend(source, offset + 1 * 8);
  result.matrixSkewX = blend(source, offset + 2 * 8);
  result.matrixScaleY = blend(source, offset + 3 * 8);
  result.matrixTx = blend(source, offset + 4 * 8);
  result.matrixTy = blend(source, offset + 5 * 8);
  return result;
};
binaryReader.writeAffineTransformValuesToBuffer = function(outputBuffer, baseOffset, alpha) {
  binaryReader.writeFloat64BEBytes(outputBuffer, baseOffset + 0 * 8, alpha._);
  binaryReader.writeFloat64BEBytes(outputBuffer, baseOffset + 1 * 8, alpha.c);
  binaryReader.writeFloat64BEBytes(outputBuffer, baseOffset + 2 * 8, alpha.matrixSkewX);
  binaryReader.writeFloat64BEBytes(outputBuffer, baseOffset + 3 * 8, alpha.matrixScaleY);
  binaryReader.writeFloat64BEBytes(outputBuffer, baseOffset + 4 * 8, alpha.matrixTx);
  binaryReader.writeFloat64BEBytes(outputBuffer, baseOffset + 5 * 8, alpha.matrixTy);
};
binaryReader.writeMatrixTransformToBuffer = function(data, sourceValue, alpha) {
  data.ensureCapacity(sourceValue, 48);
  binaryReader.writeAffineTransformValuesToBuffer(data.data, sourceValue, alpha);
};
binaryReader.readFloat32Rect = function(sourceBufferFactor, offsetFactor) {
  const leftValue = binaryReader.readFloat32BigEndian(sourceBufferFactor, offsetFactor);
  const topValue = binaryReader.readFloat32BigEndian(sourceBufferFactor, offsetFactor + 4);
  const rightValue = binaryReader.readFloat32BigEndian(sourceBufferFactor, offsetFactor + 8);
  const bottomValue = binaryReader.readFloat32BigEndian(sourceBufferFactor, offsetFactor + 12);
  return new Rect(leftValue, topValue, rightValue - leftValue, bottomValue - topValue);
};
binaryReader.writeFloat32Rect = function(buffer, byteOffset, alpha) {
  binaryReader.writeFloat32BigEndian(buffer, byteOffset, alpha.x);
  binaryReader.writeFloat32BigEndian(buffer, byteOffset + 4, alpha.y);
  binaryReader.writeFloat32BigEndian(buffer, byteOffset + 8, alpha.x + alpha.width);
  binaryReader.writeFloat32BigEndian(buffer, byteOffset + 12, alpha.y + alpha.height);
};
binaryReader.writeFloat32RectToBuffer = function(data, offset, key) {
  data.ensureCapacity(offset, 16);
  binaryReader.writeFloat32Rect(data.data, offset, key);
};
binaryReader.readInt32Rect = function(sourceBuffer, offset, alpha) {
  const blend = alpha ? binaryReader.readInt32LE : binaryReader.readBigEndianInteger;
  const blendValue = blend(sourceBuffer, offset);
  const left = blend(sourceBuffer, offset + 4);
  const bottom = blend(sourceBuffer, offset + 8);
  const right = blend(sourceBuffer, offset + 12);
  return new Rect(left, blendValue, right - left, bottom - blendValue);
};
binaryReader.writeInt32BERectEdgesToBuffer = function(vertexBuffer, a8b, bounds) {
  binaryReader.writeInt32LE(vertexBuffer, a8b, bounds.y);
  binaryReader.writeInt32LE(vertexBuffer, a8b + 4, bounds.x);
  binaryReader.writeInt32LE(vertexBuffer, a8b + 8, bounds.y + bounds.height);
  binaryReader.writeInt32LE(vertexBuffer, a8b + 12, bounds.x + bounds.width);
};
binaryReader.writeInt32BERectToBuffer = function(data, offset, length) {
  data.ensureCapacity(offset, 16);
  binaryReader.writeInt32BERectEdgesToBuffer(data.data, offset, length);
};
binaryReader.readBytes = function(entries, sourceOffset, byteCount) {
  const bytes = new Uint8Array(byteCount);
  for (let item = 0; item < byteCount; item++) bytes[item] = entries[sourceOffset + item];
  return bytes;
};
binaryReader.copyBytesToOffset = function(set, valueToInsert, keyToSet) {
  set.set(keyToSet, valueToInsert);
};
binaryReader.writeBytes = function(data, sourceValue, entries) {
  data.ensureCapacity(sourceValue, entries.length);
  binaryReader.copyBytesToOffset(data.data, sourceValue, entries);
};
binaryReader.fillRepeatedByte = function(entries, startOffset, alpha, count) {
  if (!count) count = 1;
  for (let writeIndex = 0; writeIndex < count; writeIndex++) entries[startOffset + writeIndex] = alpha;
};
binaryReader.writeRepeatedByte = function(data, item, key, count) {
  if (!count) count = 1;
  data.ensureCapacity(item, count);
  binaryReader.fillRepeatedByte(data.data, item, key, count);
};
binaryReader.SP = new Int16Array(1);
binaryReader.bR = new Uint8Array(binaryReader.SP.buffer);
binaryReader.rS = new Int32Array(1);
binaryReader.amq = new Uint32Array(binaryReader.rS.buffer);
binaryReader.Xd = new Uint8Array(binaryReader.rS.buffer);
binaryReader.t8 = new Float32Array(binaryReader.rS.buffer);
binaryReader.aFf = new Uint8Array(8);
binaryReader.adw = new Float64Array(binaryReader.aFf.buffer);

// src/core/bundled-font-previews.ts
var BUNDLED_FONT_PREVIEWS = {
  "DejaVuSans": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAAUCAYAAABGUvnzAAACeklEQVR4AeyZTUhVQRTHb1ERFBVB7Sr6WNSiTVHQIqhFFBUV7SqiL6JViwiKCPpANy7c6EZxo+IXrgRRcCGKuhHUpQouBEUXKoriQvz+/eUJ18fce99irsLzyPnNmTkznIfn78y7dzwY2E9eV8AEzmt5g8AENoHzvAJ7++v18vEbUAupmO3gVMqaU9JrrLoNy/ASjoN3M4G9lzTnhB8yK7/jj8Jr8G4msPeS5pTwEKvegY7oMvw0vAeXXSRYCN0wD3PQB08h0UzgxBKlsuARWc9CFaxCHdyBq5BtTwh8hQUoh1a4As3wCmJtvwocW5RdmNTxvMLnNICsWg24dnEj8dMgoX/g34AEHsEXgU4DnNtMYHdd0oyeIfkL0E7UcUs3GKAZgo+QrckUsTUI2wyDUjgHlyDSspNFLrQJbxXQDlTddTyHk2os8R+Gg5n+Y3wHTMA66NWqBC+7rCYKfVDUnMXTqYB2qTLfovkXQg9TDINPakLoWG5hrO/qSrz+QO7j/4DsmJooTOCoyqQTv0na6yD7RfM3xBf6smc0+s7Fbd00FtCpgQfwG+qhE/REjYs3Ezi+Pr5n9XClnHdpDjh4S+wwaJfiggs0R0BHM26H6djeEXANTGBXVdKJSSgJN0b6HnBZE8El2H6aHqevsV6HTtCX6Q9DO/+eBkmYwEkV8jf/nFSnIO7eeZF5vd/ewOso1/fuN/rnYRC6YBY+w09INBM4sUTeFui99z/ZKiDO9G6rdSczi3TTpYuRdsZ6PdKtlu6w2xhrnYSn67Ysgd2LLOqlAjp+9dQ8mpCtn3mtCx/jElNXm/qnRDHzkzAMWmcCU4h9a7aD81z6TQAAAP//2ofCeAAAAAZJREFUAwCPLFopMOlfNQAAAABJRU5ErkJggg==",
  "DejaVuSans-Bold": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAAUCAYAAABGUvnzAAAClElEQVR4AeyYOWgVURSGR0VQUSxcEBfEQgSttFALUQvRQhRR3MAdCysXtBJEBTtRBAsRFFuXwsINBRHRIimSkCakDCQhISQQSJOEbN//mBNuXmbee8mbSfFywv/dc+6ZO/eRc7h37szCyP9qOgNe4JoubxR5gb3ANZ6Buf/36vnJ8YBv+LnJV3BuqU2ceAvR3RDqCJ01kIu8wLmkNXXS6wlXFhG7ALnIC5xLWhMnXUD0IpgazMGGcbqTuoz3HP5BJwxDO/yFw1BWXuCyKcpswAFm2gTSCE24anfS3wHFukTgDuyD9bAYNsJ++Al3oaTma4FLJiWniyqWTf0ZpxX+gEmr1XyzvTjv4CYchXPwBHRIw0TyN8hJwwuclpls40uZ7jSY3seOWXVVYD2P5Rtnca7BS/gOH+ABaMvGREtotDNgkuUFTs5L1tGTTLgcpAGaryB9pNF2jYnW0hyCUNvoPIU66IIx0OrVFo1b0NZCm9J4gVMSk3E43J67mfs+PILb0AOmcJwKp3fme1zcA+ugGXTA6sOaVpiTZL3ASVnJNqZnZHjiVeEe8hOGDk90C9JKt4KdILISpA4avUPrMHYQvwkqkhe4ojRVNej8DO7WM/VUPH5zbGX0StUmB1aDVjSmvLzA5XNU7YirwQSv8PU+XEx42LrCGKlFTcwx7AvQtq4Dlq1yQqXlBS6dn2qv7mKC7WAKC2kxWR22ZIVOxVq9b+nYVqw63aKvbb0f+xsqkm6saKAPmlUGlnHX45jw9YbQFP2gZ+NkV9Efgr2gQ9YX7Gs4A/ro8QarceIXfqqKCpw6zi/MLgP/uU3bqtBHCb3iEJqmQSIaYzTSl/Rp8hnOcbgBn2AUtBPYWC8wCZm38hVc46WfAAAA//+b0nJxAAAABklEQVQDAMXJWylycsRmAAAAAElFTkSuQmCC",
  "DejaVuSansMono": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAAUCAYAAABGUvnzAAACbUlEQVR4AeyYy6tNURzHNwMRAylGJl6JPCYoJCmUPP8BMwMDA0wllDKQqQmSCX8BeRVhQil5TMijGBggirwG934+t33OPe171t2d7jr31r6/2++zfr+91jpr3fP7nrX22ntqEX+NzkAI3Gh5iyIEDoEbnoGJ/3rv+BcG4Apkt1jB2VPa04Ar6L0AvsEumAJZLQTOms6eB9tdfuIUfg5shKwWAmdNZ8+DKfALPnUVtD0WFWZwfRRuwCf4DtfhANSu+BCYLE2QzWXe9XAbvsBT2AdVm0/FWZgNN+EyzIMLoNC4tE1WgdMZGb+W1mpVYGfVLyFYCp32lYtFsAFctUfwa+Ec7IB1kLQQOJmavjco8F9meQjaHQvwsIVrmwewD+2r4eBWGS4rfVcXAndNS98rpzPDdngAv0F7RPEH9kLVXNXXqHwL/8HHKlc8YTHLIkUInMpMf+u3Mbwiy0liOYb3XuxJ2hM1l0PmdvyMaDl4//UHsIX4EGijHrRCYFM0/rg9O+smihMdeKBSk85t+jjt/2AznAZP0/fxn0Gzv74rozZ2/URUjjUDrjhX4UcGMu5kIXWaj096WUzhPdjHI8K2bS0jt+syHOlC4JE56XeNp14fkXzkqc71noo34Ol4Gl57TbES1kDL9hMchFoLgWtTlL1Da3tunYKrEyj8TCq9z+IK780/Ce6BW7MvO3xvfZ7rWguBa1OUvYMr0leTdxMjX6Tedu+7hMUritVwCX6BfhX+DNjvMT5pFYGT/aIhXwZcfZ6afySGfE697a5YwiFz6z5MtBM8lL3Eu5Lt94Q4aSFwMjXNaAiBm6Fj8lsMAgAA//8BakGaAAAABklEQVQDAJeGVindHrf/AAAAAElFTkSuQmCC",
  "DejaVuSansMono-Bold": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAAUCAYAAABGUvnzAAACY0lEQVR4AeyYzatNURTAj8+UyEdmPooSkRIjpcjHQMl/QCkTGZAyMaFMGDGQASX+BMUAEaFMTCRKijKlyGfx3vv9Xme/Tqe7z+11z32vzlu39dtr7b3X2ae71l373H1mF/HpdAQiwZ1Ob1FEgiPBHY/A9H69I9x+tMI67FYlKrjVcE56sX21K/bW+gN3I8EDh3CgBfaXV38vdSS4DEQX1Ca+xApQrtnAHqgX3VLGzsB9+AR/4SPcge3QKPXFGp1jstUIpOr9wqq3QDGZWzUqbMa+CG7nq9HzYQ0chJegjeotMzXBvaMxtaMmzDs+p3kLX0FJ49ryn+YmHIC14I/gONo/Z+bvFHZWdMhOxsTQIjCPlXeD8sIGrEZUUX8OO3+UiQcwB7aAP4jXaGWDTY5IcC4ywx3fwfILQDGBaitZvYsmzWEW62nuwm94D0/gMZhoVLHKJkckOBeZ4Y5Xt+Gn3Mrt9gJasUp3apTcQ7s9z0X/gndgkr+hlYU2OSLBucgMd7ya4F53SvMrmUwvP9zCF9HfCFb5Z3RfiQT3DVHrDotZMR1vzmLPqvAQW0nP4WV2SqzckdJ2W2589pZ+8S46BWIKtdWZCis9d9Ptn5WGR6Xl2B/Af9Go4hCNR6PDaM/EbuWYzZJu1OwVs21GIFXnPxZ120VNSEqwA/r9xDgNyhIaX254ZjZvb+j3FR37OoVDqxF4xWrn4ST8gaqYcOcknYuv4OAbrhtoE3wCvQ0ugX6X0VmpJTjrFxPtReA6S52Dq1CXHww4J5576Y7LI9pj4Dbtdfrdpq9fJJhAzFiJCu546scAAAD//+J/1J4AAAAGSURBVAMAl6dRKavQDe8AAAAASUVORK5CYII=",
  "DejaVuSansMono-Oblique": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAAUCAYAAABGUvnzAAACaUlEQVR4AeyYzatNURiHD4koZWDmo5SPEgOJTCRGBkqJQlLyDxiI8m0gKSOZmSmEFCmRhJmvfEyUIoRESinJt+epu7TvPWetwWnv273nvrffs9+197vPWve8v7P2XnuPbsVfT1cgDO5pe1utMDgM7vEKDI2vd45/4y88g1oVM7jWcnbV2Vw+tQ4+wzSoVWFwreXsqrO9fEpzjxHHwySoTWFwbaXsqqM5fGo9aO4roprqZgBT2N8NN+A9fIHbsBaKCoOL5Wk8uY8RvsFx+ASq02V6K4kd8BNOwU1YAudhGWQ1Ug3OFmQQE7MZawOcAM39SFSdZvA1EpNhJWyH1TAf1CY3OcLgXGWaP+7s/c0wR0Elg70cu1/lLjvOXsJ/vaD1A8ZBVmFwtjSNJpy9GxnhNLwB9cENdLpEr+D4RXgO38FHql/EsfASsgqDs6VpNLGL3keB9T9AlJ1EjRs4g733uriaSf4sbIHlcATUEzc5HCCXi+PNVGAW3W4G5f1zP42EplfvwTPIaeQl4jxwJe2sv0U7/RAe0s4qDM6WprGEJmmks9BY5R6jToekRX2Nk30xBX8ka9jx+Tk9XrHbrjC4vSZNHvEy6+y9wyDOQkI/eR+eyBEhtFyEGZeyGQNqIZvrMAEeQFFhcLE8tSfTvfdwpue0kk4LrSuc9xa2wTt4CvfhKqjHbkqEwaXq1Juz1j7aaPLlTNcuog6S+wrKlyCLaRwCjb1AXADelz3vDO2iHLRyQjQbrMAf+tYoZ6+rZXbb5KXXFfXrSsZXk3vYXwW+t3bV7KOR5z3iWFFhcLE8wz8ZBg9/D4vf4B8AAAD//wwE89QAAAAGSURBVAMAdC9dKSyJ5g0AAAAASUVORK5CYII=",
  "DejaVuSansMono-BoldOblique": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAAUCAYAAABGUvnzAAACcklEQVR4AeyYy6sOYRzHX5eQBUKJhY3IwqUUW/IXsBLFhoXcLyFJIf+ASywssLCwUewlNorcLUQWNiLJPSKXz+c0T2eaeWcWp5lznPf83r6f3++Z3zPzzDu/3/vMPPOO7sSnpzMQBe7p8nY6UeAocI9nYOgvbx5f4Q/8zViDb0wxgxtL5YAHOsiRoyBpWmo04aPATWRx4GPM4tD1oD5pIApMEnpFu7mQMfAcboCaqikwh+3DcB1ew3e4B8eh9gcRM5gMDZGmcN5toE5iLBquM11TYCfbx2AlzIQJsAQOQfph0CxrpBa4nInBj2zmlBbqI/4C/ADVbUZap+10LoOJ4Iy+jFcLMRYdV5YHlqMRaTsD4znBLlDnMd+grsDO9LPs8xYWw2x4D0n5RVqK9fkocF8aBt1s4IwzQJ3WQCpw8RbtQuwc/V/hFdwGb8tb8Mq4z2XbJaLApZS0HjDn+3JneUnbd2AXXDQ7+Vv0JAIurDbhvZ1/wD+Bm/AT1FNNFZ6sqi/i7WRgNcPOhSpNpmMsqHWY+aA2YlxhL8KvhXGgHmiqiAJXZaa9+IFs6Ft4n52JrWwnWUjbPm/14kzWy15NRhQ4S8T/4JbzJZaCOqPJkV6TDKXn8Bc3MlyUraDtrXwPPul+anTzMYO7ZaW92P5s6Hf4K5BXvsDpOXwpt4MFdnFlge9k8d/4x1CpKHBlahrvcJF0l1GPgoumX/i8HrJhn7yhrR5h/EPDlfZV2jtgAfjK5H7eqovj0N2vQoH7O6LVeAZ8DTrCqHINX9QzAvbJC9pJPmP9k2MVgVPwGS6C+53A1yoKXJue4d8ZBR7+Nay9gn8AAAD//7FyGowAAAAGSURBVAMAN11WKRGpdCsAAAAASUVORK5CYII=",
  "LiberationSans": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAAUCAYAAABGUvnzAAACbUlEQVR4AeyZS0gVURjHL72gqEUQRbte0KagiAgKohdBREFFtCgKikpXPhB0JYroQnStiIK6EN0IogsXgoIggroQ3Ak+FoLgA0URxOfvDw6M986MXJiDMnzy/53vPGbOeL//PXPG8VTKfhKdATM40famUmawGZzwDBz/x7vKr/AC7kHsshUce0qznrCSM/oPOEuMVWZwrOnMerKLnPEdOuAKfIJYZQbHms6sJ/vJGeehGKbgL4TpNAOvoQBy4AkcKTP4yBQ5PSCX2UdgFlrhDdyGdD2gYwa64QdUwTD0QaSHkYOcnFSdhM/1lF9CD1YNRKmRYg+CVnEb/ZJu44+oKGrv1or+SjtUZnBoapwP6Da7zlU88+aoa4X+IaY/bD2n7xVsgLRL0QySviSKgZjBgWlx3nmZK3yDFvBMo5qqp9Dq/Ej0a5HGFugc7ddl1L2Vfol6qMzg0NQ4HfjF7OfgJQz4KKEu/VPhQ8ZP0y6Ed/AY9AROiJYZHJ0fV6O6PS8z+QL4pT14ko63cBOkZxT/oRb05KyXIu+paxUTomUGR+fHxahW7V0mrgaZlc5n+iXvFnxfDegEv7Qn+9uBdTM4MC1OO7V6d7iC9l9ChiboGYXfcAZWQbql4oAbxDzQPBeIoTKDQ1PjZEDvnfW2qofZ5yFMTQxcgw+gY2W6+rRfD9IniohDoP3ce6KmeVhm8OF8uG5d5wJ6SVFBjFI7g+WgP4fWiA/hC8jsUuIdkLn6suRT74VApRkceIx1xpeBcabSw9EYMUorDOq4LqK0TSFza4j6x8QmUVqiqAN9IQiZMoMzc5KoHjM4UXZmfph9AAAA///0LZ4BAAAABklEQVQDANebVilS9N/hAAAAAElFTkSuQmCC",
  "LiberationSans-Bold": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAAUCAYAAABGUvnzAAACjklEQVR4AeyYy8sPURjHB5EsJJdSrtmRUCzYuCyQBRYS5bawkEtKNrLBAillIbFhoSiUy0pssFFkh/IPsEAiG3c+n945Ne9vmnf61Yy3pkffz3mec+Y48/6eZ845c2ZkFv86HYFIcKfTm2WR4EhwxyMwvD9vFrdfmbMA27hiBjce0r4GvETvRzlPsKOhUUWCGw1nX4NNofdqUD8pJsA6aFSR4EbD2ddg2+g9Ct7BNVDbLSpwdvtAHOb6PlgMtYoE14aotQ4pmXe5w21QGynGQ6+W0PAWHsJZuAAv4CoMmcMhL/Kfu6rh/l1z+QPSDLyO/wC+whjYDEWNoHIHXNJfYjfBQfgNO2AvVCoSXBmaVi/szEf/gH0KP+AeqDSz9WUyxWU4AXvA2X4e+wrUcosqIsFVkWmv3Rnp/usdnL1/deAWKI9N03VyfAiO4zvLF2L1ZSK+mmpRRSS4KjLtta9g6Bmg1lA8zjmCTUoPgPVxFO63zvSL+Mdy0hhUqxUJro5NW1eKS7B7sQmXZYUb7ir4h/DTfr0U3xVAnuPXKhJcG6JGO4xltPQS5V66inoR91maMhPvcqw/zwK+wTNQ0ygWQa0iwbUharTDBkZLxyCX27Q8J3uO6370wGRppn+yAj4cB7CehT1a+WJGNZtJ4XkaU1YkuByTNlvS0uuLk58oe+/1hYb7oDwCmTjPvB9tAN+ePQv/wV8PajbFLyi+mFEdUCR4IA7/o3Tf9EXJZXg/N/QciynpFC328Tv1JPw3MAe2gC9iW7FrwVk/H3sUdoMPDWawehI8+GLUGo2Ax6GTjOgRJx2JqJbkPmsfeZ9f9SPITfwzcAM+g3pNcRquwHcoKRJcCkm3GiLB3cpn6df8AwAA///oPx04AAAABklEQVQDAC+6XCnSRiX0AAAAAElFTkSuQmCC",
  "LiberationSans-Italic": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAAUCAYAAABGUvnzAAACd0lEQVR4AeyYTahNURTHD0ZCKUVJiTBRJJ+lpMzEEBEiIyXKQFFE+UiKgfIVRSllSEYGmFHks0RSSJKUQr3B6/V+v7rndd89Z7/Be+fcXuet2/+31z5rn7PPvWvdvc/eZ3wWn0ZHIBLc6PRmWSQ4EtzwCIyen7eSr7IWJkFlihFcWShH1NFqrn4Kj2AdVKZIcGWhHHZHE7jyMjyAHlgKlSkSXFkoh93RPq5cCIfhPSyHlKbTsBEOwXbwGJNWJDgdm260zOAmJ+ECvIXXsALKdBrnT7gJm+AWfIVtkNRYTXAyIF1uOMf9nJZPYNVLimkwG9qVj/ArOG13lM+i/h3OQlKR4GRoam9wYbWDuzg1/8WqVxbQOYqduufjPwK5flB5DCY6mcdkAxeG6ouAC6tLdP8cbkAuR7D1ZRZt9FH3T+A2aj/14y3WYD+D7ZiiIsHFmHTDs5ebLIKp4NbIkSj3Oe6FzgT7/P2C/xgsBmXu5lF5AUl5UrIxGmqJgCtfE/aN3n2GYgbpN0dO0eOw6gCF0/hB7BLYA47gO1iVT+vWC0SCCyGp3eGiaAp3cbvjlNvJNdomwwJQ6yn+g3tlzIA2t2qR4FYgRoNZxZfYBVfBLRGmoDctjytlq47kiVRmQq7dVHaC+miRIkZwKjLV+02UCysXS0eH6D5PcP4cPsW5bqWeYX1Ov8NuAP2Y7DyF77ExRUWCizGpyzOHju/BVvgFKX2iwX2xK2yq2ROKueBz1wS7d97C8V1w2/QQ+wFK1ZHg0nPCWU0E3M6YJN85D9WjWx7Pu912km+wrnOs3zdYrrT/cXwGLsIfKFUkuDQszXFGgpuTy9Jf0g8AAP//W9mh2AAAAAZJREFUAwAWnVwpYmfCugAAAABJRU5ErkJggg==",
  "LiberationSans-BoldItalic": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAAUCAYAAABGUvnzAAACiElEQVR4AeyYzatNURiHNxEiyUcimZkgJB8h+fgHZETKhCgpAxNEoXxPFMVQKWRgYkQREUryUUYyEYoIkaTuvd3nOe1dq3PWPoPT3rfbvuv2e9b77vfsvc697++sfda+o7P00+gOJIMbbW+WJYOTwQ3vwPD481bxa6zPmU6sTGkFV9bKnifS3Kdc/SBnC7EyJYMra2XPE13Ir+zL4/w8VhKSwZW0sedJtnHlMvgD10F1M3gWJ2yFA+C1s4ldlQzu2p5aXxzP7KdBnWB4DmqRQxtjOL4En+AGnIFr8AH2QalGqsGlDRnCFzRmLu/3DS7Ce1BTGWZAqF0c7IFRcBg2wTPQeM0mjSsZHO9L3dVpvIFGETJX8T+SwmDSrP027SZsBy9sh1NwG4pb+gTyKRBVMjjaltqLR3mHyfAVLoPydttvAgsg1BsO3oJ+HSIeA7+LCZlz/DKJ4QWxeqrV14F5TO3tltDSHcaHcA8GQIUGz6HwCPyOvkp0BfsBWUOurBujJIOjbam1eJbZ/e4kZDMZ1gWMJVfhLfomhbXwApaCm7NxxL+gXjqUkQwu60w9dVfd5nxqH3U2kIe4millCx1gEqwGdYvhFfyHnTARVDLYLgwTzue/x2viOfDWHOLOmHLmvyslXIB+527kRTda7sBJW/rRGkuGcIKSU1K5og5o0PJ8roN5bA/vgoKr+DfHxYdiMfl98JHKuT6Tq8cMuyGqZHC0LbUUfZw5zsz74S7E9ISi58hPcuX5K0n8UBwhrgB31UuIe8HHLR+bSDvVZnDnCalSWQeuMJOPN8WK5LBDH6l4jmgihy25U3ZzdpKjYpV/J/e/W+6qv5BHlQyOtqU5xWRwc7yM/iWDAAAA//9K1nK0AAAABklEQVQDALCjXCkkkkz5AAAAAElFTkSuQmCC",
  "LiberationSerif": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAAUCAYAAABGUvnzAAACPElEQVR4AeyZzyulURjH78zUNLOZH6uZaWYWUzOzsLKglLLwIwuRRPkZpWQr/gAKpSwoK0tJwkailGRlaUlSFpSN8iNKkfh8b/fU6zqX4r1vej16Puc55znv+557n2/nvOcebxP2F+sMmMCxljeRMIFN4JhnIOZfz2bwyxD4DR9jAVbgA4RmJnBoqXzWg4q4Ox9KoBZCMxM4tFQ+60FN3N0JV9AKoZkJHFoqn/yg99xZDFqi5/Gl8At89o7gT8iDHHjUXqvAjyYmwgsqGGsJrmEKZM0qPAwRm4F66IdDkNg4v5nA/rxEGdXyPJ0acBF/Cu3gM23GKunogRq4gA7IaCZwxtRE0vGFUXJhHWSXFHPwFwog3boJHIEzzeBvruHzJrAvK9HFtGM+Z7jeABKdZqJFRRq/adeBhNY9P6g/aCbwg+nJeqeW52FGWQswRn0PGkAbMFzSvlNuQzmcgd7FB/gbyGgmcMbUZL1Ds1GiTTJSUGDVZ4l9hSpwphn9kYZ+To3jN0Gm97K8FxPYm5ZIgo2M4jZXVO+YZqcCbSpSHKf855R3zgR2mXghXoL847NoRm7hg8swzeQ/gLSROqGh5bgQr+PLZbxMm7A+Klra9b4Wn2h7zWawNy1ZDf7h6Xr3SigdVlTTDpp21fodPEpwAMpA1+zj/4MOQ/QuHqTeBaugftx9SxP4/gUWCT0DuzxRO2CHW44JJ22D0vU575byHfpGQAcimuU6/dI1E8S8ZgJ70xKfoAkcHy293+QWAAD//0HANOIAAAAGSURBVAMAObBLKa8gLPcAAAAASUVORK5CYII=",
  "LiberationSerif-Bold": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAAUCAYAAABGUvnzAAACQklEQVR4AeyYS0gVURjHp6IHQdAielBEULQNiqJaVFDUMoggemwioiDaRdAqdeNORLci+ERBRRDEhQtXrhQVdONjI+JC0I0bH4j+/nIOzL3jdeRyRmH85P8733fOnDnj/f535s7Mycj+cl0BMzjX9kaRGWwG57wCOf94dgYfvcEP+BeGHH+JQWUGBy1nWYv9YK/njn/E0xBMZnCwUpa10Dn2+gitIF2keQvBZAYHK2VZC71nr2GoBa+vPimKOrPvMPbMcZ2YquNqcGphDmmCzGzhWKMwC9IbmitQrHoGNO8XsQoWYBFeQ0mZwSVLk/mGWxzhKXSB1K4GToGMJySkG7IPjL6AZbgG/6GkzOCSpcl8g0zs4ShrILWpcXxzMR5+0vFnOWk0pgb2vVSbwVToCHSCY8rg88QKxyfiKkj6rX2sJMYN8nfwG+rgPqTKDE4tUSYTXrLqGZiAuAZjHX0BfPceic7ebuIrGIA5SJUZnFqiTCboEtzEyv7s9VGX4W3GJT0+6TFK+WeasyAp7ydZgVSZwaklCj5Bz7q61DbvsfISY30gXaDRYxQh2lLj2HTxQMEMPlCZgk26zEo1sA5P4CrE9ZDOBnj9IXkEujQTdtVIWw13QdIXRnfVyhOYwYmSZDogM+Y5gkzWTdMl8rhu05mCSkcv8SaMgG68vhNnYBy+gObpJYnWoptUkcHJCTYStALTrOZ/bxUn6cfVQUfjcfxzsm6qGtz2TqLegPl5/lUnw4UygwvrkbueGZw7Sws/0A4AAAD//xzQHqUAAAAGSURBVAMAfuxKKdVequYAAAAASUVORK5CYII=",
  "LiberationSerif-Italic": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAAUCAYAAABGUvnzAAACQUlEQVR4AeyYO0gdQRSGl4Q0qUJeJISkSxGSkCckpEnKpEogaQIpQ0iRQIiN2PgAXygIKoIKoiiIjRYillr4qARfKHYWYi34KHzh91/uymWdqZy7ynrk//acnRlmvOd3d+Z6KbKfTFfADM60vVFkBpvBGa9Axj+ePcHny+Av/Drj8AeCyAwOUsYgk1xhlhp4BZ8hiMzgIGUMMskvZhmGWXgNQWQGBynjqSe5ygwlUAsy+BrxAfh0i463cB/uwnVw6qIa7CzGGTb+Z+1e2IB5kF7okkBtk7Rp7CfiGKzDHXDKDHaWJdXGm6z2ExpBmtMFtBcTjvWETAewVuJHKIdO2IUVcMoMdpYl1cYyVmuHTZD0BB+S6GklHKubbAj6IdZzkiU4AKfMYGdZUmvUHvqX1bSHVhBFKXEbCp/gd/n7HmKh9EewWNiQzM3gZEXSva9iuXoYAb1+Y6a51+HpNlHSfqs4pUseHcweksevdNKTMoNP1iStlscs9B5kcmxsHCdol17qAvdgD7TfEnJ6ylX+LRC90gBvp3UUtQLVzK5XcqFpNOW0nLtGUWzwGvf6R8gzoqT8nxLQnk1wywx216WYrZeZ/BtoXx0lJqX++ND0gc4b0AVboMNYHVEHLnm3Q74PXmmQt9M6ilIBnXz1laeN2X9AUm9o0JNaSdSe+5W4Co+gD3So+k0chAb4Dl4lDPaOs45wFZhhKr2aRRN5UjJVfTEd+QF6TbeQy2R9pRog15hmoldmsLc02egwg7Pho/dTHAEAAP//GZdnCAAAAAZJREFUAwBYwlAp0vnLNQAAAABJRU5ErkJggg==",
  "LiberationSerif-BoldItalic": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAAUCAYAAABGUvnzAAACO0lEQVR4AeyYuUsdURTGJ4EkBEISErI1gRACWUggG4SkSBNIkQiCjYiFiFpqY2XhvmAhCoKljaWCpYUg6l+goqiInaIWLp2IiP4+mQPD81Y6Ph/jke93z71n5t0Zz/fuLO9m5H+ZroAbnGl7o8gNdoMzXoGM/3u+ggvH4FpOZRKGIDW5wamV8kITPeLTnfAbyuAupCI3OJUyXniSJmZYBkmefFEnDTRZGvP4HOevwEs+WgnlYPpunUC8Qe4NvAfpNs1rCOq6GhwsxhUl2znuICzCOkhf1QSoI7cG4zABu7ACfyEoNzhYlrwlP3KkUugCaV4NfINcdZDog354Bb/gIegKsEAMyg0OliVvSRk7wNE2QTKj3jK4B6Y/dBpAq7ebeAyfwDRrndzoBudWJH/jnxzqH9yB5ph3RFPyMl0dJ0eJMpcQmcG6rO8pEcINDlUlP7keDjMGW2BatQ4xeZn+wVhaUhNjBs/F42Bwg4NlufRkEUf4AHpyttWrWE/OVmjS4MfkpUM1Mbp/q+sGqwoFhBaV7r2tnNMOJHXAwO7DyUv0BnnJXp9KGOhViRC5wapCgfCM89CTsN5h9+nfh6T+M9AXgBDJwBo6eu/VgxjdqIpmCorB9JyO9iGclU12dotnLqMCL5hUq1ar9wn9W5DUZwbD0BLzlKhLdi9RP2M2EvWaVEG0ffQlecA4qByDg/t4Mr0KzDCV7rXGNuOk2hjYNkX9CELqVNO0Go8Qj0DbDX+KpiDXUr6CM277CQAAAP//0gN7GAAAAAZJREFUAwDxGEop0qnXhwAAAABJRU5ErkJggg==",
  "Righteous-Regular": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHgAAAAUCAYAAABGUvnzAAACYUlEQVR4AeyZO2gVQRSGx/cT1FIbBREbG8FHqY2CiOADRAUbW0E7QRu1USwEFRsrGwstFBQRBAtFwRfaCTZaBxJIQiAkRR7ff5mBc+/dzW5gNoHNCeebM+fM7Aw5/929k83y4D+troAL3Gp5Q3CBXeCWV2Dxfj3dXPvY/iqcgE2Q3bRJ9kV9wcoKHGfGf/gJD+ANDME9WAfZzAXOVsraC51j5lvYDtZWElyDd7AMspgLnKWMtRdZxcz7IBujuQSb4SB8BtlhmpNgTTodJXEZbsFpWAuy3TT6cOD6TRf2Zz3TVAUOsfA2kN2keQqj8APOwCTILqiJ7MR/h/fwGHTdS/xfOAW/YCMU2lIVuLAYC5DcZfbQo9iEYZBAQuOC7kr51TQSVocxul2mR/wrMhug1Fzg0tI0MrDGrJruVpMK4zFYH/1ZvO5gXLhBswL0/XweX8tc4FplyjZJ4sxnsWNx8gD+LkyD7DmNHtO4uc0Fnrs+TY5KpI9sYDlAbG1rDP5Eb90XG5T1XeCyyjSf18lZhy7Llp5th2OcHtMx7Li9nbaicYErCpR5eMasp5PxJ2JLEpR0x9JduoPoOiS9rtC/CJWWLqic6BOyVMDWWy889DevJZ2i02ZP6OiNFy7coZkCfUge4mt9n9sNucat4QpInPlsoVO1XnD8LrjoH7kjkA5edPvNBe6vSZOZryx+OzKC77VnJDT+CJ9MQu4n0NstjQn9g2IPuQ+glyIT+ELrEbhwjifzVeAbS+lVoygTWGNWYC4Juktf09GY0HgS9QX51KfbbS5wdz1aF7nArZO0+xeaBQAA//9d7w0UAAAABklEQVQDAGO7UymF3rSJAAAAAElFTkSuQmCC"
};

// src/core/font-provider.ts
var IMPORTED_FONT_LOCATION_PREFIX = "--imp:";
var LOCAL_FONT_LOCATION = "--loc";
var GOOGLE_FONT_LOCATION_PREFIX = "--gf:";
var OPT_IN_GOOGLE_FONTS_CATALOG = Object.freeze([
  { family: "Roboto", subfamily: "Regular", postScriptName: "Roboto-Regular", weight: 400, italic: false, scriptMask: 8223, categoryIndex: 12 },
  { family: "Roboto", subfamily: "Bold", postScriptName: "Roboto-Bold", weight: 700, italic: false, scriptMask: 8223, categoryIndex: 12 },
  { family: "Roboto", subfamily: "Italic", postScriptName: "Roboto-Italic", weight: 400, italic: true, scriptMask: 8223, categoryIndex: 12 },
  { family: "Open Sans", subfamily: "Regular", postScriptName: "OpenSans-Regular", weight: 400, italic: false, scriptMask: 8223, categoryIndex: 12 },
  { family: "Open Sans", subfamily: "Bold", postScriptName: "OpenSans-Bold", weight: 700, italic: false, scriptMask: 8223, categoryIndex: 12 },
  { family: "Montserrat", subfamily: "Regular", postScriptName: "Montserrat-Regular", weight: 400, italic: false, scriptMask: 8223, categoryIndex: 12 },
  { family: "Montserrat", subfamily: "Bold", postScriptName: "Montserrat-Bold", weight: 700, italic: false, scriptMask: 8223, categoryIndex: 12 },
  { family: "Lato", subfamily: "Regular", postScriptName: "Lato-Regular", weight: 400, italic: false, scriptMask: 8223, categoryIndex: 12 },
  { family: "Lato", subfamily: "Bold", postScriptName: "Lato-Bold", weight: 700, italic: false, scriptMask: 8223, categoryIndex: 12 },
  { family: "Poppins", subfamily: "Regular", postScriptName: "Poppins-Regular", weight: 400, italic: false, scriptMask: 8223, categoryIndex: 12 },
  { family: "Poppins", subfamily: "Bold", postScriptName: "Poppins-Bold", weight: 700, italic: false, scriptMask: 8223, categoryIndex: 12 },
  { family: "Oswald", subfamily: "Regular", postScriptName: "Oswald-Regular", weight: 400, italic: false, scriptMask: 8223, categoryIndex: 4 },
  { family: "Oswald", subfamily: "Bold", postScriptName: "Oswald-Bold", weight: 700, italic: false, scriptMask: 8223, categoryIndex: 4 },
  { family: "Merriweather", subfamily: "Regular", postScriptName: "Merriweather-Regular", weight: 400, italic: false, scriptMask: 8223, categoryIndex: 14 },
  { family: "Merriweather", subfamily: "Bold", postScriptName: "Merriweather-Bold", weight: 700, italic: false, scriptMask: 8223, categoryIndex: 14 },
  { family: "Playfair Display", subfamily: "Regular", postScriptName: "PlayfairDisplay-Regular", weight: 400, italic: false, scriptMask: 8223, categoryIndex: 14 },
  { family: "Playfair Display", subfamily: "Bold", postScriptName: "PlayfairDisplay-Bold", weight: 700, italic: false, scriptMask: 8223, categoryIndex: 14 },
  { family: "Anton", subfamily: "Regular", postScriptName: "Anton-Regular", weight: 400, italic: false, scriptMask: 8223, categoryIndex: 4 },
  { family: "Bebas Neue", subfamily: "Regular", postScriptName: "BebasNeue-Regular", weight: 400, italic: false, scriptMask: 8223, categoryIndex: 4 },
  { family: "Bangers", subfamily: "Regular", postScriptName: "Bangers-Regular", weight: 400, italic: false, scriptMask: 8223, categoryIndex: 2 },
  { family: "Pacifico", subfamily: "Regular", postScriptName: "Pacifico-Regular", weight: 400, italic: false, scriptMask: 8223, categoryIndex: 13 },
  { family: "JetBrains Mono", subfamily: "Regular", postScriptName: "JetBrainsMono-Regular", weight: 400, italic: false, scriptMask: 8223, categoryIndex: 7 },
  { family: "Noto Sans", subfamily: "Regular", postScriptName: "NotoSans-Regular", weight: 400, italic: false, scriptMask: 73791, categoryIndex: 12 }
]);
function encodeGoogleFontLocation(entry) {
  return `${GOOGLE_FONT_LOCATION_PREFIX}${entry.family}:${entry.weight}:${entry.italic ? "1" : "0"}`;
}
function buildGoogleFontWoffUrl(family, weight = 400, italic = false) {
  const slug = family.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const style = italic ? "italic" : "normal";
  return `https://cdn.jsdelivr.net/npm/@fontsource/${slug}@latest/files/${slug}-latin-${weight}-${style}.woff`;
}
var DEFAULT_UNIVERSAL_FONT = "DejaVuSans";
var BUNDLED_FALLBACK_FAMILIES = Object.freeze({
  sans: {
    regular: "DejaVuSans",
    bold: "DejaVuSans-Bold",
    italic: "LiberationSans-Italic",
    boldItalic: "LiberationSans-BoldItalic"
  },
  cleanSans: {
    regular: "LiberationSans",
    bold: "LiberationSans-Bold",
    italic: "LiberationSans-Italic",
    boldItalic: "LiberationSans-BoldItalic"
  },
  serif: {
    regular: "LiberationSerif",
    bold: "LiberationSerif-Bold",
    italic: "LiberationSerif-Italic",
    boldItalic: "LiberationSerif-BoldItalic"
  },
  mono: {
    regular: "DejaVuSansMono",
    bold: "DejaVuSansMono-Bold",
    italic: "DejaVuSansMono-Oblique",
    boldItalic: "DejaVuSansMono-BoldOblique"
  }
});
var BundledFontProvider = class {
  constructor() {
    this.id = "bundled-core";
    this.tier = "bundled";
    this.priority = 10;
  }
  isEnabled() {
    return true;
  }
  canLoad(_postScriptName, location) {
    return typeof location === "string" && location.length > 0 && !location.startsWith("--");
  }
  load(_postScriptName, location, dispatch) {
    if (!this.canLoad(_postScriptName, location) || !location) return false;
    dispatch.dispatchResourceUrl(location);
    return true;
  }
};
var ImportedFontProvider = class {
  constructor() {
    this.id = "imported-idb";
    this.tier = "imported";
    this.priority = 15;
  }
  isEnabled() {
    return true;
  }
  canLoad(_postScriptName, location) {
    return typeof location === "string" && location.startsWith(IMPORTED_FONT_LOCATION_PREFIX);
  }
  load(postScriptName, location, dispatch) {
    if (!this.canLoad(postScriptName, location) || !dispatch.dispatchImportedFont) return false;
    dispatch.dispatchImportedFont(postScriptName);
    return true;
  }
};
var LocalSystemFontProvider = class {
  constructor() {
    this.id = "local-system";
    this.tier = "local-system";
    this.priority = 20;
  }
  isEnabled() {
    return true;
  }
  canLoad(_postScriptName, location) {
    return location === LOCAL_FONT_LOCATION;
  }
  load(postScriptName, location, dispatch) {
    if (!this.canLoad(postScriptName, location) || !dispatch.dispatchLocalFont) return false;
    dispatch.dispatchLocalFont(postScriptName);
    return true;
  }
};
var GoogleFontsProvider = class {
  constructor() {
    this.id = "google-opt-in";
    this.tier = "google-opt-in";
    this.priority = 30;
    this.enabled = false;
  }
  isEnabled() {
    return this.enabled;
  }
  setEnabled(enabled) {
    this.enabled = Boolean(enabled);
  }
  canLoad(_postScriptName, location) {
    return typeof location === "string" && location.startsWith(GOOGLE_FONT_LOCATION_PREFIX);
  }
  load(postScriptName, location, dispatch) {
    if (!this.canLoad(postScriptName, location) || !location || !dispatch.dispatchGoogleFont) {
      return false;
    }
    dispatch.dispatchGoogleFont(postScriptName, location);
    return true;
  }
};
function classifyFontStyleFlags(postScriptName) {
  const lower = postScriptName.toLowerCase();
  const isMono = lower.includes("mono") || lower.includes("courier") || lower.includes("consola") || lower.includes("code") || lower.includes("menlo") || lower.includes("fira");
  const isSerif = !isMono && !lower.includes("sans") && (lower.includes("serif") || lower.includes("times") || lower.includes("georgia") || lower.includes("garamond") || lower.includes("cambria") || lower.includes("palatino") || lower.includes("minion") || lower.includes("baskerville") || lower.includes("caslon"));
  const isBold = lower.includes("bold") || lower.includes("black") || lower.includes("heavy") || lower.includes("semibold") || lower.includes("demibold") || lower.includes("extrabold") || lower.includes("ultrabold");
  const isItalic = lower.includes("italic") || lower.includes("oblique") || lower.endsWith("-it") || lower.endsWith("_it");
  return { isMono, isSerif, isBold, isItalic };
}
function pickExistingBundledFallback(postScriptName, fontMap, aliasMap) {
  const aliased = aliasMap[postScriptName];
  if (aliased && fontMap[aliased] != null) {
    return aliased;
  }
  const { isMono, isSerif, isBold, isItalic } = classifyFontStyleFlags(postScriptName);
  const bucket = isMono ? BUNDLED_FALLBACK_FAMILIES.mono : isSerif ? BUNDLED_FALLBACK_FAMILIES.serif : BUNDLED_FALLBACK_FAMILIES.sans;
  let candidate;
  if (isBold && isItalic) candidate = bucket.boldItalic;
  else if (isItalic) candidate = bucket.italic;
  else if (isBold) candidate = bucket.bold;
  else candidate = bucket.regular;
  if (fontMap[candidate] != null) return candidate;
  if (fontMap[bucket.regular] != null) return bucket.regular;
  if (fontMap[DEFAULT_UNIVERSAL_FONT] != null) return DEFAULT_UNIVERSAL_FONT;
  const availableKeys = Object.keys(fontMap);
  return availableKeys.length > 0 ? availableKeys[0] : DEFAULT_UNIVERSAL_FONT;
}
var FontProviderRegistry = class {
  constructor(initialProviders) {
    this.providers = [];
    this.substitutions = /* @__PURE__ */ new Map();
    if (initialProviders && initialProviders.length > 0) {
      for (const provider of initialProviders) {
        this.registerProvider(provider);
      }
    } else {
      this.registerProvider(new BundledFontProvider());
      this.registerProvider(new ImportedFontProvider());
      this.registerProvider(new LocalSystemFontProvider());
      this.registerProvider(new GoogleFontsProvider());
    }
  }
  registerProvider(provider) {
    const existingIdx = this.providers.findIndex((p) => p.id === provider.id);
    if (existingIdx !== -1) {
      this.providers[existingIdx] = provider;
    } else {
      this.providers.push(provider);
    }
    this.providers.sort((a, b) => a.priority - b.priority);
  }
  getProviders() {
    return this.providers;
  }
  findProviderFor(postScriptName, location) {
    for (const provider of this.providers) {
      if (!provider.isEnabled()) continue;
      if (provider.canLoad(postScriptName, location)) return provider;
    }
    return null;
  }
  getGoogleFontsProvider() {
    for (const provider of this.providers) {
      if (provider instanceof GoogleFontsProvider) return provider;
    }
    return null;
  }
  requestLoad(postScriptName, location, dispatch) {
    const provider = this.findProviderFor(postScriptName, location);
    if (!provider) return null;
    const dispatched = provider.load(postScriptName, location, dispatch);
    return dispatched ? provider.tier : null;
  }
  resolveFallbackPostScriptName(requested, fontMap, aliasMap) {
    return pickExistingBundledFallback(requested, fontMap, aliasMap);
  }
  recordSubstitution(requested, resolved) {
    if (requested === resolved || this.substitutions.has(requested)) return false;
    this.substitutions.set(requested, {
      requested,
      resolved,
      timestampMs: Date.now()
    });
    return true;
  }
  getSubstitutions() {
    return Array.from(this.substitutions.values());
  }
  clearSubstitutions() {
    this.substitutions.clear();
  }
};

// src/core/font-store.ts
var FONT_PREVIEW_VERSION = 2;
var DB_NAME = "osphoto-fonts-v1";
var DB_VERSION = 1;
var STORE_NAME = "fonts";
var FontStore = class {
  constructor() {
    this.dbPromise = null;
    this.memoryFallback = /* @__PURE__ */ new Map();
  }
  hasIndexedDb() {
    return typeof indexedDB !== "undefined" && indexedDB !== null && typeof indexedDB.open === "function";
  }
  open() {
    if (this.dbPromise != null) return this.dbPromise;
    if (!this.hasIndexedDb()) {
      this.dbPromise = Promise.resolve(null);
      return this.dbPromise;
    }
    this.dbPromise = new Promise((resolve) => {
      try {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        request.onupgradeneeded = () => {
          const db = request.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            const store = db.createObjectStore(STORE_NAME, { keyPath: "postScriptName" });
            store.createIndex("source", "source", { unique: false });
          }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => resolve(null);
        request.onblocked = () => resolve(null);
      } catch (_err) {
        resolve(null);
      }
    });
    return this.dbPromise;
  }
  async getFont(postScriptName) {
    const mem = this.memoryFallback.get(postScriptName);
    if (mem) return mem;
    const db = await this.open();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, "readonly");
        const req = tx.objectStore(STORE_NAME).get(postScriptName);
        req.onsuccess = () => {
          const rec = req.result ?? null;
          if (rec) this.memoryFallback.set(postScriptName, rec);
          resolve(rec);
        };
        req.onerror = () => resolve(null);
      } catch (_err) {
        resolve(null);
      }
    });
  }
  async putFont(record) {
    this.memoryFallback.set(record.postScriptName, record);
    const db = await this.open();
    if (!db) return true;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put(record);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
        tx.onabort = () => resolve(false);
      } catch (_err) {
        resolve(false);
      }
    });
  }
  async deleteFont(postScriptName) {
    this.memoryFallback.delete(postScriptName);
    const db = await this.open();
    if (!db) return true;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).delete(postScriptName);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
        tx.onabort = () => resolve(false);
      } catch (_err) {
        resolve(false);
      }
    });
  }
  async listFonts(source) {
    const db = await this.open();
    if (!db) {
      const all = Array.from(this.memoryFallback.values());
      return source ? all.filter((r) => r.source === source) : all;
    }
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, "readonly");
        const store = tx.objectStore(STORE_NAME);
        const req = source ? store.index("source").getAll(source) : store.getAll();
        req.onsuccess = () => {
          const rows = Array.isArray(req.result) ? req.result : [];
          for (const row of rows) {
            this.memoryFallback.set(row.postScriptName, row);
          }
          resolve(rows);
        };
        req.onerror = () => {
          const all = Array.from(this.memoryFallback.values());
          resolve(source ? all.filter((r) => r.source === source) : all);
        };
      } catch (_err) {
        const all = Array.from(this.memoryFallback.values());
        resolve(source ? all.filter((r) => r.source === source) : all);
      }
    });
  }
  async clearSource(source) {
    for (const [key, val] of this.memoryFallback.entries()) {
      if (val.source === source) this.memoryFallback.delete(key);
    }
    const db = await this.open();
    if (!db) return true;
    const rows = await this.listFonts(source);
    if (rows.length === 0) return true;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, "readwrite");
        const store = tx.objectStore(STORE_NAME);
        for (const row of rows) {
          store.delete(row.postScriptName);
        }
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
        tx.onabort = () => resolve(false);
      } catch (_err) {
        resolve(false);
      }
    });
  }
};
var sharedFontStore = new FontStore();

// src/core/keybindings.ts
var KEYBINDINGS_STORAGE_KEY = "_keybinds_v1";
var KEYBINDINGS_FORMAT_ID = "osphoto-keybindings-v1";
var KEY_SPECS = [
  // Letters
  ...Array.from({ length: 26 }, (_, idx) => {
    const ch = String.fromCharCode(65 + idx);
    return { canonical: ch, codes: ["Key" + ch] };
  }),
  // Digits
  ...Array.from({ length: 10 }, (_, idx) => {
    const d = String(idx);
    return { canonical: d, codes: ["Digit" + d, "Numpad" + d] };
  }),
  // Function keys
  ...Array.from({ length: 12 }, (_, idx) => {
    const f = "F" + String(idx + 1);
    return { canonical: f, codes: [f] };
  }),
  // Punctuation & symbols
  { canonical: "+", codes: ["NumpadAdd", "Equal"] },
  { canonical: "-", codes: ["NumpadSubtract", "Minus"] },
  { canonical: "[", codes: ["BracketLeft"] },
  { canonical: "]", codes: ["BracketRight"] },
  { canonical: ";", codes: ["Semicolon"] },
  { canonical: "'", codes: ["Quote"] },
  { canonical: ",", codes: ["Comma"] },
  { canonical: ".", codes: ["Period"] },
  { canonical: "/", codes: ["Slash", "NumpadDivide"] },
  { canonical: "\\", codes: ["Backslash", "IntlBackslash"] },
  { canonical: "`", codes: ["Backquote"] },
  // Special / navigation keys
  { canonical: "Enter", codes: ["Enter", "NumpadEnter"] },
  { canonical: "Backspace", codes: ["Backspace"] },
  { canonical: "Delete", codes: ["Delete"] },
  { canonical: "Tab", codes: ["Tab"] },
  { canonical: "Space", codes: ["Space"] },
  { canonical: "Escape", codes: ["Escape"] },
  { canonical: "Home", codes: ["Home"] },
  { canonical: "End", codes: ["End"] },
  { canonical: "PageUp", codes: ["PageUp"] },
  { canonical: "PageDown", codes: ["PageDown"] },
  { canonical: "Insert", codes: ["Insert"] },
  { canonical: "Left", codes: ["ArrowLeft"] },
  { canonical: "Right", codes: ["ArrowRight"] },
  { canonical: "Up", codes: ["ArrowUp"] },
  { canonical: "Down", codes: ["ArrowDown"] }
];
var CODE_TO_CANONICAL = /* @__PURE__ */ new Map();
var CANONICAL_TO_SPEC = /* @__PURE__ */ new Map();
for (const spec of KEY_SPECS) {
  CANONICAL_TO_SPEC.set(spec.canonical, spec);
  for (const code of spec.codes) {
    CODE_TO_CANONICAL.set(code, spec.canonical);
  }
}
var MODIFIER_CODES = /* @__PURE__ */ new Set([
  "ControlLeft",
  "ControlRight",
  "ShiftLeft",
  "ShiftRight",
  "AltLeft",
  "AltRight",
  "MetaLeft",
  "MetaRight",
  "OSLeft",
  "OSRight",
  "CapsLock",
  "NumLock",
  "ScrollLock",
  ""
]);
var KEY_TOKEN_ALIASES = {
  "=": { key: "+" },
  plus: { key: "+" },
  equal: { key: "+" },
  minus: { key: "-" },
  "{": { key: "[", impliedShift: true },
  "}": { key: "]", impliedShift: true },
  "<": { key: ",", impliedShift: true },
  ">": { key: ".", impliedShift: true },
  "?": { key: "/", impliedShift: true },
  del: { key: "Delete" },
  delete: { key: "Delete" },
  bksp: { key: "Backspace" },
  backspace: { key: "Backspace" },
  return: { key: "Enter" },
  enter: { key: "Enter" },
  esc: { key: "Escape" },
  escape: { key: "Escape" },
  tab: { key: "Tab" },
  space: { key: "Space" },
  spacebar: { key: "Space" },
  home: { key: "Home" },
  end: { key: "End" },
  pgup: { key: "PageUp" },
  pageup: { key: "PageUp" },
  pgdn: { key: "PageDown" },
  pagedown: { key: "PageDown" },
  ins: { key: "Insert" },
  insert: { key: "Insert" },
  left: { key: "Left" },
  arrowleft: { key: "Left" },
  right: { key: "Right" },
  arrowright: { key: "Right" },
  up: { key: "Up" },
  arrowup: { key: "Up" },
  down: { key: "Down" },
  arrowdown: { key: "Down" },
  backslash: { key: "\\" },
  slash: { key: "/" },
  backquote: { key: "`" },
  tilde: { key: "`", impliedShift: true },
  comma: { key: "," },
  period: { key: "." },
  semicolon: { key: ";" },
  quote: { key: "'" },
  bracketleft: { key: "[" },
  bracketright: { key: "]" },
  ff: { key: "F4" }
};
var BROWSER_RESERVED_REASONS = {
  "Ctrl+T": "Browser New Tab in web mode (native capture in desktop)",
  "Ctrl+W": "Browser Close Tab in web mode (native capture in desktop)",
  "Ctrl+N": "Browser New Window in web mode (native capture in desktop)",
  "Ctrl+Shift+N": "Browser New Private Window in web mode (native capture in desktop)",
  "Ctrl+Shift+T": "Browser Reopen Closed Tab in web mode (native capture in desktop)",
  "Ctrl+Tab": "Browser Next Tab in web mode (native capture in desktop)",
  "Ctrl+Shift+Tab": "Browser Previous Tab in web mode (native capture in desktop)",
  "Ctrl+Q": "Browser Quit in web mode (native capture in desktop)",
  "Ctrl+R": "Browser Reload in web mode (native capture in desktop)",
  "Ctrl+Shift+R": "Browser Hard Reload in web mode (native capture in desktop)",
  F11: "Browser Fullscreen in web mode (native capture in desktop)",
  F12: "Browser Developer Tools in web mode (native capture in desktop)",
  "Ctrl+1": "Browser Tab 1 in some browsers (native capture in desktop)",
  "Ctrl+2": "Browser Tab 2 in some browsers (native capture in desktop)",
  "Ctrl+3": "Browser Tab 3 in some browsers (native capture in desktop)",
  "Ctrl+4": "Browser Tab 4 in some browsers (native capture in desktop)",
  "Ctrl+5": "Browser Tab 5 in some browsers (native capture in desktop)",
  "Ctrl+6": "Browser Tab 6 in some browsers (native capture in desktop)",
  "Ctrl+7": "Browser Tab 7 in some browsers (native capture in desktop)",
  "Ctrl+8": "Browser Tab 8 in some browsers (native capture in desktop)",
  "Ctrl+9": "Browser Last Tab in some browsers (native capture in desktop)"
};
function isMacLikePlatform() {
  if (typeof navigator === "undefined") return false;
  const plat = (navigator.platform || "").toUpperCase();
  if (plat.indexOf("MAC") >= 0) return true;
  return (navigator.userAgent || "").toLowerCase().indexOf("mac") >= 0;
}
function buildCanonicalCombo(key, ctrl, alt, shift) {
  const spec = CANONICAL_TO_SPEC.get(key);
  if (!spec) return null;
  const parts = [];
  if (ctrl) parts.push("Ctrl");
  if (alt) parts.push("Alt");
  if (shift) parts.push("Shift");
  parts.push(spec.canonical);
  return parts.join("+");
}
function comboFromKeyEvent(code, ctrl, alt, shift) {
  if (!code || MODIFIER_CODES.has(code)) return null;
  const canonicalKey = CODE_TO_CANONICAL.get(code);
  if (!canonicalKey) return null;
  return buildCanonicalCombo(canonicalKey, ctrl, alt, shift);
}
function parseShortcutCombo(raw) {
  if (raw == null) return null;
  const trimmed = String(raw).trim();
  if (trimmed === "") return null;
  if (trimmed === "+") {
    const spec2 = CANONICAL_TO_SPEC.get("+");
    return { ctrl: false, alt: false, shift: false, key: "+", canonical: "+", codes: spec2.codes };
  }
  const tokens = [];
  let remainder = trimmed;
  while (remainder.length > 0) {
    const plusIdx = remainder.indexOf("+");
    if (plusIdx === -1) {
      const part = remainder.trim();
      if (part !== "") tokens.push(part);
      break;
    }
    const left = remainder.slice(0, plusIdx).trim();
    if (left !== "") tokens.push(left);
    remainder = remainder.slice(plusIdx + 1).trim();
    if (remainder === "") {
      tokens.push("+");
      break;
    }
    if (remainder.startsWith("+") && remainder.slice(1).trim() === "") {
      tokens.push("+");
      break;
    }
  }
  if (tokens.length === 0) return null;
  let ctrl = false;
  let alt = false;
  let shift = false;
  let mainKey = null;
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    const lower = tok.toLowerCase();
    const isLast = i === tokens.length - 1;
    if (!isLast || tokens.length > 1) {
      if (lower === "ctrl" || lower === "control" || lower === "cmd" || lower === "command" || lower === "meta") {
        ctrl = true;
        continue;
      }
      if (lower === "alt" || lower === "opt" || lower === "option") {
        alt = true;
        continue;
      }
      if (lower === "shift") {
        shift = true;
        continue;
      }
    }
    if (!isLast) return null;
    if (CANONICAL_TO_SPEC.has(tok)) {
      mainKey = tok;
    } else if (tok.length === 1 && CANONICAL_TO_SPEC.has(tok.toUpperCase())) {
      mainKey = tok.toUpperCase();
    } else if (/^f([1-9]|1[0-2])$/i.test(tok)) {
      mainKey = tok.toUpperCase();
    } else if (CODE_TO_CANONICAL.has(tok)) {
      mainKey = CODE_TO_CANONICAL.get(tok);
    } else if (KEY_TOKEN_ALIASES[lower]) {
      const alias = KEY_TOKEN_ALIASES[lower];
      mainKey = alias.key;
      if (alias.impliedShift) shift = true;
    } else {
      return null;
    }
  }
  if (!mainKey) return null;
  const spec = CANONICAL_TO_SPEC.get(mainKey);
  if (!spec) return null;
  const canonical = buildCanonicalCombo(spec.canonical, ctrl, alt, shift);
  if (!canonical) return null;
  return { ctrl, alt, shift, key: spec.canonical, canonical, codes: spec.codes };
}
function normalizeShortcutCombo(raw) {
  const parsed = parseShortcutCombo(raw);
  return parsed ? parsed.canonical : null;
}
function comboFromKeyDescriptors(entries) {
  if (entries == null) return null;
  if (typeof entries === "string") {
    return normalizeShortcutCombo(entries);
  }
  if (!Array.isArray(entries) || entries.length === 0) return null;
  let ctrl = false;
  let alt = false;
  let shift = false;
  let mainKey = null;
  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    if (typeof entry === "string") {
      const parsed = parseShortcutCombo(entry);
      if (parsed) {
        ctrl = ctrl || parsed.ctrl;
        alt = alt || parsed.alt;
        shift = shift || parsed.shift;
        mainKey = parsed.key;
      }
      continue;
    }
    if (entry === KeyboardState.CTRL || entry.VM === "Ctrl") {
      ctrl = true;
    } else if (entry === KeyboardState.ALT || entry.VM === "Alt") {
      alt = true;
    } else if (entry === KeyboardState.SHIFT || entry.VM === "Shift") {
      shift = true;
    } else if (entry.Ll && entry.Ll.length > 0) {
      const mapped = CODE_TO_CANONICAL.get(entry.Ll[0]);
      if (mapped) mainKey = mapped;
    } else if (entry.VM) {
      const parsed = parseShortcutCombo(entry.VM);
      if (parsed) {
        shift = shift || parsed.shift;
        mainKey = parsed.key;
      }
    }
  }
  if (!mainKey) return null;
  return buildCanonicalCombo(mainKey, ctrl, alt, shift);
}
function formatComboForDisplay(combo, isMac) {
  if (!combo) return "";
  const parsed = parseShortcutCombo(combo);
  if (!parsed) return combo;
  const mac = isMac !== void 0 ? isMac : isMacLikePlatform();
  const keyLabel = parsed.key;
  if (!parsed.ctrl && !parsed.alt && !parsed.shift) {
    return keyLabel;
  }
  if (mac) {
    const parts = [];
    if (parsed.alt) parts.push("⌥");
    if (parsed.shift) parts.push("⇧");
    if (parsed.ctrl) parts.push("⌘");
    parts.push(keyLabel);
    return parts.join(" ");
  }
  const mods = [];
  if (parsed.alt) mods.push("Alt");
  if (parsed.shift) mods.push("Shift");
  if (parsed.ctrl) mods.push("Ctrl");
  return mods.join("+") + "+" + keyLabel;
}
function getBrowserReservedWarning(combo) {
  if (typeof window !== "undefined" && window.osphotoDesktop?.isElectron === true) {
    return null;
  }
  const normalized = normalizeShortcutCombo(combo);
  if (!normalized) return null;
  return BROWSER_RESERVED_REASONS[normalized] ?? null;
}
var ALL_KEY_DESCRIPTORS = [
  KeyboardState.ENTER,
  KeyboardState.ESCAPE,
  KeyboardState.SPACE,
  KeyboardState.TAB,
  KeyboardState.HOME,
  KeyboardState.END,
  KeyboardState.ARROW_LEFT,
  KeyboardState.ARROW_UP,
  KeyboardState.ARROW_RIGHT,
  KeyboardState.ARROW_DOWN,
  KeyboardState.$s,
  KeyboardState.RK,
  KeyboardState.XB,
  KeyboardState.aCg,
  KeyboardState.BACKSPACE,
  KeyboardState.DELETE,
  KeyboardState.ash,
  KeyboardState.abF,
  KeyboardState.aEQ,
  KeyboardState.$S,
  KeyboardState.Xl,
  KeyboardState.kT,
  KeyboardState.y1,
  KeyboardState.o$,
  KeyboardState.m,
  KeyboardState.Xr,
  KeyboardState.ia,
  KeyboardState.HN,
  KeyboardState.E,
  KeyboardState.dx,
  KeyboardState.ib,
  KeyboardState.Kb,
  KeyboardState.xs,
  KeyboardState.Rd,
  KeyboardState.oT,
  KeyboardState.yn,
  KeyboardState.nV,
  KeyboardState._u,
  KeyboardState.Sz,
  KeyboardState.Jx,
  KeyboardState.qL,
  KeyboardState.J_,
  KeyboardState.ub,
  KeyboardState.e1,
  KeyboardState.U7,
  KeyboardState.Qf,
  KeyboardState.a45,
  KeyboardState.wH,
  KeyboardState.$b,
  KeyboardState.zZ,
  ...KeyboardState.DIGITS,
  KeyboardState.a8E,
  KeyboardState.a61,
  KeyboardState.aHC,
  KeyboardState.a9p,
  KeyboardState.a6X,
  KeyboardState.ahL,
  KeyboardState.aJZ,
  KeyboardState.a5W,
  KeyboardState.afQ,
  KeyboardState.aiw,
  KeyboardState.aL_,
  KeyboardState.ask
];
var CODE_TO_DESCRIPTOR = /* @__PURE__ */ new Map();
for (const desc of ALL_KEY_DESCRIPTORS) {
  for (const code of desc.Ll) {
    if (!CODE_TO_DESCRIPTOR.has(code)) {
      CODE_TO_DESCRIPTOR.set(code, desc);
    }
  }
}
function findKeyDescriptorForCode(code) {
  if (!code) return null;
  return CODE_TO_DESCRIPTOR.get(code) ?? null;
}
var NON_TEXT_INPUT_TYPES = /* @__PURE__ */ new Set([
  "button",
  "checkbox",
  "radio",
  "range",
  "submit",
  "reset",
  "color",
  "file",
  "image",
  "hidden"
]);
function isEditableTarget(target) {
  if (!target || typeof target !== "object") return false;
  const el = target;
  if (el.isContentEditable) return true;
  const tag = (el.tagName || "").toLowerCase();
  if (tag === "textarea") return true;
  if (tag === "input") {
    const typeAttr = (el.getAttribute ? el.getAttribute("type") : null) || "text";
    return !NON_TEXT_INPUT_TYPES.has(typeAttr.toLowerCase());
  }
  return false;
}
function dedupeNormalizedCombos(combos) {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (let i = 0; i < combos.length; i++) {
    const normalized = normalizeShortcutCombo(combos[i]);
    if (normalized && !seen.has(normalized)) {
      seen.add(normalized);
      out.push(normalized);
    }
  }
  return out;
}
function arraysEqual(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}
function normalizeMatchName(name) {
  return name.replace(/\u2026/g, "...").replace(/\.{3}$/, "").replace(/\s+/g, " ").trim().toLowerCase();
}
function decodeXmlEntities(text) {
  return text.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&apos;/g, "'");
}
function getDefaultStorage() {
  if (typeof window !== "undefined") {
    const winWithAppStorage = window;
    if (winWithAppStorage.appLocalStorage) return winWithAppStorage.appLocalStorage;
    try {
      if (window.localStorage) return window.localStorage;
    } catch {
      return null;
    }
  }
  return null;
}
var KeybindingManager = class {
  constructor() {
    this.actionsById = /* @__PURE__ */ new Map();
    this.actionOrder = [];
    this.preset = "osphoto";
    this.overrides = /* @__PURE__ */ new Map();
    this.listeners = /* @__PURE__ */ new Set();
    this.comboIndex = /* @__PURE__ */ new Map();
    this.indexDirty = true;
    this.recordingActive = false;
    this.storageLoaded = false;
  }
  registerAction(def) {
    const normalizedDef = {
      ...def,
      defaultBindings: dedupeNormalizedCombos(def.defaultBindings),
      photoshopBindings: def.photoshopBindings ? dedupeNormalizedCombos(def.photoshopBindings) : void 0
    };
    if (!this.actionsById.has(def.id)) {
      this.actionOrder.push(def.id);
    }
    this.actionsById.set(def.id, normalizedDef);
    this.indexDirty = true;
  }
  registerActions(defs) {
    for (let i = 0; i < defs.length; i++) {
      this.registerAction(defs[i]);
    }
  }
  updateActionLabel(id, label, group, menuPath) {
    const existing = this.actionsById.get(id);
    if (!existing) return;
    existing.label = label;
    if (group !== void 0) existing.group = group;
    if (menuPath !== void 0) existing.menuPath = menuPath;
  }
  getAction(id) {
    return this.actionsById.get(id);
  }
  getAllActions() {
    const out = [];
    for (let i = 0; i < this.actionOrder.length; i++) {
      const def = this.actionsById.get(this.actionOrder[i]);
      if (def) out.push(def);
    }
    return out;
  }
  getActionsByCategory(category) {
    const all = this.getAllActions();
    if (category === "all") return all;
    return all.filter((item) => item.category === category);
  }
  getPreset() {
    return this.preset;
  }
  isModifiedFromPreset() {
    for (const [id, overrideBindings] of this.overrides.entries()) {
      const def = this.actionsById.get(id);
      if (!def) {
        if (overrideBindings.length > 0) return true;
        continue;
      }
      if (!arraysEqual(overrideBindings, this.getDefaultBindings(id, this.preset))) {
        return true;
      }
    }
    return false;
  }
  getPresetDisplayName() {
    if (this.isModifiedFromPreset()) return "Custom";
    return this.preset === "photoshop" ? "Photoshop Classic" : "OSPhoto Defaults";
  }
  getDefaultBindings(id, preset) {
    const def = this.actionsById.get(id);
    if (!def) return [];
    const targetPreset = preset ?? this.preset;
    if (targetPreset === "photoshop" && def.photoshopBindings !== void 0) {
      return def.photoshopBindings.slice();
    }
    return def.defaultBindings.slice();
  }
  getBindings(id) {
    const override = this.overrides.get(id);
    if (override !== void 0) return override.slice();
    return this.getDefaultBindings(id, this.preset);
  }
  isActionCustomized(id) {
    const override = this.overrides.get(id);
    if (override === void 0) return false;
    return !arraysEqual(override, this.getDefaultBindings(id, this.preset));
  }
  getPrimaryBinding(id) {
    const bindings = this.getBindings(id);
    return bindings.length > 0 ? bindings[0] : null;
  }
  getPrimaryDisplayShortcut(id, isMac) {
    const primary = this.getPrimaryBinding(id);
    return primary ? formatComboForDisplay(primary, isMac) : "";
  }
  findConflicts(combo, excludeActionId) {
    const normalized = normalizeShortcutCombo(combo);
    if (!normalized) return [];
    const excludeDef = excludeActionId ? this.actionsById.get(excludeActionId) : void 0;
    const matches = this.matchActionsForCombo(normalized);
    const conflicts = [];
    for (let i = 0; i < matches.length; i++) {
      const candidate = matches[i];
      if (candidate.id === excludeActionId) continue;
      const isToolGroupShare = Boolean(
        excludeDef && excludeDef.category === "tools" && excludeDef.toolId != null && candidate.category === "tools" && candidate.toolId != null && excludeDef.toolGroupIndex != null && excludeDef.toolGroupIndex === candidate.toolGroupIndex
      );
      conflicts.push({
        actionId: candidate.id,
        label: candidate.label,
        category: candidate.category,
        group: candidate.group,
        isToolGroupShare
      });
    }
    return conflicts;
  }
  setBindings(id, combos, options) {
    const normalized = dedupeNormalizedCombos(combos);
    const resolveConflicts = options?.resolveConflicts ?? false;
    if (resolveConflicts) {
      for (let i = 0; i < normalized.length; i++) {
        const combo = normalized[i];
        const conflicts = this.findConflicts(combo, id);
        for (let c = 0; c < conflicts.length; c++) {
          this.removeBindingInternal(conflicts[c].actionId, combo);
        }
      }
    }
    this.setOverrideInternal(id, normalized);
    this.indexDirty = true;
    if (options?.persist !== false) this.saveToStorage();
    if (options?.notify !== false) this.emitChange();
    return normalized;
  }
  addBinding(id, combo, options) {
    const normalized = normalizeShortcutCombo(combo);
    if (!normalized) return this.getBindings(id);
    const current = this.getBindings(id);
    let next;
    if (options?.replacePrimary) {
      next = [normalized, ...current.filter((item) => item !== normalized)];
    } else {
      next = current.includes(normalized) ? current : [...current, normalized];
    }
    return this.setBindings(id, next, {
      resolveConflicts: options?.resolveConflicts ?? false,
      persist: options?.persist,
      notify: options?.notify
    });
  }
  removeBinding(id, combo, options) {
    const normalized = normalizeShortcutCombo(combo);
    if (!normalized) return this.getBindings(id);
    this.removeBindingInternal(id, normalized);
    this.indexDirty = true;
    if (options?.persist !== false) this.saveToStorage();
    if (options?.notify !== false) this.emitChange();
    return this.getBindings(id);
  }
  clearBindings(id, options) {
    this.setBindings(id, [], {
      resolveConflicts: false,
      persist: options?.persist,
      notify: options?.notify
    });
  }
  resetAction(id, options) {
    this.overrides.delete(id);
    this.indexDirty = true;
    if (options?.persist !== false) this.saveToStorage();
    if (options?.notify !== false) this.emitChange();
  }
  applyPreset(preset, options) {
    this.preset = preset;
    this.overrides.clear();
    this.indexDirty = true;
    if (options?.persist !== false) this.saveToStorage();
    if (options?.notify !== false) this.emitChange();
  }
  resetAll(options) {
    this.preset = "osphoto";
    this.overrides.clear();
    this.indexDirty = true;
    if (options?.persist !== false) this.saveToStorage();
    if (options?.notify !== false) this.emitChange();
  }
  matchActionsForCombo(combo) {
    const normalized = normalizeShortcutCombo(combo);
    if (!normalized) return [];
    if (this.indexDirty) this.rebuildComboIndex();
    const found = this.comboIndex.get(normalized);
    return found ? found.slice() : [];
  }
  matchActionsForKeyEvent(code, ctrl, alt, shift) {
    const combo = comboFromKeyEvent(code, ctrl, alt, shift);
    if (!combo) return { combo: null, exact: [], shiftCycleTools: [] };
    const exact = this.matchActionsForCombo(combo);
    let shiftCycleTools = [];
    if (exact.length === 0 && !ctrl && !alt && shift) {
      const baseCombo = comboFromKeyEvent(code, false, false, false);
      if (baseCombo) {
        shiftCycleTools = this.matchActionsForCombo(baseCombo).filter(
          (item) => item.category === "tools" && item.toolId != null
        );
      }
    }
    return { combo, exact, shiftCycleTools };
  }
  matchesAction(actionId, code, ctrl, alt, shift) {
    const combo = comboFromKeyEvent(code, ctrl, alt, shift);
    if (!combo) return false;
    return this.getBindings(actionId).includes(combo);
  }
  setRecordingActive(active) {
    this.recordingActive = active;
  }
  isRecordingActive() {
    return this.recordingActive;
  }
  subscribe(listener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
  loadFromStorage(storage, force = false) {
    if (this.storageLoaded && !force) return true;
    const store = storage !== void 0 ? storage : getDefaultStorage();
    if (!store) return false;
    this.storageLoaded = true;
    let raw = null;
    try {
      raw = store.getItem(KEYBINDINGS_STORAGE_KEY);
    } catch {
      return false;
    }
    if (!raw) return false;
    const res = this.importJson(raw, { persist: false, notify: false });
    return res.ok;
  }
  saveToStorage(storage) {
    const store = storage !== void 0 ? storage : getDefaultStorage();
    if (!store) return false;
    const payload = {
      format: KEYBINDINGS_FORMAT_ID,
      version: 1,
      preset: this.preset,
      overrides: {}
    };
    for (const [id, bindings] of this.overrides.entries()) {
      const def = this.actionsById.get(id);
      if (!def || !arraysEqual(bindings, this.getDefaultBindings(id, this.preset))) {
        payload.overrides[id] = bindings.slice();
      }
    }
    try {
      store.setItem(KEYBINDINGS_STORAGE_KEY, JSON.stringify(payload));
      return true;
    } catch {
      return false;
    }
  }
  exportJson() {
    const overridesObj = {};
    for (const [id, bindings] of this.overrides.entries()) {
      const def = this.actionsById.get(id);
      if (!def || !arraysEqual(bindings, this.getDefaultBindings(id, this.preset))) {
        overridesObj[id] = bindings.slice();
      }
    }
    const snapshot = {};
    for (let i = 0; i < this.actionOrder.length; i++) {
      const id = this.actionOrder[i];
      const def = this.actionsById.get(id);
      if (!def || def.readonlyDisplay) continue;
      snapshot[id] = this.getBindings(id);
    }
    return JSON.stringify(
      {
        format: KEYBINDINGS_FORMAT_ID,
        version: 1,
        preset: this.preset,
        overrides: overridesObj,
        bindings: snapshot
      },
      null,
      2
    );
  }
  importJson(jsonText, options) {
    let parsed;
    try {
      parsed = JSON.parse(jsonText);
    } catch {
      return {
        ok: false,
        importedCount: 0,
        skippedCount: 0,
        warnings: [],
        error: "Invalid JSON file."
      };
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {
        ok: false,
        importedCount: 0,
        skippedCount: 0,
        warnings: [],
        error: "Keybindings payload must be a JSON object."
      };
    }
    const obj = parsed;
    if (obj.format !== void 0 && obj.format !== KEYBINDINGS_FORMAT_ID) {
      return {
        ok: false,
        importedCount: 0,
        skippedCount: 0,
        warnings: [],
        error: "Unsupported keybindings format: " + String(obj.format)
      };
    }
    const nextPreset = obj.preset === "photoshop" ? "photoshop" : "osphoto";
    const sourceMap = obj.overrides && typeof obj.overrides === "object" && !Array.isArray(obj.overrides) ? obj.overrides : obj.bindings && typeof obj.bindings === "object" && !Array.isArray(obj.bindings) ? obj.bindings : null;
    if (!sourceMap) {
      return {
        ok: false,
        importedCount: 0,
        skippedCount: 0,
        warnings: [],
        error: "Missing overrides or bindings object."
      };
    }
    const warnings = [];
    let importedCount = 0;
    let skippedCount = 0;
    this.preset = nextPreset;
    this.overrides.clear();
    for (const [id, rawVal] of Object.entries(sourceMap)) {
      if (!Array.isArray(rawVal)) {
        skippedCount++;
        warnings.push("Skipped invalid entry for " + id);
        continue;
      }
      const validStrings = [];
      for (let i = 0; i < rawVal.length; i++) {
        if (typeof rawVal[i] !== "string") {
          skippedCount++;
          continue;
        }
        const norm = normalizeShortcutCombo(rawVal[i]);
        if (norm) {
          validStrings.push(norm);
        } else {
          skippedCount++;
          warnings.push("Ignored unrecognized shortcut '" + String(rawVal[i]) + "' for " + id);
        }
      }
      const deduped = dedupeNormalizedCombos(validStrings);
      const def = this.actionsById.get(id);
      if (!def || !arraysEqual(deduped, this.getDefaultBindings(id, this.preset))) {
        this.overrides.set(id, deduped);
      }
      importedCount++;
    }
    this.indexDirty = true;
    if (options?.persist !== false) this.saveToStorage();
    if (options?.notify !== false) this.emitChange();
    return { ok: true, importedCount, skippedCount, warnings };
  }
  importPhotoshopKys(xmlText, options) {
    if (!xmlText || xmlText.indexOf("<photoshop-keyboard-shortcuts") === -1) {
      return {
        ok: false,
        importedCount: 0,
        skippedCount: 0,
        warnings: [],
        error: "Not a valid Adobe Photoshop .kys XML file."
      };
    }
    const nameToActionIds = /* @__PURE__ */ new Map();
    const addLookup = (rawName, actionId) => {
      const key = normalizeMatchName(rawName);
      if (!key) return;
      const list = nameToActionIds.get(key) ?? [];
      if (!list.includes(actionId)) list.push(actionId);
      nameToActionIds.set(key, list);
    };
    for (let i = 0; i < this.actionOrder.length; i++) {
      const def = this.actionsById.get(this.actionOrder[i]);
      if (!def || def.readonlyDisplay) continue;
      addLookup(def.label, def.id);
      if (def.psCommandNames) {
        for (let k = 0; k < def.psCommandNames.length; k++) {
          addLookup(def.psCommandNames[k], def.id);
        }
      }
    }
    const warnings = [];
    let importedCount = 0;
    let skippedCount = 0;
    const commandRegex = /<command\b[^>]*\bname="([^"]+)"[^>]*>([\s\S]*?)<\/command>/gi;
    const shortcutTagRegex = /<shortcut>([^<]*)<\/shortcut>/gi;
    let cmdMatch;
    while ((cmdMatch = commandRegex.exec(xmlText)) !== null) {
      const cmdName = decodeXmlEntities(cmdMatch[1]);
      const inner = cmdMatch[2];
      const targetIds = nameToActionIds.get(normalizeMatchName(cmdName));
      if (!targetIds || targetIds.length === 0) {
        skippedCount++;
        continue;
      }
      const rawShortcuts = [];
      let scMatch;
      shortcutTagRegex.lastIndex = 0;
      while ((scMatch = shortcutTagRegex.exec(inner)) !== null) {
        const text = decodeXmlEntities(scMatch[1]).trim();
        if (text !== "") rawShortcuts.push(text);
      }
      const normalized = dedupeNormalizedCombos(rawShortcuts);
      for (let t = 0; t < targetIds.length; t++) {
        this.setOverrideInternal(targetIds[t], normalized);
      }
      importedCount++;
    }
    const toolRegex = /<tool\b[^>]*\bname="([^"]+)"[^>]*>([^<]*)<\/tool>/gi;
    let toolMatch;
    while ((toolMatch = toolRegex.exec(xmlText)) !== null) {
      const toolName = decodeXmlEntities(toolMatch[1]);
      const rawKey = decodeXmlEntities(toolMatch[2]).trim();
      const targetIds = nameToActionIds.get(normalizeMatchName(toolName));
      if (!targetIds || targetIds.length === 0) {
        skippedCount++;
        continue;
      }
      const normalized = rawKey === "" ? [] : dedupeNormalizedCombos([rawKey]);
      for (let t = 0; t < targetIds.length; t++) {
        this.setOverrideInternal(targetIds[t], normalized);
      }
      importedCount++;
    }
    if (importedCount === 0) {
      return {
        ok: false,
        importedCount: 0,
        skippedCount,
        warnings,
        error: "No matching OSPhoto commands or tools found in .kys file."
      };
    }
    this.indexDirty = true;
    if (options?.persist !== false) this.saveToStorage();
    if (options?.notify !== false) this.emitChange();
    return { ok: true, importedCount, skippedCount, warnings };
  }
  setOverrideInternal(id, normalized) {
    const def = this.actionsById.get(id);
    if (def && arraysEqual(normalized, this.getDefaultBindings(id, this.preset))) {
      this.overrides.delete(id);
    } else {
      this.overrides.set(id, normalized.slice());
    }
  }
  removeBindingInternal(id, normalizedCombo) {
    const current = this.getBindings(id);
    const next = current.filter((item) => item !== normalizedCombo);
    if (!arraysEqual(current, next)) {
      this.setOverrideInternal(id, next);
    }
  }
  rebuildComboIndex() {
    this.comboIndex.clear();
    for (let i = 0; i < this.actionOrder.length; i++) {
      const def = this.actionsById.get(this.actionOrder[i]);
      if (!def || def.readonlyDisplay) continue;
      const bindings = this.getBindings(def.id);
      for (let b = 0; b < bindings.length; b++) {
        const combo = bindings[b];
        const bucket = this.comboIndex.get(combo);
        if (bucket) bucket.push(def);
        else this.comboIndex.set(combo, [def]);
      }
    }
    this.indexDirty = false;
  }
  emitChange() {
    for (const listener of this.listeners) {
      listener();
    }
  }
};
var keybindingManager = new KeybindingManager();

// src/core/util-namespace.ts
function utilBase() {
}
var util = utilBase;
util.ayT = {};
util.LZ = {};
util.featureAlignSolver = {};
util.pixelCompositor = {};
export {
  AppEvent,
  AppMessages,
  BUNDLED_FALLBACK_FAMILIES,
  BUNDLED_FONT_PREVIEWS,
  BundledFontProvider,
  ByteBufferWriter,
  DEFAULT_UNIVERSAL_FONT,
  EventDispatcher,
  FONT_PREVIEW_VERSION,
  FontProviderRegistry,
  FontStore,
  GOOGLE_FONT_LOCATION_PREFIX,
  GoogleFontsProvider,
  IMPORTED_FONT_LOCATION_PREFIX,
  ImportedFontProvider,
  KEYBINDINGS_FORMAT_ID,
  KEYBINDINGS_STORAGE_KEY,
  KeybindingManager,
  KeyboardState,
  LOCAL_FONT_LOCATION,
  LocalSystemFontProvider,
  Matrix2D,
  OPT_IN_GOOGLE_FONTS_CATALOG,
  PANEL_IDS,
  Point,
  Rect,
  TOOL_PRESETS_STORAGE_KEY,
  binaryReader,
  bufferToBase64,
  buildCanonicalCombo,
  buildGoogleFontWoffUrl,
  buildGuidePointGroups,
  classifyFontStyleFlags,
  clearSavedToolPresets,
  clipboardWriteBridge,
  cloneDescriptorWithColorOption,
  comboFromKeyDescriptors,
  comboFromKeyEvent,
  contextMenuCtorBridge,
  downloadBufferBridge,
  encodeGoogleFontLocation,
  exportFormatLoadBridge,
  filterEditorPanelBridge,
  findKeyDescriptorForCode,
  formatByteSize,
  formatComboForDisplay,
  formatToolPresetDescriptorJson,
  formatToolPresetTooltip,
  getBrowserReservedWarning,
  getToolClassDisplayName,
  hasCompleteSettings,
  isEditableTarget,
  isMacLikePlatform,
  isQuickMaskAction,
  keybindingManager,
  loadRemoteFileBridge,
  loadSavedToolPresets,
  localSettings,
  localizationTable,
  normalizeShortcutCombo,
  parseShortcutCombo,
  parseToolPresetDescriptorJson,
  pickExistingBundledFallback,
  productVariant,
  registerToolRegistryBridge,
  saveToolPresets,
  setClipboardWriteBridge,
  setContextMenuCtorBridge,
  setDownloadBufferBridge,
  setExportFormatLoadBridge,
  setFilterEditorPanelBridge,
  setLoadRemoteFileBridge,
  sharedFontStore,
  summarizeToolPreset,
  toolRegistryBridge,
  util,
  validateToolPresetDescriptor,
  writeTransformMatrix
};
