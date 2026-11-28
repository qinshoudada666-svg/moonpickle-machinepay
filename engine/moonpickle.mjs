var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPC28internal7strconv9FloatInfo(param0, param1, param2) {
  this.mantissa_bits = param0;
  this.exponent_bits = param1;
  this.bias = param2;
}
function _M0TP320qinshoudada666_2dsvg10moonpickle5types12DecodeLimits(param0, param1, param2, param3, param4, param5) {
  this.max_ops = param0;
  this.max_stack_depth = param1;
  this.max_memo_entries = param2;
  this.max_bytes_len = param3;
  this.max_container_items = param4;
  this.max_nesting_depth = param5;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg5NoArg() {}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg5NoArg.prototype.$tag = 0;
var _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg5NoArg__ = new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg5NoArg();
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg6IntArg(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg6IntArg.prototype.$tag = 1;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg9UInt64Arg(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg9UInt64Arg.prototype.$tag = 2;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg9BigIntArg(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg9BigIntArg.prototype.$tag = 3;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg8FloatArg(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg8FloatArg.prototype.$tag = 4;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg7BoolArg(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg7BoolArg.prototype.$tag = 5;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg6StrArg(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg6StrArg.prototype.$tag = 6;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg8BytesArg(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg8BytesArg.prototype.$tag = 7;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg7PairArg(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg7PairArg.prototype.$tag = 8;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value5PNone() {}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value5PNone.prototype.$tag = 0;
var _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value5PNone__ = new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value5PNone();
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value5PBool(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value5PBool.prototype.$tag = 1;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value4PInt(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value4PInt.prototype.$tag = 2;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value6PFloat(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value6PFloat.prototype.$tag = 3;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value4PStr(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value4PStr.prototype.$tag = 4;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value6PBytes(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value6PBytes.prototype.$tag = 5;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value10PByteArray(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value10PByteArray.prototype.$tag = 6;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value5PList(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value5PList.prototype.$tag = 7;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value6PTuple(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value6PTuple.prototype.$tag = 8;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value5PDict(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value5PDict.prototype.$tag = 9;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value4PSet(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value4PSet.prototype.$tag = 10;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value10PFrozenSet(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value10PFrozenSet.prototype.$tag = 11;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value7PGlobal(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value7PGlobal.prototype.$tag = 12;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value12PStackGlobal(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value12PStackGlobal.prototype.$tag = 13;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value4PExt(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value4PExt.prototype.$tag = 14;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value7PPersId(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value7PPersId.prototype.$tag = 15;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value16POutOfBandBuffer(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value16POutOfBandBuffer.prototype.$tag = 16;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value7PReduce(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value7PReduce.prototype.$tag = 17;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value7PNewObj(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value7PNewObj.prototype.$tag = 18;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value9PNewObjEx(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value9PNewObjEx.prototype.$tag = 19;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value5PInst(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value5PInst.prototype.$tag = 20;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value4PObj(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value4PObj.prototype.$tag = 21;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value6PBuild(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value6PBuild.prototype.$tag = 22;
function _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value8PMemoRef(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value8PMemoRef.prototype.$tag = 23;
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal4Atom(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal4Atom.prototype.$tag = 0;
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal8TupleVal(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal8TupleVal.prototype.$tag = 1;
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal12FrozenSetVal(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal12FrozenSetVal.prototype.$tag = 2;
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal7HeapRef(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal7HeapRef.prototype.$tag = 3;
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal14StackGlobalVal(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal14StackGlobalVal.prototype.$tag = 4;
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal9PersIdVal(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal9PersIdVal.prototype.$tag = 5;
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal9ReduceVal(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal9ReduceVal.prototype.$tag = 6;
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal9NewObjVal(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal9NewObjVal.prototype.$tag = 7;
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal11NewObjExVal(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal11NewObjExVal.prototype.$tag = 8;
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal7InstVal(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal7InstVal.prototype.$tag = 9;
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal6ObjVal(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal6ObjVal.prototype.$tag = 10;
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal8BuildVal(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal8BuildVal.prototype.$tag = 11;
var _M0FPB22uint64__to__string__js = (num, radix) => num.toString(radix);
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
var _M0FPB21int64__to__string__js = (num, radix) => BigInt.asIntN(64, num).toString(radix);
function _M0TPB4IterGUsRPC14json4JsonEE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $makebytes(a, b) {
  const arr = new Uint8Array(a);
  if (b !== 0) {
    arr.fill(b);
  }
  return arr;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB5ArrayGRPC14json4JsonE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB3MapGsiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGibE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsbE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGibE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
var $bytes_literal$0 = new Uint8Array();
function _M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error60moonbitlang_2fcore_2fencoding_2futf8_2eMalformed_2eMalformed(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error60moonbitlang_2fcore_2fencoding_2futf8_2eMalformed_2eMalformed.prototype.$tag = 14;
function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 13;
function _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eUnexpectedEof(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eUnexpectedEof.prototype.$tag = 12;
function _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eUnknownOpcode(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eUnknownOpcode.prototype.$tag = 11;
function _M0DTPC15error5Error73qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidProtocol(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error73qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidProtocol.prototype.$tag = 10;
function _M0DTPC15error5Error73qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArgument(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTPC15error5Error73qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArgument.prototype.$tag = 9;
function _M0DTPC15error5Error69qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidUtf8(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error69qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidUtf8.prototype.$tag = 8;
function _M0DTPC15error5Error72qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eStackUnderflow(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error72qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eStackUnderflow.prototype.$tag = 7;
function _M0DTPC15error5Error69qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eMissingMark(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error69qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eMissingMark.prototype.$tag = 6;
function _M0DTPC15error5Error69qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eMissingMemo(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error69qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eMissingMemo.prototype.$tag = 5;
function _M0DTPC15error5Error74qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidStackType(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTPC15error5Error74qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidStackType.prototype.$tag = 4;
function _M0DTPC15error5Error69qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eMissingStop(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error69qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eMissingStop.prototype.$tag = 3;
function _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eLimitExceeded(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eLimitExceeded.prototype.$tag = 2;
function _M0DTPC15error5Error75qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eEncodeUnsupported(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error75qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eEncodeUnsupported.prototype.$tag = 1;
function _M0DTPC15error5Error72qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArchive(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error72qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArchive.prototype.$tag = 0;
function _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGlRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGlRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGdRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv6Number(param0, param1, param2, param3) {
  this.exponent = param0;
  this.mantissa = param1;
  this.negative = param2;
  this.many_digits = param3;
}
function _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $i64_clz(a) {
  a = BigInt.asUintN(64, a);
  if (a === 0n) return 64;
  const hi = Number(a >> 32n);
  if (hi !== 0) {
    return Math.clz32(hi);
  }
  return 32 + Math.clz32(Number(a & 0xffffffffn));
}
function _M0DTPC16result6ResultGlRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGlRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGlRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv12EiselProduct(param0, param1) {
  this.lo = param0;
  this.hi = param1;
}
function _M0TPC28internal7strconv7Decimal(param0, param1, param2, param3, param4, param5) {
  this.digits = param0;
  this.digits_num = param1;
  this.decimal_point = param2;
  this.negative = param3;
  this.truncated = param4;
  this.overflowed = param5;
}
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64_u(a) {
  return Number(a);
}
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function _M0DTPC14json4Json4Null() {}
_M0DTPC14json4Json4Null.prototype.$tag = 0;
function _M0DTPC14json4Json4True() {}
_M0DTPC14json4Json4True.prototype.$tag = 1;
var _M0DTPC14json4Json4True__ = new _M0DTPC14json4Json4True();
function _M0DTPC14json4Json5False() {}
_M0DTPC14json4Json5False.prototype.$tag = 2;
var _M0DTPC14json4Json5False__ = new _M0DTPC14json4Json5False();
function _M0DTPC14json4Json6Number(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json4Json6Number.prototype.$tag = 3;
function _M0DTPC14json4Json6String(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6String.prototype.$tag = 4;
function _M0DTPC14json4Json5Array(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json5Array.prototype.$tag = 5;
function _M0DTPC14json4Json6Object(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6Object.prototype.$tag = 6;
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRPC14json10WriteFrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json10WriteFrame5Array(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame5Array.prototype.$tag = 0;
function _M0DTPC14json10WriteFrame6Object(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame6Object.prototype.$tag = 1;
var _M0FPC28encoding4utf816decode__utf8__js = ((preserveBOMDecoder, dropBOMDecoder) => function(bytes, start, len, preserveBOM) {
   try {
     const end = start + len;
     const slice = bytes.subarray(start, end);
     const decoder = preserveBOM ? preserveBOMDecoder : dropBOMDecoder;
     return [decoder.decode(slice)];
   } catch (_) {
     return [];
   }
 })(
   new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }),
   new TextDecoder("utf-8", { fatal: true, ignoreBOM: false }),
 );
var _M0FPC28encoding4utf823decode__utf8__lossy__js = ((preserveBOMDecoder, dropBOMDecoder) => function(bytes, start, len, preserveBOM) {
   const end = start + len;
   const slice = bytes.subarray(start, end);
   const decoder = preserveBOM ? preserveBOMDecoder : dropBOMDecoder;
   return decoder.decode(slice);
 })(
   new TextDecoder("utf-8", { ignoreBOM: true }),
   new TextDecoder("utf-8", { ignoreBOM: false }),
 );
function _M0TPC15bytes9BytesView(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGsRPC28encoding4utf89MalformedE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC28encoding4utf89MalformedE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRPC28encoding4utf89MalformedE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC28encoding4utf89MalformedE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPC16bigint6BigIntRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16bigint6BigIntRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16bigint6BigIntRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16bigint6BigIntRPB7FailureE2Ok.prototype.$tag = 1;
function $i32_ctz(a) {
  a >>>= 0;
  if (a === 0) return 32;
  a &= -a;
  return 31 - Math.clz32(a);
}
var _M0MPC16bigint6BigInt9from__int = (x) => BigInt(x);
function _M0DTPC16result6ResultGRPC16bigint6BigIntRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16bigint6BigIntRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16bigint6BigIntRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16bigint6BigIntRPC15error5ErrorE2Ok.prototype.$tag = 1;
var _M0MPC16bigint6BigInt17js__parse__string = (str, start, end, base, some, none) => {
  try {
    if (base === 10) {
      const input = start === 0 && end === str.length ? str : str.slice(start, end);
      return some(BigInt(input));
    }
    const negative = str.charCodeAt(start) === 45;
    const digits = str.slice(negative ? start + 1 : start, end);
    const prefix = base === 2 ? "0b" : base === 8 ? "0o" : "0x";
    const value = BigInt(prefix + digits);
    return some(negative ? -value : value);
  } catch (_) {
    return none;
  }
};
function _M0DTPC16option6OptionGRPC16bigint6BigIntE4None() {}
_M0DTPC16option6OptionGRPC16bigint6BigIntE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRPC16bigint6BigIntE4None__ = new _M0DTPC16option6OptionGRPC16bigint6BigIntE4None();
function _M0DTPC16option6OptionGRPC16bigint6BigIntE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRPC16bigint6BigIntE4Some.prototype.$tag = 1;
var _M0MPC16bigint6BigInt21js__to__string__radix = (x, radix) => x.toString(radix);
var _M0FPC16bigint4hex2 = (x) => x.toString(16).padStart(2, '0');
var _M0MPC16bigint6BigInt12op__neg__ffi = (x) => -x;
var _M0MPC16bigint6BigInt12op__add__ffi = (x, y) => x + y;
var _M0MPC16bigint6BigInt12op__sub__ffi = (x, y) => x - y;
var _M0MPC16bigint6BigInt12op__mul__ffi = (x, y) => x * y;
var _M0MPC16bigint6BigInt7js__shl = (x, y) => x << BigInt(y);
var _M0MPC16bigint6BigInt7js__shr = (x, y) => x >> BigInt(y);
var _M0MPC16bigint6BigInt7js__lor = (x, y) => x | y;
var _M0MPC16bigint6BigInt8to__uint = (x) => Number(BigInt.asUintN(32, x)) | 0;
function _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchiveRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchiveRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchiveRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchiveRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle7archive8ZipEntryE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP320qinshoudada666_2dsvg10moonpickle7archive8ZipEntry(param0, param1, param2, param3, param4, param5, param6) {
  this.name = param0;
  this.compression_method = param1;
  this.crc32 = param2;
  this.compressed_size = param3;
  this.uncompressed_size = param4;
  this.local_header_offset = param5;
  this.data_offset = param6;
}
function _M0TP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchive(param0, param1, param2, param3) {
  this.entries = param0;
  this.leading_bytes = param1;
  this.trailing_bytes = param2;
  this.anomalies = param3;
}
function _M0DTPC16result6ResultGRPC15bytes9BytesViewRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC15bytes9BytesViewRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC15bytes9BytesViewRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC15bytes9BytesViewRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGsRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGyE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGyE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGRPC16bigint6BigIntRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16bigint6BigIntRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16bigint6BigIntRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16bigint6BigIntRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGdRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGURPC15bytes9BytesViewiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURPC15bytes9BytesViewiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGURPC15bytes9BytesViewiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURPC15bytes9BytesViewiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGUsiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUsiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUsiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUsiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGUdiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUdiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUdiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUdiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGUjiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUjiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUjiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUjiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGUiiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUiiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUiiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGUmiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUmiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUmiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUmiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle5codec13DecodedStreamRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle5codec13DecodedStreamRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle5codec13DecodedStreamRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle5codec13DecodedStreamRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle5types11InstructionE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP320qinshoudada666_2dsvg10moonpickle5types11Instruction(param0, param1, param2, param3, param4) {
  this.offset = param0;
  this.length = param1;
  this.opcode = param2;
  this.arg = param3;
  this.proto = param4;
}
function _M0TP320qinshoudada666_2dsvg10moonpickle5codec13DecodedStream(param0, param1, param2, param3, param4, param5) {
  this.instructions = param0;
  this.declared_protocol = param1;
  this.highest_protocol = param2;
  this.bytes_consumed = param3;
  this.trailing_bytes = param4;
  this.frame_count = param5;
}
function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGURP320qinshoudada666_2dsvg10moonpickle5types5ValueRP320qinshoudada666_2dsvg10moonpickle5types5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok.prototype.$tag = 1;
function _M0TPC13ref3RefGbE(param0) {
  this.val = param0;
}
function _M0TPB9ArrayViewGUibEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP320qinshoudada666_2dsvg10moonpickle2vm10TraceEvent(param0, param1, param2, param3, param4) {
  this.offset = param0;
  this.opcode = param1;
  this.kind = param2;
  this.expr = param3;
  this.discarded = param4;
}
function _M0TPB5ArrayGRPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm7HeapObjE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm10TraceEventE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind12GlobalImport(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind12GlobalImport.prototype.$tag = 0;
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind18DynamicStackGlobal() {}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind18DynamicStackGlobal.prototype.$tag = 1;
var _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind18DynamicStackGlobal__ = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind18DynamicStackGlobal();
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind10CallReduce() {}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind10CallReduce.prototype.$tag = 2;
var _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind10CallReduce__ = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind10CallReduce();
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind10CallNewObj() {}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind10CallNewObj.prototype.$tag = 3;
var _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind10CallNewObj__ = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind10CallNewObj();
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind12CallNewObjEx() {}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind12CallNewObjEx.prototype.$tag = 4;
var _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind12CallNewObjEx__ = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind12CallNewObjEx();
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind8CallInst(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind8CallInst.prototype.$tag = 5;
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind7CallObj() {}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind7CallObj.prototype.$tag = 6;
var _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind7CallObj__ = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind7CallObj();
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind10ApplyBuild() {}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind10ApplyBuild.prototype.$tag = 7;
var _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind10ApplyBuild__ = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind10ApplyBuild();
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind11ExtRegistry(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind11ExtRegistry.prototype.$tag = 8;
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind14PersistentLoad() {}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind14PersistentLoad.prototype.$tag = 9;
var _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind14PersistentLoad__ = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind14PersistentLoad();
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind15OutOfBandBuffer(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind15OutOfBandBuffer.prototype.$tag = 10;
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm7HeapObj5HList(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm7HeapObj5HList.prototype.$tag = 0;
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm7HeapObj5HDict(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm7HeapObj5HDict.prototype.$tag = 1;
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm7HeapObj4HSet(param0) {
  this._0 = param0;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm7HeapObj4HSet.prototype.$tag = 2;
function _M0DTP320qinshoudada666_2dsvg10moonpickle2vm7HeapObj7HMutObj(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle2vm7HeapObj7HMutObj.prototype.$tag = 3;
function _M0TPB5ArrayGURP320qinshoudada666_2dsvg10moonpickle2vm5VmValRP320qinshoudada666_2dsvg10moonpickle2vm5VmValEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle2vm10ExecResultRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle2vm10ExecResultRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle2vm10ExecResultRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle2vm10ExecResultRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok.prototype.$tag = 1;
function _M0TP320qinshoudada666_2dsvg10moonpickle2vm10ExecResult(param0, param1, param2, param3, param4, param5, param6) {
  this.value = param0;
  this.stream = param1;
  this.events = param2;
  this.memo_count = param3;
  this.max_stack_depth = param4;
  this.cycle_detected = param5;
  this.discarded_call_count = param6;
}
function _M0TPB5ArrayGlE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP320qinshoudada666_2dsvg10moonpickle2vm16TensorDescriptor(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.name = param0;
  this.storage_type = param1;
  this.storage_key = param2;
  this.device = param3;
  this.storage_numel = param4;
  this.storage_offset = param5;
  this.shape = param6;
  this.stride = param7;
  this.requires_grad = param8;
}
function _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm16TensorDescriptorE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP320qinshoudada666_2dsvg10moonpickle7scanner7Finding(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.rule_id = param0;
  this.severity = param1;
  this.offset = param2;
  this.opcode = param3;
  this.title = param4;
  this.detail = param5;
  this.expression = param6;
  this.source_entry = param7;
}
function _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle7scanner7FindingE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle7scanner10ScanReportRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle7scanner10ScanReportRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle7scanner10ScanReportRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle7scanner10ScanReportRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok.prototype.$tag = 1;
function _M0TP320qinshoudada666_2dsvg10moonpickle7scanner10ScanReport(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this.verdict = param0;
  this.risk_score = param1;
  this.protocol = param2;
  this.is_archive = param3;
  this.streams_scanned = param4;
  this.instruction_count = param5;
  this.cycle_detected = param6;
  this.globals_found = param7;
  this.findings = param8;
  this.tensors = param9;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP320qinshoudada666_2dsvg10moonpickle7scanner6Policy10StrictData() {}
_M0DTP320qinshoudada666_2dsvg10moonpickle7scanner6Policy10StrictData.prototype.$tag = 0;
var _M0DTP320qinshoudada666_2dsvg10moonpickle7scanner6Policy10StrictData__ = new _M0DTP320qinshoudada666_2dsvg10moonpickle7scanner6Policy10StrictData();
function _M0DTP320qinshoudada666_2dsvg10moonpickle7scanner6Policy11PyTorchSafe() {}
_M0DTP320qinshoudada666_2dsvg10moonpickle7scanner6Policy11PyTorchSafe.prototype.$tag = 1;
var _M0DTP320qinshoudada666_2dsvg10moonpickle7scanner6Policy11PyTorchSafe__ = new _M0DTP320qinshoudada666_2dsvg10moonpickle7scanner6Policy11PyTorchSafe();
function _M0DTP320qinshoudada666_2dsvg10moonpickle7scanner6Policy9NumPySafe() {}
_M0DTP320qinshoudada666_2dsvg10moonpickle7scanner6Policy9NumPySafe.prototype.$tag = 2;
var _M0DTP320qinshoudada666_2dsvg10moonpickle7scanner6Policy9NumPySafe__ = new _M0DTP320qinshoudada666_2dsvg10moonpickle7scanner6Policy9NumPySafe();
function _M0DTP320qinshoudada666_2dsvg10moonpickle7scanner6Policy6Custom(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP320qinshoudada666_2dsvg10moonpickle7scanner6Policy6Custom.prototype.$tag = 3;
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPB4Iter4nextN6constrS566GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4nextN6constrS567GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4IterN6constrS578GUsRPC14json4JsonEE = 0;
var _M0FPC16double14not__a__number = $i64_reinterpret_f64(9221120237041090561n);
var _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
var _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
var _M0FPC28internal7strconv14base__err__str = "invalid base";
var _M0FPC28internal7strconv15range__err__str = "value out of range";
var _M0FPC28internal7strconv16syntax__err__str = "invalid syntax";
var _M0FPC28internal7strconv17min__19digit__int = 1000000000000000000n;
var _M0FPC28internal7strconv27eisel__lemire__pow10__table = [18054884314459144840n, 1671618768450675795n, 11284302696536965525n, 1044761730281672372n, 14105378370671206906n, 5917638181279478369n, 17631722963339008632n, 16620419763454123769n, 11019826852086880395n, 10387762352158827356n, 13774783565108600494n, 8373016921771146291n, 17218479456385750618n, 1242899115359157055n, 10761549660241094136n, 5388497965526861063n, 13451937075301367670n, 6735622456908576329n, 16814921344126709587n, 17642900107990496220n, 10509325840079193492n, 8720969558280366185n, 13136657300098991865n, 10901211947850457732n, 16420821625123739831n, 18238200953240460069n, 10263013515702337394n, 18316404623416369399n, 12828766894627921743n, 13672133742415685941n, 16035958618284902179n, 12478481159592219522n, 10022474136428063862n, 5493207715531443249n, 12528092670535079827n, 16089881681269079869n, 15660115838168849784n, 15500666083158961933n, 9787572398855531115n, 9687916301974351208n, 12234465498569413894n, 7498209359040551106n, 15293081873211767368n, 149389661945913074n, 9558176170757354605n, 93368538716195671n, 11947720213446693256n, 4728396691822632493n, 14934650266808366570n, 5910495864778290617n, 9334156416755229106n, 8305745933913819539n, 11667695520944036383n, 1158810380537498616n, 14584619401180045478n, 15283571030954036982n, 18230774251475056848n, 9881091751837770420n, 11394233907171910530n, 6175682344898606512n, 14242792383964888162n, 16942974967978033949n, 17803490479956110203n, 11955346673117766628n, 11127181549972568877n, 5166248661484910190n, 13908976937465711096n, 11069496845283525642n, 17386221171832138870n, 13836871056604407053n, 10866388232395086794n, 4036358391950366504n, 13582985290493858492n, 14268820026792733938n, 16978731613117323115n, 17836025033490917422n, 10611707258198326947n, 8841672636718129437n, 13264634072747908684n, 6440404777470273892n, 16580792590934885855n, 8050505971837842365n, 10362995369334303659n, 11949095260039733334n, 12953744211667879574n, 10324683056622278764n, 16192180264584849468n, 3682481783923072647n, 10120112665365530917n, 11524923151806696212n, 12650140831706913647n, 571095884476206553n, 15812676039633642058n, 14548927910877421904n, 9882922524771026286n, 13704765962725776594n, 12353653155963782858n, 7907585416552444934n, 15442066444954728573n, 661109733835780360n, 9651291528096705358n, 2719036592861056677n, 12064114410120881697n, 12622167777931096654n, 15080143012651102122n, 1942651667131707105n, 9425089382906938826n, 5825843310384704845n, 11781361728633673532n, 16505676174835656864n, 14726702160792091916n, 2185351144835019464n, 18408377700990114895n, 2731688931043774330n, 11505236063118821809n, 8624834609543440812n, 14381545078898527261n, 15392729280356688919n, 17976931348623159077n, 5405853545163697437n, 11235582092889474423n, 5684501474941004850n, 14044477616111843029n, 2493940825248868159n, 17555597020139803786n, 7729112049988473103n, 10972248137587377366n, 9442381049670183593n, 13715310171984221708n, 2579604275232953683n, 17144137714980277135n, 3224505344041192104n, 10715086071862673209n, 8932844867666826921n, 13393857589828341511n, 15777742103010921555n, 16742321987285426889n, 15110491610336264040n, 10463951242053391806n, 2526528228819083169n, 13079939052566739757n, 12381532322878629770n, 16349923815708424697n, 1641857348316123500n, 10218702384817765435n, 12555375888766046947n, 12773377981022206794n, 11082533842530170780n, 15966722476277758493n, 4629795266307937667n, 9979201547673599058n, 5199465050656154994n, 12474001934591998822n, 15722703350174969551n, 15592502418239998528n, 10430007150863936130n, 9745314011399999080n, 6518754469289960081n, 12181642514249998850n, 8148443086612450102n, 15227053142812498563n, 962181821410786819n, 9516908214257811601n, 16742264702877599426n, 11896135267822264502n, 7092772823314835570n, 14870169084777830627n, 18089338065998320271n, 9293855677986144142n, 8999993282035256217n, 11617319597482680178n, 2026619565689294464n, 14521649496853350222n, 11756646493966393888n, 18152061871066687778n, 5472436080603216552n, 11345038669416679861n, 8031958568804398249n, 14181298336770849826n, 14651634229432885715n, 17726622920963562283n, 9091170749936331336n, 11079139325602226427n, 3376138709496513133n, 13848924157002783033n, 18055231442152805128n, 17311155196253478792n, 8733981247408842698n, 10819471997658424245n, 5458738279630526686n, 13524339997073030306n, 11435108867965546262n, 16905424996341287883n, 5070514048102157020n, 10565890622713304927n, 863228270850154185n, 13207363278391631158n, 14914093393844856443n, 16509204097989538948n, 9419244705451294746n, 10318252561243461842n, 15110399977761835024n, 12897815701554327303n, 9664627935347517973n, 16122269626942909129n, 7469098900757009562n, 10076418516839318205n, 16197401859041600736n, 12595523146049147757n, 6411694268519837208n, 15744403932561434696n, 12626303854077184414n, 9840252457850896685n, 7891439908798240259n, 12300315572313620856n, 14475985904425188227n, 15375394465392026070n, 18094982380531485284n, 9609621540870016294n, 6697677969404790399n, 12012026926087520367n, 17595469498610763806n, 15015033657609400459n, 17382650854836066854n, 9384396036005875287n, 8558313775058847832n, 11730495045007344109n, 6086206200396171886n, 14663118806259180136n, 12219443768922602761n, 18328898507823975170n, 15274304711153253452n, 11455561567389984481n, 14158126462898171311n, 14319451959237480602n, 3862600023340550427n, 17899314949046850752n, 14051622066030463842n, 11187071843154281720n, 8782263791269039901n, 13983839803942852150n, 10977829739086299876n, 17479799754928565188n, 4498915137003099037n, 10924874846830353242n, 12035193997481712706n, 13656093558537941553n, 5820620459997365075n, 17070116948172426941n, 11887461593424094248n, 10668823092607766838n, 9735506505103752857n, 13336028865759708548n, 2946011094524915263n, 16670036082199635685n, 3682513868156144079n, 10418772551374772303n, 4607414176811284001n, 13023465689218465379n, 1147581702586717097n, 16279332111523081723n, 15269535183515560084n, 10174582569701926077n, 7237616480483531100n, 12718228212127407596n, 13658706619031801779n, 15897785265159259495n, 17073383273789752224n, 9936115790724537184n, 17588393573759676996n, 12420144738405671481n, 3538747893490044629n, 15525180923007089351n, 9035120885289943691n, 9703238076879430844n, 12564479580947296663n, 12129047596099288555n, 15705599476184120828n, 15161309495124110694n, 15020313326802763131n, 9475818434452569184n, 4776009810824339053n, 11844773043065711480n, 5970012263530423816n, 14805966303832139350n, 7462515329413029771n, 9253728939895087094n, 52386062455755702n, 11567161174868858867n, 9288854614924470436n, 14458951468586073584n, 6999382250228200141n, 18073689335732591980n, 8749227812785250177n, 11296055834832869987n, 14691639419845557168n, 14120069793541087484n, 13752863256379558556n, 17650087241926359355n, 17191079070474448196n, 11031304526203974597n, 8438581409832836170n, 13789130657754968246n, 15159912780718433117n, 17236413322193710308n, 9726518939043265588n, 10772758326371068942n, 15302446373756816800n, 13465947907963836178n, 9904685930341245193n, 16832434884954795223n, 3157485376071780683n, 10520271803096747014n, 8890957387685944783n, 13150339753870933768n, 1890324697752655170n, 16437924692338667210n, 2362905872190818963n, 10273702932711667006n, 6088502188546649756n, 12842128665889583757n, 16833999772538088003n, 16052660832361979697n, 7207441660390446292n, 10032913020226237310n, 16033866083812498692n, 12541141275282796638n, 10818960567910847557n, 15676426594103495798n, 4300328673033783639n, 9797766621314684873n, 16522763475928278486n, 12247208276643356092n, 6818396289628184396n, 15309010345804195115n, 8522995362035230495n, 9568131466127621947n, 3021029092058325107n, 11960164332659527433n, 17611344420355070096n, 14950205415824409292n, 8179122470161673908n, 9343878384890255807n, 14335323580705822000n, 11679847981112819759n, 13307468457454889596n, 14599809976391024699n, 12022649553391224092n, 18249762470488780874n, 10416625923311642211n, 11406101544055488046n, 11122077220497164286n, 14257626930069360058n, 4679224488766679549n, 17822033662586700072n, 15072402647813125244n, 11138771039116687545n, 9420251654883203278n, 13923463798895859431n, 16387000587031392001n, 17404329748619824289n, 15872064715361852097n, 10877706092887390181n, 3002511419460075705n, 13597132616109237726n, 8364825292752482535n, 16996415770136547158n, 1232659579085827361n, 10622759856335341973n, 14605470292210805812n, 13278449820419177467n, 4421779809981343554n, 16598062275523971834n, 915538744049291538n, 10373788922202482396n, 5183897733458195115n, 12967236152753102995n, 6479872166822743894n, 16209045190941378744n, 3488154190101041964n, 10130653244338361715n, 2180096368813151227n, 12663316555422952143n, 16560178516298602746n, 15829145694278690179n, 16088537126945865529n, 9893216058924181362n, 7749492695127472003n, 12366520073655226703n, 463493832054564196n, 15458150092069033378n, 14414425345350368957n, 9661343807543145861n, 13620701859271368502n, 12076679759428932327n, 3190819268807046916n, 15095849699286165408n, 17823582141290972357n, 9434906062053853380n, 11139738838306857723n, 11793632577567316725n, 13924673547883572154n, 14742040721959145907n, 3570783879572301480n, 18427550902448932383n, 18298537904747540562n, 11517219314030582739n, 18354115218108294707n, 14396524142538228424n, 18330958004207980480n, 17995655178172785531n, 4466953431550423984n, 11247284486357990957n, 486002885505321038n, 14059105607947488696n, 5219189625309039202n, 17573882009934360870n, 6523987031636299002n, 10983676256208975543n, 17912549950054850588n, 13729595320261219429n, 17779001419141175331n, 17161994150326524287n, 8388693718644305452n, 10726246343954077679n, 12160462601793772764n, 13407807929942597099n, 10588892233814828051n, 16759759912428246374n, 8624429273841147159n, 10474849945267653984n, 778582277723329070n, 13093562431584567480n, 973227847154161338n, 16366953039480709350n, 1216534808942701673n, 10229345649675443343n, 14595392310871352257n, 12786682062094304179n, 13632554370161802418n, 15983352577617880224n, 12429006944274865118n, 9989595361011175140n, 7768129340171790699n, 12486994201263968925n, 9710161675214738374n, 15608742751579961156n, 16749388112445810871n, 9755464219737475723n, 1244995533423855986n, 12194330274671844653n, 15391302472061983695n, 15242912843339805817n, 5404070034795315907n, 9526820527087378635n, 14906758817815542202n, 11908525658859223294n, 14021762503842039848n, 14885657073574029118n, 8303831092947774002n, 9303535670983768199n, 578208414664970847n, 11629419588729710248n, 14557818573613377271n, 14536774485912137810n, 18197273217016721589n, 18170968107390172263n, 13523219484416126178n, 11356855067118857664n, 15369541205401160717n, 14196068833898572081n, 765182433041899281n, 17745086042373215101n, 5568164059729762005n, 11090678776483259438n, 5785945546544795205n, 13863348470604074297n, 16455803970035769814n, 17329185588255092872n, 6734696907262548556n, 10830740992659433045n, 4209185567039092847n, 13538426240824291306n, 9873167977226253963n, 16923032801030364133n, 3118087934678041646n, 10576895500643977583n, 4254647968387469981n, 13221119375804971979n, 706623942056949572n, 16526399219756214973n, 14718337982853350677n, 10328999512347634358n, 11504804248497038125n, 12911249390434542948n, 5157633273766521849n, 16139061738043178685n, 6447041592208152311n, 10086913586276986678n, 6335244004343789146n, 12608641982846233347n, 17142427042284512241n, 15760802478557791684n, 16816347784428252397n, 9850501549098619803n, 1286845328412881940n, 12313126936373274753n, 15443614715798266137n, 15391408670466593442n, 5469460339465668959n, 9619630419041620901n, 8030098730593431003n, 12024538023802026126n, 14649309431669176658n, 15030672529752532658n, 9088264752731695015n, 9394170331095332911n, 10291851488884697288n, 11742712913869166139n, 8253128342678483706n, 14678391142336457674n, 5704724409920716729n, 18347988927920572092n, 16354277549255671720n, 11467493079950357558n, 998051431430019017n, 14334366349937946947n, 10470936326142299579n, 17917957937422433684n, 8476984389250486570n, 11198723710889021052n, 14521487280136329914n, 13998404638611276315n, 18151859100170412392n, 17498005798264095394n, 18078137856785627587n, 10936253623915059621n, 15910522178918405146n, 13670317029893824527n, 6053094668365842720n, 17087896287367280659n, 2954682317029915496n, 10679935179604550411n, 17987577512639554849n, 13349918974505688014n, 17872785872372055657n, 16687398718132110018n, 13117610303610293764n, 10429624198832568761n, 12810192458183821506n, 13037030248540710952n, 2177682517447613171n, 16296287810675888690n, 2722103146809516464n, 10185179881672430431n, 6313000485183335694n, 12731474852090538039n, 3279564588051781713n, 15914343565113172548n, 17934513790346890853n, 9946464728195732843n, 1985699082112030975n, 12433080910244666053n, 16317181907922202431n, 15541351137805832567n, 6561419329620589327n, 9713344461128645354n, 11018416108653950185n, 12141680576410806693n, 4549648098962661924n, 15177100720513508366n, 10298746142130715309n, 9485687950320942729n, 1825030320404309164n, 11857109937901178411n, 6892973918932774359n, 14821387422376473014n, 4004531380238580045n, 9263367138985295633n, 16337890167931276240n, 11579208923731619542n, 6587304654631931588n, 14474011154664524427n, 17457502855144690293n, 18092513943330655534n, 17210192550503474962n, 11307821214581659709n, 6144684325637283947n, 14134776518227074636n, 12292541425473992838n, 17668470647783843295n, 15365676781842491048n, 11042794154864902059n, 16521077016292638761n, 13803492693581127574n, 16039660251938410547n, 17254365866976409468n, 10826203278068237376n, 10783978666860255917n, 15989749085647424168n, 13479973333575319897n, 6152128301777116498n, 16849966666969149871n, 12301846395648783526n, 10531229166855718669n, 14606183024921571560n, 13164036458569648337n, 4422670725869800738n, 16455045573212060421n, 10140024425764638826n, 10284403483257537763n, 8643358275316593218n, 12855504354071922204n, 6192511825718353619n, 16069380442589902755n, 7740639782147942024n, 10043362776618689222n, 2532056854628769813n, 12554203470773361527n, 12388443105140738074n, 15692754338466701909n, 10873867862998534689n, 9807971461541688693n, 9102010423587778132n, 12259964326927110866n, 15989199047912110569n, 15324955408658888583n, 10763126773035362404n, 9578097130411805364n, 13644483260788183358n, 11972621413014756705n, 17055604075985229198n, 14965776766268445882n, 7484447039699372786n, 9353610478917778676n, 9289465418239495895n, 11692013098647223345n, 11611831772799369869n, 14615016373309029182n, 679731660717048624n, 18268770466636286477n, 10073036612751086588n, 11417981541647679048n, 8601490892183123069n, 14272476927059598810n, 10751863615228903837n, 17840596158824498513n, 4216457482181353988n, 11150372599265311570n, 14164500972431816002n, 13937965749081639463n, 8482254178684994195n, 17422457186352049329n, 5991131704928854840n, 10889035741470030830n, 15273672361649004035n, 13611294676837538538n, 9868718415206479236n, 17014118346046923173n, 3112525982153323237n, 10633823966279326983n, 4251171748059520975n, 13292279957849158729n, 702278666647013314n, 16615349947311448411n, 5489534351736154547n, 10384593717069655257n, 1125115960621402640n, 12980742146337069071n, 6018080969204141204n, 16225927682921336339n, 2910915193077788601n, 10141204801825835211n, 17960223060169475539n, 12676506002282294014n, 17838592806784456520n, 15845632502852867518n, 13074868971625794843n, 9903520314283042199n, 3560107088838733872n, 12379400392853802748n, 18285191916330581053n, 15474250491067253436n, 4409745821703674700n, 9671406556917033397n, 11979463175419572495n, 12089258196146291747n, 1139270913992301907n, 15111572745182864683n, 15259146697772541096n, 9444732965739290427n, 7231123676894144233n, 11805916207174113034n, 4427218577690292387n, 14757395258967641292n, 14757395258967641292n, 9223372036854775808n, 0n, 11529215046068469760n, 0n, 14411518807585587200n, 0n, 18014398509481984000n, 0n, 11258999068426240000n, 0n, 14073748835532800000n, 0n, 17592186044416000000n, 0n, 10995116277760000000n, 0n, 13743895347200000000n, 0n, 17179869184000000000n, 0n, 10737418240000000000n, 0n, 13421772800000000000n, 0n, 16777216000000000000n, 0n, 10485760000000000000n, 0n, 13107200000000000000n, 0n, 16384000000000000000n, 0n, 10240000000000000000n, 0n, 12800000000000000000n, 0n, 16000000000000000000n, 0n, 10000000000000000000n, 0n, 12500000000000000000n, 0n, 15625000000000000000n, 0n, 9765625000000000000n, 0n, 12207031250000000000n, 0n, 15258789062500000000n, 0n, 9536743164062500000n, 0n, 11920928955078125000n, 0n, 14901161193847656250n, 0n, 9313225746154785156n, 4611686018427387904n, 11641532182693481445n, 5764607523034234880n, 14551915228366851806n, 11817445422220181504n, 18189894035458564758n, 5548434740920451072n, 11368683772161602973n, 17302829768357445632n, 14210854715202003717n, 7793479155164643328n, 17763568394002504646n, 14353534962383192064n, 11102230246251565404n, 4359273333062107136n, 13877787807814456755n, 5449091666327633920n, 17347234759768070944n, 2199678564482154496n, 10842021724855044340n, 1374799102801346560n, 13552527156068805425n, 1718498878501683200n, 16940658945086006781n, 6759809616554491904n, 10587911840678754238n, 6530724019560251392n, 13234889800848442797n, 17386777061305090048n, 16543612251060553497n, 7898413271349198848n, 10339757656912845935n, 16465723340661719040n, 12924697071141057419n, 15970468157399760896n, 16155871338926321774n, 15351399178322313216n, 10097419586828951109n, 4982938468024057856n, 12621774483536188886n, 10840359103457460224n, 15777218104420236108n, 4327076842467049472n, 9860761315262647567n, 11927795063396681728n, 12325951644078309459n, 10298057810818464256n, 15407439555097886824n, 8260886245095692416n, 9629649721936179265n, 5163053903184807760n, 12037062152420224081n, 11065503397408397604n, 15046327690525280101n, 18443565265187884909n, 9403954806578300063n, 13833071299956122020n, 11754943508222875079n, 12679653106517764621n, 14693679385278593849n, 11237880364719817872n, 18367099231598242312n, 212292400617608628n, 11479437019748901445n, 132682750386005392n, 14349296274686126806n, 4777539456409894645n, 17936620343357658507n, 15195296357367144114n, 11210387714598536567n, 7191217214140771119n, 14012984643248170709n, 4377335499248575995n, 17516230804060213386n, 10083355392488107898n, 10947644252537633366n, 10913783138732455340n, 13684555315672041708n, 4418856886560793367n, 17105694144590052135n, 5523571108200991709n, 10691058840368782584n, 10369760970266701674n, 13363823550460978230n, 12962201212833377092n, 16704779438076222788n, 6979379479186945558n, 10440487148797639242n, 13585484211346616781n, 13050608935997049053n, 7758483227328495169n, 16313261169996311316n, 14309790052588006865n, 10195788231247694572n, 18166990819722280098n, 12744735289059618216n, 4261994450943298507n, 15930919111324522770n, 5327493063679123134n, 9956824444577826731n, 7941369183226839863n, 12446030555722283414n, 5315025460606161924n, 15557538194652854267n, 15867153862612478214n, 9723461371658033917n, 7611128154919104931n, 12154326714572542396n, 14125596212076269068n, 15192908393215677995n, 17656995265095336336n, 9495567745759798747n, 8729779031470891258n, 11869459682199748434n, 6300537770911226168n, 14836824602749685542n, 17099044250493808518n, 9273015376718553464n, 6075216638131242420n, 11591269220898191830n, 7594020797664053025n, 14489086526122739788n, 269153960225290473n, 18111358157653424735n, 336442450281613091n, 11319598848533390459n, 7127805559067090038n, 14149498560666738074n, 4298070930406474644n, 17686873200833422592n, 14595960699862869113n, 11054295750520889120n, 9122475437414293195n, 13817869688151111400n, 11403094296767866494n, 17272337110188889250n, 14253867870959833118n, 10795210693868055781n, 13520353437777283602n, 13494013367335069727n, 3065383741939440791n, 16867516709168837158n, 17666787732706464701n, 10542197943230523224n, 6430056314514152534n, 13177747429038154030n, 8037570393142690668n, 16472184286297692538n, 823590954573587527n, 10295115178936057836n, 5126430365035880108n, 12868893973670072295n, 6408037956294850135n, 16086117467087590369n, 3398361426941174765n, 10053823416929743980n, 13653190937906703988n, 12567279271162179975n, 17066488672383379985n, 15709099088952724969n, 16721424822051837077n, 9818186930595453106n, 3533361486141316317n, 12272733663244316382n, 13640073894531421205n, 15340917079055395478n, 7826720331309500698n, 9588073174409622174n, 280014188641050032n, 11985091468012027717n, 9573389772656088348n, 14981364335015034646n, 16578423234247498339n, 9363352709384396654n, 5749828502977298558n, 11704190886730495817n, 16410657665576399005n, 14630238608413119772n, 6678264026688335045n, 18287798260516399715n, 8347830033360418806n, 11429873912822749822n, 2911550761636567802n, 14287342391028437277n, 12862810488900485560n, 17859177988785546597n, 2243455055843443238n, 11161986242990966623n, 3708002419115845976n, 13952482803738708279n, 23317005467419566n, 17440603504673385348n, 13864204312116438170n, 10900377190420865842n, 17888499731927549664n, 13625471488026082303n, 13137252628054661272n, 17031839360032602879n, 11809879766640938686n, 10644899600020376799n, 14298703881791668535n, 13306124500025470999n, 13261693833812197764n, 16632655625031838749n, 11965431273837859301n, 10395409765644899218n, 9784237555362356015n, 12994262207056124023n, 3006924907348169211n, 16242827758820155028n, 17593714189467375226n, 10151767349262596893n, 1772699331562333708n, 12689709186578246116n, 6827560182880305039n, 15862136483222807645n, 8534450228600381299n, 9913835302014254778n, 7639874402088932264n, 12392294127517818473n, 326470965756389522n, 15490367659397273091n, 5019774725622874806n, 9681479787123295682n, 831516194300602802n, 12101849733904119602n, 10262767279730529310n, 15127312167380149503n, 3605087062808385830n, 9454570104612593439n, 9170708441896323000n, 11818212630765741799n, 6851699533943015846n, 14772765788457177249n, 3952938399001381903n, 9232978617785735780n, 13999801545444333449n, 11541223272232169725n, 17499751931805416812n, 14426529090290212157n, 8039631859474607303n, 18033161362862765196n, 14661225842770647033n, 11270725851789228247n, 18386638188586430203n, 14088407314736535309n, 18371611717305649850n, 17610509143420669137n, 9129456591349898601n, 11006568214637918210n, 17235125415662156385n, 13758210268297397763n, 12320534732722919674n, 17197762835371747204n, 10788982397476261688n, 10748601772107342002n, 15966486035277439363n, 13435752215134177503n, 10734735507242023396n, 16794690268917721879n, 8806733365625141341n, 10496681418073576174n, 12421737381156795194n, 13120851772591970218n, 6303799689591218185n, 16401064715739962772n, 17103121648843798539n, 10250665447337476733n, 1466078993672598279n, 12813331809171845916n, 6444284760518135752n, 16016664761464807395n, 8055355950647669691n, 10010415475915504622n, 2728754459941099604n, 12513019344894380777n, 12634315111781150314n, 15641274181117975972n, 1957835834444274180n, 9775796363198734982n, 10447019433382447170n, 12219745453998418728n, 3835402254873283155n, 15274681817498023410n, 4794252818591603944n, 9546676135936264631n, 7608094030047140369n, 11933345169920330789n, 4898431519131537557n, 14916681462400413486n, 10734725417341809851n, 9322925914000258429n, 2097517367411243253n, 11653657392500323036n, 7233582727691441970n, 14567071740625403795n, 9041978409614302462n, 18208839675781754744n, 6690786993590490174n, 11380524797363596715n, 4181741870994056359n, 14225655996704495894n, 615491320315182544n, 17782069995880619867n, 9992736187248753989n, 11113793747425387417n, 3939617107816777291n, 13892242184281734271n, 9536207403198359517n, 17365302730352167839n, 7308573235570561493n, 10853314206470104899n, 11485387299872682789n, 13566642758087631124n, 9745048106413465582n, 16958303447609538905n, 12181310133016831978n, 10598939654755961816n, 695789805494438130n, 13248674568444952270n, 869737256868047663n, 16560843210556190337n, 10310543607939835386n, 10350527006597618960n, 17973304801030866876n, 12938158758247023701n, 4019886927579031980n, 16172698447808779626n, 9636544677901177879n, 10107936529880487266n, 10634526442115624078n, 12634920662350609083n, 4069786015789754290n, 15793650827938261354n, 475546501309804958n, 9871031767461413346n, 4908902581746016003n, 12338789709326766682n, 15359500264037295811n, 15423487136658458353n, 9976003293191843956n, 9639679460411536470n, 17764217104313372233n, 12049599325514420588n, 12981899343536939483n, 15061999156893025735n, 16227374179421174354n, 9413749473058141084n, 17059637889779315827n, 11767186841322676356n, 2877803288514593168n, 14708983551653345445n, 3597254110643241460n, 18386229439566681806n, 9108253656731439729n, 11491393399729176129n, 1080972517029761926n, 14364241749661470161n, 5962901664714590312n, 17955302187076837701n, 12065313099320625794n, 11222063866923023563n, 9846663696289085073n, 14027579833653779454n, 7696643601933968437n, 17534474792067224318n, 397432465562684739n, 10959046745042015198n, 14083453346258841674n, 13698808431302518998n, 8380944645968776284n, 17123510539128148748n, 1252808770606194547n, 10702194086955092967n, 10006377518483647400n, 13377742608693866209n, 7896285879677171346n, 16722178260867332761n, 14482043368023852087n, 10451361413042082976n, 2133748077373825698n, 13064201766302603720n, 2667185096717282123n, 16330252207878254650n, 3333981370896602653n, 10206407629923909156n, 6695424375237764562n, 12758009537404886445n, 8369280469047205703n, 15947511921756108056n, 15073286604736395033n, 9967194951097567535n, 9420804127960246895n, 12458993688871959419n, 7164319141522920715n, 15573742111089949274n, 4343712908476262990n, 9733588819431218296n, 7326506586225052273n, 12166986024289022870n, 9158133232781315341n, 15208732530361278588n, 2224294504121868368n, 9505457831475799117n, 10613556101930943538n, 11881822289344748896n, 17878631145841067327n, 14852277861680936121n, 3901544858591782542n, 9282673663550585075n, 13967680582688333849n, 11603342079438231344n, 12847914709933029407n, 14504177599297789180n, 16059893387416286759n, 18130221999122236476n, 1628122660560806833n, 11331388749451397797n, 10240948699705280078n, 14164235936814247246n, 17412871893058988002n, 17705294921017809058n, 12542717829468959195n, 11065809325636130661n, 12450884661845487401n, 13832261657045163327n, 1728547772024695539n, 17290327071306454158n, 15995742770313033136n, 10806454419566533849n, 5385653213018257806n, 13508068024458167311n, 11343752534700210161n, 16885085030572709139n, 9568004649947874797n, 10553178144107943212n, 3674159897003727796n, 13191472680134929015n, 4592699871254659745n, 16489340850168661269n, 1129188820640936778n, 10305838031355413293n, 3011586022114279438n, 12882297539194266616n, 8376168546070237202n, 16102871923992833270n, 10470210682587796502n, 10064294952495520794n, 1932195658189984910n, 12580368690619400992n, 11638616609592256945n, 15725460863274251240n, 14548270761990321182n, 9828413039546407025n, 9092669226243950738n, 12285516299433008781n, 15977522551232326327n, 15356895374291260977n, 6136845133758244197n, 9598059608932038110n, 15364743254667372383n, 11997574511165047638n, 9982557031479439671n, 14996968138956309548n, 3254824252494523781n, 9373105086847693467n, 11257637194663853171n, 11716381358559616834n, 9460360474902428559n, 14645476698199521043n, 2602078556773259891n, 18306845872749401303n, 17087656251248738576n, 11441778670468375814n, 17597314184671543466n, 14302223338085469768n, 12773270693984653525n, 17877779172606837210n, 15966588367480816906n, 11173611982879273256n, 14590803748102898470n, 13967014978599091570n, 18238504685128623088n, 17458768723248864463n, 13574758819556003052n, 10911730452030540289n, 15401753289863583763n, 13639663065038175362n, 5417133557047315992n, 17049578831297719202n, 15994788983163920798n, 10655986769561074501n, 14608429132904838403n, 13319983461951343127n, 4425478360848884291n, 16649979327439178909n, 920161932633717460n, 10406237079649486818n, 2880944217109767365n, 13007796349561858522n, 12824552308241985014n, 16259745436952323153n, 6807318348447705459n, 10162340898095201970n, 15783789013848285672n, 12702926122619002463n, 10506364230455581282n, 15878657653273753079n, 8521269269642088699n, 9924161033296095674n, 12243322321167387293n, 12405201291620119593n, 6080780864604458308n, 15506501614525149491n, 12212662099182960789n, 9691563509078218432n, 5327070802775656541n, 12114454386347773040n, 6658838503469570676n, 15143067982934716300n, 8323548129336963345n, 9464417489334197687n, 14425589617690377899n, 11830521861667747109n, 13420301003685584469n, 14788152327084683887n, 2940318199324816875n, 9242595204427927429n, 8755227902219092403n, 11553244005534909286n, 15555720896201253407n, 14441555006918636608n, 10221279083396790951n, 18051943758648295760n, 12776598854245988689n, 11282464849155184850n, 7985374283903742931n, 14103081061443981063n, 758345818024902856n, 17628851326804976328n, 14782990327813292282n, 11018032079253110205n, 9239368954883307676n, 13772540099066387756n, 16160897212031522499n, 17215675123832984696n, 1754377441329851508n, 10759796952395615435n, 1096485900831157192n, 13449746190494519293n, 15205665431321110202n, 16812182738118149117n, 5172023733869224041n, 10507614211323843198n, 5538357842881958977n, 13134517764154803997n, 16146319340457224530n, 16418147205193504997n, 6347841120289366950n, 10261342003245940623n, 6273243709394548296n, 12826677504057425779n, 3229868618315797466n, 16033346880071782223n, 17872393828176910545n, 10020841800044863889n, 18087775170251650946n, 12526052250056079862n, 8774660907532399971n, 15657565312570099828n, 1744954097560724156n, 9785978320356312392n, 10313968347830228405n, 12232472900445390490n, 12892460434787785506n, 15290591125556738113n, 6892203506629956075n, 9556619453472961320n, 15836842237712192307n, 11945774316841201651n, 1349308723430688768n, 14932217896051502063n, 15521693959570524672n, 9332636185032188789n, 16618587752372659776n, 11665795231290235987n, 6938176635183661008n, 14582244039112794984n, 4061034775552188356n, 18227805048890993730n, 5076293469440235445n, 11392378155556871081n, 7784369436827535057n, 14240472694446088851n, 14342147814461806725n, 17800590868057611064n, 13315998749649870503n, 11125369292536006915n, 8322499218531169064n, 13906711615670008644n, 5791438004736573426n, 17383389519587510805n, 7239297505920716783n, 10864618449742194253n, 6830403950414141941n, 13580773062177742816n, 13149690956445065330n, 16975966327722178520n, 16437113695556331663n, 10609978954826361575n, 10273196059722707289n, 13262473693532951969n, 8229809056225996208n, 16578092116916189961n, 14898947338709883164n, 10361307573072618726n, 2394313059052595121n, 12951634466340773407n, 12216263360670519709n, 16189543082925966759n, 10658643182410761733n, 10118464426828729224n, 13579181016647807939n, 12648080533535911530n, 16973976270809759924n, 15810100666919889413n, 11994098301657424097n, 9881312916824930883n, 9802154447749584012n, 12351641146031163604n, 7641007041259592112n, 15439551432538954505n, 9551258801574490140n, 9649719645336846565n, 17498751797052526097n, 12062149556671058207n, 8038381691033493909n, 15077686945838822759n, 5436291095364479483n];
var _M0FPC28internal7strconv12double__info = new _M0TPC28internal7strconv9FloatInfo(52, 11, -1023);
var _M0FPC28internal7strconv25min__exponent__fast__path = 18446744073709551594n;
var _M0FPC28internal7strconv25max__exponent__fast__path = 22n;
var _M0FPC28internal7strconv36max__exponent__disguised__fast__path = 37n;
var _M0FPC28internal7strconv25max__mantissa__fast__path = 9007199254740992n;
var _M0FPC28internal7strconv6powtab = [1, 3, 6, 9, 13, 16, 19, 23, 26, 29, 33, 36, 39, 43, 46, 49, 53, 56, 59];
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1639 = { _0: 0, _1: "" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1640 = { _0: 1, _1: "5" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1641 = { _0: 1, _1: "25" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1642 = { _0: 1, _1: "125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1643 = { _0: 2, _1: "625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1644 = { _0: 2, _1: "3125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1645 = { _0: 2, _1: "15625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1646 = { _0: 3, _1: "78125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1647 = { _0: 3, _1: "390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1648 = { _0: 3, _1: "1953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1649 = { _0: 4, _1: "9765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1650 = { _0: 4, _1: "48828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1651 = { _0: 4, _1: "244140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1652 = { _0: 4, _1: "1220703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1653 = { _0: 5, _1: "6103515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1654 = { _0: 5, _1: "30517578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1655 = { _0: 5, _1: "152587890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1656 = { _0: 6, _1: "762939453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1657 = { _0: 6, _1: "3814697265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1658 = { _0: 6, _1: "19073486328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1659 = { _0: 7, _1: "95367431640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1660 = { _0: 7, _1: "476837158203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1661 = { _0: 7, _1: "2384185791015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1662 = { _0: 7, _1: "11920928955078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1663 = { _0: 8, _1: "59604644775390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1664 = { _0: 8, _1: "298023223876953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1665 = { _0: 8, _1: "1490116119384765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1666 = { _0: 9, _1: "7450580596923828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1667 = { _0: 9, _1: "37252902984619140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1668 = { _0: 9, _1: "186264514923095703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1669 = { _0: 10, _1: "931322574615478515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1670 = { _0: 10, _1: "4656612873077392578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1671 = { _0: 10, _1: "23283064365386962890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1672 = { _0: 10, _1: "116415321826934814453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1673 = { _0: 11, _1: "582076609134674072265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1674 = { _0: 11, _1: "2910383045673370361328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1675 = { _0: 11, _1: "14551915228366851806640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1676 = { _0: 12, _1: "72759576141834259033203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1677 = { _0: 12, _1: "363797880709171295166015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1678 = { _0: 12, _1: "1818989403545856475830078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1679 = { _0: 13, _1: "9094947017729282379150390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1680 = { _0: 13, _1: "45474735088646411895751953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1681 = { _0: 13, _1: "227373675443232059478759765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1682 = { _0: 13, _1: "1136868377216160297393798828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1683 = { _0: 14, _1: "5684341886080801486968994140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1684 = { _0: 14, _1: "28421709430404007434844970703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1685 = { _0: 14, _1: "142108547152020037174224853515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1686 = { _0: 15, _1: "710542735760100185871124267578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1687 = { _0: 15, _1: "3552713678800500929355621337890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1688 = { _0: 15, _1: "17763568394002504646778106689453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1689 = { _0: 16, _1: "88817841970012523233890533447265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1690 = { _0: 16, _1: "444089209850062616169452667236328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1691 = { _0: 16, _1: "2220446049250313080847263336181640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1692 = { _0: 16, _1: "11102230246251565404236316680908203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1693 = { _0: 17, _1: "55511151231257827021181583404541015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1694 = { _0: 17, _1: "277555756156289135105907917022705078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1695 = { _0: 17, _1: "1387778780781445675529539585113525390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1696 = { _0: 18, _1: "6938893903907228377647697925567626953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1697 = { _0: 18, _1: "34694469519536141888238489627838134765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1698 = { _0: 18, _1: "173472347597680709441192448139190673828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1699 = { _0: 19, _1: "867361737988403547205962240695953369140625" };
var _M0FPC28internal7strconv19left__shift__cheats = [_M0FPC28internal7strconv19left__shift__cheatsN5tupleS1639, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1640, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1641, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1642, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1643, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1644, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1645, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1646, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1647, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1648, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1649, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1650, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1651, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1652, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1653, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1654, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1655, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1656, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1657, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1658, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1659, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1660, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1661, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1662, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1663, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1664, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1665, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1666, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1667, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1668, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1669, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1670, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1671, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1672, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1673, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1674, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1675, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1676, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1677, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1678, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1679, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1680, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1681, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1682, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1683, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1684, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1685, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1686, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1687, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1688, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1689, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1690, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1691, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1692, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1693, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1694, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1695, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1696, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1697, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1698, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1699];
var _M0FPC28internal7strconv10int__pow10 = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC28internal7strconv5table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+012, 1e+013, 1e+014, 1e+015, 1e+016, 1e+017, 1e+018, 1e+019, 1e+020, 1e+021, 1e+022, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC28internal7strconv12checked__mulN6constrS1897 = 0n;
var _M0FPC16bigint16syntax__err__str = "invalid syntax";
var _M0FPC16bigint14base__err__str = "invalid base";
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2576 = 0;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2577 = 1;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2578 = 2;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2579 = 3;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2580 = 4;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2581 = 5;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2582 = 6;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2583 = 7;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2584 = 8;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2585 = 9;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2586 = 10;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2587 = 11;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2588 = 12;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2589 = 13;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2590 = 14;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2591 = 15;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2592 = 16;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2593 = 17;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2594 = 18;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2595 = 19;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2596 = 20;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2597 = 21;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2598 = 22;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2599 = 23;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2600 = 24;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2601 = 25;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2602 = 26;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2603 = 27;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2604 = 28;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2605 = 29;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2606 = 30;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2607 = 31;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2608 = 32;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2609 = 33;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2610 = 34;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2611 = 35;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2612 = 36;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2613 = 37;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2614 = 38;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2615 = 39;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2616 = 40;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2617 = 41;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2618 = 42;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2619 = 43;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2620 = 44;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2621 = 45;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2622 = 46;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2623 = 47;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2624 = 48;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2625 = 49;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2626 = 50;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2627 = 51;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2628 = 52;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2629 = 53;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2630 = 54;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2631 = 55;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2632 = 56;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2633 = 57;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2634 = 58;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2635 = 59;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2636 = 60;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2637 = 61;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2638 = 62;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2639 = 63;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2640 = 64;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2641 = 65;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2642 = 66;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2643 = 67;
var _M0MP320qinshoudada666_2dsvg10moonpickle5types12DecodeLimits6strictN6recordS2702 = new _M0TP320qinshoudada666_2dsvg10moonpickle5types12DecodeLimits(200000, 4096, 50000, 4194304, 100000, 64);
var _M0FPB4seed = _M0FPB12random__seed();
var _M0MP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchive15pickle__entriesN6recordS2791 = new _M0TPC16string10StringView(".pkl", 0, 4);
var _M0MP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchive15pickle__entriesN6recordS2792 = new _M0TPC16string10StringView("/data.pkl", 0, 9);
var _M0MPC16string10StringView4findN6constrS746 = 0;
var _M0FP320qinshoudada666_2dsvg10moonpickle7archive10parse__zipN6recordS2722 = new _M0TPC16string10StringView("..", 0, 2);
var _M0FP320qinshoudada666_2dsvg10moonpickle7archive10parse__zipN6recordS2723 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP320qinshoudada666_2dsvg10moonpickle7archive10parse__zipN6recordS2724 = new _M0TPC16string10StringView("\\", 0, 1);
var _M0FP320qinshoudada666_2dsvg10moonpickle7scanner17is__exfil__or__ioN6recordS3875 = new _M0TPC16string10StringView("http.", 0, 5);
var _M0FP320qinshoudada666_2dsvg10moonpickle7scanner17is__exfil__or__ioN6recordS3876 = new _M0TPC16string10StringView("urllib.", 0, 7);
var _M0FP320qinshoudada666_2dsvg10moonpickle7scanner17is__exfil__or__ioN6recordS3877 = new _M0TPC16string10StringView("requests.", 0, 9);
var _M0FP320qinshoudada666_2dsvg10moonpickle7scanner18is__critical__execN6recordS3864 = new _M0TPC16string10StringView("exec", 0, 4);
var _M0FP320qinshoudada666_2dsvg10moonpickle7scanner18is__critical__execN6recordS3865 = new _M0TPC16string10StringView("spawn", 0, 5);
var _M0FP320qinshoudada666_2dsvg10moonpickle7scanner18is__critical__execN6recordS3866 = new _M0TPC16string10StringView("importlib.", 0, 10);
var _M0FP320qinshoudada666_2dsvg10moonpickle7scanner18is__critical__execN6recordS3867 = new _M0TPC16string10StringView("ctypes.", 0, 7);
var _M0FP320qinshoudada666_2dsvg10moonpickle7scanner18is__critical__execN6recordS3868 = new _M0TPC16string10StringView("pip.", 0, 4);
var _M0FP320qinshoudada666_2dsvg10moonpickle7scanner18is__critical__execN6recordS3869 = new _M0TPC16string10StringView("dill.", 0, 5);
var _M0FP320qinshoudada666_2dsvg10moonpickle7scanner18is__critical__execN6recordS3870 = new _M0TPC16string10StringView("cloudpickle.", 0, 12);
var _M0FP320qinshoudada666_2dsvg10moonpickle7scanner18is__critical__execN6recordS3871 = new _M0TPC16string10StringView("asyncio.", 0, 8);
var _M0FP320qinshoudada666_2dsvg10moonpickle7scanner18is__critical__execN6recordS3872 = new _M0TPC16string10StringView("multiprocessing.", 0, 16);
var _M0FPC28internal7strconv17parse__scientificN8exp__numS1769 = 0n;
var _M0FPC28internal7strconv20parse__int64_2einnerN6recordS1903 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__operandN6constrS3078 = new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg7BoolArg(false);
var _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__operandN6constrS3079 = new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg7BoolArg(true);
var _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__operandN6recordS3080 = new _M0TPC16string10StringView("L", 0, 1);
var _M0FP320qinshoudada666_2dsvg10moonpickle2vm16append__to__listN6constrS3262 = new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value7PGlobal("__moonpickle__", "append");
var _M0FP320qinshoudada666_2dsvg10moonpickle2vm16append__to__listN6constrS3263 = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal4Atom(_M0FP320qinshoudada666_2dsvg10moonpickle2vm16append__to__listN6constrS3262);
var _M0FP320qinshoudada666_2dsvg10moonpickle2vm11materializeN6constrS3290 = new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value8PMemoRef(-1);
var _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN6constrS3383 = new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value5PBool(true);
var _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN6constrS3384 = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal4Atom(_M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN6constrS3383);
var _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN6constrS3385 = new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value5PBool(false);
var _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN6constrS3386 = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal4Atom(_M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN6constrS3385);
var _M0FP320qinshoudada666_2dsvg10moonpickle5types17write__hex__bytesN3hexS2455 = "0123456789abcdef";
var _M0FP320qinshoudada666_2dsvg10moonpickle5codec16format__op__byteN3hexS2801 = "0123456789abcdef";
var _M0FP320qinshoudada666_2dsvg10moonpickle5codec20write__disasm__bytesN3hexS2815 = "0123456789abcdef";
function _M0MPC16uint646UInt6418to__string_2einner(self, radix) {
  return _M0FPB22uint64__to__string__js(self, radix);
}
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPC15array10FixedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGyEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGlE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGyEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGlE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGlE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Uint8Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGyE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGmE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGmE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE(self, obj) {
  _M0IP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorPB4Show6output(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGlE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGlE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGyE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0MPC14byte4Byte7to__hexN14to__hex__digitS524(i) {
  if (i < 10) {
    const _p = (i + 48 | 0) & 255;
    return _p;
  } else {
    const _p = (i + 97 | 0) & 255;
    const _p$2 = (_p - 10 | 0) & 255;
    return _p$2;
  }
}
function _M0MPC14byte4Byte7to__hex(b) {
  const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS524((b / 16 | 0) & 255));
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS524((b % 16 | 0) & 255));
  const _p = _self;
  return _p.val;
}
function _M0IP016_24default__implPB2Eq10not__equalGRP320qinshoudada666_2dsvg10moonpickle7scanner12GlobalThreatE(x, y) {
  return !_M0IP320qinshoudada666_2dsvg10moonpickle7scanner12GlobalThreatPB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(x, y) {
  return !_M0IPC16string10StringViewPB2Eq5equal(x, y);
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p = self.charCodeAt(start);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(start - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p = self.charCodeAt(_e);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(_e - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGmE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16uint646UInt64PB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show10to__stringGRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorPB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0MPB4Iter4nextGUsRPC14json4JsonEE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS567GUsRPC14json4JsonEE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS566GUsRPC14json4JsonEE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC15int645Int6418to__string_2einner(self, radix) {
  return _M0FPB21int64__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGUsRPC14json4JsonEE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS578GUsRPC14json4JsonEE;
  }
  return new _M0TPB4IterGUsRPC14json4JsonEE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0IPC16string10StringViewPB2Eq5equal(self, other) {
  const len = self.end - self.start | 0;
  if (len === (other.end - other.start | 0)) {
    if (self.str === other.str && self.start === other.start) {
      return true;
    }
    return _M0MPC16string6String20unsafe__range__equal(self.str, self.start, other.str, other.start, len);
  } else {
    return false;
  }
}
function _M0MPC16string6String19exact__view_2einner(self, start, end) {
  const len = self.length;
  let end$2;
  if (end === undefined) {
    end$2 = len;
  } else {
    const _Some = end;
    const _end = _Some;
    end$2 = _end;
  }
  if (start >= 0 && (start <= end$2 && end$2 <= len)) {
    if (start < len) {
      const _p = self.charCodeAt(start);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    if (end$2 < len) {
      const _p = self.charCodeAt(end$2);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    return new _M0TPC16string10StringView(self, start, end$2);
  } else {
    return $panic();
  }
}
function _M0MPC16string6String24char__length__ge_2einner(self, len, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  let _tmp = start;
  let _tmp$2 = 0;
  while (true) {
    const index = _tmp;
    const count = _tmp$2;
    if (index < end$2 && count < len) {
      const c1 = self.charCodeAt(index);
      if (c1 >= 55296 && c1 <= 56319 && (index + 1 | 0) < end$2) {
        const c2 = self.charCodeAt(index + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          _tmp = index + 2 | 0;
          _tmp$2 = count + 1 | 0;
          continue;
        } else {
          $panic("invalid surrogate pair");
        }
      }
      _tmp = index + 1 | 0;
      _tmp$2 = count + 1 | 0;
      continue;
    } else {
      return count >= len;
    }
  }
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS746;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC16string6String6repeat(self, n) {
  if (n < 0) {
    return $panic("negative repeat count");
  } else {
    if (n === 0) {
      return "";
    } else {
      if (n === 1) {
        return self;
      } else {
        const len = self.length;
        const total = Math.imul(len, n) | 0;
        if (len === 0 || (total / n | 0) === len) {
          const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total);
          const str = self;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < n) {
              buf.val = `${buf.val}${str}`;
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return buf.val;
        } else {
          return $panic("repeat result too large");
        }
      }
    }
  }
}
function _M0MPC16string6String8find__by(self, pred) {
  const _p = new _M0TPC16string10StringView(self, 0, self.length);
  const _p$2 = _p.str;
  const _p$3 = _p.start;
  const _p$4 = _p.end;
  let _tmp = _p$3;
  let _tmp$2 = 0;
  while (true) {
    const _p$5 = _tmp;
    const _p$6 = _tmp$2;
    if (_p$5 < _p$4) {
      let _p$7;
      let _p$8;
      _L: {
        const _p$9 = _p$2.charCodeAt(_p$5);
        if (_p$9 >= 55296 && _p$9 <= 56319 && (_p$5 + 1 | 0) < _p$4) {
          const _p$10 = _p$2.charCodeAt(_p$5 + 1 | 0);
          if (_p$10 >= 56320 && _p$10 <= 57343) {
            const _tmp$3 = _p$5 + 2 | 0;
            const _p$11 = (((Math.imul(_p$9 - 55296 | 0, 1024) | 0) + _p$10 | 0) - 56320 | 0) + 65536 | 0;
            _p$7 = _tmp$3;
            _p$8 = _p$11;
            break _L;
          } else {
            const _tmp$3 = _p$5 + 1 | 0;
            const _p$11 = _p$9;
            _p$7 = _tmp$3;
            _p$8 = _p$11;
            break _L;
          }
        } else {
          const _tmp$3 = _p$5 + 1 | 0;
          const _p$10 = _p$9;
          _p$7 = _tmp$3;
          _p$8 = _p$10;
          break _L;
        }
      }
      if (pred(_p$8)) {
        return _p$6;
      }
      _tmp = _p$7;
      const _p$9 = _p$8;
      _tmp$2 = _p$6 + (_p$9 <= 65535 ? 1 : 2) | 0;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0MPC16string10StringView11has__suffix(self, str) {
  const self_len = self.end - self.start | 0;
  const str_len = str.end - str.start | 0;
  if (str_len <= self_len) {
    const start = self_len - str_len | 0;
    return str_len === 0 || self.str.charCodeAt(self.start + start | 0) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start + start | 0, str.str, str.start, str_len) : false;
  } else {
    return false;
  }
}
function _M0MPC16string6String11has__suffix(self, str) {
  return _M0MPC16string10StringView11has__suffix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0MPC16string6String11has__prefix(self, str) {
  return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGlE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGyE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGlE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGlE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGyE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = new Uint8Array([]);
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGyE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGlE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGlE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGlE(self, new_cap);
}
function _M0MPC15array5Array7reallocGyE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGyE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGyE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array4pushGlE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGlE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGyE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGyE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string10StringView8contains(self, str) {
  const _bind = str.end - str.start | 0;
  switch (_bind) {
    case 0: {
      return true;
    }
    case 1: {
      return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$2 = _M0MPC16string10StringView4find(self, str);
      return !(_bind$2 === undefined);
    }
  }
}
function _M0MPC16string6String8contains(self, str) {
  return _M0MPC16string10StringView8contains(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC14char4Char20is__ascii__uppercase(self) {
  return self >= 65 && self <= 90;
}
function _M0MPC16string6String9to__lower(self) {
  const _bind = _M0MPC16string6String8find__by(self, (c) => _M0MPC14char4Char20is__ascii__uppercase(c));
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.length);
    const head = new _M0TPC16string10StringView(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, head.str, head.start, _idx);
    const _bind_end = self.length;
    let _tmp = _idx;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind_end) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind_end) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__uppercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  }
}
function _M0MPC16string6String9get__char(self, idx) {
  if (idx >= 0 && idx < self.length) {
    const c = self.charCodeAt(idx);
    if (c >= 55296 && c <= 56319) {
      if ((idx + 1 | 0) < self.length) {
        const next = self.charCodeAt(idx + 1 | 0);
        return next >= 56320 && next <= 57343 ? _M0FPB32code__point__of__surrogate__pair(c, next) : -1;
      } else {
        return -1;
      }
    } else {
      return c >= 56320 && c <= 57343 ? -1 : c;
    }
  } else {
    return -1;
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0IPC16uint646UInt64PB4Show10to__string(self) {
  return _M0MPC16uint646UInt6418to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(len) {
  return new _M0TPB5ArrayGRPC14json4JsonE(new Array(len), len);
}
function _M0MPC16option6Option10unwrap__orGlE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGcE(self, default$$) {
  if (self === -1) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGiE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsRPC14json4JsonE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRPC14json4JsonE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGibE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGibE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsbE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGibE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsiE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGibE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsbE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGsiE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGibE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGibE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGibE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsbE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsiE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGibE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGibE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGibE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGibE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsbE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsbE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsRPC14json4JsonE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGibE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGibE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsbE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsbE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGibE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGibE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGibE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGibE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGibE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGibE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGibE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGibE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsbE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsbE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsbE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsiE(self, key, value) {
  _M0MPB3Map15set__with__hashGsiE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPC14json4JsonE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGibE(self, key, value) {
  _M0MPB3Map15set__with__hashGibE(self, key, value, _M0IPC13int3IntPB4Hash4hash(key));
}
function _M0MPB3Map3setGsbE(self, key, value) {
  _M0MPB3Map15set__with__hashGsbE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self, key, value) {
  _M0MPB3Map15set__with__hashGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self, key, value, _M0IPC13int3IntPB4Hash4hash(key));
}
function _M0MPB3Map3MapGsiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPC14json4JsonE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPC14json4JsonE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGibE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGibE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGibE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsbE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsbE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsbE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self, key) {
  const hash = _M0IPC13int3IntPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGibE(self, key) {
  const hash = _M0IPC13int3IntPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsbE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self, key) {
  const hash = _M0IPC13int3IntPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map13remove__entryGibE(self, entry) {
  const _bind = entry.prev;
  if (_bind === -1) {
    self.head = entry.next;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry.next;
  }
  const _bind$2 = entry.next;
  if (_bind$2 === undefined) {
    self.tail = entry.prev;
    return;
  } else {
    const _Some = _bind$2;
    const _next = _Some;
    _next.prev = entry.prev;
    return;
  }
}
function _M0MPB3Map11shift__backGibE(self, idx) {
  let _tmp = idx;
  while (true) {
    const cur = _tmp;
    const next = cur + 1 & self.capacity_mask;
    _L: {
      const _bind = self.entries[next];
      if (_bind === undefined) {
        break _L;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _x$2 = _x.psl;
        if (_x$2 === 0) {
          break _L;
        } else {
          _x.psl = _x.psl - 1 | 0;
          _M0MPB3Map10set__entryGibE(self, _x, cur);
          _tmp = next;
          continue;
        }
      }
    }
    self.entries[cur] = undefined;
    return;
  }
}
function _M0MPB3Map18remove__with__hashGibE(self, key, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        _M0MPB3Map13remove__entryGibE(self, _entry);
        _M0MPB3Map11shift__backGibE(self, idx);
        self.size = self.size - 1 | 0;
        return;
      }
      if (i > _entry.psl) {
        return;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map6removeGibE(self, key) {
  _M0MPB3Map18remove__with__hashGibE(self, key, _M0IPC13int3IntPB4Hash4hash(key));
}
function _M0MPB3Map4iterGsRPC14json4JsonE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      const v = self.charCodeAt(i);
      acc = _M0FPB13consume4__acc(acc, v);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0IPC13int3IntPB4Hash4hash(self) {
  const acc = (((_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0) >>> 0) + (4 >>> 0) | 0;
  return _M0FPB13finalize__acc(_M0FPB13consume4__acc(acc, self));
}
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0MPC15bytes5Bytes5makei(length, value) {
  if (length <= 0) {
    return $bytes_literal$0;
  }
  const arr = $makebytes(length, value(0));
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (i >>> 0 < arr.length) {
        arr[i] = value(i);
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array10FixedArray17blit__from__bytes(self, bytes_offset, src, src_offset, length) {
  const len1 = self.length;
  const len2 = src.length;
  if (length >= 0 && (bytes_offset >= 0 && (bytes_offset <= len1 && (length <= (len1 - bytes_offset | 0) && (src_offset >= 0 && (src_offset <= len2 && length <= (len2 - src_offset | 0))))))) {
    _M0MPC15array10FixedArray12unsafe__blitGyE(self, bytes_offset, src, src_offset, length);
    return;
  } else {
    $panic();
    return;
  }
}
function _M0MPC15bytes9BytesView9to__owned(self) {
  if ((self.end - self.start | 0) === self.buf.length) {
    return self.buf;
  }
  const bytes = $makebytes(self.end - self.start | 0, 0);
  _M0MPC15array10FixedArray17blit__from__bytes(bytes, 0, self.buf, self.start, self.end - self.start | 0);
  return bytes;
}
function _M0MPC15bytes5Bytes11from__array(arr) {
  const len = arr.end - arr.start | 0;
  if (len === 0) {
    return $bytes_literal$0;
  }
  const result = _M0MPB18UninitializedArray23unsafe__make__and__blitGyE(arr.buf, len, arr.start, 0, len);
  return result;
}
function _M0MPC15array5Array3popGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0MPC15array5Array5clearGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(self) {
  if (0 <= self.len) {
    self.len = 0;
    return;
  } else {
    $panic();
    return;
  }
}
function _M0FPC28internal7strconv9base__errGUiRPC16string10StringViewbEE() {
  return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv14base__err__str));
}
function _M0FPC28internal7strconv25check__and__consume__base(view, base) {
  if (base === 0) {
    _L: {
      let rest;
      _L$2: {
        let rest$2;
        _L$3: {
          let rest$3;
          _L$4: {
            if ((view.end - view.start | 0) >= 2) {
              const _x = view.str.charCodeAt(view.start);
              if (_x === 48) {
                const _x$2 = view.str.charCodeAt(view.start + 1 | 0);
                switch (_x$2) {
                  case 120: {
                    const _x$3 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest$3 = _x$3;
                    break _L$4;
                  }
                  case 88: {
                    const _x$4 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest$3 = _x$4;
                    break _L$4;
                  }
                  case 111: {
                    const _x$5 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest$2 = _x$5;
                    break _L$3;
                  }
                  case 79: {
                    const _x$6 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest$2 = _x$6;
                    break _L$3;
                  }
                  case 98: {
                    const _x$7 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest = _x$7;
                    break _L$2;
                  }
                  case 66: {
                    const _x$8 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    rest = _x$8;
                    break _L$2;
                  }
                  default: {
                    break _L;
                  }
                }
              } else {
                break _L;
              }
            } else {
              break _L;
            }
          }
          return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 16, _1: rest$3, _2: true });
        }
        return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 8, _1: rest$2, _2: true });
      }
      return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 2, _1: rest, _2: true });
    }
    return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 10, _1: view, _2: false });
  } else {
    _L: {
      let rest;
      _L$2: {
        let rest$2;
        _L$3: {
          let rest$3;
          _L$4: {
            if ((view.end - view.start | 0) >= 2) {
              const _x = view.str.charCodeAt(view.start);
              if (_x === 48) {
                const _x$2 = view.str.charCodeAt(view.start + 1 | 0);
                switch (_x$2) {
                  case 120: {
                    const _x$3 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 16) {
                      rest$3 = _x$3;
                      break _L$4;
                    } else {
                      break _L;
                    }
                  }
                  case 88: {
                    const _x$4 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 16) {
                      rest$3 = _x$4;
                      break _L$4;
                    } else {
                      break _L;
                    }
                  }
                  case 111: {
                    const _x$5 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 8) {
                      rest$2 = _x$5;
                      break _L$3;
                    } else {
                      break _L;
                    }
                  }
                  case 79: {
                    const _x$6 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 8) {
                      rest$2 = _x$6;
                      break _L$3;
                    } else {
                      break _L;
                    }
                  }
                  case 98: {
                    const _x$7 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 2) {
                      rest = _x$7;
                      break _L$2;
                    } else {
                      break _L;
                    }
                  }
                  case 66: {
                    const _x$8 = new _M0TPC16string10StringView(view.str, view.start + 2 | 0, view.end);
                    if (base === 2) {
                      rest = _x$8;
                      break _L$2;
                    } else {
                      break _L;
                    }
                  }
                  default: {
                    break _L;
                  }
                }
              } else {
                break _L;
              }
            } else {
              break _L;
            }
          }
          return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 16, _1: rest$3, _2: true });
        }
        return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 8, _1: rest$2, _2: true });
      }
      return new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: 2, _1: rest, _2: true });
    }
    return base >= 2 && base <= 36 ? new _M0DTPC16result6ResultGUiRPC16string10StringViewbERPC15error5ErrorE2Ok({ _0: base, _1: view, _2: false }) : _M0FPC28internal7strconv9base__errGUiRPC16string10StringViewbEE();
  }
}
function _M0FPC28internal7strconv10range__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv15range__err__str));
}
function _M0FPC28internal7strconv11syntax__errGlE() {
  return new _M0DTPC16result6ResultGlRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGiE() {
  return new _M0DTPC16result6ResultGiRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE() {
  return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGdE() {
  return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(self, init, f) {
  let _tmp = self;
  let _tmp$2 = init;
  let _tmp$3 = 0;
  while (true) {
    const str = _tmp;
    const ret = _tmp$2;
    const len = _tmp$3;
    _L: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          _tmp = _x$2;
          _tmp$2 = f(_x - 48 | 0, ret);
          _tmp$3 = len + 1 | 0;
          continue;
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            _tmp = _x$2;
            continue;
          } else {
            break _L;
          }
        }
      } else {
        break _L;
      }
    }
    return { _0: str, _1: ret, _2: len };
  }
}
function _M0FPC28internal7strconv13parse__digits(s, x) {
  return _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s, x, (digit, acc) => BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0))));
}
function _M0FPC28internal7strconv20try__parse__19digits(s, x) {
  let x$2 = x;
  let len = 0;
  let _tmp = s;
  while (true) {
    const s$2 = _tmp;
    let s$3;
    _L: {
      if ((s$2.end - s$2.start | 0) >= 1) {
        const _x = s$2.str.charCodeAt(s$2.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
          if (BigInt.asUintN(64, x$2) < BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
            len = len + 1 | 0;
            x$2 = BigInt.asUintN(64, BigInt.asUintN(64, x$2 * 10n) + BigInt.asUintN(64, BigInt((_x - 48 | 0) >>> 0)));
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        }
      } else {
        s$3 = s$2;
        break _L;
      }
    }
    return { _0: s$3, _1: x$2, _2: len };
  }
}
function _M0FPC28internal7strconv17parse__scientific(s) {
  let s$2 = s;
  let neg_exp = false;
  let rest;
  let ch;
  _L: {
    _L$2: {
      const _bind = s$2;
      if ((_bind.end - _bind.start | 0) >= 1) {
        const _x = _bind.str.charCodeAt(_bind.start);
        switch (_x) {
          case 43: {
            const _x$2 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$2;
            ch = _x;
            break _L$2;
          }
          case 45: {
            const _x$3 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$3;
            ch = _x;
            break _L$2;
          }
        }
      }
      break _L;
    }
    neg_exp = ch === 45;
    s$2 = rest;
  }
  _L$2: {
    const _bind = s$2;
    if ((_bind.end - _bind.start | 0) >= 1) {
      const _x = _bind.str.charCodeAt(_bind.start);
      if (_x >= 48 && _x <= 57) {
        const _bind$2 = _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s$2, _M0FPC28internal7strconv17parse__scientificN8exp__numS1769, (digit, exp_num) => BigInt.asIntN(64, exp_num) < BigInt.asIntN(64, 65536n) ? BigInt.asUintN(64, BigInt.asUintN(64, 10n * exp_num) + BigInt.asUintN(64, BigInt(digit))) : exp_num);
        const _s = _bind$2._0;
        const _exp_num = _bind$2._1;
        return neg_exp ? { _0: _s, _1: BigInt.asUintN(64, -_exp_num) } : { _0: _s, _1: _exp_num };
      } else {
        break _L$2;
      }
    } else {
      break _L$2;
    }
  }
  return undefined;
}
function _M0FPC28internal7strconv13parse__number(s) {
  let s$2;
  let negative;
  _L: {
    let rest;
    _L$2: {
      if ((s.end - s.start | 0) >= 1) {
        const _x = s.str.charCodeAt(s.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            s$2 = _x$2;
            negative = true;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            rest = _x$3;
            break _L$2;
          }
          default: {
            rest = s;
            break _L$2;
          }
        }
      } else {
        rest = s;
        break _L$2;
      }
    }
    s$2 = rest;
    negative = false;
    break _L;
  }
  if ((s$2.end - s$2.start | 0) === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  const _bind = _M0FPC28internal7strconv13parse__digits(s$2, 0n);
  const _s = _bind._0;
  const _mantissa = _bind._1;
  const _consumed = _bind._2;
  let mantissa = _mantissa;
  let s$3 = _s;
  let n_digits = _consumed;
  let n_after_dot = 0;
  let exponent = 0n;
  const _bind$2 = s$3;
  if ((_bind$2.end - _bind$2.start | 0) >= 1) {
    const _x = _bind$2.str.charCodeAt(_bind$2.start);
    if (_x === 46) {
      const _x$2 = new _M0TPC16string10StringView(_bind$2.str, _bind$2.start + 1 | 0, _bind$2.end);
      s$3 = _x$2;
      const _bind$3 = _M0FPC28internal7strconv13parse__digits(s$3, mantissa);
      const _new_s = _bind$3._0;
      const _new_mantissa = _bind$3._1;
      const _consumed_digit = _bind$3._2;
      s$3 = _new_s;
      mantissa = _new_mantissa;
      n_after_dot = _consumed_digit;
      exponent = BigInt.asUintN(64, -BigInt.asUintN(64, BigInt(n_after_dot)));
    }
  }
  n_digits = n_digits + n_after_dot | 0;
  if (n_digits === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  let exp_number = 0n;
  let rest;
  _L$2: {
    _L$3: {
      const _bind$3 = s$3;
      if ((_bind$3.end - _bind$3.start | 0) >= 1) {
        const _x = _bind$3.str.charCodeAt(_bind$3.start);
        switch (_x) {
          case 101: {
            const _x$2 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$2;
            break _L$3;
          }
          case 69: {
            const _x$3 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$3;
            break _L$3;
          }
        }
      }
      break _L$2;
    }
    const _bind$3 = _M0FPC28internal7strconv17parse__scientific(rest);
    let _bind$4;
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$3;
      _bind$4 = _Some;
    }
    const _new_s = _bind$4._0;
    const _exp_number_val = _bind$4._1;
    s$3 = _new_s;
    exp_number = _exp_number_val;
    exponent = BigInt.asUintN(64, exponent + exp_number);
  }
  const _bind$3 = s$3;
  if ((_bind$3.end - _bind$3.start | 0) === 0) {
    if (n_digits <= 19) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, false));
    }
    n_digits = n_digits - 19 | 0;
    let many_digits = false;
    let _tmp = s.str;
    let _tmp$2 = s.start;
    let _tmp$3 = s.end;
    _L$3: while (true) {
      const s_str = _tmp;
      const s_start = _tmp$2;
      const s_end = _tmp$3;
      _L$4: {
        let rest$2;
        let ch;
        _L$5: {
          if ((s_end - s_start | 0) >= 1) {
            const _x = s_str.charCodeAt(s_start);
            switch (_x) {
              case 48: {
                const _x$2 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$2;
                ch = _x;
                break _L$5;
              }
              case 46: {
                const _x$3 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$3;
                ch = _x;
                break _L$5;
              }
              default: {
                break _L$4;
              }
            }
          } else {
            break _L$4;
          }
        }
        n_digits = n_digits - ((ch - 46 | 0) / 2 | 0) | 0;
        _tmp = rest$2.str;
        _tmp$2 = rest$2.start;
        _tmp$3 = rest$2.end;
        continue;
      }
      break;
    }
    if (n_digits > 0) {
      many_digits = true;
      mantissa = 0n;
      const _bind$4 = _M0FPC28internal7strconv20try__parse__19digits(s, mantissa);
      const _s$2 = _bind$4._0;
      const _new_mantissa = _bind$4._1;
      const _consumed_digit = _bind$4._2;
      mantissa = _new_mantissa;
      let _tmp$4;
      if (BigInt.asUintN(64, mantissa) >= BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
        _tmp$4 = _consumed_digit;
      } else {
        if (_M0MPC16string6String24char__length__ge_2einner(_s$2.str, 1, _s$2.start, _s$2.end)) {
          const _tmp$5 = _s$2.str;
          const _bind$5 = _M0MPC16string6String29offset__of__nth__char_2einner(_s$2.str, 1, _s$2.start, _s$2.end);
          let _tmp$6;
          if (_bind$5 === undefined) {
            _tmp$6 = _s$2.end;
          } else {
            const _Some = _bind$5;
            _tmp$6 = _Some;
          }
          const _x = new _M0TPC16string10StringView(_tmp$5, _tmp$6, _s$2.end);
          const _bind$6 = _M0FPC28internal7strconv20try__parse__19digits(_x, mantissa);
          const _new_mantissa$2 = _bind$6._1;
          const _consumed_digit$2 = _bind$6._2;
          mantissa = _new_mantissa$2;
          _tmp$4 = _consumed_digit$2;
        } else {
          return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
        }
      }
      exponent = BigInt.asUintN(64, BigInt(_tmp$4));
      exponent = BigInt.asUintN(64, exponent + exp_number);
    }
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, many_digits));
  } else {
    return _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE();
  }
}
function _M0FPC28internal7strconv15parse__inf__nan(rest) {
  let pos;
  let rest$2;
  _L: {
    let rest$3;
    _L$2: {
      if ((rest.end - rest.start | 0) >= 1) {
        const _x = rest.str.charCodeAt(rest.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            pos = false;
            rest$2 = _x$2;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            rest$3 = _x$3;
            break _L$2;
          }
          default: {
            rest$3 = rest;
            break _L$2;
          }
        }
      } else {
        rest$3 = rest;
        break _L$2;
      }
    }
    pos = true;
    rest$2 = rest$3;
    break _L;
  }
  let _cursor_305 = 0;
  const _input_end_307 = rest$2.end - rest$2.start | 0;
  let _accept_state_308 = -1;
  let _match_end_309 = -1;
  let _labelled_block_result;
  _L$2: {
    let _labelled_block_result$2;
    _L$3: {
      if ((_cursor_305 + 2 | 0) < _input_end_307) {
        let _labelled_block_result$3;
        _L$4: {
          let _labelled_block_result$4;
          _L$5: {
            const _next_char_330 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_330 < 79) {
              if (_next_char_330 < 74) {
                if (_next_char_330 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$4;
                }
              } else {
                if (_next_char_330 > 77) {
                  _labelled_block_result$4 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              if (_next_char_330 > 104) {
                if (_next_char_330 < 110) {
                  if (_next_char_330 < 106) {
                    _labelled_block_result$3 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_330 > 110) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$5;
          _L$6: {
            const _next_char_328 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_328 < 66) {
              if (_next_char_328 < 65) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$5 = undefined;
                break _L$6;
              }
            } else {
              if (_next_char_328 > 96) {
                if (_next_char_328 < 98) {
                  _labelled_block_result$5 = undefined;
                  break _L$6;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_326 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_326 < 79) {
              if (_next_char_326 < 78) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_326 > 109) {
                if (_next_char_326 < 111) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if (_cursor_305 < _input_end_307) {
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _accept_state_308 = 0;
            _match_end_309 = _cursor_305;
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        let _labelled_block_result$4;
        _L$5: {
          const _next_char_324 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
          _cursor_305 = _cursor_305 + 1 | 0;
          if (_next_char_324 < 79) {
            if (_next_char_324 < 78) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$4 = undefined;
              break _L$5;
            }
          } else {
            if (_next_char_324 > 109) {
              if (_next_char_324 < 111) {
                _labelled_block_result$4 = undefined;
                break _L$5;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        let _labelled_block_result$5;
        _L$6: {
          const _next_char_322 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
          _cursor_305 = _cursor_305 + 1 | 0;
          if (_next_char_322 < 71) {
            if (_next_char_322 < 70) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$5 = undefined;
              break _L$6;
            }
          } else {
            if (_next_char_322 > 101) {
              if (_next_char_322 < 103) {
                _labelled_block_result$5 = undefined;
                break _L$6;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        if (_cursor_305 < _input_end_307) {
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_320 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_320 < 74) {
              if (_next_char_320 < 73) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_320 > 104) {
                if (_next_char_320 < 106) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if ((_cursor_305 + 3 | 0) < _input_end_307) {
            let _labelled_block_result$7;
            _L$8: {
              const _next_char_318 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_318 < 79) {
                if (_next_char_318 < 78) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$7 = undefined;
                  break _L$8;
                }
              } else {
                if (_next_char_318 > 109) {
                  if (_next_char_318 < 111) {
                    _labelled_block_result$7 = undefined;
                    break _L$8;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$8;
            _L$9: {
              const _next_char_316 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_316 < 74) {
                if (_next_char_316 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$8 = undefined;
                  break _L$9;
                }
              } else {
                if (_next_char_316 > 104) {
                  if (_next_char_316 < 106) {
                    _labelled_block_result$8 = undefined;
                    break _L$9;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$9;
            _L$10: {
              const _next_char_314 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_314 < 85) {
                if (_next_char_314 < 84) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$9 = undefined;
                  break _L$10;
                }
              } else {
                if (_next_char_314 > 115) {
                  if (_next_char_314 < 117) {
                    _labelled_block_result$9 = undefined;
                    break _L$10;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$10;
            _L$11: {
              const _next_char_312 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_312 < 90) {
                if (_next_char_312 < 89) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$10 = undefined;
                  break _L$11;
                }
              } else {
                if (_next_char_312 > 120) {
                  if (_next_char_312 < 122) {
                    _labelled_block_result$10 = undefined;
                    break _L$11;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            if (_cursor_305 < _input_end_307) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$2 = undefined;
              break _L$3;
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result$2 = undefined;
          break _L$3;
        }
      } else {
        _labelled_block_result = undefined;
        break _L$2;
      }
    }
    _accept_state_308 = 1;
    _match_end_309 = _cursor_305;
    _labelled_block_result = undefined;
    break _L$2;
  }
  const _bind = _accept_state_308;
  switch (_bind) {
    case 0: {
      return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double14not__a__number);
    }
    case 1: {
      return pos ? new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double8infinity) : new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double13neg__infinity);
    }
    default: {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  }
}
function _M0FPC28internal7strconv12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC28internal7strconv12checked__mulN6constrS1897;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  if (BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient)) {
    return undefined;
  }
  return BigInt.asUintN(64, a * b);
}
function _M0FPC28internal7strconv19overflow__threshold(base, neg) {
  if (!neg) {
    if (base === 10) {
      return 922337203685477581n;
    } else {
      if (base === 16) {
        return 576460752303423488n;
      } else {
        const _tmp = BigInt.asUintN(64, BigInt(base));
        if (_tmp === 0n) {
          $panic();
        }
        return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asIntN(64, 9223372036854775807n) / BigInt.asIntN(64, _tmp)) + 1n);
      }
    }
  } else {
    if (base === 10) {
      return 17524406870024074036n;
    } else {
      if (base === 16) {
        return 17870283321406128128n;
      } else {
        const _tmp = BigInt.asUintN(64, BigInt(base));
        if (_tmp === 0n) {
          $panic();
        }
        return BigInt.asUintN(64, BigInt.asIntN(64, 9223372036854775808n) / BigInt.asIntN(64, _tmp));
      }
    }
  }
}
function _M0FPC28internal7strconv20parse__int64_2einner(str, radix) {
  if (_M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(str, _M0FPC28internal7strconv20parse__int64_2einnerN6recordS1903)) {
    let neg;
    let rest;
    _L: {
      let rest$2;
      _L$2: {
        if ((str.end - str.start | 0) >= 1) {
          const _x = str.str.charCodeAt(str.start);
          switch (_x) {
            case 43: {
              const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
              neg = false;
              rest = _x$2;
              break _L;
            }
            case 45: {
              const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
              neg = true;
              rest = _x$3;
              break _L;
            }
            default: {
              rest$2 = str;
              break _L$2;
            }
          }
        } else {
          rest$2 = str;
          break _L$2;
        }
      }
      neg = false;
      rest = rest$2;
      break _L;
    }
    const _bind = _M0FPC28internal7strconv25check__and__consume__base(rest, radix);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    const _num_base = _bind$2._0;
    const _rest = _bind$2._1;
    const _allow_underscore = _bind$2._2;
    const overflow_threshold = _M0FPC28internal7strconv19overflow__threshold(_num_base, neg);
    let has_digit;
    if ((_rest.end - _rest.start | 0) >= 1) {
      const _x = _rest.str.charCodeAt(_rest.start);
      if (_x >= 48 && _x <= 57) {
        has_digit = true;
      } else {
        if (_x >= 97 && _x <= 122) {
          has_digit = true;
        } else {
          if (_x >= 65 && _x <= 90) {
            has_digit = true;
          } else {
            if ((_rest.end - _rest.start | 0) >= 2) {
              if (_x === 95) {
                const _x$2 = _rest.str.charCodeAt(_rest.start + 1 | 0);
                has_digit = _x$2 >= 48 && _x$2 <= 57 ? true : _x$2 >= 97 && _x$2 <= 122 ? true : _x$2 >= 65 && _x$2 <= 90;
              } else {
                has_digit = false;
              }
            } else {
              has_digit = false;
            }
          }
        }
      }
    } else {
      has_digit = false;
    }
    if (has_digit) {
      let _break_value;
      _L$2: {
        let _tmp = _rest;
        let _tmp$2 = 0n;
        let _tmp$3 = _allow_underscore;
        while (true) {
          const rest$2 = _tmp;
          const acc = _tmp$2;
          const allow_underscore = _tmp$3;
          let acc$2;
          let rest$3;
          let c;
          _L$3: {
            _L$4: {
              if ((rest$2.end - rest$2.start | 0) === 1) {
                const _x = rest$2.str.charCodeAt(rest$2.start);
                if (_x === 95) {
                  const _bind$3 = _M0FPC28internal7strconv11syntax__errGuE();
                  if (_bind$3.$tag === 1) {
                    const _ok = _bind$3;
                    _ok._0;
                  } else {
                    return _bind$3;
                  }
                } else {
                  const _c = _M0MPC16string6String16unsafe__char__at(rest$2.str, _M0MPC16string6String29offset__of__nth__char_2einner(rest$2.str, 0, rest$2.start, rest$2.end));
                  const _tmp$4 = rest$2.str;
                  const _bind$3 = _M0MPC16string6String29offset__of__nth__char_2einner(rest$2.str, 1, rest$2.start, rest$2.end);
                  let _tmp$5;
                  if (_bind$3 === undefined) {
                    _tmp$5 = rest$2.end;
                  } else {
                    const _Some = _bind$3;
                    _tmp$5 = _Some;
                  }
                  const _x$2 = new _M0TPC16string10StringView(_tmp$4, _tmp$5, rest$2.end);
                  acc$2 = acc;
                  rest$3 = _x$2;
                  c = _c;
                  break _L$4;
                }
              } else {
                if ((rest$2.end - rest$2.start | 0) >= 1) {
                  const _x = rest$2.str.charCodeAt(rest$2.start);
                  if (_x === 95) {
                    if (allow_underscore === false) {
                      const _bind$3 = _M0FPC28internal7strconv11syntax__errGuE();
                      if (_bind$3.$tag === 1) {
                        const _ok = _bind$3;
                        _ok._0;
                      } else {
                        return _bind$3;
                      }
                    } else {
                      const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
                      _tmp = _x$2;
                      _tmp$3 = false;
                      continue;
                    }
                  } else {
                    const _c = _M0MPC16string6String16unsafe__char__at(rest$2.str, _M0MPC16string6String29offset__of__nth__char_2einner(rest$2.str, 0, rest$2.start, rest$2.end));
                    const _tmp$4 = rest$2.str;
                    const _bind$3 = _M0MPC16string6String29offset__of__nth__char_2einner(rest$2.str, 1, rest$2.start, rest$2.end);
                    let _tmp$5;
                    if (_bind$3 === undefined) {
                      _tmp$5 = rest$2.end;
                    } else {
                      const _Some = _bind$3;
                      _tmp$5 = _Some;
                    }
                    const _x$2 = new _M0TPC16string10StringView(_tmp$4, _tmp$5, rest$2.end);
                    acc$2 = acc;
                    rest$3 = _x$2;
                    c = _c;
                    break _L$4;
                  }
                } else {
                  _break_value = acc;
                  break _L$2;
                }
              }
              break _L$3;
            }
            const c$2 = c;
            let d;
            if (c$2 >= 48 && c$2 <= 57) {
              d = c$2 - 48 | 0;
            } else {
              if (c$2 >= 97 && c$2 <= 122) {
                d = c$2 + -87 | 0;
              } else {
                if (c$2 >= 65 && c$2 <= 90) {
                  d = c$2 + -55 | 0;
                } else {
                  const _bind$3 = _M0FPC28internal7strconv11syntax__errGiE();
                  if (_bind$3.$tag === 1) {
                    const _ok = _bind$3;
                    d = _ok._0;
                  } else {
                    return _bind$3;
                  }
                }
              }
            }
            if (d < _num_base) {
              if (neg) {
                if (BigInt.asIntN(64, acc$2) >= BigInt.asIntN(64, overflow_threshold)) {
                  const next_acc = BigInt.asUintN(64, BigInt.asUintN(64, acc$2 * BigInt.asUintN(64, BigInt(_num_base))) - BigInt.asUintN(64, BigInt(d)));
                  if (BigInt.asIntN(64, next_acc) <= BigInt.asIntN(64, acc$2)) {
                    _tmp = rest$3;
                    _tmp$2 = next_acc;
                    _tmp$3 = true;
                    continue;
                  } else {
                    const _bind$3 = _M0FPC28internal7strconv10range__errGuE();
                    if (_bind$3.$tag === 1) {
                      const _ok = _bind$3;
                      _ok._0;
                    } else {
                      return _bind$3;
                    }
                  }
                } else {
                  const _bind$3 = _M0FPC28internal7strconv10range__errGuE();
                  if (_bind$3.$tag === 1) {
                    const _ok = _bind$3;
                    _ok._0;
                  } else {
                    return _bind$3;
                  }
                }
              } else {
                if (BigInt.asIntN(64, acc$2) < BigInt.asIntN(64, overflow_threshold)) {
                  const next_acc = BigInt.asUintN(64, BigInt.asUintN(64, acc$2 * BigInt.asUintN(64, BigInt(_num_base))) + BigInt.asUintN(64, BigInt(d)));
                  if (BigInt.asIntN(64, next_acc) >= BigInt.asIntN(64, acc$2)) {
                    _tmp = rest$3;
                    _tmp$2 = next_acc;
                    _tmp$3 = true;
                    continue;
                  } else {
                    const _bind$3 = _M0FPC28internal7strconv10range__errGuE();
                    if (_bind$3.$tag === 1) {
                      const _ok = _bind$3;
                      _ok._0;
                    } else {
                      return _bind$3;
                    }
                  }
                } else {
                  const _bind$3 = _M0FPC28internal7strconv10range__errGuE();
                  if (_bind$3.$tag === 1) {
                    const _ok = _bind$3;
                    _ok._0;
                  } else {
                    return _bind$3;
                  }
                }
              }
            } else {
              const _bind$3 = _M0FPC28internal7strconv11syntax__errGuE();
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _ok._0;
              } else {
                return _bind$3;
              }
            }
          }
          continue;
        }
      }
      return new _M0DTPC16result6ResultGlRPC15error5ErrorE2Ok(_break_value);
    } else {
      return _M0FPC28internal7strconv11syntax__errGlE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGlE();
  }
}
function _M0FPC28internal7strconv18parse__int_2einner(str, radix) {
  const _bind = _M0FPC28internal7strconv20parse__int64_2einner(str, radix);
  let n;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    n = _ok._0;
  } else {
    return _bind;
  }
  if (BigInt.asIntN(64, n) < BigInt.asIntN(64, 18446744071562067968n) || BigInt.asIntN(64, n) > BigInt.asIntN(64, 2147483647n)) {
    const _bind$2 = _M0FPC28internal7strconv10range__errGuE();
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _ok._0;
    } else {
      return _bind$2;
    }
  }
  return new _M0DTPC16result6ResultGiRPC15error5ErrorE2Ok(Number(BigInt.asIntN(32, n)) | 0);
}
function _M0FPC28internal7strconv17check__underscore(str) {
  if (_M0MPC16string10StringView20contains__code__unit(str, 95)) {
    let rest;
    if ((str.end - str.start | 0) >= 1) {
      const _x = str.str.charCodeAt(str.start);
      switch (_x) {
        case 43: {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$2;
          break;
        }
        case 45: {
          const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$3;
          break;
        }
        default: {
          rest = str;
        }
      }
    } else {
      rest = str;
    }
    let rest$2;
    let allow_underscore;
    let hex;
    _L: {
      let _cursor_223 = 0;
      const _input_end_225 = rest.end - rest.start | 0;
      let _accept_state_226 = -1;
      let _match_end_227 = -1;
      let _labelled_block_result;
      _L$2: {
        if ((_cursor_223 + 1 | 0) < _input_end_225) {
          if (rest.str.charCodeAt(rest.start + _cursor_223 | 0) === 48) {
            _cursor_223 = _cursor_223 + 1 | 0;
            let _labelled_block_result$2;
            _L$3: {
              let _labelled_block_result$3;
              _L$4: {
                let _labelled_block_result$4;
                _L$5: {
                  const _next_char_229 = rest.str.charCodeAt(rest.start + _cursor_223 | 0);
                  _cursor_223 = _cursor_223 + 1 | 0;
                  if (_next_char_229 < 89) {
                    if (_next_char_229 < 79) {
                      if (_next_char_229 === 66) {
                        _labelled_block_result$2 = undefined;
                        break _L$3;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      if (_next_char_229 > 79) {
                        if (_next_char_229 < 88) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$5;
                        }
                      } else {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      }
                    }
                  } else {
                    if (_next_char_229 > 97) {
                      if (_next_char_229 < 112) {
                        if (_next_char_229 < 99) {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        } else {
                          if (_next_char_229 > 110) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        if (_next_char_229 > 119) {
                          if (_next_char_229 < 121) {
                            _labelled_block_result$4 = undefined;
                            break _L$5;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                }
                _accept_state_226 = 2;
                _match_end_227 = _cursor_223;
                _labelled_block_result = undefined;
                break _L$2;
              }
              _accept_state_226 = 1;
              _match_end_227 = _cursor_223;
              _labelled_block_result = undefined;
              break _L$2;
            }
            _accept_state_226 = 0;
            _match_end_227 = _cursor_223;
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result = undefined;
          break _L$2;
        }
      }
      const _bind = _accept_state_226;
      switch (_bind) {
        case 2: {
          const rest$3 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_227, _input_end_225);
          rest$2 = rest$3;
          allow_underscore = true;
          hex = true;
          break _L;
        }
        case 1: {
          const rest$4 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_227, _input_end_225);
          rest$2 = rest$4;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        case 0: {
          const rest$5 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_227, _input_end_225);
          rest$2 = rest$5;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        default: {
          rest$2 = rest;
          allow_underscore = false;
          hex = false;
          break _L;
        }
      }
    }
    let _tmp = rest$2.str;
    let _tmp$2 = rest$2.start;
    let _tmp$3 = rest$2.end;
    let _tmp$4 = allow_underscore;
    let _tmp$5 = false;
    while (true) {
      const rest_str = _tmp;
      const rest_start = _tmp$2;
      const rest_end = _tmp$3;
      const allow_underscore$2 = _tmp$4;
      const follow_underscore = _tmp$5;
      let rest$3;
      _L$2: {
        _L$3: {
          let rest$4;
          _L$4: {
            _L$5: {
              let rest$5;
              _L$6: {
                let rest$6;
                _L$7: {
                  if ((rest_end - rest_start | 0) === 0) {
                    return true;
                  } else {
                    if ((rest_end - rest_start | 0) === 1) {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        return false;
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    } else {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        if (allow_underscore$2 === false) {
                          return false;
                        } else {
                          const _bind = rest_start + 1 | 0;
                          _tmp$2 = _bind;
                          _tmp$4 = false;
                          _tmp$5 = true;
                          continue;
                        }
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
                _tmp = rest$6.str;
                _tmp$2 = rest$6.start;
                _tmp$3 = rest$6.end;
                _tmp$4 = true;
                _tmp$5 = false;
                continue;
              }
              _tmp = rest$5.str;
              _tmp$2 = rest$5.start;
              _tmp$3 = rest$5.end;
              _tmp$4 = true;
              _tmp$5 = false;
              continue;
            }
            return false;
          }
          _tmp = rest$4.str;
          _tmp$2 = rest$4.start;
          _tmp$3 = rest$4.end;
          _tmp$4 = false;
          _tmp$5 = false;
          continue;
        }
        return false;
      }
      _tmp = rest$3.str;
      _tmp$2 = rest$3.start;
      _tmp$3 = rest$3.end;
      _tmp$4 = false;
      _tmp$5 = false;
      continue;
    }
  } else {
    return true;
  }
}
function _M0FPC28internal7strconv14eisel__umul128(a, b) {
  const a_lo = BigInt.asUintN(64, a & 4294967295n);
  const a_hi = BigInt.asUintN(64, BigInt.asUintN(64, a) >> BigInt(32 & 63));
  const b_lo = BigInt.asUintN(64, b & 4294967295n);
  const b_hi = BigInt.asUintN(64, BigInt.asUintN(64, b) >> BigInt(32 & 63));
  const x = BigInt.asUintN(64, a_lo * b_lo);
  const y = BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_lo) + BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(32 & 63)));
  const z = BigInt.asUintN(64, BigInt.asUintN(64, a_lo * b_hi) + BigInt.asUintN(64, y & 4294967295n));
  const hi = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_hi) + BigInt.asUintN(64, BigInt.asUintN(64, y) >> BigInt(32 & 63))) + BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(32 & 63)));
  return new _M0TPC28internal7strconv12EiselProduct(BigInt.asUintN(64, a * b), hi);
}
function _M0FPC28internal7strconv20try__eisel__lemire64(mantissa, exponent, negative) {
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, 0n)) {
    return negative ? $i64_reinterpret_f64(9223372036854775808n) : 0;
  }
  if (BigInt.asIntN(64, exponent) < BigInt.asIntN(64, 18446744073709551268n) || BigInt.asIntN(64, exponent) > BigInt.asIntN(64, 347n)) {
    return _M0FPC16double14not__a__number;
  }
  const exponent$2 = Number(BigInt.asIntN(32, exponent)) | 0;
  const table_index = Math.imul(exponent$2 - -348 | 0, 2) | 0;
  const pow_hi = table_index >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[table_index] : $oob();
  const _p = table_index + 1 | 0;
  const pow_lo = _p >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[_p] : $oob();
  const pow_exp2 = 1 + (Math.imul(exponent$2, 108853) >> 15) | 0;
  const leading_zeros = $i64_clz(mantissa);
  const normalized = BigInt.asUintN(64, mantissa << BigInt(leading_zeros & 63));
  let result_exp2 = ((pow_exp2 + 63 | 0) + 1023 | 0) - leading_zeros | 0;
  const product = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_hi);
  let product_hi = product.hi;
  let product_lo = product.lo;
  if (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 511n) && BigInt.asUintN(64, BigInt.asUintN(64, product_lo + normalized)) < BigInt.asUintN(64, normalized)) {
    const wider = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_lo);
    let merged_hi = product_hi;
    const merged_lo = BigInt.asUintN(64, product_lo + wider.hi);
    if (BigInt.asUintN(64, merged_lo) < BigInt.asUintN(64, product_lo)) {
      merged_hi = BigInt.asUintN(64, merged_hi + 1n);
    }
    if (BigInt.asUintN(64, BigInt.asUintN(64, merged_hi & 511n)) === BigInt.asUintN(64, 511n) && (BigInt.asUintN(64, BigInt.asUintN(64, merged_lo + 1n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, wider.lo + normalized)) < BigInt.asUintN(64, normalized))) {
      return _M0FPC16double14not__a__number;
    }
    product_hi = merged_hi;
    product_lo = merged_lo;
  }
  const top_bit = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(63 & 63)))) | 0;
  let result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(top_bit + 9 & 63));
  result_exp2 = result_exp2 - (1 - top_bit | 0) | 0;
  if (BigInt.asUintN(64, product_lo) === BigInt.asUintN(64, 0n) && (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa & 3n)) === BigInt.asUintN(64, 1n))) {
    return _M0FPC16double14not__a__number;
  }
  result_mantissa = BigInt.asUintN(64, result_mantissa + BigInt.asUintN(64, result_mantissa & 1n));
  result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
  if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(53 & 63))) > BigInt.asUintN(64, 0n)) {
    result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
    result_exp2 = result_exp2 + 1 | 0;
  }
  if (result_exp2 <= 0 || result_exp2 >= 2047) {
    return _M0FPC16double14not__a__number;
  }
  const exponent_bits = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(result_exp2 >>> 0)) << BigInt(52 & 63));
  let result_bits = BigInt.asUintN(64, exponent_bits | BigInt.asUintN(64, result_mantissa & 4503599627370495n));
  if (negative) {
    result_bits = BigInt.asUintN(64, result_bits | 9223372036854775808n);
  }
  return $i64_reinterpret_f64(result_bits);
}
function _M0MPC28internal7strconv7Decimal9new__priv() {
  return new _M0TPC28internal7strconv7Decimal($makebytes(800, 0), 0, 0, false, false, 0);
}
function _M0MPC28internal7strconv7Decimal4trim(self) {
  while (true) {
    let _tmp;
    if (self.digits_num > 0) {
      const _tmp$2 = self.digits;
      const _tmp$3 = self.digits_num - 1 | 0;
      _tmp = (_tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob()) === 0;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      self.digits_num = self.digits_num - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (self.digits_num === 0) {
    self.decimal_point = 0;
    return;
  } else {
    return;
  }
}
function _M0FPC28internal7strconv26parse__decimal__from__view(str) {
  const d = _M0MPC28internal7strconv7Decimal9new__priv();
  let has_dp = false;
  let has_digits = false;
  let rest;
  _L: {
    _L$2: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            d.negative = true;
            rest = _x$2;
            break;
          }
          case 43: {
            rest = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            break;
          }
          default: {
            break _L$2;
          }
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    rest = str;
  }
  let rest$2;
  let _tmp = rest;
  while (true) {
    const rest$3 = _tmp;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$3.end - rest$3.start | 0) >= 1) {
          const _x = rest$3.str.charCodeAt(rest$3.start);
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
            _tmp = _x$2;
            continue;
          } else {
            if (_x === 46) {
              const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
              if (!has_dp) {
                has_dp = true;
                d.decimal_point = d.digits_num;
                _tmp = _x$2;
                continue;
              } else {
                const _bind = _M0FPC28internal7strconv11syntax__errGuE();
                if (_bind.$tag === 1) {
                  const _ok = _bind;
                  _ok._0;
                } else {
                  return _bind;
                }
              }
            } else {
              if (_x >= 48 && _x <= 57) {
                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                has_digits = true;
                if (_x === 48 && d.digits_num === 0) {
                  d.decimal_point = d.decimal_point - 1 | 0;
                  _tmp = _x$2;
                  continue;
                }
                if (d.digits_num < d.digits.length) {
                  const _tmp$2 = d.digits;
                  const _tmp$3 = d.digits_num;
                  if (_tmp$3 >>> 0 < _tmp$2.length) {
                    _tmp$2[_tmp$3] = (_x - 48 | 0) & 255;
                  } else {
                    $oob();
                  }
                  d.digits_num = d.digits_num + 1 | 0;
                } else {
                  if (!has_dp) {
                    d.overflowed = d.overflowed + 1 | 0;
                  }
                  if (_x !== 48) {
                    d.truncated = true;
                  }
                }
                _tmp = _x$2;
                continue;
              } else {
                rest$4 = rest$3;
                break _L$3;
              }
            }
          }
        } else {
          rest$4 = rest$3;
          break _L$3;
        }
        break _L$2;
      }
      rest$2 = rest$4;
      break;
    }
    continue;
  }
  if (has_digits) {
    if (!has_dp) {
      d.decimal_point = d.digits_num;
    }
    let rest$3;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$2.end - rest$2.start | 0) >= 1) {
          const _x = rest$2.str.charCodeAt(rest$2.start);
          switch (_x) {
            case 101: {
              const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$2;
              break _L$3;
            }
            case 69: {
              const _x$3 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$3;
              break _L$3;
            }
            default: {
              rest$3 = rest$2;
            }
          }
        } else {
          rest$3 = rest$2;
        }
        break _L$2;
      }
      let exp_sign = 1;
      let rest$5;
      if ((rest$4.end - rest$4.start | 0) >= 1) {
        const _x = rest$4.str.charCodeAt(rest$4.start);
        switch (_x) {
          case 43: {
            rest$5 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            break;
          }
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            exp_sign = -1;
            rest$5 = _x$2;
            break;
          }
          default: {
            rest$5 = rest$4;
          }
        }
      } else {
        rest$5 = rest$4;
      }
      _L$4: {
        _L$5: {
          if ((rest$5.end - rest$5.start | 0) >= 1) {
            const _x = rest$5.str.charCodeAt(rest$5.start);
            if (_x >= 48 && _x <= 57) {
              const effective_dp = d.decimal_point + d.overflowed | 0;
              const exp_limit = exp_sign > 0 ? (effective_dp < 311 ? 311 - effective_dp | 0 : 0) : effective_dp > -331 ? effective_dp + 331 | 0 : 0;
              let exp = 0;
              let rest$6;
              let _tmp$2 = rest$5;
              while (true) {
                const rest$7 = _tmp$2;
                let rest$8;
                _L$6: {
                  if ((rest$7.end - rest$7.start | 0) >= 1) {
                    const _x$2 = rest$7.str.charCodeAt(rest$7.start);
                    if (_x$2 === 95) {
                      const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                      _tmp$2 = _x$3;
                      continue;
                    } else {
                      if (_x$2 >= 48 && _x$2 <= 57) {
                        const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                        if (exp < exp_limit) {
                          exp = (Math.imul(exp, 10) | 0) + (_x$2 - 48 | 0) | 0;
                          if (exp > exp_limit) {
                            exp = exp_limit;
                          }
                        }
                        _tmp$2 = _x$3;
                        continue;
                      } else {
                        rest$8 = rest$7;
                        break _L$6;
                      }
                    }
                  } else {
                    rest$8 = rest$7;
                    break _L$6;
                  }
                }
                rest$6 = rest$8;
                break;
              }
              d.decimal_point = d.decimal_point + (Math.imul(exp_sign, exp) | 0) | 0;
              rest$3 = rest$6;
            } else {
              break _L$5;
            }
          } else {
            break _L$5;
          }
          break _L$4;
        }
        const _bind = _M0FPC28internal7strconv11syntax__errGlE();
        if (_bind.$tag === 1) {
          const _ok = _bind;
          rest$3 = _ok._0;
        } else {
          return _bind;
        }
      }
    }
    if ((rest$3.end - rest$3.start | 0) === 0) {
      _M0MPC28internal7strconv7Decimal4trim(d);
      return new _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(d);
    } else {
      return _M0FPC28internal7strconv11syntax__errGlE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGlE();
  }
}
function _M0FPC28internal7strconv20parse__decimal__priv(str) {
  return _M0FPC28internal7strconv26parse__decimal__from__view(str);
}
function _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, negative) {
  const biased_exp = exponent - _M0FPC28internal7strconv12double__info.bias | 0;
  let bits = BigInt.asUintN(64, mantissa & BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) - 1n));
  const exp_bits = BigInt.asUintN(64, BigInt(biased_exp & ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)));
  bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, exp_bits << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)));
  if (negative) {
    bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) << BigInt(_M0FPC28internal7strconv12double__info.exponent_bits & 63)));
  }
  return bits;
}
function _M0MPC28internal7strconv7Decimal17should__round__up(self, d) {
  if (d < 0 || d >= self.digits_num) {
    return false;
  }
  let _tmp;
  const _tmp$2 = self.digits;
  if ((d >>> 0 < _tmp$2.length ? _tmp$2[d] : $oob()) === 5) {
    _tmp = (d + 1 | 0) === self.digits_num;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    if (self.truncated) {
      return true;
    }
    let _tmp$3;
    if (d > 0) {
      const _tmp$4 = self.digits;
      const _tmp$5 = d - 1 | 0;
      _tmp$3 = ((_tmp$5 >>> 0 < _tmp$4.length ? _tmp$4[_tmp$5] : $oob()) % 2 | 0) !== 0;
    } else {
      _tmp$3 = false;
    }
    return _tmp$3;
  }
  const _tmp$3 = self.digits;
  return (d >>> 0 < _tmp$3.length ? _tmp$3[d] : $oob()) >= 5;
}
function _M0MPC28internal7strconv7Decimal16rounded__integer(self) {
  if (self.decimal_point > 20) {
    return 18446744073709551615n;
  }
  let _tmp = 0n;
  let _tmp$2 = 0;
  while (true) {
    const n = _tmp;
    const i = _tmp$2;
    if (i < self.decimal_point && i < self.digits_num) {
      const _tmp$3 = BigInt.asUintN(64, n * 10n);
      const _tmp$4 = self.digits;
      const _p = i >>> 0 < _tmp$4.length ? _tmp$4[i] : $oob();
      _tmp = BigInt.asUintN(64, _tmp$3 + BigInt.asUintN(64, BigInt(_p)));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      let n$2;
      let _tmp$3 = n;
      let _tmp$4 = i;
      while (true) {
        const n$3 = _tmp$3;
        const i$2 = _tmp$4;
        if (i$2 < self.decimal_point) {
          _tmp$3 = BigInt.asUintN(64, n$3 * 10n);
          _tmp$4 = i$2 + 1 | 0;
          continue;
        } else {
          n$2 = n$3;
          break;
        }
      }
      return _M0MPC28internal7strconv7Decimal17should__round__up(self, self.decimal_point) ? BigInt.asUintN(64, n$2 + 1n) : n$2;
    }
  }
}
function _M0MPC28internal7strconv7Decimal11new__digits(self, s) {
  const new_digits = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._0;
  const cheat_num = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._1;
  const _bind = cheat_num.length;
  let less;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code_unit = cheat_num.charCodeAt(i);
      if (i >= self.digits_num) {
        less = true;
        break;
      }
      const d = code_unit - 48 | 0;
      const _tmp$2 = self.digits;
      if ((i >>> 0 < _tmp$2.length ? _tmp$2[i] : $oob()) !== d) {
        const _tmp$3 = self.digits;
        less = (i >>> 0 < _tmp$3.length ? _tmp$3[i] : $oob()) < d;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      less = false;
      break;
    }
  }
  return less ? new_digits - 1 | 0 : new_digits;
}
function _M0MPC28internal7strconv7Decimal11left__shift(self, s) {
  const new_digits = _M0MPC28internal7strconv7Decimal11new__digits(self, s);
  let read_index = self.digits_num - 1 | 0;
  let write_index = self.digits_num + new_digits | 0;
  let acc = 0n;
  while (true) {
    if (read_index >= 0) {
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const _p = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      const d = BigInt.asUintN(64, BigInt(_p));
      acc = BigInt.asUintN(64, acc + BigInt.asUintN(64, d << BigInt(s & 63)));
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, acc) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, quo * 10n)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$3 = self.digits;
        const _tmp$4 = write_index;
        if (_tmp$4 >>> 0 < _tmp$3.length) {
          _tmp$3[_tmp$4] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      read_index = read_index - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 0n)) {
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, acc) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, 10n * quo)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      continue;
    } else {
      break;
    }
  }
  self.digits_num = self.digits_num + new_digits | 0;
  if (self.digits_num > self.digits.length) {
    self.digits_num = self.digits.length;
  }
  self.decimal_point = self.decimal_point + new_digits | 0;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal12right__shift(self, s) {
  let read_index = 0;
  let write_index = 0;
  let acc = 0n;
  while (true) {
    if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
      if (read_index >= self.digits_num) {
        while (true) {
          if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
            acc = BigInt.asUintN(64, acc * 10n);
            read_index = read_index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break;
      }
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const d = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.decimal_point = self.decimal_point - (read_index - 1 | 0) | 0;
  const mask = BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(s & 63)) - 1n);
  while (true) {
    if (read_index < self.digits_num) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      const _tmp = self.digits;
      const _tmp$2 = write_index;
      if (_tmp$2 >>> 0 < _tmp.length) {
        _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
      } else {
        $oob();
      }
      write_index = write_index + 1 | 0;
      acc = BigInt.asUintN(64, acc & mask);
      const _tmp$3 = self.digits;
      const _tmp$4 = read_index;
      const d = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asUintN(64, acc) > BigInt.asUintN(64, 0n)) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
        } else {
          $oob();
        }
        write_index = write_index + 1 | 0;
      } else {
        if (BigInt.asUintN(64, out) > BigInt.asUintN(64, 0n)) {
          self.truncated = true;
        }
      }
      acc = BigInt.asUintN(64, acc & mask);
      acc = BigInt.asUintN(64, acc * 10n);
      continue;
    } else {
      break;
    }
  }
  self.digits_num = write_index;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal11shift__priv(self, s) {
  if (self.digits_num === 0) {
    return undefined;
  }
  let s$2 = s;
  if (s$2 > 0) {
    while (true) {
      if (s$2 > 59) {
        _M0MPC28internal7strconv7Decimal11left__shift(self, 59);
        s$2 = s$2 - 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal11left__shift(self, s$2);
  }
  if (s$2 < 0) {
    while (true) {
      if (s$2 < -59) {
        _M0MPC28internal7strconv7Decimal12right__shift(self, 59);
        s$2 = s$2 + 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal12right__shift(self, -s$2 | 0);
    return;
  } else {
    return;
  }
}
function _M0MPC28internal7strconv7Decimal16to__double__priv(self) {
  let exponent = 0;
  let mantissa = 0n;
  const effective_dp = self.decimal_point + self.overflowed | 0;
  if (self.digits_num === 0 || effective_dp < -330) {
    mantissa = 0n;
    exponent = _M0FPC28internal7strconv12double__info.bias;
    const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
    return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
  }
  if (self.decimal_point > 310) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  self.decimal_point = self.decimal_point + self.overflowed | 0;
  while (true) {
    if (self.decimal_point > 0) {
      let n;
      if (self.decimal_point >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = self.decimal_point;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
      exponent = exponent + n | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (self.decimal_point < 0) {
      _tmp = true;
    } else {
      let _tmp$2;
      if (self.decimal_point === 0) {
        const _tmp$3 = self.digits;
        _tmp$2 = (0 >>> 0 < _tmp$3.length ? _tmp$3[0] : $oob()) < 5;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      let n;
      if ((-self.decimal_point | 0) >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = -self.decimal_point | 0;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, n);
      exponent = exponent - n | 0;
      continue;
    } else {
      break;
    }
  }
  exponent = exponent - 1 | 0;
  if (exponent < (_M0FPC28internal7strconv12double__info.bias + 1 | 0)) {
    const n = (_M0FPC28internal7strconv12double__info.bias + 1 | 0) - exponent | 0;
    _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
    exponent = exponent + n | 0;
  }
  if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  _M0MPC28internal7strconv7Decimal11shift__priv(self, _M0FPC28internal7strconv12double__info.mantissa_bits + 1 | 0);
  mantissa = _M0MPC28internal7strconv7Decimal16rounded__integer(self);
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, BigInt.asUintN(64, 2n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) {
    mantissa = BigInt.asUintN(64, BigInt.asIntN(64, mantissa) >> BigInt(1 & 63));
    exponent = exponent + 1 | 0;
    if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
      const _bind = _M0FPC28internal7strconv10range__errGuE();
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
  }
  if (BigInt.asUintN(64, BigInt.asUintN(64, mantissa & BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) === BigInt.asUintN(64, 0n)) {
    exponent = _M0FPC28internal7strconv12double__info.bias;
  }
  const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
  return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
}
function _M0FPC28internal7strconv17pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC28internal7strconv5table.length ? _M0FPC28internal7strconv5table[_p] : $oob();
}
function _M0MPC28internal7strconv6Number14is__fast__path(self) {
  return BigInt.asIntN(64, _M0FPC28internal7strconv25min__exponent__fast__path) <= BigInt.asIntN(64, self.exponent) && (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv36max__exponent__disguised__fast__path) && (BigInt.asUintN(64, self.mantissa) <= BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path) && !self.many_digits));
}
function _M0MPC28internal7strconv6Number15try__fast__path(self) {
  if (_M0MPC28internal7strconv6Number14is__fast__path(self)) {
    let value;
    if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv25max__exponent__fast__path)) {
      const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
      value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC28internal7strconv17pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
    } else {
      const shift = BigInt.asUintN(64, self.exponent - _M0FPC28internal7strconv25max__exponent__fast__path);
      const _tmp = self.mantissa;
      const _p = Number(BigInt.asIntN(32, shift)) | 0;
      const _bind = _M0FPC28internal7strconv12checked__mul(_tmp, _p >>> 0 < _M0FPC28internal7strconv10int__pow10.length ? _M0FPC28internal7strconv10int__pow10[_p] : $oob());
      if (_bind === undefined) {
        return _M0DTPC16option6OptionGdE4None__;
      } else {
        const _Some = _bind;
        const _mantissa = _Some;
        if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path)) {
          return _M0DTPC16option6OptionGdE4None__;
        }
        value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, _M0FPC28internal7strconv25max__exponent__fast__path)) | 0);
      }
    }
    return new _M0DTPC16option6OptionGdE4Some(self.negative ? -value : value);
  } else {
    return _M0DTPC16option6OptionGdE4None__;
  }
}
function _M0FPC28internal7strconv13parse__double(str) {
  if (!((str.end - str.start | 0) === 0)) {
    if (_M0FPC28internal7strconv17check__underscore(str)) {
      const _bind = _M0FPC28internal7strconv13parse__number(str);
      let _bind$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _bind$2 = _ok._0;
      } else {
        return _bind;
      }
      if (_bind$2 === undefined) {
        return _M0FPC28internal7strconv15parse__inf__nan(str);
      } else {
        const _Some = _bind$2;
        const _num = _Some;
        const _bind$3 = _M0MPC28internal7strconv6Number15try__fast__path(_num);
        if (_bind$3.$tag === 1) {
          const _Some$2 = _bind$3;
          const _value = _Some$2._0;
          return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_value);
        } else {
          const fast = _num.many_digits ? _M0FPC16double14not__a__number : _M0FPC28internal7strconv20try__eisel__lemire64(_num.mantissa, _num.exponent, _num.negative);
          if (fast !== fast) {
            const _bind$4 = _M0FPC28internal7strconv20parse__decimal__priv(str);
            let _tmp;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp = _ok._0;
            } else {
              return _bind$4;
            }
            return _M0MPC28internal7strconv7Decimal16to__double__priv(_tmp);
          } else {
            return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(fast);
          }
        }
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGdE();
  }
}
function _M0MPC14json4Json4JsonGdE(value) {
  return _M0IPC16double6DoublePC14json6ToJson8to__json(value);
}
function _M0IPC14bool4BoolPC14json6ToJson8to__json(self) {
  return self ? _M0DTPC14json4Json4True__ : _M0DTPC14json4Json5False__;
}
function _M0IPC15int645Int64PC14json6ToJson8to__json(self) {
  const _p = _M0MPC15int645Int6418to__string_2einner(self, 10);
  return new _M0DTPC14json4Json6String(_p);
}
function _M0IPC16double6DoublePC14json6ToJson8to__json(self) {
  if (self !== self) {
    const _p = "NaN";
    return new _M0DTPC14json4Json6String(_p);
  } else {
    if (self > $i64_reinterpret_f64(9218868437227405311n)) {
      const _p = "Infinity";
      return new _M0DTPC14json4Json6String(_p);
    } else {
      if (self < $i64_reinterpret_f64(18442240474082181119n)) {
        const _p = "-Infinity";
        return new _M0DTPC14json4Json6String(_p);
      } else {
        const _p = undefined;
        return new _M0DTPC14json4Json6Number(self, _p);
      }
    }
  }
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGlE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IPC15int645Int64PC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0FPC14json20need__escape__scalar(str, escape_slash, start, end) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _p = str.charCodeAt(i);
      if (_p === 34 || (_p === 92 || (_p < 32 || escape_slash && _p === 47))) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPC14json12need__escape(str, escape_slash) {
  return _M0FPC14json20need__escape__scalar(str, escape_slash, 0, str.length);
}
function _M0FPC14json13write__escape(buf, code) {
  switch (code) {
    case 34: {
      const _p = "\\\"";
      buf.val = `${buf.val}${_p}`;
      return;
    }
    case 92: {
      const _p$2 = "\\\\";
      buf.val = `${buf.val}${_p$2}`;
      return;
    }
    case 47: {
      const _p$3 = "\\/";
      buf.val = `${buf.val}${_p$3}`;
      return;
    }
    case 10: {
      const _p$4 = "\\n";
      buf.val = `${buf.val}${_p$4}`;
      return;
    }
    case 13: {
      const _p$5 = "\\r";
      buf.val = `${buf.val}${_p$5}`;
      return;
    }
    case 8: {
      const _p$6 = "\\b";
      buf.val = `${buf.val}${_p$6}`;
      return;
    }
    case 9: {
      const _p$7 = "\\t";
      buf.val = `${buf.val}${_p$7}`;
      return;
    }
    case 12: {
      const _p$8 = "\\f";
      buf.val = `${buf.val}${_p$8}`;
      return;
    }
    default: {
      const _p$9 = "\\u00";
      buf.val = `${buf.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(buf, _M0MPC14byte4Byte7to__hex(code & 255));
      return;
    }
  }
}
function _M0FPC14json14write__escaped(buf, str, escape_slash) {
  if (!_M0FPC14json12need__escape(str, escape_slash)) {
    buf.val = `${buf.val}${str}`;
    return undefined;
  }
  const _bind = str.length;
  let _tmp = 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const run_start = _tmp$2;
    if (i < _bind) {
      const code = str.charCodeAt(i);
      if (code === 34 || (code === 92 || (code < 32 || escape_slash && code === 47))) {
        _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string6String19exact__view_2einner(str, run_start, i));
        _M0FPC14json13write__escape(buf, code);
        _tmp = i + 1 | 0;
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string6String19exact__view_2einner(str, run_start, undefined));
      return;
    }
  }
}
function _M0FPC14json13write__indent(buf, cache, level, indent) {
  while (true) {
    if (cache.len <= level) {
      if (cache.len >= 1) {
        const _bind = cache.len - 1 | 0;
        const _last = cache.buf[_bind];
        _M0MPC15array5Array4pushGlE(cache, `${_last}${_M0MPC16string6String6repeat(" ", indent)}`);
      } else {
        _M0MPC15array5Array4pushGlE(cache, "\n");
      }
      continue;
    } else {
      break;
    }
  }
  if (level < 0 || level >= cache.len) {
    $panic();
  }
  const _p = cache.buf[level];
  buf.val = `${buf.val}${_p}`;
}
function _M0MPC14json4Json17stringify_2einner(self, escape_slash, indent, replacer) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(0);
  const indent_cache = new _M0TPB5ArrayGsE([], 0);
  const stack = new _M0TPB5ArrayGRPC14json10WriteFrameE([], 0);
  let depth = 0;
  let _tmp = self;
  _L: while (true) {
    const x = _tmp;
    if (x === undefined) {
      if (stack.len === 0) {
        break;
      } else {
        const _bind = stack.len - 1 | 0;
        const _x = stack.buf[_bind];
        if (_x.$tag === 0) {
          const _Array = _x;
          const _arr = _Array._0;
          const _i = _Array._1;
          if (_i < _arr.len) {
            if (_i < 0 || _i >= _arr.len) {
              $panic();
            }
            const element = _arr.buf[_i];
            _Array._1 = _i + 1 | 0;
            if (_i > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
            }
            _tmp = element;
            continue;
          } else {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(stack);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
            _tmp = undefined;
            continue;
          }
        } else {
          const _Object = _x;
          const _iterator = _Object._0;
          const _first = _Object._1;
          const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_iterator);
          if (_bind$2 === undefined) {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(stack);
            if (indent > 0 && !_first) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
            _tmp = undefined;
            continue;
          } else {
            const _Some = _bind$2;
            const _x$2 = _Some;
            const _k = _x$2._0;
            const _v = _x$2._1;
            let v2 = _v;
            if (replacer === undefined) {
            } else {
              const _Some$2 = replacer;
              const _replacer = _Some$2;
              const _func = _replacer.f;
              const _bind$3 = _func(_k, _v);
              if (_bind$3 === undefined) {
                _tmp = undefined;
                continue;
              } else {
                const _Some$3 = _bind$3;
                const _v$2 = _Some$3;
                v2 = _v$2;
              }
            }
            if (!_first) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
            }
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
            _M0FPC14json14write__escaped(buf, _k, escape_slash);
            const _p = "\":";
            buf.val = `${buf.val}${_p}`;
            if (indent > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
            }
            _Object._1 = false;
            _tmp = v2;
            continue;
          }
        }
      }
    } else {
      const _Some = x;
      const _value = _Some;
      switch (_value.$tag) {
        case 6: {
          const _Object = _value;
          const _members = _Object._0;
          if (_members.size === 0) {
            const _p = "{}";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
            _M0MPC15array5Array4pushGlE(stack, new _M0DTPC14json10WriteFrame6Object(_M0MPB3Map4iterGsRPC14json4JsonE(_members), true));
          }
          break;
        }
        case 5: {
          const _Array = _value;
          const _arr = _Array._0;
          if (_arr.len === 0) {
            const _p = "[]";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0MPC15array5Array4pushGlE(stack, new _M0DTPC14json10WriteFrame5Array(_arr, 0));
          }
          break;
        }
        case 4: {
          const _String = _value;
          const _s = _String._0;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          _M0FPC14json14write__escaped(buf, _s, escape_slash);
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          break;
        }
        case 3: {
          const _Number = _value;
          const _n = _Number._0;
          const _repr = _Number._1;
          if (_repr === undefined) {
            if (!(_n >= _M0FPB18double__min__value && _n <= _M0FPB18double__max__value)) {
              _tmp = _M0MPC14json4Json4JsonGdE(_n);
              continue _L;
            } else {
              _M0MPB13StringBuilder13write__objectGdE(buf, _n);
            }
          } else {
            const _Some$2 = _repr;
            const _r = _Some$2;
            buf.val = `${buf.val}${_r}`;
          }
          break;
        }
        case 1: {
          const _p = "true";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 2: {
          const _p$2 = "false";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        default: {
          const _p$3 = "null";
          buf.val = `${buf.val}${_p$3}`;
        }
      }
      _tmp = undefined;
      continue;
    }
  }
  return buf.val;
}
function _M0FPC28encoding4utf821utf8__find__malformed(src, src_offset, src_length) {
  const _bind = src_offset + src_length | 0;
  const _bind$2 = src.length;
  const _bind$3 = src_offset < 0 ? 0 : src_offset > _bind$2 ? _bind$2 : src_offset;
  const _bind$4 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
  const view = new _M0TPC15bytes9BytesView(src, _bind$3, _bind$4 > _bind$3 ? _bind$4 : _bind$3);
  let _tmp = view;
  while (true) {
    const bytes = _tmp;
    let malformed;
    _L: {
      let rest;
      _L$2: {
        let rest$2;
        _L$3: {
          let rest$3;
          _L$4: {
            let rest$4;
            _L$5: {
              if ((bytes.end - bytes.start | 0) === 0) {
                return -1;
              } else {
                if ((bytes.end - bytes.start | 0) >= 8) {
                  const _x = bytes.buf[bytes.start];
                  if (_x <= 127) {
                    const _x$2 = bytes.buf[bytes.start + 1 | 0];
                    if (_x$2 <= 127) {
                      const _x$3 = bytes.buf[bytes.start + 2 | 0];
                      if (_x$3 <= 127) {
                        const _x$4 = bytes.buf[bytes.start + 3 | 0];
                        if (_x$4 <= 127) {
                          const _x$5 = bytes.buf[bytes.start + 4 | 0];
                          if (_x$5 <= 127) {
                            const _x$6 = bytes.buf[bytes.start + 5 | 0];
                            if (_x$6 <= 127) {
                              const _x$7 = bytes.buf[bytes.start + 6 | 0];
                              if (_x$7 <= 127) {
                                const _x$8 = bytes.buf[bytes.start + 7 | 0];
                                if (_x$8 <= 127) {
                                  const _x$9 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 8 | 0, bytes.end);
                                  _tmp = _x$9;
                                  continue;
                                } else {
                                  const _x$9 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 1 | 0, bytes.end);
                                  rest$4 = _x$9;
                                  break _L$5;
                                }
                              } else {
                                const _x$8 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 1 | 0, bytes.end);
                                rest$4 = _x$8;
                                break _L$5;
                              }
                            } else {
                              const _x$7 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 1 | 0, bytes.end);
                              rest$4 = _x$7;
                              break _L$5;
                            }
                          } else {
                            const _x$6 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 1 | 0, bytes.end);
                            rest$4 = _x$6;
                            break _L$5;
                          }
                        } else {
                          const _x$5 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 1 | 0, bytes.end);
                          rest$4 = _x$5;
                          break _L$5;
                        }
                      } else {
                        const _x$4 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 1 | 0, bytes.end);
                        rest$4 = _x$4;
                        break _L$5;
                      }
                    } else {
                      const _x$3 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 1 | 0, bytes.end);
                      rest$4 = _x$3;
                      break _L$5;
                    }
                  } else {
                    if (_x >= 194 && _x <= 223) {
                      const _x$2 = bytes.buf[bytes.start + 1 | 0];
                      if (_x$2 >= 128 && _x$2 <= 191) {
                        const _x$3 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 2 | 0, bytes.end);
                        rest$3 = _x$3;
                        break _L$4;
                      } else {
                        malformed = bytes;
                        break _L;
                      }
                    } else {
                      if (_x === 224) {
                        const _x$2 = bytes.buf[bytes.start + 1 | 0];
                        if (_x$2 >= 160 && _x$2 <= 191) {
                          const _x$3 = bytes.buf[bytes.start + 2 | 0];
                          if (_x$3 >= 128 && _x$3 <= 191) {
                            const _x$4 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 3 | 0, bytes.end);
                            rest$2 = _x$4;
                            break _L$3;
                          } else {
                            malformed = bytes;
                            break _L;
                          }
                        } else {
                          malformed = bytes;
                          break _L;
                        }
                      } else {
                        if (_x >= 225 && _x <= 236) {
                          const _x$2 = bytes.buf[bytes.start + 1 | 0];
                          if (_x$2 >= 128 && _x$2 <= 191) {
                            const _x$3 = bytes.buf[bytes.start + 2 | 0];
                            if (_x$3 >= 128 && _x$3 <= 191) {
                              const _x$4 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 3 | 0, bytes.end);
                              rest$2 = _x$4;
                              break _L$3;
                            } else {
                              malformed = bytes;
                              break _L;
                            }
                          } else {
                            malformed = bytes;
                            break _L;
                          }
                        } else {
                          if (_x === 237) {
                            const _x$2 = bytes.buf[bytes.start + 1 | 0];
                            if (_x$2 >= 128 && _x$2 <= 159) {
                              const _x$3 = bytes.buf[bytes.start + 2 | 0];
                              if (_x$3 >= 128 && _x$3 <= 191) {
                                const _x$4 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 3 | 0, bytes.end);
                                rest$2 = _x$4;
                                break _L$3;
                              } else {
                                malformed = bytes;
                                break _L;
                              }
                            } else {
                              malformed = bytes;
                              break _L;
                            }
                          } else {
                            if (_x >= 238 && _x <= 239) {
                              const _x$2 = bytes.buf[bytes.start + 1 | 0];
                              if (_x$2 >= 128 && _x$2 <= 191) {
                                const _x$3 = bytes.buf[bytes.start + 2 | 0];
                                if (_x$3 >= 128 && _x$3 <= 191) {
                                  const _x$4 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 3 | 0, bytes.end);
                                  rest$2 = _x$4;
                                  break _L$3;
                                } else {
                                  malformed = bytes;
                                  break _L;
                                }
                              } else {
                                malformed = bytes;
                                break _L;
                              }
                            } else {
                              if (_x === 240) {
                                const _x$2 = bytes.buf[bytes.start + 1 | 0];
                                if (_x$2 >= 144 && _x$2 <= 191) {
                                  const _x$3 = bytes.buf[bytes.start + 2 | 0];
                                  if (_x$3 >= 128 && _x$3 <= 191) {
                                    const _x$4 = bytes.buf[bytes.start + 3 | 0];
                                    if (_x$4 >= 128 && _x$4 <= 191) {
                                      const _x$5 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 4 | 0, bytes.end);
                                      rest = _x$5;
                                      break _L$2;
                                    } else {
                                      malformed = bytes;
                                      break _L;
                                    }
                                  } else {
                                    malformed = bytes;
                                    break _L;
                                  }
                                } else {
                                  malformed = bytes;
                                  break _L;
                                }
                              } else {
                                if (_x >= 241 && _x <= 243) {
                                  const _x$2 = bytes.buf[bytes.start + 1 | 0];
                                  if (_x$2 >= 128 && _x$2 <= 191) {
                                    const _x$3 = bytes.buf[bytes.start + 2 | 0];
                                    if (_x$3 >= 128 && _x$3 <= 191) {
                                      const _x$4 = bytes.buf[bytes.start + 3 | 0];
                                      if (_x$4 >= 128 && _x$4 <= 191) {
                                        const _x$5 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 4 | 0, bytes.end);
                                        rest = _x$5;
                                        break _L$2;
                                      } else {
                                        malformed = bytes;
                                        break _L;
                                      }
                                    } else {
                                      malformed = bytes;
                                      break _L;
                                    }
                                  } else {
                                    malformed = bytes;
                                    break _L;
                                  }
                                } else {
                                  if (_x === 244) {
                                    const _x$2 = bytes.buf[bytes.start + 1 | 0];
                                    if (_x$2 >= 128 && _x$2 <= 143) {
                                      const _x$3 = bytes.buf[bytes.start + 2 | 0];
                                      if (_x$3 >= 128 && _x$3 <= 191) {
                                        const _x$4 = bytes.buf[bytes.start + 3 | 0];
                                        if (_x$4 >= 128 && _x$4 <= 191) {
                                          const _x$5 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 4 | 0, bytes.end);
                                          rest = _x$5;
                                          break _L$2;
                                        } else {
                                          malformed = bytes;
                                          break _L;
                                        }
                                      } else {
                                        malformed = bytes;
                                        break _L;
                                      }
                                    } else {
                                      malformed = bytes;
                                      break _L;
                                    }
                                  } else {
                                    malformed = bytes;
                                    break _L;
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                } else {
                  const _x = bytes.buf[bytes.start];
                  if (_x >= 0 && _x <= 127) {
                    const _x$2 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 1 | 0, bytes.end);
                    rest$4 = _x$2;
                    break _L$5;
                  } else {
                    if ((bytes.end - bytes.start | 0) >= 2) {
                      if (_x >= 194 && _x <= 223) {
                        const _x$2 = bytes.buf[bytes.start + 1 | 0];
                        if (_x$2 >= 128 && _x$2 <= 191) {
                          const _x$3 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 2 | 0, bytes.end);
                          rest$3 = _x$3;
                          break _L$4;
                        } else {
                          malformed = bytes;
                          break _L;
                        }
                      } else {
                        if ((bytes.end - bytes.start | 0) >= 3) {
                          if (_x === 224) {
                            const _x$2 = bytes.buf[bytes.start + 1 | 0];
                            if (_x$2 >= 160 && _x$2 <= 191) {
                              const _x$3 = bytes.buf[bytes.start + 2 | 0];
                              if (_x$3 >= 128 && _x$3 <= 191) {
                                const _x$4 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 3 | 0, bytes.end);
                                rest$2 = _x$4;
                                break _L$3;
                              } else {
                                malformed = bytes;
                                break _L;
                              }
                            } else {
                              malformed = bytes;
                              break _L;
                            }
                          } else {
                            if (_x >= 225 && _x <= 236) {
                              const _x$2 = bytes.buf[bytes.start + 1 | 0];
                              if (_x$2 >= 128 && _x$2 <= 191) {
                                const _x$3 = bytes.buf[bytes.start + 2 | 0];
                                if (_x$3 >= 128 && _x$3 <= 191) {
                                  const _x$4 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 3 | 0, bytes.end);
                                  rest$2 = _x$4;
                                  break _L$3;
                                } else {
                                  malformed = bytes;
                                  break _L;
                                }
                              } else {
                                malformed = bytes;
                                break _L;
                              }
                            } else {
                              if (_x === 237) {
                                const _x$2 = bytes.buf[bytes.start + 1 | 0];
                                if (_x$2 >= 128 && _x$2 <= 159) {
                                  const _x$3 = bytes.buf[bytes.start + 2 | 0];
                                  if (_x$3 >= 128 && _x$3 <= 191) {
                                    const _x$4 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 3 | 0, bytes.end);
                                    rest$2 = _x$4;
                                    break _L$3;
                                  } else {
                                    malformed = bytes;
                                    break _L;
                                  }
                                } else {
                                  malformed = bytes;
                                  break _L;
                                }
                              } else {
                                if (_x >= 238 && _x <= 239) {
                                  const _x$2 = bytes.buf[bytes.start + 1 | 0];
                                  if (_x$2 >= 128 && _x$2 <= 191) {
                                    const _x$3 = bytes.buf[bytes.start + 2 | 0];
                                    if (_x$3 >= 128 && _x$3 <= 191) {
                                      const _x$4 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 3 | 0, bytes.end);
                                      rest$2 = _x$4;
                                      break _L$3;
                                    } else {
                                      malformed = bytes;
                                      break _L;
                                    }
                                  } else {
                                    malformed = bytes;
                                    break _L;
                                  }
                                } else {
                                  if ((bytes.end - bytes.start | 0) >= 4) {
                                    if (_x === 240) {
                                      const _x$2 = bytes.buf[bytes.start + 1 | 0];
                                      if (_x$2 >= 144 && _x$2 <= 191) {
                                        const _x$3 = bytes.buf[bytes.start + 2 | 0];
                                        if (_x$3 >= 128 && _x$3 <= 191) {
                                          const _x$4 = bytes.buf[bytes.start + 3 | 0];
                                          if (_x$4 >= 128 && _x$4 <= 191) {
                                            const _x$5 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 4 | 0, bytes.end);
                                            rest = _x$5;
                                            break _L$2;
                                          } else {
                                            malformed = bytes;
                                            break _L;
                                          }
                                        } else {
                                          malformed = bytes;
                                          break _L;
                                        }
                                      } else {
                                        malformed = bytes;
                                        break _L;
                                      }
                                    } else {
                                      if (_x >= 241 && _x <= 243) {
                                        const _x$2 = bytes.buf[bytes.start + 1 | 0];
                                        if (_x$2 >= 128 && _x$2 <= 191) {
                                          const _x$3 = bytes.buf[bytes.start + 2 | 0];
                                          if (_x$3 >= 128 && _x$3 <= 191) {
                                            const _x$4 = bytes.buf[bytes.start + 3 | 0];
                                            if (_x$4 >= 128 && _x$4 <= 191) {
                                              const _x$5 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 4 | 0, bytes.end);
                                              rest = _x$5;
                                              break _L$2;
                                            } else {
                                              malformed = bytes;
                                              break _L;
                                            }
                                          } else {
                                            malformed = bytes;
                                            break _L;
                                          }
                                        } else {
                                          malformed = bytes;
                                          break _L;
                                        }
                                      } else {
                                        if (_x === 244) {
                                          const _x$2 = bytes.buf[bytes.start + 1 | 0];
                                          if (_x$2 >= 128 && _x$2 <= 143) {
                                            const _x$3 = bytes.buf[bytes.start + 2 | 0];
                                            if (_x$3 >= 128 && _x$3 <= 191) {
                                              const _x$4 = bytes.buf[bytes.start + 3 | 0];
                                              if (_x$4 >= 128 && _x$4 <= 191) {
                                                const _x$5 = new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 4 | 0, bytes.end);
                                                rest = _x$5;
                                                break _L$2;
                                              } else {
                                                malformed = bytes;
                                                break _L;
                                              }
                                            } else {
                                              malformed = bytes;
                                              break _L;
                                            }
                                          } else {
                                            malformed = bytes;
                                            break _L;
                                          }
                                        } else {
                                          malformed = bytes;
                                          break _L;
                                        }
                                      }
                                    }
                                  } else {
                                    malformed = bytes;
                                    break _L;
                                  }
                                }
                              }
                            }
                          }
                        } else {
                          malformed = bytes;
                          break _L;
                        }
                      }
                    } else {
                      malformed = bytes;
                      break _L;
                    }
                  }
                }
              }
            }
            _tmp = rest$4;
            continue;
          }
          _tmp = rest$3;
          continue;
        }
        _tmp = rest$2;
        continue;
      }
      _tmp = rest;
      continue;
    }
    return malformed.start - src_offset | 0;
  }
}
function _M0FPC28encoding4utf825strict__malformed__suffix(bytes) {
  const input = bytes.buf;
  const src_offset = bytes.start;
  const src_length = bytes.end - bytes.start | 0;
  const malformed_offset = _M0FPC28encoding4utf821utf8__find__malformed(input, src_offset, src_length);
  const _bind = bytes.end - bytes.start | 0;
  const _bind$2 = malformed_offset < 0 ? 0 : malformed_offset > _bind ? _bind : malformed_offset;
  return new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + _bind$2 | 0, bytes.start + _bind | 0);
}
function _M0FPC28encoding4utf815drop__utf8__bom(bytes, ignore_bom) {
  _L: {
    if (ignore_bom) {
      _L$2: {
        if ((bytes.end - bytes.start | 0) >= 3) {
          const _x = bytes.buf[bytes.start];
          if (_x === 239) {
            const _x$2 = bytes.buf[bytes.start + 1 | 0];
            if (_x$2 === 187) {
              const _x$3 = bytes.buf[bytes.start + 2 | 0];
              if (_x$3 === 191) {
                return new _M0TPC15bytes9BytesView(bytes.buf, bytes.start + 3 | 0, bytes.end);
              } else {
                break _L$2;
              }
            } else {
              break _L$2;
            }
          } else {
            break _L$2;
          }
        } else {
          break _L$2;
        }
      }
      break _L;
    } else {
      break _L;
    }
  }
  return bytes;
}
function _M0FPC28encoding4utf814decode_2einner(bytes, ignore_bom) {
  const result = _M0FPC28encoding4utf816decode__utf8__js(bytes.buf, bytes.start, bytes.end - bytes.start | 0, !ignore_bom);
  if (result.length === 1) {
    return new _M0DTPC16result6ResultGsRPC28encoding4utf89MalformedE2Ok(0 >>> 0 < result.length ? result[0] : $oob());
  } else {
    const bytes$2 = _M0FPC28encoding4utf815drop__utf8__bom(bytes, ignore_bom);
    return new _M0DTPC16result6ResultGsRPC28encoding4utf89MalformedE3Err(new _M0DTPC15error5Error60moonbitlang_2fcore_2fencoding_2futf8_2eMalformed_2eMalformed(_M0FPC28encoding4utf825strict__malformed__suffix(bytes$2)));
  }
}
function _M0FPC28encoding4utf821decode__lossy_2einner(bytes, ignore_bom) {
  return _M0FPC28encoding4utf823decode__utf8__lossy__js(bytes.buf, bytes.start, bytes.end - bytes.start | 0, !ignore_bom);
}
function _M0FPC16bigint11syntax__errGRPC16bigint6BigIntE() {
  return new _M0DTPC16result6ResultGRPC16bigint6BigIntRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC16bigint16syntax__err__str));
}
function _M0FPC16bigint11syntax__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC16bigint16syntax__err__str));
}
function _M0FPC16bigint9base__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC16bigint14base__err__str));
}
function _M0FPC16bigint17digit__from__char(x) {
  return x >= 48 && x <= 57 ? x - 48 | 0 : x >= 65 && x <= 90 ? x + -55 | 0 : x >= 97 && x <= 122 ? x + -87 | 0 : undefined;
}
function _M0FPC16bigint11pow2__shift(radix) {
  return radix >= 2 && (radix & (radix - 1 | 0)) === 0 ? $i32_ctz(radix) : undefined;
}
function _M0MPC16bigint6BigInt19from__string__radix(str, radix) {
  const len = str.end - str.start | 0;
  const sign = str.str.charCodeAt(str.start) === 45 ? -1 : 1;
  const start = sign === -1 ? 1 : 0;
  if (start === len) {
    const _bind = _M0FPC16bigint11syntax__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  let acc = 0n;
  const _bind = _M0FPC16bigint11pow2__shift(radix);
  if (_bind === undefined) {
    const base = _M0MPC16bigint6BigInt9from__int(radix);
    let _tmp = start;
    while (true) {
      const i = _tmp;
      if (i < len) {
        _L: {
          _L$2: {
            const _bind$2 = _M0FPC16bigint17digit__from__char(str.str.charCodeAt(str.start + i | 0));
            if (_bind$2 === undefined) {
              break _L$2;
            } else {
              const _Some = _bind$2;
              const _digit = _Some;
              if (_digit < radix) {
                acc = _M0IPC16bigint6BigIntPB3Add3add(_M0IPC16bigint6BigIntPB3Mul3mul(acc, base), _M0MPC16bigint6BigInt9from__int(_digit));
              } else {
                break _L$2;
              }
            }
            break _L;
          }
          const _bind$2 = _M0FPC16bigint11syntax__errGuE();
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _ok._0;
          } else {
            return _bind$2;
          }
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  } else {
    const _Some = _bind;
    const _shift = _Some;
    let _tmp = start;
    while (true) {
      const i = _tmp;
      if (i < len) {
        _L: {
          _L$2: {
            const _bind$2 = _M0FPC16bigint17digit__from__char(str.str.charCodeAt(str.start + i | 0));
            if (_bind$2 === undefined) {
              break _L$2;
            } else {
              const _Some$2 = _bind$2;
              const _digit = _Some$2;
              if (_digit < radix) {
                acc = _M0IPC16bigint6BigIntPB5BitOr3lor(_M0IPC16bigint6BigIntPB3Shl3shl(acc, _shift), _M0MPC16bigint6BigInt9from__int(_digit));
              } else {
                break _L$2;
              }
            }
            break _L;
          }
          const _bind$2 = _M0FPC16bigint11syntax__errGuE();
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _ok._0;
          } else {
            return _bind$2;
          }
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return new _M0DTPC16result6ResultGRPC16bigint6BigIntRPC15error5ErrorE2Ok(sign === -1 ? _M0IPC16bigint6BigIntPB3Neg3neg(acc) : acc);
}
function _M0FPC16bigint21parse__bigint_2einner(str, base) {
  if (base < 2 || base > 36) {
    const _bind = _M0FPC16bigint9base__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  if ((str.end - str.start | 0) === 0) {
    const _bind = _M0FPC16bigint11syntax__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  const _bind = str.str.charCodeAt(str.start + ((str.end - str.start | 0) - 1 | 0) | 0);
  if (_bind >= 48 && _bind <= 57) {
  } else {
    if (_bind >= 65 && _bind <= 90) {
    } else {
      if (_bind >= 97 && _bind <= 122) {
      } else {
        const _bind$2 = _M0FPC16bigint11syntax__errGuE();
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _ok._0;
        } else {
          return _bind$2;
        }
      }
    }
  }
  if (base === 10) {
    _L: {
      _L$2: {
        _L$3: {
          _L$4: {
            if ((str.end - str.start | 0) >= 2) {
              const _x = str.str.charCodeAt(str.start);
              if (_x === 48) {
                const _x$2 = str.str.charCodeAt(str.start + 1 | 0);
                switch (_x$2) {
                  case 120: {
                    break _L$4;
                  }
                  case 88: {
                    break _L$4;
                  }
                  case 111: {
                    break _L$4;
                  }
                  case 79: {
                    break _L$4;
                  }
                  case 98: {
                    break _L$4;
                  }
                  case 66: {
                    break _L$4;
                  }
                }
              } else {
                if ((str.end - str.start | 0) >= 3) {
                  if (_x === 45) {
                    const _x$2 = str.str.charCodeAt(str.start + 1 | 0);
                    if (_x$2 === 48) {
                      const _x$3 = str.str.charCodeAt(str.start + 2 | 0);
                      switch (_x$3) {
                        case 120: {
                          break _L$4;
                        }
                        case 88: {
                          break _L$4;
                        }
                        case 111: {
                          break _L$4;
                        }
                        case 79: {
                          break _L$4;
                        }
                        case 98: {
                          break _L$4;
                        }
                        case 66: {
                          break _L$4;
                        }
                      }
                    } else {
                      if (_x$2 >= 48 && _x$2 <= 57) {
                      } else {
                        break _L$2;
                      }
                    }
                  } else {
                    if (_x >= 48 && _x <= 57) {
                    } else {
                      break _L$2;
                    }
                  }
                } else {
                  if (_x >= 48 && _x <= 57) {
                  } else {
                    if (_x === 45) {
                      const _x$2 = str.str.charCodeAt(str.start + 1 | 0);
                      if (_x$2 >= 48 && _x$2 <= 57) {
                      } else {
                        break _L$2;
                      }
                    } else {
                      break _L$2;
                    }
                  }
                }
              }
            } else {
              if ((str.end - str.start | 0) >= 1) {
                const _x = str.str.charCodeAt(str.start);
                if (_x >= 48 && _x <= 57) {
                } else {
                  break _L$2;
                }
              } else {
                break _L$2;
              }
            }
            break _L$3;
          }
          const _bind$2 = _M0FPC16bigint11syntax__errGuE();
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _ok._0;
          } else {
            return _bind$2;
          }
        }
        break _L;
      }
      const _bind$2 = _M0FPC16bigint11syntax__errGuE();
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
    }
  }
  _L: {
    switch (base) {
      case 2: {
        break _L;
      }
      case 8: {
        break _L;
      }
      case 10: {
        break _L;
      }
      case 16: {
        break _L;
      }
      default: {
        return _M0MPC16bigint6BigInt19from__string__radix(str, base);
      }
    }
  }
  const _bind$2 = _M0MPC16bigint6BigInt17js__parse__string(str.str, str.start, str.start + (str.end - str.start | 0) | 0, base, (value) => new _M0DTPC16option6OptionGRPC16bigint6BigIntE4Some(value), _M0DTPC16option6OptionGRPC16bigint6BigIntE4None__);
  if (_bind$2.$tag === 1) {
    const _Some = _bind$2;
    const _value = _Some._0;
    return new _M0DTPC16result6ResultGRPC16bigint6BigIntRPC15error5ErrorE2Ok(_value);
  } else {
    return _M0FPC16bigint11syntax__errGRPC16bigint6BigIntE();
  }
}
function _M0MPC16bigint6BigInt18to__string_2einner(self, radix) {
  if (radix < 2 || radix > 36) {
    $panic("radix must be between 2 and 36");
  }
  return _M0MPC16bigint6BigInt21js__to__string__radix(self, radix);
}
function _M0MPC16bigint6BigInt20from__octets_2einner(octets, signum) {
  if (signum < 0) {
    return _M0IPC16bigint6BigIntPB3Mul3mul(_M0IPC16bigint6BigIntPB3Neg3neg(1n), _M0MPC16bigint6BigInt20from__octets_2einner(octets, 1));
  }
  if (signum === 0) {
    return 0n;
  }
  if ((octets.end - octets.start | 0) === 0) {
    return 0n;
  }
  const str = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = octets.end - octets.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const octet = octets.buf[octets.start + _ | 0];
      const _p = _M0FPC16bigint4hex2(octet);
      str.val = `${str.val}${_p}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _try_err;
  _L: {
    const _bind$2 = str.val;
    const _bind$3 = _M0FPC16bigint21parse__bigint_2einner(new _M0TPC16string10StringView(_bind$2, 0, _bind$2.length), 16);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      return _ok._0;
    } else {
      const _err = _bind$3;
      _try_err = _err._0;
      break _L;
    }
  }
  if (_try_err.$tag === 13) {
    const _Failure = _try_err;
    const _msg = _Failure._0;
    return $panic(_msg);
  } else {
    return $panic("invalid syntax");
  }
}
function _M0IPC16bigint6BigIntPB3Neg3neg(self) {
  return _M0MPC16bigint6BigInt12op__neg__ffi(self);
}
function _M0IPC16bigint6BigIntPB3Add3add(self, other) {
  return _M0MPC16bigint6BigInt12op__add__ffi(self, other);
}
function _M0IPC16bigint6BigIntPB3Sub3sub(self, other) {
  return _M0MPC16bigint6BigInt12op__sub__ffi(self, other);
}
function _M0IPC16bigint6BigIntPB3Mul3mul(self, other) {
  return _M0MPC16bigint6BigInt12op__mul__ffi(self, other);
}
function _M0IPC16bigint6BigIntPB3Shl3shl(self, n) {
  if (n < 0) {
    $panic("negative shift count");
  }
  return _M0MPC16bigint6BigInt7js__shl(self, n);
}
function _M0IPC16bigint6BigIntPB3Shr3shr(self, n) {
  if (n < 0) {
    $panic("negative shift count");
  }
  return _M0MPC16bigint6BigInt7js__shr(self, n);
}
function _M0IPC16bigint6BigIntPB5BitOr3lor(self, other) {
  return _M0MPC16bigint6BigInt7js__lor(self, other);
}
function _M0MPC16bigint6BigInt9to__int64(self) {
  const hi = _M0MPC16bigint6BigInt8to__uint(_M0IPC16bigint6BigIntPB3Shr3shr(self, 32));
  const lo = _M0MPC16bigint6BigInt8to__uint(self);
  return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(hi >>> 0)) << BigInt(32 & 63)) | BigInt.asUintN(64, BigInt(lo >>> 0)));
}
function _M0FPC16string21parse__bigint_2einner(str, radix) {
  return _M0FPC16bigint21parse__bigint_2einner(str, radix);
}
function _M0MP320qinshoudada666_2dsvg10moonpickle5types5Value3int(n) {
  return new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value4PInt(_M0MPC16bigint6BigInt9from__int(n));
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5types19write__escaped__str(s, sb) {
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 34);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 34: {
          const _p = "\\\"";
          sb.val = `${sb.val}${_p}`;
          break;
        }
        case 92: {
          const _p$2 = "\\\\";
          sb.val = `${sb.val}${_p$2}`;
          break;
        }
        case 10: {
          const _p$3 = "\\n";
          sb.val = `${sb.val}${_p$3}`;
          break;
        }
        case 13: {
          const _p$4 = "\\r";
          sb.val = `${sb.val}${_p$4}`;
          break;
        }
        case 9: {
          const _p$5 = "\\t";
          sb.val = `${sb.val}${_p$5}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(sb, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 34);
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5types17write__hex__bytes(bs, sb) {
  const _bind = bs.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const b = i >>> 0 < bs.length ? bs[i] : $oob();
      if (b >= 32 && (b <= 126 && (b !== 39 && b !== 92))) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, b);
      } else {
        if (b === 10) {
          const _p = "\\n";
          sb.val = `${sb.val}${_p}`;
        } else {
          if (b === 13) {
            const _p = "\\r";
            sb.val = `${sb.val}${_p}`;
          } else {
            if (b === 9) {
              const _p = "\\t";
              sb.val = `${sb.val}${_p}`;
            } else {
              if (b === 92) {
                const _p = "\\\\";
                sb.val = `${sb.val}${_p}`;
              } else {
                if (b === 39) {
                  const _p = "\\'";
                  sb.val = `${sb.val}${_p}`;
                } else {
                  const _p = "\\x";
                  sb.val = `${sb.val}${_p}`;
                  const hi = b >> 4 & 15;
                  const lo = b & 15;
                  _M0IPB13StringBuilderPB6Logger11write__char(sb, _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string6String9get__char(_M0FP320qinshoudada666_2dsvg10moonpickle5types17write__hex__bytesN3hexS2455, hi), 48));
                  _M0IPB13StringBuilderPB6Logger11write__char(sb, _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string6String9get__char(_M0FP320qinshoudada666_2dsvg10moonpickle5types17write__hex__bytesN3hexS2455, lo), 48));
                }
              }
            }
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(v, sb, depth) {
  if (depth <= 0) {
    const _p = "...";
    sb.val = `${sb.val}${_p}`;
    return undefined;
  }
  const next = depth - 1 | 0;
  switch (v.$tag) {
    case 0: {
      const _p = "None";
      sb.val = `${sb.val}${_p}`;
      return;
    }
    case 1: {
      const _PBool = v;
      const _x = _PBool._0;
      if (_x === true) {
        const _p$2 = "True";
        sb.val = `${sb.val}${_p$2}`;
        return;
      } else {
        const _p$2 = "False";
        sb.val = `${sb.val}${_p$2}`;
        return;
      }
    }
    case 2: {
      const _PInt = v;
      const _n = _PInt._0;
      const _p$2 = _M0MPC16bigint6BigInt18to__string_2einner(_n, 10);
      sb.val = `${sb.val}${_p$2}`;
      return;
    }
    case 3: {
      const _PFloat = v;
      const _f = _PFloat._0;
      if (_f !== _f) {
        const _p$3 = "float('nan')";
        sb.val = `${sb.val}${_p$3}`;
        return;
      } else {
        if (_f > _M0FPB18double__max__value) {
          const _p$3 = "float('inf')";
          sb.val = `${sb.val}${_p$3}`;
          return;
        } else {
          if (_f < _M0FPB18double__min__value) {
            const _p$3 = "float('-inf')";
            sb.val = `${sb.val}${_p$3}`;
            return;
          } else {
            const _p$3 = String(_f);
            sb.val = `${sb.val}${_p$3}`;
            return;
          }
        }
      }
    }
    case 4: {
      const _PStr = v;
      const _s = _PStr._0;
      _M0FP320qinshoudada666_2dsvg10moonpickle5types19write__escaped__str(_s, sb);
      return;
    }
    case 5: {
      const _PBytes = v;
      const _bs = _PBytes._0;
      const _p$3 = "b'";
      sb.val = `${sb.val}${_p$3}`;
      _M0FP320qinshoudada666_2dsvg10moonpickle5types17write__hex__bytes(_bs, sb);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 39);
      return;
    }
    case 6: {
      const _PByteArray = v;
      const _bs$2 = _PByteArray._0;
      const _p$4 = "bytearray(b'";
      sb.val = `${sb.val}${_p$4}`;
      _M0FP320qinshoudada666_2dsvg10moonpickle5types17write__hex__bytes(_bs$2, sb);
      const _p$5 = "')";
      sb.val = `${sb.val}${_p$5}`;
      return;
    }
    case 7: {
      const _PList = v;
      const _xs = _PList._0;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 91);
      const _bind = _xs.len;
      const _bind$2 = _xs.buf;
      let _tmp = 0;
      while (true) {
        const i = _tmp;
        if (i < _bind) {
          const x = _bind$2[i];
          if (i > 0) {
            const _p$6 = ", ";
            sb.val = `${sb.val}${_p$6}`;
          }
          _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(x, sb, next);
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 93);
      return;
    }
    case 8: {
      const _PTuple = v;
      const _xs$2 = _PTuple._0;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 40);
      const _bind$3 = _xs$2.len;
      const _bind$4 = _xs$2.buf;
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < _bind$3) {
          const x = _bind$4[i];
          if (i > 0) {
            const _p$6 = ", ";
            sb.val = `${sb.val}${_p$6}`;
          }
          _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(x, sb, next);
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (_xs$2.len === 1) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 41);
      return;
    }
    case 9: {
      const _PDict = v;
      const _entries = _PDict._0;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 123);
      const _bind$5 = _entries.len;
      const _bind$6 = _entries.buf;
      let _tmp$3 = 0;
      while (true) {
        const i = _tmp$3;
        if (i < _bind$5) {
          const pair = _bind$6[i];
          if (i > 0) {
            const _p$6 = ", ";
            sb.val = `${sb.val}${_p$6}`;
          }
          _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(pair._0, sb, next);
          const _p$6 = ": ";
          sb.val = `${sb.val}${_p$6}`;
          _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(pair._1, sb, next);
          _tmp$3 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
      return;
    }
    case 10: {
      const _PSet = v;
      const _xs$3 = _PSet._0;
      if (_xs$3.len === 0) {
        const _p$6 = "set()";
        sb.val = `${sb.val}${_p$6}`;
        return;
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 123);
        const _bind$7 = _xs$3.len;
        const _bind$8 = _xs$3.buf;
        let _tmp$4 = 0;
        while (true) {
          const i = _tmp$4;
          if (i < _bind$7) {
            const x = _bind$8[i];
            if (i > 0) {
              const _p$6 = ", ";
              sb.val = `${sb.val}${_p$6}`;
            }
            _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(x, sb, next);
            _tmp$4 = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 125);
        return;
      }
    }
    case 11: {
      const _PFrozenSet = v;
      const _xs$4 = _PFrozenSet._0;
      const _p$6 = "frozenset([";
      sb.val = `${sb.val}${_p$6}`;
      const _bind$7 = _xs$4.len;
      const _bind$8 = _xs$4.buf;
      let _tmp$4 = 0;
      while (true) {
        const i = _tmp$4;
        if (i < _bind$7) {
          const x = _bind$8[i];
          if (i > 0) {
            const _p$7 = ", ";
            sb.val = `${sb.val}${_p$7}`;
          }
          _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(x, sb, next);
          _tmp$4 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$7 = "])";
      sb.val = `${sb.val}${_p$7}`;
      return;
    }
    case 12: {
      const _PGlobal = v;
      const _module_name = _PGlobal._0;
      const _qualname = _PGlobal._1;
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _module_name);
      const _p$8 = ".";
      _string_builder.val = `${_string_builder.val}${_p$8}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _qualname);
      const _p$9 = _string_builder.val;
      sb.val = `${sb.val}${_p$9}`;
      return;
    }
    case 13: {
      const _PStackGlobal = v;
      const _module_val = _PStackGlobal._0;
      const _name_val = _PStackGlobal._1;
      const _p$10 = "STACK_GLOBAL(";
      sb.val = `${sb.val}${_p$10}`;
      _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(_module_val, sb, next);
      const _p$11 = ", ";
      sb.val = `${sb.val}${_p$11}`;
      _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(_name_val, sb, next);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 41);
      return;
    }
    case 14: {
      const _PExt = v;
      const _code = _PExt._0;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$12 = "EXT(";
      _string_builder$2.val = `${_string_builder$2.val}${_p$12}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _code);
      const _p$13 = ")";
      _string_builder$2.val = `${_string_builder$2.val}${_p$13}`;
      const _p$14 = _string_builder$2.val;
      sb.val = `${sb.val}${_p$14}`;
      return;
    }
    case 15: {
      const _PPersId = v;
      const _id = _PPersId._0;
      const _p$15 = "PERSID(";
      sb.val = `${sb.val}${_p$15}`;
      _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(_id, sb, next);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 41);
      return;
    }
    case 16: {
      const _POutOfBandBuffer = v;
      const _index = _POutOfBandBuffer._0;
      const _is_readonly = _POutOfBandBuffer._1;
      if (_is_readonly) {
        const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$16 = "READONLY_BUFFER(";
        _string_builder$3.val = `${_string_builder$3.val}${_p$16}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, _index);
        const _p$17 = ")";
        _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
        const _p$18 = _string_builder$3.val;
        sb.val = `${sb.val}${_p$18}`;
        return;
      } else {
        const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$16 = "BUFFER(";
        _string_builder$3.val = `${_string_builder$3.val}${_p$16}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, _index);
        const _p$17 = ")";
        _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
        const _p$18 = _string_builder$3.val;
        sb.val = `${sb.val}${_p$18}`;
        return;
      }
    }
    case 17: {
      const _PReduce = v;
      const _callable = _PReduce._0;
      const _args = _PReduce._1;
      _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(_callable, sb, next);
      if (_args.$tag === 8) {
        const _PTuple$2 = _args;
        const _items = _PTuple$2._0;
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 40);
        const _bind$9 = _items.len;
        const _bind$10 = _items.buf;
        let _tmp$5 = 0;
        while (true) {
          const i = _tmp$5;
          if (i < _bind$9) {
            const item = _bind$10[i];
            if (i > 0) {
              const _p$16 = ", ";
              sb.val = `${sb.val}${_p$16}`;
            }
            _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(item, sb, next);
            _tmp$5 = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 41);
        return;
      } else {
        const _p$16 = "(*";
        sb.val = `${sb.val}${_p$16}`;
        _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(_args, sb, next);
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 41);
        return;
      }
    }
    case 18: {
      const _PNewObj = v;
      const _cls = _PNewObj._0;
      const _args$2 = _PNewObj._1;
      const _p$16 = "NEWOBJ(";
      sb.val = `${sb.val}${_p$16}`;
      _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(_cls, sb, next);
      const _p$17 = ", ";
      sb.val = `${sb.val}${_p$17}`;
      _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(_args$2, sb, next);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 41);
      return;
    }
    case 19: {
      const _PNewObjEx = v;
      const _cls$2 = _PNewObjEx._0;
      const _args$3 = _PNewObjEx._1;
      const _kwargs = _PNewObjEx._2;
      const _p$18 = "NEWOBJ_EX(";
      sb.val = `${sb.val}${_p$18}`;
      _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(_cls$2, sb, next);
      const _p$19 = ", ";
      sb.val = `${sb.val}${_p$19}`;
      _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(_args$3, sb, next);
      const _p$20 = ", ";
      sb.val = `${sb.val}${_p$20}`;
      _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(_kwargs, sb, next);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 41);
      return;
    }
    case 20: {
      const _PInst = v;
      const _module_name$2 = _PInst._0;
      const _class_name = _PInst._1;
      const _args$4 = _PInst._2;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _module_name$2);
      const _p$21 = ".";
      _string_builder$3.val = `${_string_builder$3.val}${_p$21}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _class_name);
      const _p$22 = "(";
      _string_builder$3.val = `${_string_builder$3.val}${_p$22}`;
      const _p$23 = _string_builder$3.val;
      sb.val = `${sb.val}${_p$23}`;
      const _bind$9 = _args$4.len;
      const _bind$10 = _args$4.buf;
      let _tmp$5 = 0;
      while (true) {
        const i = _tmp$5;
        if (i < _bind$9) {
          const item = _bind$10[i];
          if (i > 0) {
            const _p$24 = ", ";
            sb.val = `${sb.val}${_p$24}`;
          }
          _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(item, sb, next);
          _tmp$5 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 41);
      return;
    }
    case 21: {
      const _PObj = v;
      const _cls$3 = _PObj._0;
      const _args$5 = _PObj._1;
      const _p$24 = "OBJ(";
      sb.val = `${sb.val}${_p$24}`;
      _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(_cls$3, sb, next);
      const _bind$11 = _args$5.len;
      const _bind$12 = _args$5.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$11) {
          const item = _bind$12[_];
          const _p$25 = ", ";
          sb.val = `${sb.val}${_p$25}`;
          _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(item, sb, next);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 41);
      return;
    }
    case 22: {
      const _PBuild = v;
      const _target = _PBuild._0;
      const _state = _PBuild._1;
      const _p$25 = "BUILD(";
      sb.val = `${sb.val}${_p$25}`;
      _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(_target, sb, next);
      const _p$26 = ", ";
      sb.val = `${sb.val}${_p$26}`;
      _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(_state, sb, next);
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 41);
      return;
    }
    default: {
      const _PMemoRef = v;
      const _slot = _PMemoRef._0;
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$27 = "<memo#";
      _string_builder$4.val = `${_string_builder$4.val}${_p$27}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, _slot);
      const _p$28 = ">";
      _string_builder$4.val = `${_string_builder$4.val}${_p$28}`;
      const _p$29 = _string_builder$4.val;
      sb.val = `${sb.val}${_p$29}`;
      return;
    }
  }
}
function _M0MP320qinshoudada666_2dsvg10moonpickle5types5Value24to__python__repr_2einner(self, max_depth) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0FP320qinshoudada666_2dsvg10moonpickle5types11write__repr(self, sb, max_depth);
  return sb.val;
}
function _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byte(b) {
  switch (b) {
    case 73: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2576;
    }
    case 74: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2577;
    }
    case 75: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2578;
    }
    case 77: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2579;
    }
    case 76: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2580;
    }
    case 138: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2581;
    }
    case 139: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2582;
    }
    case 83: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2583;
    }
    case 84: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2584;
    }
    case 85: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2585;
    }
    case 66: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2586;
    }
    case 67: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2587;
    }
    case 142: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2588;
    }
    case 150: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2589;
    }
    case 151: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2590;
    }
    case 152: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2591;
    }
    case 78: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2592;
    }
    case 136: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2593;
    }
    case 137: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2594;
    }
    case 86: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2595;
    }
    case 140: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2596;
    }
    case 88: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2597;
    }
    case 141: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2598;
    }
    case 70: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2599;
    }
    case 71: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2600;
    }
    case 93: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2601;
    }
    case 97: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2602;
    }
    case 101: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2603;
    }
    case 108: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2604;
    }
    case 41: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2605;
    }
    case 116: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2606;
    }
    case 133: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2607;
    }
    case 134: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2608;
    }
    case 135: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2609;
    }
    case 125: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2610;
    }
    case 100: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2611;
    }
    case 115: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2612;
    }
    case 117: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2613;
    }
    case 143: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2614;
    }
    case 144: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2615;
    }
    case 145: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2616;
    }
    case 48: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2617;
    }
    case 50: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2618;
    }
    case 40: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2619;
    }
    case 49: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2620;
    }
    case 103: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2621;
    }
    case 104: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2622;
    }
    case 106: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2623;
    }
    case 112: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2624;
    }
    case 113: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2625;
    }
    case 114: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2626;
    }
    case 148: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2627;
    }
    case 130: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2628;
    }
    case 131: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2629;
    }
    case 132: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2630;
    }
    case 99: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2631;
    }
    case 147: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2632;
    }
    case 82: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2633;
    }
    case 98: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2634;
    }
    case 105: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2635;
    }
    case 111: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2636;
    }
    case 129: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2637;
    }
    case 146: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2638;
    }
    case 128: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2639;
    }
    case 46: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2640;
    }
    case 149: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2641;
    }
    case 80: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2642;
    }
    case 81: {
      return _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byteN6constrS2643;
    }
    default: {
      return undefined;
    }
  }
}
function _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode8to__byte(self) {
  switch (self) {
    case 0: {
      return 73;
    }
    case 1: {
      return 74;
    }
    case 2: {
      return 75;
    }
    case 3: {
      return 77;
    }
    case 4: {
      return 76;
    }
    case 5: {
      return 138;
    }
    case 6: {
      return 139;
    }
    case 7: {
      return 83;
    }
    case 8: {
      return 84;
    }
    case 9: {
      return 85;
    }
    case 10: {
      return 66;
    }
    case 11: {
      return 67;
    }
    case 12: {
      return 142;
    }
    case 13: {
      return 150;
    }
    case 14: {
      return 151;
    }
    case 15: {
      return 152;
    }
    case 16: {
      return 78;
    }
    case 17: {
      return 136;
    }
    case 18: {
      return 137;
    }
    case 19: {
      return 86;
    }
    case 20: {
      return 140;
    }
    case 21: {
      return 88;
    }
    case 22: {
      return 141;
    }
    case 23: {
      return 70;
    }
    case 24: {
      return 71;
    }
    case 25: {
      return 93;
    }
    case 26: {
      return 97;
    }
    case 27: {
      return 101;
    }
    case 28: {
      return 108;
    }
    case 29: {
      return 41;
    }
    case 30: {
      return 116;
    }
    case 31: {
      return 133;
    }
    case 32: {
      return 134;
    }
    case 33: {
      return 135;
    }
    case 34: {
      return 125;
    }
    case 35: {
      return 100;
    }
    case 36: {
      return 115;
    }
    case 37: {
      return 117;
    }
    case 38: {
      return 143;
    }
    case 39: {
      return 144;
    }
    case 40: {
      return 145;
    }
    case 41: {
      return 48;
    }
    case 42: {
      return 50;
    }
    case 43: {
      return 40;
    }
    case 44: {
      return 49;
    }
    case 45: {
      return 103;
    }
    case 46: {
      return 104;
    }
    case 47: {
      return 106;
    }
    case 48: {
      return 112;
    }
    case 49: {
      return 113;
    }
    case 50: {
      return 114;
    }
    case 51: {
      return 148;
    }
    case 52: {
      return 130;
    }
    case 53: {
      return 131;
    }
    case 54: {
      return 132;
    }
    case 55: {
      return 99;
    }
    case 56: {
      return 147;
    }
    case 57: {
      return 82;
    }
    case 58: {
      return 98;
    }
    case 59: {
      return 105;
    }
    case 60: {
      return 111;
    }
    case 61: {
      return 129;
    }
    case 62: {
      return 146;
    }
    case 63: {
      return 128;
    }
    case 64: {
      return 46;
    }
    case 65: {
      return 149;
    }
    case 66: {
      return 80;
    }
    default: {
      return 81;
    }
  }
}
function _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(self) {
  switch (self) {
    case 0: {
      return "INT";
    }
    case 1: {
      return "BININT";
    }
    case 2: {
      return "BININT1";
    }
    case 3: {
      return "BININT2";
    }
    case 4: {
      return "LONG";
    }
    case 5: {
      return "LONG1";
    }
    case 6: {
      return "LONG4";
    }
    case 7: {
      return "STRING";
    }
    case 8: {
      return "BINSTRING";
    }
    case 9: {
      return "SHORT_BINSTRING";
    }
    case 10: {
      return "BINBYTES";
    }
    case 11: {
      return "SHORT_BINBYTES";
    }
    case 12: {
      return "BINBYTES8";
    }
    case 13: {
      return "BYTEARRAY8";
    }
    case 14: {
      return "NEXT_BUFFER";
    }
    case 15: {
      return "READONLY_BUFFER";
    }
    case 16: {
      return "NONE";
    }
    case 17: {
      return "NEWTRUE";
    }
    case 18: {
      return "NEWFALSE";
    }
    case 19: {
      return "UNICODE";
    }
    case 20: {
      return "SHORT_BINUNICODE";
    }
    case 21: {
      return "BINUNICODE";
    }
    case 22: {
      return "BINUNICODE8";
    }
    case 23: {
      return "FLOAT";
    }
    case 24: {
      return "BINFLOAT";
    }
    case 25: {
      return "EMPTY_LIST";
    }
    case 26: {
      return "APPEND";
    }
    case 27: {
      return "APPENDS";
    }
    case 28: {
      return "LIST";
    }
    case 29: {
      return "EMPTY_TUPLE";
    }
    case 30: {
      return "TUPLE";
    }
    case 31: {
      return "TUPLE1";
    }
    case 32: {
      return "TUPLE2";
    }
    case 33: {
      return "TUPLE3";
    }
    case 34: {
      return "EMPTY_DICT";
    }
    case 35: {
      return "DICT";
    }
    case 36: {
      return "SETITEM";
    }
    case 37: {
      return "SETITEMS";
    }
    case 38: {
      return "EMPTY_SET";
    }
    case 39: {
      return "ADDITEMS";
    }
    case 40: {
      return "FROZENSET";
    }
    case 41: {
      return "POP";
    }
    case 42: {
      return "DUP";
    }
    case 43: {
      return "MARK";
    }
    case 44: {
      return "POP_MARK";
    }
    case 45: {
      return "GET";
    }
    case 46: {
      return "BINGET";
    }
    case 47: {
      return "LONG_BINGET";
    }
    case 48: {
      return "PUT";
    }
    case 49: {
      return "BINPUT";
    }
    case 50: {
      return "LONG_BINPUT";
    }
    case 51: {
      return "MEMOIZE";
    }
    case 52: {
      return "EXT1";
    }
    case 53: {
      return "EXT2";
    }
    case 54: {
      return "EXT4";
    }
    case 55: {
      return "GLOBAL";
    }
    case 56: {
      return "STACK_GLOBAL";
    }
    case 57: {
      return "REDUCE";
    }
    case 58: {
      return "BUILD";
    }
    case 59: {
      return "INST";
    }
    case 60: {
      return "OBJ";
    }
    case 61: {
      return "NEWOBJ";
    }
    case 62: {
      return "NEWOBJ_EX";
    }
    case 63: {
      return "PROTO";
    }
    case 64: {
      return "STOP";
    }
    case 65: {
      return "FRAME";
    }
    case 66: {
      return "PERSID";
    }
    default: {
      return "BINPERSID";
    }
  }
}
function _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode13min__protocol(self) {
  switch (self) {
    case 0: {
      return 0;
    }
    case 4: {
      return 0;
    }
    case 7: {
      return 0;
    }
    case 16: {
      return 0;
    }
    case 19: {
      return 0;
    }
    case 23: {
      return 0;
    }
    case 26: {
      return 0;
    }
    case 28: {
      return 0;
    }
    case 30: {
      return 0;
    }
    case 35: {
      return 0;
    }
    case 36: {
      return 0;
    }
    case 41: {
      return 0;
    }
    case 42: {
      return 0;
    }
    case 43: {
      return 0;
    }
    case 45: {
      return 0;
    }
    case 48: {
      return 0;
    }
    case 55: {
      return 0;
    }
    case 57: {
      return 0;
    }
    case 58: {
      return 0;
    }
    case 59: {
      return 0;
    }
    case 64: {
      return 0;
    }
    case 66: {
      return 0;
    }
    case 1: {
      return 1;
    }
    case 2: {
      return 1;
    }
    case 3: {
      return 1;
    }
    case 8: {
      return 1;
    }
    case 9: {
      return 1;
    }
    case 21: {
      return 1;
    }
    case 24: {
      return 1;
    }
    case 25: {
      return 1;
    }
    case 27: {
      return 1;
    }
    case 29: {
      return 1;
    }
    case 34: {
      return 1;
    }
    case 37: {
      return 1;
    }
    case 44: {
      return 1;
    }
    case 46: {
      return 1;
    }
    case 47: {
      return 1;
    }
    case 49: {
      return 1;
    }
    case 50: {
      return 1;
    }
    case 60: {
      return 1;
    }
    case 67: {
      return 1;
    }
    case 5: {
      return 2;
    }
    case 6: {
      return 2;
    }
    case 17: {
      return 2;
    }
    case 18: {
      return 2;
    }
    case 31: {
      return 2;
    }
    case 32: {
      return 2;
    }
    case 33: {
      return 2;
    }
    case 52: {
      return 2;
    }
    case 53: {
      return 2;
    }
    case 54: {
      return 2;
    }
    case 61: {
      return 2;
    }
    case 63: {
      return 2;
    }
    case 10: {
      return 3;
    }
    case 11: {
      return 3;
    }
    case 12: {
      return 4;
    }
    case 20: {
      return 4;
    }
    case 22: {
      return 4;
    }
    case 38: {
      return 4;
    }
    case 39: {
      return 4;
    }
    case 40: {
      return 4;
    }
    case 51: {
      return 4;
    }
    case 56: {
      return 4;
    }
    case 62: {
      return 4;
    }
    case 65: {
      return 4;
    }
    case 13: {
      return 5;
    }
    case 14: {
      return 5;
    }
    default: {
      return 5;
    }
  }
}
function _M0IP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorPB4Show6output(self, logger) {
  switch (self.$tag) {
    case 12: {
      const _UnexpectedEof = self;
      const _offset = _UnexpectedEof._0;
      const _context = _UnexpectedEof._1;
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "UnexpectedEof at byte ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, _offset);
      const _p$2 = ": ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _context);
      logger.method_table.method_0(logger.self, _string_builder.val);
      return;
    }
    case 11: {
      const _UnknownOpcode = self;
      const _offset$2 = _UnknownOpcode._0;
      const _byte = _UnknownOpcode._1;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$3 = "UnknownOpcode at byte ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _offset$2);
      const _p$4 = ": 0x";
      _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0MPC13int3Int18to__string_2einner(_byte, 16));
      logger.method_table.method_0(logger.self, _string_builder$2.val);
      return;
    }
    case 10: {
      const _InvalidProtocol = self;
      const _offset$3 = _InvalidProtocol._0;
      const _version = _InvalidProtocol._1;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$5 = "InvalidProtocol at byte ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, _offset$3);
      const _p$6 = ": unsupported version ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, _version);
      logger.method_table.method_0(logger.self, _string_builder$3.val);
      return;
    }
    case 9: {
      const _InvalidArgument = self;
      const _offset$4 = _InvalidArgument._0;
      const _opcode = _InvalidArgument._1;
      const _detail = _InvalidArgument._2;
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$7 = "InvalidArgument at byte ";
      _string_builder$4.val = `${_string_builder$4.val}${_p$7}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, _offset$4);
      const _p$8 = " (";
      _string_builder$4.val = `${_string_builder$4.val}${_p$8}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _opcode);
      const _p$9 = "): ";
      _string_builder$4.val = `${_string_builder$4.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _detail);
      logger.method_table.method_0(logger.self, _string_builder$4.val);
      return;
    }
    case 8: {
      const _InvalidUtf8 = self;
      const _offset$5 = _InvalidUtf8._0;
      const _detail$2 = _InvalidUtf8._1;
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$10 = "InvalidUtf8 at byte ";
      _string_builder$5.val = `${_string_builder$5.val}${_p$10}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, _offset$5);
      const _p$11 = ": ";
      _string_builder$5.val = `${_string_builder$5.val}${_p$11}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _detail$2);
      logger.method_table.method_0(logger.self, _string_builder$5.val);
      return;
    }
    case 7: {
      const _StackUnderflow = self;
      const _offset$6 = _StackUnderflow._0;
      const _opcode$2 = _StackUnderflow._1;
      const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$12 = "StackUnderflow at byte ";
      _string_builder$6.val = `${_string_builder$6.val}${_p$12}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, _offset$6);
      const _p$13 = " (";
      _string_builder$6.val = `${_string_builder$6.val}${_p$13}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _opcode$2);
      const _p$14 = ")";
      _string_builder$6.val = `${_string_builder$6.val}${_p$14}`;
      logger.method_table.method_0(logger.self, _string_builder$6.val);
      return;
    }
    case 6: {
      const _MissingMark = self;
      const _offset$7 = _MissingMark._0;
      const _opcode$3 = _MissingMark._1;
      const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$15 = "MissingMark at byte ";
      _string_builder$7.val = `${_string_builder$7.val}${_p$15}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$7, _offset$7);
      const _p$16 = " (";
      _string_builder$7.val = `${_string_builder$7.val}${_p$16}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _opcode$3);
      const _p$17 = ")";
      _string_builder$7.val = `${_string_builder$7.val}${_p$17}`;
      logger.method_table.method_0(logger.self, _string_builder$7.val);
      return;
    }
    case 5: {
      const _MissingMemo = self;
      const _offset$8 = _MissingMemo._0;
      const _key = _MissingMemo._1;
      const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$18 = "MissingMemo at byte ";
      _string_builder$8.val = `${_string_builder$8.val}${_p$18}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, _offset$8);
      const _p$19 = ": slot ";
      _string_builder$8.val = `${_string_builder$8.val}${_p$19}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$8, _key);
      logger.method_table.method_0(logger.self, _string_builder$8.val);
      return;
    }
    case 4: {
      const _InvalidStackType = self;
      const _offset$9 = _InvalidStackType._0;
      const _opcode$4 = _InvalidStackType._1;
      const _detail$3 = _InvalidStackType._2;
      const _string_builder$9 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$20 = "InvalidStackType at byte ";
      _string_builder$9.val = `${_string_builder$9.val}${_p$20}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$9, _offset$9);
      const _p$21 = " (";
      _string_builder$9.val = `${_string_builder$9.val}${_p$21}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _opcode$4);
      const _p$22 = "): ";
      _string_builder$9.val = `${_string_builder$9.val}${_p$22}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$9, _detail$3);
      logger.method_table.method_0(logger.self, _string_builder$9.val);
      return;
    }
    case 3: {
      const _MissingStop = self;
      const _offset$10 = _MissingStop._0;
      const _string_builder$10 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$23 = "MissingStop at byte ";
      _string_builder$10.val = `${_string_builder$10.val}${_p$23}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$10, _offset$10);
      const _p$24 = ": stream ended before STOP opcode";
      _string_builder$10.val = `${_string_builder$10.val}${_p$24}`;
      logger.method_table.method_0(logger.self, _string_builder$10.val);
      return;
    }
    case 2: {
      const _LimitExceeded = self;
      const _offset$11 = _LimitExceeded._0;
      const _limit = _LimitExceeded._1;
      const _value = _LimitExceeded._2;
      const _string_builder$11 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$25 = "LimitExceeded at byte ";
      _string_builder$11.val = `${_string_builder$11.val}${_p$25}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$11, _offset$11);
      const _p$26 = ": ";
      _string_builder$11.val = `${_string_builder$11.val}${_p$26}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$11, _limit);
      const _p$27 = " exceeded (";
      _string_builder$11.val = `${_string_builder$11.val}${_p$27}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$11, _value);
      const _p$28 = ")";
      _string_builder$11.val = `${_string_builder$11.val}${_p$28}`;
      logger.method_table.method_0(logger.self, _string_builder$11.val);
      return;
    }
    case 1: {
      const _EncodeUnsupported = self;
      const _detail$4 = _EncodeUnsupported._0;
      const _string_builder$12 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$29 = "EncodeUnsupported: ";
      _string_builder$12.val = `${_string_builder$12.val}${_p$29}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$12, _detail$4);
      logger.method_table.method_0(logger.self, _string_builder$12.val);
      return;
    }
    default: {
      const _InvalidArchive = self;
      const _detail$5 = _InvalidArchive._0;
      const _string_builder$13 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$30 = "InvalidArchive: ";
      _string_builder$13.val = `${_string_builder$13.val}${_p$30}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$13, _detail$5);
      logger.method_table.method_0(logger.self, _string_builder$13.val);
      return;
    }
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7archive10find__eocd(data) {
  const len = data.end - data.start | 0;
  const min_pos = len > 65557 ? len - 65557 | 0 : 0;
  let i = len - 22 | 0;
  while (true) {
    if (i >= min_pos) {
      let _tmp;
      const _bind = i;
      if (_bind < 0 || _bind >= (data.end - data.start | 0)) {
        $panic();
      }
      if (data.buf[data.start + _bind | 0] === 80) {
        let _tmp$2;
        const _bind$2 = i + 1 | 0;
        if (_bind$2 < 0 || _bind$2 >= (data.end - data.start | 0)) {
          $panic();
        }
        if (data.buf[data.start + _bind$2 | 0] === 75) {
          let _tmp$3;
          const _bind$3 = i + 2 | 0;
          if (_bind$3 < 0 || _bind$3 >= (data.end - data.start | 0)) {
            $panic();
          }
          if (data.buf[data.start + _bind$3 | 0] === 5) {
            const _bind$4 = i + 3 | 0;
            if (_bind$4 < 0 || _bind$4 >= (data.end - data.start | 0)) {
              $panic();
            }
            _tmp$3 = data.buf[data.start + _bind$4 | 0] === 6;
          } else {
            _tmp$3 = false;
          }
          _tmp$2 = _tmp$3;
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return i;
      }
      i = i - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7archive7is__zip(data) {
  if ((data.end - data.start | 0) < 22) {
    return false;
  }
  let _tmp;
  if (0 >= (data.end - data.start | 0)) {
    $panic();
  }
  if (data.buf[data.start] === 80) {
    let _tmp$2;
    if (1 >= (data.end - data.start | 0)) {
      $panic();
    }
    if (data.buf[data.start + 1 | 0] === 75) {
      let _tmp$3;
      let _tmp$4;
      if (2 >= (data.end - data.start | 0)) {
        $panic();
      }
      if (data.buf[data.start + 2 | 0] === 3) {
        if (3 >= (data.end - data.start | 0)) {
          $panic();
        }
        _tmp$4 = data.buf[data.start + 3 | 0] === 4;
      } else {
        _tmp$4 = false;
      }
      if (_tmp$4) {
        _tmp$3 = true;
      } else {
        let _tmp$5;
        if (2 >= (data.end - data.start | 0)) {
          $panic();
        }
        if (data.buf[data.start + 2 | 0] === 5) {
          if (3 >= (data.end - data.start | 0)) {
            $panic();
          }
          _tmp$5 = data.buf[data.start + 3 | 0] === 6;
        } else {
          _tmp$5 = false;
        }
        _tmp$3 = _tmp$5;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return true;
  }
  const _bind = _M0FP320qinshoudada666_2dsvg10moonpickle7archive10find__eocd(data);
  return !(_bind === undefined);
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7archive13read__u16__le(data, off) {
  if (off < 0 || off >= (data.end - data.start | 0)) {
    $panic();
  }
  const _tmp = data.buf[data.start + off | 0];
  const _bind = off + 1 | 0;
  if (_bind < 0 || _bind >= (data.end - data.start | 0)) {
    $panic();
  }
  return _tmp | data.buf[data.start + _bind | 0] << 8;
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7archive13read__u32__le(data, off) {
  if (off < 0 || off >= (data.end - data.start | 0)) {
    $panic();
  }
  const _p = data.buf[data.start + off | 0];
  const _bind = off + 1 | 0;
  if (_bind < 0 || _bind >= (data.end - data.start | 0)) {
    $panic();
  }
  const _p$2 = data.buf[data.start + _bind | 0];
  const _tmp = _p | _p$2 << 8;
  const _bind$2 = off + 2 | 0;
  if (_bind$2 < 0 || _bind$2 >= (data.end - data.start | 0)) {
    $panic();
  }
  const _p$3 = data.buf[data.start + _bind$2 | 0];
  const _tmp$2 = _tmp | _p$3 << 16;
  const _bind$3 = off + 3 | 0;
  if (_bind$3 < 0 || _bind$3 >= (data.end - data.start | 0)) {
    $panic();
  }
  const _p$4 = data.buf[data.start + _bind$3 | 0];
  return _tmp$2 | _p$4 << 24;
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7archive10parse__zip(data) {
  const len = data.end - data.start | 0;
  if (len < 22) {
    return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchiveRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error72qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArchive("file shorter than 22-byte ZIP EOCD"));
  }
  const _bind = _M0FP320qinshoudada666_2dsvg10moonpickle7archive10find__eocd(data);
  let eocd_off;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchiveRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error72qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArchive("End-Of-Central-Directory signature (PK\\x05\\x06) not found"));
  } else {
    const _Some = _bind;
    eocd_off = _Some;
  }
  const entry_count = _M0FP320qinshoudada666_2dsvg10moonpickle7archive13read__u16__le(data, eocd_off + 10 | 0);
  const cd_size = _M0FP320qinshoudada666_2dsvg10moonpickle7archive13read__u32__le(data, eocd_off + 12 | 0);
  const cd_offset = _M0FP320qinshoudada666_2dsvg10moonpickle7archive13read__u32__le(data, eocd_off + 16 | 0);
  const comment_len = _M0FP320qinshoudada666_2dsvg10moonpickle7archive13read__u16__le(data, eocd_off + 20 | 0);
  const eocd_end = (eocd_off + 22 | 0) + comment_len | 0;
  const trailing_bytes = eocd_end <= len ? len - eocd_end | 0 : 0;
  if (cd_offset < 0 || (cd_size < 0 || (cd_offset + cd_size | 0) > len)) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "central directory range (";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, cd_offset);
    const _p$2 = "..";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, cd_offset + cd_size | 0);
    const _p$3 = ") out of bounds";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchiveRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error72qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArchive(_string_builder.val));
  }
  const entries = new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle7archive8ZipEntryE([], 0);
  const anomalies = new _M0TPB5ArrayGsE([], 0);
  const _bind$2 = [];
  const seen_names = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$2, 0, 0), undefined);
  let min_local_off = len;
  let pos = cd_offset;
  const cd_end = cd_offset + cd_size | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < entry_count) {
      if ((pos + 46 | 0) > cd_end) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "truncated central directory header at byte ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, pos);
        return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchiveRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error72qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArchive(_string_builder.val));
      }
      let _tmp$2;
      const _bind$3 = pos;
      if (_bind$3 < 0 || _bind$3 >= (data.end - data.start | 0)) {
        $panic();
      }
      if (data.buf[data.start + _bind$3 | 0] === 80) {
        let _tmp$3;
        const _bind$4 = pos + 1 | 0;
        if (_bind$4 < 0 || _bind$4 >= (data.end - data.start | 0)) {
          $panic();
        }
        if (data.buf[data.start + _bind$4 | 0] === 75) {
          let _tmp$4;
          const _bind$5 = pos + 2 | 0;
          if (_bind$5 < 0 || _bind$5 >= (data.end - data.start | 0)) {
            $panic();
          }
          if (data.buf[data.start + _bind$5 | 0] === 1) {
            const _bind$6 = pos + 3 | 0;
            if (_bind$6 < 0 || _bind$6 >= (data.end - data.start | 0)) {
              $panic();
            }
            _tmp$4 = data.buf[data.start + _bind$6 | 0] === 2;
          } else {
            _tmp$4 = false;
          }
          _tmp$3 = _tmp$4;
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      if (!_tmp$2) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "invalid central directory signature at byte ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, pos);
        return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchiveRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error72qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArchive(_string_builder.val));
      }
      const comp_method = _M0FP320qinshoudada666_2dsvg10moonpickle7archive13read__u16__le(data, pos + 10 | 0);
      const crc32 = _M0FP320qinshoudada666_2dsvg10moonpickle7archive13read__u32__le(data, pos + 16 | 0);
      const comp_u = _M0FP320qinshoudada666_2dsvg10moonpickle7archive13read__u32__le(data, pos + 20 | 0);
      const uncomp_u = _M0FP320qinshoudada666_2dsvg10moonpickle7archive13read__u32__le(data, pos + 24 | 0);
      const name_len = _M0FP320qinshoudada666_2dsvg10moonpickle7archive13read__u16__le(data, pos + 28 | 0);
      const extra_len = _M0FP320qinshoudada666_2dsvg10moonpickle7archive13read__u16__le(data, pos + 30 | 0);
      const cmt_len = _M0FP320qinshoudada666_2dsvg10moonpickle7archive13read__u16__le(data, pos + 32 | 0);
      const local_off = _M0FP320qinshoudada666_2dsvg10moonpickle7archive13read__u32__le(data, pos + 42 | 0);
      const name_start = pos + 46 | 0;
      const name_end = name_start + name_len | 0;
      if (((name_end + extra_len | 0) + cmt_len | 0) > cd_end) {
        return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchiveRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error72qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArchive("central directory entry overflows directory bounds"));
      }
      const _bind$4 = data.end - data.start | 0;
      const _bind$5 = name_start < 0 ? 0 : name_start > _bind$4 ? _bind$4 : name_start;
      const _bind$6 = name_end < 0 ? 0 : name_end > _bind$4 ? _bind$4 : name_end;
      const name = _M0FPC28encoding4utf821decode__lossy_2einner(new _M0TPC15bytes9BytesView(data.buf, data.start + _bind$5 | 0, data.start + (_bind$6 > _bind$5 ? _bind$6 : _bind$5) | 0), false);
      if (_M0MPC16string6String8contains(name, _M0FP320qinshoudada666_2dsvg10moonpickle7archive10parse__zipN6recordS2722) || (_M0MPC16string6String11has__prefix(name, _M0FP320qinshoudada666_2dsvg10moonpickle7archive10parse__zipN6recordS2723) || _M0MPC16string6String11has__prefix(name, _M0FP320qinshoudada666_2dsvg10moonpickle7archive10parse__zipN6recordS2724))) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "path traversal entry name detected: '";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, name);
        const _p$2 = "'";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPC15array5Array4pushGlE(anomalies, _string_builder.val);
      }
      const prev_count = _M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGsiE(seen_names, name), 0);
      if (prev_count > 0) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "duplicate archive entry name (shadowing risk): '";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, name);
        const _p$2 = "'";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPC15array5Array4pushGlE(anomalies, _string_builder.val);
      }
      _M0MPB3Map3setGsiE(seen_names, name, prev_count + 1 | 0);
      if (local_off < 0 || (local_off + 30 | 0) > len) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "local file header offset ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, local_off);
        const _p$2 = " out of bounds for '";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, name);
        const _p$3 = "'";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchiveRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error72qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArchive(_string_builder.val));
      }
      let _tmp$3;
      if (local_off < 0 || local_off >= (data.end - data.start | 0)) {
        $panic();
      }
      if (data.buf[data.start + local_off | 0] === 80) {
        let _tmp$4;
        const _bind$7 = local_off + 1 | 0;
        if (_bind$7 < 0 || _bind$7 >= (data.end - data.start | 0)) {
          $panic();
        }
        if (data.buf[data.start + _bind$7 | 0] === 75) {
          let _tmp$5;
          const _bind$8 = local_off + 2 | 0;
          if (_bind$8 < 0 || _bind$8 >= (data.end - data.start | 0)) {
            $panic();
          }
          if (data.buf[data.start + _bind$8 | 0] === 3) {
            const _bind$9 = local_off + 3 | 0;
            if (_bind$9 < 0 || _bind$9 >= (data.end - data.start | 0)) {
              $panic();
            }
            _tmp$5 = data.buf[data.start + _bind$9 | 0] === 4;
          } else {
            _tmp$5 = false;
          }
          _tmp$4 = _tmp$5;
        } else {
          _tmp$4 = false;
        }
        _tmp$3 = _tmp$4;
      } else {
        _tmp$3 = false;
      }
      if (!_tmp$3) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "invalid local file header signature at ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, local_off);
        const _p$2 = " for '";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, name);
        const _p$3 = "'";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchiveRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error72qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArchive(_string_builder.val));
      }
      if (local_off < min_local_off) {
        min_local_off = local_off;
      }
      const l_name_len = _M0FP320qinshoudada666_2dsvg10moonpickle7archive13read__u16__le(data, local_off + 26 | 0);
      const l_extra_len = _M0FP320qinshoudada666_2dsvg10moonpickle7archive13read__u16__le(data, local_off + 28 | 0);
      const data_offset = ((local_off + 30 | 0) + l_name_len | 0) + l_extra_len | 0;
      const compressed_size = comp_u;
      const uncompressed_size = uncomp_u;
      if (compressed_size < 0 || (data_offset + compressed_size | 0) > len) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "entry payload out of bounds for '";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, name);
        const _p$2 = "'";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchiveRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error72qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArchive(_string_builder.val));
      }
      _M0MPC15array5Array4pushGlE(entries, new _M0TP320qinshoudada666_2dsvg10moonpickle7archive8ZipEntry(name, comp_method, crc32, compressed_size, uncompressed_size, local_off, data_offset));
      pos = (name_end + extra_len | 0) + cmt_len | 0;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const leading_bytes = entries.len === 0 ? 0 : min_local_off;
  if (leading_bytes > 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "ZIP polyglot warning: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, leading_bytes);
    const _p$2 = " leading bytes precede first ZIP local header";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPC15array5Array4pushGlE(anomalies, _string_builder.val);
  }
  if (trailing_bytes > 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "ZIP polyglot warning: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, trailing_bytes);
    const _p$2 = " trailing bytes follow EOCD";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPC15array5Array4pushGlE(anomalies, _string_builder.val);
  }
  return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchiveRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(new _M0TP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchive(entries, leading_bytes, trailing_bytes, anomalies));
}
function _M0MP320qinshoudada666_2dsvg10moonpickle7archive8ZipEntry12read__stored(self, archive_bytes) {
  if (self.compression_method !== 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "entry '";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, self.name);
    const _p$2 = "' uses compression method ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, self.compression_method);
    const _p$3 = "; only STORED (method=0, PyTorch default) is supported without external inflate";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    return new _M0DTPC16result6ResultGRPC15bytes9BytesViewRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error72qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArchive(_string_builder.val));
  }
  const _bind = self.data_offset;
  const _bind$2 = self.data_offset + self.compressed_size | 0;
  const _bind$3 = archive_bytes.end - archive_bytes.start | 0;
  const _bind$4 = _bind < 0 ? 0 : _bind > _bind$3 ? _bind$3 : _bind;
  const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$3 ? _bind$3 : _bind$2;
  return new _M0DTPC16result6ResultGRPC15bytes9BytesViewRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(new _M0TPC15bytes9BytesView(archive_bytes.buf, archive_bytes.start + _bind$4 | 0, archive_bytes.start + (_bind$5 > _bind$4 ? _bind$5 : _bind$4) | 0));
}
function _M0MP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchive15pickle__entries(self) {
  const out = new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle7archive8ZipEntryE([], 0);
  const _bind = self.entries;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const e = _bind$3[_];
      if (_M0MPC16string6String11has__suffix(e.name, _M0MP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchive15pickle__entriesN6recordS2791) || (_M0MPC16string6String11has__suffix(e.name, _M0MP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchive15pickle__entriesN6recordS2792) || e.name === "data.pkl")) {
        _M0MPC15array5Array4pushGlE(out, e);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec16format__op__byte(b) {
  const v = b;
  if (v >= 32 && v <= 126) {
    const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPB13StringBuilderPB6Logger11write__char(sb, v);
    return sb.val;
  } else {
    const hi = v >> 4 & 15;
    const lo = v & 15;
    const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "\\x";
    sb.val = `${sb.val}${_p}`;
    _M0IPB13StringBuilderPB6Logger11write__char(sb, _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string6String9get__char(_M0FP320qinshoudada666_2dsvg10moonpickle5codec16format__op__byteN3hexS2801, hi), 48));
    _M0IPB13StringBuilderPB6Logger11write__char(sb, _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string6String9get__char(_M0FP320qinshoudada666_2dsvg10moonpickle5codec16format__op__byteN3hexS2801, lo), 48));
    return sb.val;
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec14pad__left__int(n, width) {
  const s = _M0MPC13int3Int18to__string_2einner(n, 10);
  if (s.length >= width) {
    return s;
  }
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = width - s.length | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  sb.val = `${sb.val}${s}`;
  return sb.val;
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec20write__disasm__bytes(bs, sb) {
  const _bind = bs.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const b = i >>> 0 < bs.length ? bs[i] : $oob();
      if (b >= 32 && (b <= 126 && (b !== 39 && b !== 92))) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, b);
      } else {
        const _p = "\\x";
        sb.val = `${sb.val}${_p}`;
        _M0IPB13StringBuilderPB6Logger11write__char(sb, _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string6String9get__char(_M0FP320qinshoudada666_2dsvg10moonpickle5codec20write__disasm__bytesN3hexS2815, b >> 4 & 15), 48));
        _M0IPB13StringBuilderPB6Logger11write__char(sb, _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string6String9get__char(_M0FP320qinshoudada666_2dsvg10moonpickle5codec20write__disasm__bytesN3hexS2815, b & 15), 48));
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec18write__disasm__str(s, sb) {
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 39: {
          const _p = "\\'";
          sb.val = `${sb.val}${_p}`;
          break;
        }
        case 92: {
          const _p$2 = "\\\\";
          sb.val = `${sb.val}${_p$2}`;
          break;
        }
        case 10: {
          const _p$3 = "\\n";
          sb.val = `${sb.val}${_p$3}`;
          break;
        }
        case 13: {
          const _p$4 = "\\r";
          sb.val = `${sb.val}${_p$4}`;
          break;
        }
        case 9: {
          const _p$5 = "\\t";
          sb.val = `${sb.val}${_p$5}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(sb, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec11disassemble(stream) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let mark_depth = 0;
  const _bind = stream.instructions;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const inst = _bind$3[_];
      const op = inst.opcode;
      _L: {
        _L$2: {
          if (op === 44) {
            break _L$2;
          } else {
            if (op === 28) {
              break _L$2;
            } else {
              if (op === 30) {
                break _L$2;
              } else {
                if (op === 35) {
                  break _L$2;
                } else {
                  if (op === 27) {
                    break _L$2;
                  } else {
                    if (op === 37) {
                      break _L$2;
                    } else {
                      if (op === 39) {
                        break _L$2;
                      } else {
                        if (op === 59) {
                          break _L$2;
                        } else {
                          if (op === 60) {
                            break _L$2;
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          break _L;
        }
        if (mark_depth > 0) {
          mark_depth = mark_depth - 1 | 0;
        }
      }
      const _p = _M0FP320qinshoudada666_2dsvg10moonpickle5codec14pad__left__int(inst.offset, 4);
      sb.val = `${sb.val}${_p}`;
      const _p$2 = ": ";
      sb.val = `${sb.val}${_p$2}`;
      const _p$3 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec16format__op__byte(_M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode8to__byte(op));
      sb.val = `${sb.val}${_p$3}`;
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 32);
      const _bind$4 = mark_depth;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$4) {
          const _p$4 = "    ";
          sb.val = `${sb.val}${_p$4}`;
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$4 = _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(op);
      sb.val = `${sb.val}${_p$4}`;
      const _bind$5 = inst.arg;
      switch (_bind$5.$tag) {
        case 0: {
          break;
        }
        case 1: {
          const _IntArg = _bind$5;
          const _n = _IntArg._0;
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$5 = " ";
          _string_builder.val = `${_string_builder.val}${_p$5}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, _n);
          const _p$6 = _string_builder.val;
          sb.val = `${sb.val}${_p$6}`;
          break;
        }
        case 2: {
          const _UInt64Arg = _bind$5;
          const _n$2 = _UInt64Arg._0;
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$7 = " ";
          _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
          _M0MPB13StringBuilder13write__objectGmE(_string_builder$2, _n$2);
          const _p$8 = _string_builder$2.val;
          sb.val = `${sb.val}${_p$8}`;
          break;
        }
        case 3: {
          const _BigIntArg = _bind$5;
          const _n$3 = _BigIntArg._0;
          const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$9 = " ";
          _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0MPC16bigint6BigInt18to__string_2einner(_n$3, 10));
          const _p$10 = _string_builder$3.val;
          sb.val = `${sb.val}${_p$10}`;
          break;
        }
        case 4: {
          const _FloatArg = _bind$5;
          const _f = _FloatArg._0;
          const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$11 = " ";
          _string_builder$4.val = `${_string_builder$4.val}${_p$11}`;
          _M0MPB13StringBuilder13write__objectGdE(_string_builder$4, _f);
          const _p$12 = _string_builder$4.val;
          sb.val = `${sb.val}${_p$12}`;
          break;
        }
        case 5: {
          const _BoolArg = _bind$5;
          const _b = _BoolArg._0;
          const _p$13 = _b ? " True" : " False";
          sb.val = `${sb.val}${_p$13}`;
          break;
        }
        case 6: {
          const _StrArg = _bind$5;
          const _s = _StrArg._0;
          const _p$14 = " '";
          sb.val = `${sb.val}${_p$14}`;
          _M0FP320qinshoudada666_2dsvg10moonpickle5codec18write__disasm__str(_s, sb);
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 39);
          break;
        }
        case 7: {
          const _BytesArg = _bind$5;
          const _bs = _BytesArg._0;
          const _p$15 = " b'";
          sb.val = `${sb.val}${_p$15}`;
          _M0FP320qinshoudada666_2dsvg10moonpickle5codec20write__disasm__bytes(_bs, sb);
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 39);
          break;
        }
        default: {
          const _PairArg = _bind$5;
          const _m = _PairArg._0;
          const _n$4 = _PairArg._1;
          const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$16 = " '";
          _string_builder$5.val = `${_string_builder$5.val}${_p$16}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _m);
          const _p$17 = " ";
          _string_builder$5.val = `${_string_builder$5.val}${_p$17}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _n$4);
          const _p$18 = "'";
          _string_builder$5.val = `${_string_builder$5.val}${_p$18}`;
          const _p$19 = _string_builder$5.val;
          sb.val = `${sb.val}${_p$19}`;
        }
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, 10);
      if (op === 43) {
        mark_depth = mark_depth + 1 | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "highest protocol among opcodes = ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, stream.highest_protocol);
  const _p$2 = "\n";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  const _p$3 = _string_builder.val;
  sb.val = `${sb.val}${_p$3}`;
  return sb.val;
}
function _M0MP320qinshoudada666_2dsvg10moonpickle5codec13DecodedStream19effective__protocol(self) {
  const _bind = self.declared_protocol;
  if (_bind === undefined) {
    return self.highest_protocol;
  } else {
    const _Some = _bind;
    const _p = _Some;
    return _p > self.highest_protocol ? _p : self.highest_protocol;
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec15check__len__u32(u, limits, offset, op) {
  const max_u = limits.max_bytes_len;
  if (u >>> 0 > max_u >>> 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "max_bytes_len (";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, op);
    const _p$2 = ")";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    return new _M0DTPC16result6ResultGiRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eLimitExceeded(offset, _string_builder.val, limits.max_bytes_len));
  }
  return new _M0DTPC16result6ResultGiRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(u);
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec15check__len__u64(u, limits, offset, op) {
  const max_u = BigInt.asUintN(64, BigInt(limits.max_bytes_len));
  if (BigInt.asUintN(64, u) > BigInt.asUintN(64, max_u)) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "max_bytes_len (";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, op);
    const _p$2 = ")";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    return new _M0DTPC16result6ResultGiRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eLimitExceeded(offset, _string_builder.val, limits.max_bytes_len));
  }
  return new _M0DTPC16result6ResultGiRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(Number(BigInt.asIntN(32, u)) | 0);
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec24decode__latin1__or__utf8(raw) {
  let _try_err;
  _L: {
    const _bind = _M0FPC28encoding4utf814decode_2einner(raw, false);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      return _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
  }
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = raw.end - raw.start | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i < 0 || i >= (raw.end - raw.start | 0)) {
        $panic();
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, raw.buf[raw.start + i | 0]);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return sb.val;
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec8hex__val(b) {
  return b >= 48 && b <= 57 ? b - 48 | 0 : b >= 97 && b <= 102 ? (b - 97 | 0) + 10 | 0 : b >= 65 && b <= 70 ? (b - 65 | 0) + 10 | 0 : undefined;
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec30decode__python__quoted__string(raw, offset) {
  const len = raw.end - raw.start | 0;
  if (len < 2) {
    return new _M0DTPC16result6ResultGsRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error73qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArgument(offset, "STRING", "unquoted string operand"));
  }
  if (0 >= (raw.end - raw.start | 0)) {
    $panic();
  }
  const quote = raw.buf[raw.start];
  let _tmp;
  if (quote !== 39 && quote !== 34) {
    _tmp = true;
  } else {
    const _bind = len - 1 | 0;
    if (_bind < 0 || _bind >= (raw.end - raw.start | 0)) {
      $panic();
    }
    _tmp = raw.buf[raw.start + _bind | 0] !== quote;
  }
  if (_tmp) {
    return new _M0DTPC16result6ResultGsRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error73qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArgument(offset, "STRING", "mismatched quotes in STRING operand"));
  }
  const _bind = len - 1 | 0;
  const _bind$2 = raw.end - raw.start | 0;
  const _bind$3 = 1 > _bind$2 ? _bind$2 : 1;
  const _bind$4 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
  const inner_buf = raw.buf;
  const inner_start = raw.start + _bind$3 | 0;
  const inner_end = raw.start + (_bind$4 > _bind$3 ? _bind$4 : _bind$3) | 0;
  const out = new _M0TPB5ArrayGyE(new Uint8Array([]), 0);
  let i = 0;
  const n = inner_end - inner_start | 0;
  while (true) {
    if (i < n) {
      const _bind$5 = i;
      if (_bind$5 < 0 || _bind$5 >= (inner_end - inner_start | 0)) {
        $panic();
      }
      const b = inner_buf[inner_start + _bind$5 | 0];
      if (b !== 92) {
        _M0MPC15array5Array4pushGyE(out, b);
        i = i + 1 | 0;
        continue;
      }
      i = i + 1 | 0;
      if (i >= n) {
        return new _M0DTPC16result6ResultGsRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error73qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArgument(offset, "STRING", "trailing backslash escape"));
      }
      const _bind$6 = i;
      if (_bind$6 < 0 || _bind$6 >= (inner_end - inner_start | 0)) {
        $panic();
      }
      const esc = inner_buf[inner_start + _bind$6 | 0];
      switch (esc) {
        case 92: {
          _M0MPC15array5Array4pushGyE(out, 92);
          i = i + 1 | 0;
          break;
        }
        case 39: {
          _M0MPC15array5Array4pushGyE(out, 39);
          i = i + 1 | 0;
          break;
        }
        case 34: {
          _M0MPC15array5Array4pushGyE(out, 34);
          i = i + 1 | 0;
          break;
        }
        case 110: {
          _M0MPC15array5Array4pushGyE(out, 10);
          i = i + 1 | 0;
          break;
        }
        case 114: {
          _M0MPC15array5Array4pushGyE(out, 13);
          i = i + 1 | 0;
          break;
        }
        case 116: {
          _M0MPC15array5Array4pushGyE(out, 9);
          i = i + 1 | 0;
          break;
        }
        case 97: {
          _M0MPC15array5Array4pushGyE(out, 7);
          i = i + 1 | 0;
          break;
        }
        case 98: {
          _M0MPC15array5Array4pushGyE(out, 8);
          i = i + 1 | 0;
          break;
        }
        case 102: {
          _M0MPC15array5Array4pushGyE(out, 12);
          i = i + 1 | 0;
          break;
        }
        case 118: {
          _M0MPC15array5Array4pushGyE(out, 11);
          i = i + 1 | 0;
          break;
        }
        case 120: {
          if ((i + 2 | 0) >= n) {
            return new _M0DTPC16result6ResultGsRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error73qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArgument(offset, "STRING", "truncated \\x escape"));
          }
          _L: {
            _L$2: {
              const _bind$7 = i + 1 | 0;
              if (_bind$7 < 0 || _bind$7 >= (inner_end - inner_start | 0)) {
                $panic();
              }
              const _bind$8 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec8hex__val(inner_buf[inner_start + _bind$7 | 0]);
              const _bind$9 = i + 2 | 0;
              if (_bind$9 < 0 || _bind$9 >= (inner_end - inner_start | 0)) {
                $panic();
              }
              const _bind$10 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec8hex__val(inner_buf[inner_start + _bind$9 | 0]);
              if (_bind$8 === undefined) {
                break _L$2;
              } else {
                const _Some = _bind$8;
                const _hi = _Some;
                if (_bind$10 === undefined) {
                  break _L$2;
                } else {
                  const _Some$2 = _bind$10;
                  const _lo = _Some$2;
                  _M0MPC15array5Array4pushGyE(out, (_hi << 4 | _lo) & 255);
                  i = i + 3 | 0;
                }
              }
              break _L;
            }
            return new _M0DTPC16result6ResultGsRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error73qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArgument(offset, "STRING", "invalid hex digits in \\x escape"));
          }
          break;
        }
        default: {
          const code = esc;
          if (code >= 48 && code <= 55) {
            let val = code - 48 | 0;
            i = i + 1 | 0;
            let digits = 1;
            while (true) {
              if (digits < 3 && i < n) {
                const _bind$7 = i;
                if (_bind$7 < 0 || _bind$7 >= (inner_end - inner_start | 0)) {
                  $panic();
                }
                const d = inner_buf[inner_start + _bind$7 | 0];
                if (d >= 48 && d <= 55) {
                  val = (Math.imul(val, 8) | 0) + (d - 48 | 0) | 0;
                  i = i + 1 | 0;
                  digits = digits + 1 | 0;
                } else {
                  break;
                }
                continue;
              } else {
                break;
              }
            }
            _M0MPC15array5Array4pushGyE(out, val & 255);
          } else {
            _M0MPC15array5Array4pushGyE(out, 92);
            _M0MPC15array5Array4pushGyE(out, esc);
            i = i + 1 | 0;
          }
        }
      }
      continue;
    } else {
      break;
    }
  }
  const _bind$5 = _M0MPC15bytes5Bytes11from__array(new _M0TPB9ArrayViewGyE(out.buf, 0, out.len));
  return new _M0DTPC16result6ResultGsRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(_M0FP320qinshoudada666_2dsvg10moonpickle5codec24decode__latin1__or__utf8(new _M0TPC15bytes9BytesView(_bind$5, 0, _bind$5.length)));
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec21parse__hex__codepoint(raw, start, digits, offset) {
  let acc = 0;
  let _tmp = 0;
  while (true) {
    const k = _tmp;
    if (k < digits) {
      const _bind = start + k | 0;
      if (_bind < 0 || _bind >= (raw.end - raw.start | 0)) {
        $panic();
      }
      const _bind$2 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec8hex__val(raw.buf[raw.start + _bind | 0]);
      if (_bind$2 === undefined) {
        return new _M0DTPC16result6ResultGiRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error73qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArgument(offset, "UNICODE", "invalid hex digit in unicode escape"));
      } else {
        const _Some = _bind$2;
        const _d = _Some;
        acc = acc << 4 | _d;
      }
      _tmp = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGiRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(acc);
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec28decode__raw__unicode__escape(raw, offset) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const n = raw.end - raw.start | 0;
  let i = 0;
  while (true) {
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= (raw.end - raw.start | 0)) {
        $panic();
      }
      if (raw.buf[raw.start + _bind | 0] !== 92) {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= (raw.end - raw.start | 0)) {
          $panic();
        }
        _M0IPB13StringBuilderPB6Logger11write__char(sb, raw.buf[raw.start + _bind$2 | 0]);
        i = i + 1 | 0;
        continue;
      }
      let slashes = 0;
      while (true) {
        let _tmp;
        if ((i + slashes | 0) < n) {
          const _bind$2 = i + slashes | 0;
          if (_bind$2 < 0 || _bind$2 >= (raw.end - raw.start | 0)) {
            $panic();
          }
          _tmp = raw.buf[raw.start + _bind$2 | 0] === 92;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          slashes = slashes + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if ((slashes % 2 | 0) === 1 && (i + slashes | 0) < n) {
        const _bind$2 = i + slashes | 0;
        if (_bind$2 < 0 || _bind$2 >= (raw.end - raw.start | 0)) {
          $panic();
        }
        const tag = raw.buf[raw.start + _bind$2 | 0];
        if (tag === 117 && ((i + slashes | 0) + 4 | 0) < n) {
          const _bind$3 = slashes - 1 | 0;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < _bind$3) {
              _M0IPB13StringBuilderPB6Logger11write__char(sb, 92);
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _bind$4 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec21parse__hex__codepoint(raw, (i + slashes | 0) + 1 | 0, 4, offset);
          let cp;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            cp = _ok._0;
          } else {
            return _bind$4;
          }
          _M0IPB13StringBuilderPB6Logger11write__char(sb, cp);
          i = (i + slashes | 0) + 5 | 0;
          continue;
        } else {
          if (tag === 85 && ((i + slashes | 0) + 8 | 0) < n) {
            const _bind$3 = slashes - 1 | 0;
            let _tmp = 0;
            while (true) {
              const _ = _tmp;
              if (_ < _bind$3) {
                _M0IPB13StringBuilderPB6Logger11write__char(sb, 92);
                _tmp = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _bind$4 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec21parse__hex__codepoint(raw, (i + slashes | 0) + 1 | 0, 8, offset);
            let cp;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              cp = _ok._0;
            } else {
              return _bind$4;
            }
            if (cp < 0 || cp > 1114111) {
              return new _M0DTPC16result6ResultGsRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error73qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArgument(offset, "UNICODE", "Unicode code point out of range"));
            }
            _M0IPB13StringBuilderPB6Logger11write__char(sb, cp);
            i = (i + slashes | 0) + 9 | 0;
            continue;
          }
        }
      }
      const _bind$2 = slashes;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 92);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      i = i + slashes | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGsRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(sb.val);
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec28decode__twos__complement__le(raw) {
  const n = raw.end - raw.start | 0;
  if (n === 0) {
    return _M0MPC16bigint6BigInt9from__int(0);
  }
  const be = _M0MPC15bytes5Bytes5makei(n, (i) => {
    const _bind = (n - 1 | 0) - i | 0;
    if (_bind < 0 || _bind >= (raw.end - raw.start | 0)) {
      $panic();
    }
    return raw.buf[raw.start + _bind | 0];
  });
  const unsigned = _M0MPC16bigint6BigInt20from__octets_2einner(new _M0TPC15bytes9BytesView(be, 0, be.length), 1);
  const _bind = n - 1 | 0;
  if (_bind < 0 || _bind >= (raw.end - raw.start | 0)) {
    $panic();
  }
  const msb = raw.buf[raw.start + _bind | 0];
  if ((msb & 128) !== 0) {
    const modulus = _M0IPC16bigint6BigIntPB3Shl3shl(_M0MPC16bigint6BigInt9from__int(1), Math.imul(8, n) | 0);
    return _M0IPC16bigint6BigIntPB3Sub3sub(unsigned, modulus);
  } else {
    return unsigned;
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec21decode__utf8__checked(raw, offset) {
  let _try_err;
  _L: {
    const _bind = _M0FPC28encoding4utf814decode_2einner(raw, false);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    return new _M0DTPC16result6ResultGsRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(_tmp);
  }
  return new _M0DTPC16result6ResultGsRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error69qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidUtf8(offset, "malformed UTF-8 sequence"));
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec22parse__decimal__bigint(s, offset, op) {
  let _try_err;
  _L: {
    const _bind = _M0FPC16string21parse__bigint_2einner(new _M0TPC16string10StringView(s, 0, s.length), 10);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    return new _M0DTPC16result6ResultGRPC16bigint6BigIntRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(_tmp);
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "invalid decimal integer '";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, s);
  const _p$2 = "'";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  return new _M0DTPC16result6ResultGRPC16bigint6BigIntRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error73qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArgument(offset, op, _string_builder.val));
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec20parse__pickle__float(s, offset) {
  const lower = _M0MPC16string6String9to__lower(s);
  if (lower === "nan" || (lower === "+nan" || lower === "-nan")) {
    return new _M0DTPC16result6ResultGdRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(_M0FPC16double14not__a__number);
  }
  if (lower === "inf" || (lower === "+inf" || (lower === "infinity" || lower === "+infinity"))) {
    return new _M0DTPC16result6ResultGdRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(_M0FPC16double8infinity);
  }
  if (lower === "-inf" || lower === "-infinity") {
    return new _M0DTPC16result6ResultGdRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(_M0FPC16double13neg__infinity);
  }
  let _try_err;
  _L: {
    const _bind = _M0FPC28internal7strconv13parse__double(new _M0TPC16string10StringView(s, 0, s.length));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    return new _M0DTPC16result6ResultGdRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(_tmp);
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "invalid float literal '";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, s);
  const _p$2 = "'";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  return new _M0DTPC16result6ResultGdRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error73qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArgument(offset, "FLOAT", _string_builder.val));
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec17read__line__bytes(data, pos, op) {
  const len = data.end - data.start | 0;
  let i = pos;
  while (true) {
    if (i < len) {
      const _bind = i;
      if (_bind < 0 || _bind >= (data.end - data.start | 0)) {
        $panic();
      }
      if (data.buf[data.start + _bind | 0] === 10) {
        let end;
        let _tmp;
        if (i > pos) {
          const _bind$2 = i - 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= (data.end - data.start | 0)) {
            $panic();
          }
          _tmp = data.buf[data.start + _bind$2 | 0] === 13;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          end = i - 1 | 0;
        } else {
          end = i;
        }
        const _bind$2 = data.end - data.start | 0;
        const _bind$3 = pos < 0 ? 0 : pos > _bind$2 ? _bind$2 : pos;
        const _bind$4 = end < 0 ? 0 : end > _bind$2 ? _bind$2 : end;
        return new _M0DTPC16result6ResultGURPC15bytes9BytesViewiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0TPC15bytes9BytesView(data.buf, data.start + _bind$3 | 0, data.start + (_bind$4 > _bind$3 ? _bind$4 : _bind$3) | 0), _1: i + 1 | 0 });
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, op);
  const _p = " missing terminating newline";
  _string_builder.val = `${_string_builder.val}${_p}`;
  return new _M0DTPC16result6ResultGURPC15bytes9BytesViewiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eUnexpectedEof(pos, _string_builder.val));
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec17read__ascii__line(data, pos, op) {
  const _bind = _M0FP320qinshoudada666_2dsvg10moonpickle5codec17read__line__bytes(data, pos, op);
  let _bind$2;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _bind$2 = _ok._0;
  } else {
    return _bind;
  }
  const _raw = _bind$2._0;
  const _next = _bind$2._1;
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind$3 = _raw.end - _raw.start | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$3) {
      if (i < 0 || i >= (_raw.end - _raw.start | 0)) {
        $panic();
      }
      const b = _raw.buf[_raw.start + i | 0];
      if (b > 127) {
        return new _M0DTPC16result6ResultGUsiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error73qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArgument(pos + i | 0, op, "non-ASCII byte in line operand"));
      }
      _M0IPB13StringBuilderPB6Logger11write__char(sb, b);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGUsiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: sb.val, _1: _next });
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__f64__be(data, pos, op) {
  if ((pos + 8 | 0) > (data.end - data.start | 0)) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, op);
    const _p = " expected 8 bytes";
    _string_builder.val = `${_string_builder.val}${_p}`;
    return new _M0DTPC16result6ResultGUdiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eUnexpectedEof(pos, _string_builder.val));
  }
  let bits = 0n;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < 8) {
      const _bind = pos + i | 0;
      if (_bind < 0 || _bind >= (data.end - data.start | 0)) {
        $panic();
      }
      const _p = data.buf[data.start + _bind | 0];
      const b = BigInt.asUintN(64, BigInt(_p));
      bits = BigInt.asUintN(64, BigInt.asUintN(64, bits << BigInt(8 & 63)) | b);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGUdiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: $i64_reinterpret_f64(bits), _1: pos + 8 | 0 });
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__u32__le(data, pos, op) {
  if ((pos + 4 | 0) > (data.end - data.start | 0)) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, op);
    const _p = " expected 4 bytes";
    _string_builder.val = `${_string_builder.val}${_p}`;
    return new _M0DTPC16result6ResultGUjiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eUnexpectedEof(pos, _string_builder.val));
  }
  if (pos < 0 || pos >= (data.end - data.start | 0)) {
    $panic();
  }
  const _p = data.buf[data.start + pos | 0];
  const b0 = _p;
  const _bind = pos + 1 | 0;
  if (_bind < 0 || _bind >= (data.end - data.start | 0)) {
    $panic();
  }
  const _p$2 = data.buf[data.start + _bind | 0];
  const b1 = _p$2;
  const _bind$2 = pos + 2 | 0;
  if (_bind$2 < 0 || _bind$2 >= (data.end - data.start | 0)) {
    $panic();
  }
  const _p$3 = data.buf[data.start + _bind$2 | 0];
  const b2 = _p$3;
  const _bind$3 = pos + 3 | 0;
  if (_bind$3 < 0 || _bind$3 >= (data.end - data.start | 0)) {
    $panic();
  }
  const _p$4 = data.buf[data.start + _bind$3 | 0];
  const b3 = _p$4;
  const v = b0 | b1 << 8 | b2 << 16 | b3 << 24;
  return new _M0DTPC16result6ResultGUjiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: v, _1: pos + 4 | 0 });
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__i32__le(data, pos, op) {
  const _bind = _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__u32__le(data, pos, op);
  let _bind$2;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _bind$2 = _ok._0;
  } else {
    return _bind;
  }
  const _u = _bind$2._0;
  const _next = _bind$2._1;
  return new _M0DTPC16result6ResultGUiiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: _u, _1: _next });
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec11read__slice(data, pos, n, limits, op) {
  if (n > limits.max_bytes_len) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "max_bytes_len (";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, op);
    const _p$2 = ")";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    return new _M0DTPC16result6ResultGURPC15bytes9BytesViewiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eLimitExceeded(pos, _string_builder.val, n));
  }
  if ((pos + n | 0) > (data.end - data.start | 0)) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, op);
    const _p = " expected ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, n);
    const _p$2 = " payload bytes";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    return new _M0DTPC16result6ResultGURPC15bytes9BytesViewiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eUnexpectedEof(pos, _string_builder.val));
  }
  const _bind = pos + n | 0;
  const _bind$2 = data.end - data.start | 0;
  const _bind$3 = pos < 0 ? 0 : pos > _bind$2 ? _bind$2 : pos;
  const _bind$4 = _bind < 0 ? 0 : _bind > _bind$2 ? _bind$2 : _bind;
  return new _M0DTPC16result6ResultGURPC15bytes9BytesViewiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0TPC15bytes9BytesView(data.buf, data.start + _bind$3 | 0, data.start + (_bind$4 > _bind$3 ? _bind$4 : _bind$3) | 0), _1: pos + n | 0 });
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__u16__le(data, pos, op) {
  if ((pos + 2 | 0) > (data.end - data.start | 0)) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, op);
    const _p = " expected 2 bytes";
    _string_builder.val = `${_string_builder.val}${_p}`;
    return new _M0DTPC16result6ResultGUiiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eUnexpectedEof(pos, _string_builder.val));
  }
  if (pos < 0 || pos >= (data.end - data.start | 0)) {
    $panic();
  }
  const _tmp = data.buf[data.start + pos | 0];
  const _bind = pos + 1 | 0;
  if (_bind < 0 || _bind >= (data.end - data.start | 0)) {
    $panic();
  }
  const v = _tmp | data.buf[data.start + _bind | 0] << 8;
  return new _M0DTPC16result6ResultGUiiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: v, _1: pos + 2 | 0 });
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__u64__le(data, pos, op) {
  if ((pos + 8 | 0) > (data.end - data.start | 0)) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, op);
    const _p = " expected 8 bytes";
    _string_builder.val = `${_string_builder.val}${_p}`;
    return new _M0DTPC16result6ResultGUmiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eUnexpectedEof(pos, _string_builder.val));
  }
  let acc = 0n;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < 8) {
      const _bind = pos + i | 0;
      if (_bind < 0 || _bind >= (data.end - data.start | 0)) {
        $panic();
      }
      const _p = data.buf[data.start + _bind | 0];
      const b = BigInt.asUintN(64, BigInt(_p));
      acc = BigInt.asUintN(64, acc | BigInt.asUintN(64, b << BigInt(Math.imul(i, 8) & 63)));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGUmiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: acc, _1: pos + 8 | 0 });
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec8read__u8(data, pos, op) {
  if ((pos + 1 | 0) > (data.end - data.start | 0)) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, op);
    const _p = " expected 1 byte";
    _string_builder.val = `${_string_builder.val}${_p}`;
    return new _M0DTPC16result6ResultGUiiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eUnexpectedEof(pos, _string_builder.val));
  }
  if (pos < 0 || pos >= (data.end - data.start | 0)) {
    $panic();
  }
  return new _M0DTPC16result6ResultGUiiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: data.buf[data.start + pos | 0], _1: pos + 1 | 0 });
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec16read__utf8__line(data, pos, op) {
  const _bind = _M0FP320qinshoudada666_2dsvg10moonpickle5codec17read__line__bytes(data, pos, op);
  let _bind$2;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _bind$2 = _ok._0;
  } else {
    return _bind;
  }
  const _raw = _bind$2._0;
  const _next = _bind$2._1;
  const _bind$3 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec21decode__utf8__checked(_raw, pos);
  let s;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    s = _ok._0;
  } else {
    return _bind$3;
  }
  return new _M0DTPC16result6ResultGUsiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: s, _1: _next });
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__operand(data, pos, op_offset, opcode, limits) {
  _L: {
    _L$2: {
      _L$3: {
        _L$4: {
          _L$5: {
            _L$6: {
              _L$7: {
                _L$8: {
                  switch (opcode) {
                    case 16: {
                      break _L$8;
                    }
                    case 17: {
                      break _L$8;
                    }
                    case 18: {
                      break _L$8;
                    }
                    case 25: {
                      break _L$8;
                    }
                    case 26: {
                      break _L$8;
                    }
                    case 27: {
                      break _L$8;
                    }
                    case 28: {
                      break _L$8;
                    }
                    case 29: {
                      break _L$8;
                    }
                    case 30: {
                      break _L$8;
                    }
                    case 31: {
                      break _L$8;
                    }
                    case 32: {
                      break _L$8;
                    }
                    case 33: {
                      break _L$8;
                    }
                    case 34: {
                      break _L$8;
                    }
                    case 35: {
                      break _L$8;
                    }
                    case 36: {
                      break _L$8;
                    }
                    case 37: {
                      break _L$8;
                    }
                    case 38: {
                      break _L$8;
                    }
                    case 39: {
                      break _L$8;
                    }
                    case 40: {
                      break _L$8;
                    }
                    case 41: {
                      break _L$8;
                    }
                    case 42: {
                      break _L$8;
                    }
                    case 43: {
                      break _L$8;
                    }
                    case 44: {
                      break _L$8;
                    }
                    case 51: {
                      break _L$8;
                    }
                    case 56: {
                      break _L$8;
                    }
                    case 57: {
                      break _L$8;
                    }
                    case 58: {
                      break _L$8;
                    }
                    case 60: {
                      break _L$8;
                    }
                    case 61: {
                      break _L$8;
                    }
                    case 62: {
                      break _L$8;
                    }
                    case 64: {
                      break _L$8;
                    }
                    case 67: {
                      break _L$8;
                    }
                    case 14: {
                      break _L$8;
                    }
                    case 15: {
                      break _L$8;
                    }
                    case 2: {
                      break _L$7;
                    }
                    case 46: {
                      break _L$7;
                    }
                    case 49: {
                      break _L$7;
                    }
                    case 63: {
                      break _L$7;
                    }
                    case 52: {
                      break _L$7;
                    }
                    case 3: {
                      break _L$6;
                    }
                    case 53: {
                      break _L$6;
                    }
                    case 1: {
                      break _L$5;
                    }
                    case 54: {
                      break _L$5;
                    }
                    case 47: {
                      break _L$4;
                    }
                    case 50: {
                      break _L$4;
                    }
                    case 65: {
                      const _bind = _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__u64__le(data, pos, "FRAME");
                      let _bind$2;
                      if (_bind.$tag === 1) {
                        const _ok = _bind;
                        _bind$2 = _ok._0;
                      } else {
                        return _bind;
                      }
                      const _v = _bind$2._0;
                      const _next = _bind$2._1;
                      const remaining = BigInt.asUintN(64, BigInt((data.end - data.start | 0) - _next | 0));
                      if (BigInt.asUintN(64, _v) > BigInt.asUintN(64, remaining)) {
                        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                        const _p = "FRAME length ";
                        _string_builder.val = `${_string_builder.val}${_p}`;
                        _M0MPB13StringBuilder13write__objectGmE(_string_builder, _v);
                        const _p$2 = " exceeds remaining stream bytes (";
                        _string_builder.val = `${_string_builder.val}${_p$2}`;
                        _M0MPB13StringBuilder13write__objectGmE(_string_builder, remaining);
                        const _p$3 = ")";
                        _string_builder.val = `${_string_builder.val}${_p$3}`;
                        return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eUnexpectedEof(op_offset, _string_builder.val));
                      }
                      return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg9UInt64Arg(_v), _1: _next });
                    }
                    case 0: {
                      const _bind$3 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec17read__ascii__line(data, pos, "INT");
                      let _bind$4;
                      if (_bind$3.$tag === 1) {
                        const _ok = _bind$3;
                        _bind$4 = _ok._0;
                      } else {
                        return _bind$3;
                      }
                      const _line = _bind$4._0;
                      const _next$2 = _bind$4._1;
                      if (_line === "00") {
                        return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__operandN6constrS3078, _1: _next$2 });
                      } else {
                        if (_line === "01") {
                          return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__operandN6constrS3079, _1: _next$2 });
                        } else {
                          const _bind$5 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec22parse__decimal__bigint(_line, op_offset, "INT");
                          let n;
                          if (_bind$5.$tag === 1) {
                            const _ok = _bind$5;
                            n = _ok._0;
                          } else {
                            return _bind$5;
                          }
                          return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg9BigIntArg(n), _1: _next$2 });
                        }
                      }
                    }
                    case 4: {
                      const _bind$5 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec17read__ascii__line(data, pos, "LONG");
                      let _bind$6;
                      if (_bind$5.$tag === 1) {
                        const _ok = _bind$5;
                        _bind$6 = _ok._0;
                      } else {
                        return _bind$5;
                      }
                      const _line$2 = _bind$6._0;
                      const _next$3 = _bind$6._1;
                      const trimmed = _M0MPC16string6String11has__suffix(_line$2, _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__operandN6recordS3080) ? _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(_line$2, 0, _line$2.length - 1 | 0)) : _line$2;
                      const _bind$7 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec22parse__decimal__bigint(trimmed, op_offset, "LONG");
                      let n;
                      if (_bind$7.$tag === 1) {
                        const _ok = _bind$7;
                        n = _ok._0;
                      } else {
                        return _bind$7;
                      }
                      return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg9BigIntArg(n), _1: _next$3 });
                    }
                    case 5: {
                      const _bind$8 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec8read__u8(data, pos, "LONG1");
                      let _bind$9;
                      if (_bind$8.$tag === 1) {
                        const _ok = _bind$8;
                        _bind$9 = _ok._0;
                      } else {
                        return _bind$8;
                      }
                      const _n = _bind$9._0;
                      const _p1 = _bind$9._1;
                      const _bind$10 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec11read__slice(data, _p1, _n, limits, "LONG1");
                      let _bind$11;
                      if (_bind$10.$tag === 1) {
                        const _ok = _bind$10;
                        _bind$11 = _ok._0;
                      } else {
                        return _bind$10;
                      }
                      const _slice = _bind$11._0;
                      const _p2 = _bind$11._1;
                      return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg9BigIntArg(_M0FP320qinshoudada666_2dsvg10moonpickle5codec28decode__twos__complement__le(_slice)), _1: _p2 });
                    }
                    case 6: {
                      const _bind$12 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__i32__le(data, pos, "LONG4");
                      let _bind$13;
                      if (_bind$12.$tag === 1) {
                        const _ok = _bind$12;
                        _bind$13 = _ok._0;
                      } else {
                        return _bind$12;
                      }
                      const _n$2 = _bind$13._0;
                      const _p1$2 = _bind$13._1;
                      if (_n$2 < 0) {
                        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                        const _p = "negative byte length ";
                        _string_builder.val = `${_string_builder.val}${_p}`;
                        _M0MPB13StringBuilder13write__objectGiE(_string_builder, _n$2);
                        return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error73qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArgument(op_offset, "LONG4", _string_builder.val));
                      }
                      const _bind$14 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec11read__slice(data, _p1$2, _n$2, limits, "LONG4");
                      let _bind$15;
                      if (_bind$14.$tag === 1) {
                        const _ok = _bind$14;
                        _bind$15 = _ok._0;
                      } else {
                        return _bind$14;
                      }
                      const _slice$2 = _bind$15._0;
                      const _p2$2 = _bind$15._1;
                      return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg9BigIntArg(_M0FP320qinshoudada666_2dsvg10moonpickle5codec28decode__twos__complement__le(_slice$2)), _1: _p2$2 });
                    }
                    case 23: {
                      const _bind$16 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec17read__ascii__line(data, pos, "FLOAT");
                      let _bind$17;
                      if (_bind$16.$tag === 1) {
                        const _ok = _bind$16;
                        _bind$17 = _ok._0;
                      } else {
                        return _bind$16;
                      }
                      const _line$3 = _bind$17._0;
                      const _next$4 = _bind$17._1;
                      const _bind$18 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec20parse__pickle__float(_line$3, op_offset);
                      let f;
                      if (_bind$18.$tag === 1) {
                        const _ok = _bind$18;
                        f = _ok._0;
                      } else {
                        return _bind$18;
                      }
                      return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg8FloatArg(f), _1: _next$4 });
                    }
                    case 24: {
                      const _bind$19 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__f64__be(data, pos, "BINFLOAT");
                      let _bind$20;
                      if (_bind$19.$tag === 1) {
                        const _ok = _bind$19;
                        _bind$20 = _ok._0;
                      } else {
                        return _bind$19;
                      }
                      const _f = _bind$20._0;
                      const _next$5 = _bind$20._1;
                      return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg8FloatArg(_f), _1: _next$5 });
                    }
                    case 7: {
                      const _bind$21 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec17read__line__bytes(data, pos, "STRING");
                      let _bind$22;
                      if (_bind$21.$tag === 1) {
                        const _ok = _bind$21;
                        _bind$22 = _ok._0;
                      } else {
                        return _bind$21;
                      }
                      const _raw = _bind$22._0;
                      const _next$6 = _bind$22._1;
                      const _bind$23 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec30decode__python__quoted__string(_raw, op_offset);
                      let s;
                      if (_bind$23.$tag === 1) {
                        const _ok = _bind$23;
                        s = _ok._0;
                      } else {
                        return _bind$23;
                      }
                      return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg6StrArg(s), _1: _next$6 });
                    }
                    case 8: {
                      const _bind$24 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__i32__le(data, pos, "BINSTRING");
                      let _bind$25;
                      if (_bind$24.$tag === 1) {
                        const _ok = _bind$24;
                        _bind$25 = _ok._0;
                      } else {
                        return _bind$24;
                      }
                      const _n$3 = _bind$25._0;
                      const _p1$3 = _bind$25._1;
                      if (_n$3 < 0) {
                        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                        const _p = "negative length ";
                        _string_builder.val = `${_string_builder.val}${_p}`;
                        _M0MPB13StringBuilder13write__objectGiE(_string_builder, _n$3);
                        return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error73qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArgument(op_offset, "BINSTRING", _string_builder.val));
                      }
                      const _bind$26 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec11read__slice(data, _p1$3, _n$3, limits, "BINSTRING");
                      let _bind$27;
                      if (_bind$26.$tag === 1) {
                        const _ok = _bind$26;
                        _bind$27 = _ok._0;
                      } else {
                        return _bind$26;
                      }
                      const _slice$3 = _bind$27._0;
                      const _p2$3 = _bind$27._1;
                      return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg6StrArg(_M0FP320qinshoudada666_2dsvg10moonpickle5codec24decode__latin1__or__utf8(_slice$3)), _1: _p2$3 });
                    }
                    case 9: {
                      const _bind$28 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec8read__u8(data, pos, "SHORT_BINSTRING");
                      let _bind$29;
                      if (_bind$28.$tag === 1) {
                        const _ok = _bind$28;
                        _bind$29 = _ok._0;
                      } else {
                        return _bind$28;
                      }
                      const _n$4 = _bind$29._0;
                      const _p1$4 = _bind$29._1;
                      const _bind$30 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec11read__slice(data, _p1$4, _n$4, limits, "SHORT_BINSTRING");
                      let _bind$31;
                      if (_bind$30.$tag === 1) {
                        const _ok = _bind$30;
                        _bind$31 = _ok._0;
                      } else {
                        return _bind$30;
                      }
                      const _slice$4 = _bind$31._0;
                      const _p2$4 = _bind$31._1;
                      return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg6StrArg(_M0FP320qinshoudada666_2dsvg10moonpickle5codec24decode__latin1__or__utf8(_slice$4)), _1: _p2$4 });
                    }
                    case 19: {
                      const _bind$32 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec17read__line__bytes(data, pos, "UNICODE");
                      let _bind$33;
                      if (_bind$32.$tag === 1) {
                        const _ok = _bind$32;
                        _bind$33 = _ok._0;
                      } else {
                        return _bind$32;
                      }
                      const _raw$2 = _bind$33._0;
                      const _next$7 = _bind$33._1;
                      const _bind$34 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec28decode__raw__unicode__escape(_raw$2, op_offset);
                      let s$2;
                      if (_bind$34.$tag === 1) {
                        const _ok = _bind$34;
                        s$2 = _ok._0;
                      } else {
                        return _bind$34;
                      }
                      return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg6StrArg(s$2), _1: _next$7 });
                    }
                    case 20: {
                      const _bind$35 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec8read__u8(data, pos, "SHORT_BINUNICODE");
                      let _bind$36;
                      if (_bind$35.$tag === 1) {
                        const _ok = _bind$35;
                        _bind$36 = _ok._0;
                      } else {
                        return _bind$35;
                      }
                      const _n$5 = _bind$36._0;
                      const _p1$5 = _bind$36._1;
                      const _bind$37 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec11read__slice(data, _p1$5, _n$5, limits, "SHORT_BINUNICODE");
                      let _bind$38;
                      if (_bind$37.$tag === 1) {
                        const _ok = _bind$37;
                        _bind$38 = _ok._0;
                      } else {
                        return _bind$37;
                      }
                      const _slice$5 = _bind$38._0;
                      const _p2$5 = _bind$38._1;
                      const _bind$39 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec21decode__utf8__checked(_slice$5, op_offset);
                      let s$3;
                      if (_bind$39.$tag === 1) {
                        const _ok = _bind$39;
                        s$3 = _ok._0;
                      } else {
                        return _bind$39;
                      }
                      return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg6StrArg(s$3), _1: _p2$5 });
                    }
                    case 21: {
                      const _bind$40 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__u32__le(data, pos, "BINUNICODE");
                      let _bind$41;
                      if (_bind$40.$tag === 1) {
                        const _ok = _bind$40;
                        _bind$41 = _ok._0;
                      } else {
                        return _bind$40;
                      }
                      const _u = _bind$41._0;
                      const _p1$6 = _bind$41._1;
                      const _bind$42 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec15check__len__u32(_u, limits, op_offset, "BINUNICODE");
                      let n$2;
                      if (_bind$42.$tag === 1) {
                        const _ok = _bind$42;
                        n$2 = _ok._0;
                      } else {
                        return _bind$42;
                      }
                      const _bind$43 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec11read__slice(data, _p1$6, n$2, limits, "BINUNICODE");
                      let _bind$44;
                      if (_bind$43.$tag === 1) {
                        const _ok = _bind$43;
                        _bind$44 = _ok._0;
                      } else {
                        return _bind$43;
                      }
                      const _slice$6 = _bind$44._0;
                      const _p2$6 = _bind$44._1;
                      const _bind$45 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec21decode__utf8__checked(_slice$6, op_offset);
                      let s$4;
                      if (_bind$45.$tag === 1) {
                        const _ok = _bind$45;
                        s$4 = _ok._0;
                      } else {
                        return _bind$45;
                      }
                      return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg6StrArg(s$4), _1: _p2$6 });
                    }
                    case 22: {
                      const _bind$46 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__u64__le(data, pos, "BINUNICODE8");
                      let _bind$47;
                      if (_bind$46.$tag === 1) {
                        const _ok = _bind$46;
                        _bind$47 = _ok._0;
                      } else {
                        return _bind$46;
                      }
                      const _u$2 = _bind$47._0;
                      const _p1$7 = _bind$47._1;
                      const _bind$48 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec15check__len__u64(_u$2, limits, op_offset, "BINUNICODE8");
                      let n$3;
                      if (_bind$48.$tag === 1) {
                        const _ok = _bind$48;
                        n$3 = _ok._0;
                      } else {
                        return _bind$48;
                      }
                      const _bind$49 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec11read__slice(data, _p1$7, n$3, limits, "BINUNICODE8");
                      let _bind$50;
                      if (_bind$49.$tag === 1) {
                        const _ok = _bind$49;
                        _bind$50 = _ok._0;
                      } else {
                        return _bind$49;
                      }
                      const _slice$7 = _bind$50._0;
                      const _p2$7 = _bind$50._1;
                      const _bind$51 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec21decode__utf8__checked(_slice$7, op_offset);
                      let s$5;
                      if (_bind$51.$tag === 1) {
                        const _ok = _bind$51;
                        s$5 = _ok._0;
                      } else {
                        return _bind$51;
                      }
                      return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg6StrArg(s$5), _1: _p2$7 });
                    }
                    case 11: {
                      const _bind$52 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec8read__u8(data, pos, "SHORT_BINBYTES");
                      let _bind$53;
                      if (_bind$52.$tag === 1) {
                        const _ok = _bind$52;
                        _bind$53 = _ok._0;
                      } else {
                        return _bind$52;
                      }
                      const _n$6 = _bind$53._0;
                      const _p1$8 = _bind$53._1;
                      const _bind$54 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec11read__slice(data, _p1$8, _n$6, limits, "SHORT_BINBYTES");
                      let _bind$55;
                      if (_bind$54.$tag === 1) {
                        const _ok = _bind$54;
                        _bind$55 = _ok._0;
                      } else {
                        return _bind$54;
                      }
                      const _slice$8 = _bind$55._0;
                      const _p2$8 = _bind$55._1;
                      return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg8BytesArg(_M0MPC15bytes9BytesView9to__owned(_slice$8)), _1: _p2$8 });
                    }
                    case 10: {
                      const _bind$56 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__u32__le(data, pos, "BINBYTES");
                      let _bind$57;
                      if (_bind$56.$tag === 1) {
                        const _ok = _bind$56;
                        _bind$57 = _ok._0;
                      } else {
                        return _bind$56;
                      }
                      const _u$3 = _bind$57._0;
                      const _p1$9 = _bind$57._1;
                      const _bind$58 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec15check__len__u32(_u$3, limits, op_offset, "BINBYTES");
                      let n$4;
                      if (_bind$58.$tag === 1) {
                        const _ok = _bind$58;
                        n$4 = _ok._0;
                      } else {
                        return _bind$58;
                      }
                      const _bind$59 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec11read__slice(data, _p1$9, n$4, limits, "BINBYTES");
                      let _bind$60;
                      if (_bind$59.$tag === 1) {
                        const _ok = _bind$59;
                        _bind$60 = _ok._0;
                      } else {
                        return _bind$59;
                      }
                      const _slice$9 = _bind$60._0;
                      const _p2$9 = _bind$60._1;
                      return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg8BytesArg(_M0MPC15bytes9BytesView9to__owned(_slice$9)), _1: _p2$9 });
                    }
                    case 12: {
                      break _L$3;
                    }
                    case 13: {
                      break _L$3;
                    }
                    case 45: {
                      break _L$2;
                    }
                    case 48: {
                      break _L$2;
                    }
                    case 55: {
                      break _L;
                    }
                    case 59: {
                      break _L;
                    }
                    default: {
                      const _bind$61 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec16read__utf8__line(data, pos, "PERSID");
                      let _bind$62;
                      if (_bind$61.$tag === 1) {
                        const _ok = _bind$61;
                        _bind$62 = _ok._0;
                      } else {
                        return _bind$61;
                      }
                      const _id = _bind$62._0;
                      const _next$8 = _bind$62._1;
                      return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg6StrArg(_id), _1: _next$8 });
                    }
                  }
                }
                return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg5NoArg__, _1: pos });
              }
              const _bind = _M0FP320qinshoudada666_2dsvg10moonpickle5codec8read__u8(data, pos, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(opcode));
              let _bind$2;
              if (_bind.$tag === 1) {
                const _ok = _bind;
                _bind$2 = _ok._0;
              } else {
                return _bind;
              }
              const _v = _bind$2._0;
              const _next = _bind$2._1;
              if (opcode === 52) {
                if (_v <= 0) {
                  return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error73qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArgument(op_offset, "EXT1", "extension code must be > 0"));
                }
              }
              return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg6IntArg(_v), _1: _next });
            }
            const _bind = _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__u16__le(data, pos, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(opcode));
            let _bind$2;
            if (_bind.$tag === 1) {
              const _ok = _bind;
              _bind$2 = _ok._0;
            } else {
              return _bind;
            }
            const _v = _bind$2._0;
            const _next = _bind$2._1;
            if (opcode === 53) {
              if (_v <= 0) {
                return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error73qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArgument(op_offset, "EXT2", "extension code must be > 0"));
              }
            }
            return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg6IntArg(_v), _1: _next });
          }
          const _bind = _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__i32__le(data, pos, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(opcode));
          let _bind$2;
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _bind$2 = _ok._0;
          } else {
            return _bind;
          }
          const _v = _bind$2._0;
          const _next = _bind$2._1;
          if (opcode === 54) {
            if (_v <= 0) {
              return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error73qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArgument(op_offset, "EXT4", "extension code must be > 0"));
            }
          }
          return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg6IntArg(_v), _1: _next });
        }
        const _bind = _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__u32__le(data, pos, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(opcode));
        let _bind$2;
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _bind$2 = _ok._0;
        } else {
          return _bind;
        }
        const _u = _bind$2._0;
        const _next = _bind$2._1;
        if (_u >>> 0 > 2147483647 >>> 0) {
          return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eLimitExceeded(op_offset, "memo_key", 2147483647));
        }
        return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg6IntArg(_u), _1: _next });
      }
      const _bind = _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__u64__le(data, pos, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(opcode));
      let _bind$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _bind$2 = _ok._0;
      } else {
        return _bind;
      }
      const _u = _bind$2._0;
      const _p1 = _bind$2._1;
      const _bind$3 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec15check__len__u64(_u, limits, op_offset, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(opcode));
      let n;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        n = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec11read__slice(data, _p1, n, limits, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(opcode));
      let _bind$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _bind$5 = _ok._0;
      } else {
        return _bind$4;
      }
      const _slice = _bind$5._0;
      const _p2 = _bind$5._1;
      return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg8BytesArg(_M0MPC15bytes9BytesView9to__owned(_slice)), _1: _p2 });
    }
    const _bind = _M0FP320qinshoudada666_2dsvg10moonpickle5codec17read__ascii__line(data, pos, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(opcode));
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    const _line = _bind$2._0;
    const _next = _bind$2._1;
    let v;
    let _try_err;
    _L$3: {
      _L$4: {
        const _bind$3 = _M0FPC28internal7strconv18parse__int_2einner(new _M0TPC16string10StringView(_line, 0, _line.length), 0);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          v = _ok._0;
        } else {
          const _err = _bind$3;
          _try_err = _err._0;
          break _L$4;
        }
        break _L$3;
      }
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "invalid decimal memo index '";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _line);
      const _p$2 = "'";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error73qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidArgument(op_offset, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(opcode), _string_builder.val));
    }
    return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg6IntArg(v), _1: _next });
  }
  const _bind = _M0FP320qinshoudada666_2dsvg10moonpickle5codec16read__utf8__line(data, pos, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(opcode));
  let _bind$2;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _bind$2 = _ok._0;
  } else {
    return _bind;
  }
  const _mod_name = _bind$2._0;
  const _p1 = _bind$2._1;
  const _bind$3 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec16read__utf8__line(data, _p1, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(opcode));
  let _bind$4;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _bind$4 = _ok._0;
  } else {
    return _bind$3;
  }
  const _qual_name = _bind$4._0;
  const _p2 = _bind$4._1;
  return new _M0DTPC16result6ResultGURP320qinshoudada666_2dsvg10moonpickle5types5OpArgiERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok({ _0: new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5OpArg7PairArg(_mod_name, _qual_name), _1: _p2 });
}
function _M0FP320qinshoudada666_2dsvg10moonpickle5codec22decode__stream_2einner(data, limits, start_offset) {
  const len = data.end - data.start | 0;
  if (start_offset < 0 || start_offset > len) {
    return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle5codec13DecodedStreamRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eUnexpectedEof(start_offset, "start offset out of bounds"));
  }
  let pos = start_offset;
  const instructions = new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle5types11InstructionE([], 0);
  let declared_protocol = undefined;
  let highest_protocol = 0;
  let frame_count = 0;
  while (true) {
    if (pos < len) {
      if (instructions.len >= limits.max_ops) {
        return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle5codec13DecodedStreamRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eLimitExceeded(pos, "max_ops", instructions.len));
      }
      const op_offset = pos;
      const _bind = pos;
      if (_bind < 0 || _bind >= (data.end - data.start | 0)) {
        $panic();
      }
      const raw_byte = data.buf[data.start + _bind | 0];
      pos = pos + 1 | 0;
      const _bind$2 = _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode10from__byte(raw_byte);
      let opcode;
      if (_bind$2 === undefined) {
        return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle5codec13DecodedStreamRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eUnknownOpcode(op_offset, raw_byte));
      } else {
        const _Some = _bind$2;
        opcode = _Some;
      }
      const op_proto = _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode13min__protocol(opcode);
      if (op_proto > highest_protocol) {
        highest_protocol = op_proto;
      }
      const _bind$3 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec13read__operand(data, pos, op_offset, opcode, limits);
      let _bind$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _bind$4 = _ok._0;
      } else {
        return _bind$3;
      }
      const _arg = _bind$4._0;
      const _next_pos = _bind$4._1;
      switch (opcode) {
        case 63: {
          if (_arg.$tag === 1) {
            const _IntArg = _arg;
            const _v = _IntArg._0;
            if (_v < 0 || _v > 5) {
              return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle5codec13DecodedStreamRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error73qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidProtocol(op_offset, _v));
            }
            declared_protocol = _v;
            if (_v > highest_protocol) {
              highest_protocol = _v;
            }
          }
          break;
        }
        case 65: {
          frame_count = frame_count + 1 | 0;
          break;
        }
      }
      const inst = new _M0TP320qinshoudada666_2dsvg10moonpickle5types11Instruction(op_offset, _next_pos - op_offset | 0, opcode, _arg, op_proto);
      _M0MPC15array5Array4pushGlE(instructions, inst);
      pos = _next_pos;
      if (opcode === 64) {
        return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle5codec13DecodedStreamRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(new _M0TP320qinshoudada666_2dsvg10moonpickle5codec13DecodedStream(instructions, declared_protocol, highest_protocol, pos - start_offset | 0, len - pos | 0, frame_count));
      }
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle5codec13DecodedStreamRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error69qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eMissingStop(pos));
}
function _M0IP320qinshoudada666_2dsvg10moonpickle2vm16TensorDescriptorPC14json6ToJson8to__json(_x_377) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = _x_377.name;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "name", new _M0DTPC14json4Json6String(_p));
  const _p$2 = _x_377.storage_type;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "storage_type", new _M0DTPC14json4Json6String(_p$2));
  const _p$3 = _x_377.storage_key;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "storage_key", new _M0DTPC14json4Json6String(_p$3));
  const _p$4 = _x_377.device;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "device", new _M0DTPC14json4Json6String(_p$4));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "storage_numel", _M0IPC15int645Int64PC14json6ToJson8to__json(_x_377.storage_numel));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "storage_offset", _M0IPC15int645Int64PC14json6ToJson8to__json(_x_377.storage_offset));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "shape", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGlE(_x_377.shape));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "stride", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGlE(_x_377.stride));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "requires_grad", _M0IPC14bool4BoolPC14json6ToJson8to__json(_x_377.requires_grad));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0FP320qinshoudada666_2dsvg10moonpickle2vm15add__set__items(target, items, arena, offset, op, limits) {
  if (target.$tag === 3) {
    const _HeapRef = target;
    const _id = _HeapRef._0;
    if (_id < 0 || _id >= arena.len) {
      $panic();
    }
    const _bind = arena.buf[_id];
    if (_bind.$tag === 2) {
      const _HSet = _bind;
      const _xs = _HSet._0;
      if ((_xs.len + items.len | 0) > limits.max_container_items) {
        return new _M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eLimitExceeded(offset, "max_container_items", _xs.len + items.len | 0));
      }
      const _bind$2 = items.len;
      const _bind$3 = items.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const x = _bind$3[_];
          _M0MPC15array5Array4pushGlE(_xs, x);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          return new _M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(undefined);
        }
      }
    } else {
      return new _M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error74qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidStackType(offset, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(op), "expected set below stack top"));
    }
  } else {
    return new _M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error74qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidStackType(offset, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(op), "expected set below stack top"));
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle2vm16append__to__list(target, items, arena, offset, op, limits) {
  if (target.$tag === 3) {
    const _HeapRef = target;
    const _id = _HeapRef._0;
    if (_id < 0 || _id >= arena.len) {
      $panic();
    }
    const _bind = arena.buf[_id];
    switch (_bind.$tag) {
      case 0: {
        const _HList = _bind;
        const _xs = _HList._0;
        if ((_xs.len + items.len | 0) > limits.max_container_items) {
          return new _M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eLimitExceeded(offset, "max_container_items", _xs.len + items.len | 0));
        }
        const _bind$2 = items.len;
        const _bind$3 = items.buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind$2) {
            const x = _bind$3[_];
            _M0MPC15array5Array4pushGlE(_xs, x);
            _tmp = _ + 1 | 0;
            continue;
          } else {
            return new _M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(undefined);
          }
        }
      }
      case 3: {
        const _HMutObj = _bind;
        const _inner = _HMutObj._0;
        let arr;
        _L: {
          _L$2: {
            switch (_inner.$tag) {
              case 6: {
                break _L$2;
              }
              case 7: {
                break _L$2;
              }
              case 8: {
                break _L$2;
              }
              case 9: {
                break _L$2;
              }
              case 10: {
                break _L$2;
              }
              case 11: {
                break _L$2;
              }
              default: {
                arr = _inner;
              }
            }
            break _L;
          }
          const args = new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE([_inner], 1);
          const _bind$4 = items.len;
          const _bind$5 = items.buf;
          let _tmp$2 = 0;
          while (true) {
            const _ = _tmp$2;
            if (_ < _bind$4) {
              const x = _bind$5[_];
              _M0MPC15array5Array4pushGlE(args, x);
              _tmp$2 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          arr = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal6ObjVal(_M0FP320qinshoudada666_2dsvg10moonpickle2vm16append__to__listN6constrS3263, args, -1);
        }
        _HMutObj._0 = arr;
        return new _M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(undefined);
      }
      default: {
        return new _M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error74qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidStackType(offset, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(op), "expected list below stack top"));
      }
    }
  } else {
    return new _M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error74qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidStackType(offset, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(op), "expected list below stack top"));
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(v, arena, visiting, depth, cycle_flag) {
  if (depth <= 0) {
    return _M0FP320qinshoudada666_2dsvg10moonpickle2vm11materializeN6constrS3290;
  }
  const next = depth - 1 | 0;
  switch (v.$tag) {
    case 0: {
      const _Atom = v;
      return _Atom._0;
    }
    case 1: {
      const _TupleVal = v;
      const _xs = _TupleVal._0;
      const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(_xs.len);
      const _p$2 = _xs.len;
      const _p$3 = _xs.buf;
      let _tmp = 0;
      while (true) {
        const _p$4 = _tmp;
        if (_p$4 < _p$2) {
          const _p$5 = _p$3[_p$4];
          const _p$6 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(_p$5, arena, visiting, next, cycle_flag);
          _p.buf[_p$4] = _p$6;
          _tmp = _p$4 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value6PTuple(_p);
    }
    case 2: {
      const _FrozenSetVal = v;
      const _xs$2 = _FrozenSetVal._0;
      const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(_xs$2.len);
      const _p$5 = _xs$2.len;
      const _p$6 = _xs$2.buf;
      let _tmp$2 = 0;
      while (true) {
        const _p$7 = _tmp$2;
        if (_p$7 < _p$5) {
          const _p$8 = _p$6[_p$7];
          const _p$9 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(_p$8, arena, visiting, next, cycle_flag);
          _p$4.buf[_p$7] = _p$9;
          _tmp$2 = _p$7 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value10PFrozenSet(_p$4);
    }
    case 4: {
      const _StackGlobalVal = v;
      const _m = _StackGlobalVal._0;
      const _n = _StackGlobalVal._1;
      return new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value12PStackGlobal(_M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(_m, arena, visiting, next, cycle_flag), _M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(_n, arena, visiting, next, cycle_flag));
    }
    case 5: {
      const _PersIdVal = v;
      const _id = _PersIdVal._0;
      return new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value7PPersId(_M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(_id, arena, visiting, next, cycle_flag));
    }
    case 6: {
      const _ReduceVal = v;
      const _c = _ReduceVal._0;
      const _a = _ReduceVal._1;
      return new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value7PReduce(_M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(_c, arena, visiting, next, cycle_flag), _M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(_a, arena, visiting, next, cycle_flag));
    }
    case 7: {
      const _NewObjVal = v;
      const _c$2 = _NewObjVal._0;
      const _a$2 = _NewObjVal._1;
      return new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value7PNewObj(_M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(_c$2, arena, visiting, next, cycle_flag), _M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(_a$2, arena, visiting, next, cycle_flag));
    }
    case 8: {
      const _NewObjExVal = v;
      const _c$3 = _NewObjExVal._0;
      const _a$3 = _NewObjExVal._1;
      const _kw = _NewObjExVal._2;
      return new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value9PNewObjEx(_M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(_c$3, arena, visiting, next, cycle_flag), _M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(_a$3, arena, visiting, next, cycle_flag), _M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(_kw, arena, visiting, next, cycle_flag));
    }
    case 9: {
      const _InstVal = v;
      const _m$2 = _InstVal._0;
      const _n$2 = _InstVal._1;
      const _args = _InstVal._2;
      const _p$7 = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(_args.len);
      const _p$8 = _args.len;
      const _p$9 = _args.buf;
      let _tmp$3 = 0;
      while (true) {
        const _p$10 = _tmp$3;
        if (_p$10 < _p$8) {
          const _p$11 = _p$9[_p$10];
          const _p$12 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(_p$11, arena, visiting, next, cycle_flag);
          _p$7.buf[_p$10] = _p$12;
          _tmp$3 = _p$10 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value5PInst(_m$2, _n$2, _p$7);
    }
    case 10: {
      const _ObjVal = v;
      const _c$4 = _ObjVal._0;
      const _args$2 = _ObjVal._1;
      const _p$10 = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(_args$2.len);
      const _p$11 = _args$2.len;
      const _p$12 = _args$2.buf;
      let _tmp$4 = 0;
      while (true) {
        const _p$13 = _tmp$4;
        if (_p$13 < _p$11) {
          const _p$14 = _p$12[_p$13];
          const _p$15 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(_p$14, arena, visiting, next, cycle_flag);
          _p$10.buf[_p$13] = _p$15;
          _tmp$4 = _p$13 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value4PObj(_M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(_c$4, arena, visiting, next, cycle_flag), _p$10);
    }
    case 11: {
      const _BuildVal = v;
      const _t = _BuildVal._0;
      const _s = _BuildVal._1;
      return new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value6PBuild(_M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(_t, arena, visiting, next, cycle_flag), _M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(_s, arena, visiting, next, cycle_flag));
    }
    default: {
      const _HeapRef = v;
      const _id$2 = _HeapRef._0;
      if (_M0MPB3Map8containsGibE(visiting, _id$2)) {
        cycle_flag.val = true;
        return new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value8PMemoRef(_id$2);
      }
      _M0MPB3Map3setGibE(visiting, _id$2, true);
      if (_id$2 < 0 || _id$2 >= arena.len) {
        $panic();
      }
      const _bind = arena.buf[_id$2];
      let out;
      switch (_bind.$tag) {
        case 0: {
          const _HList = _bind;
          const _xs$3 = _HList._0;
          const _p$13 = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(_xs$3.len);
          const _p$14 = _xs$3.len;
          const _p$15 = _xs$3.buf;
          let _tmp$5 = 0;
          while (true) {
            const _p$16 = _tmp$5;
            if (_p$16 < _p$14) {
              const _p$17 = _p$15[_p$16];
              const _p$18 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(_p$17, arena, visiting, next, cycle_flag);
              _p$13.buf[_p$16] = _p$18;
              _tmp$5 = _p$16 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          out = new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value5PList(_p$13);
          break;
        }
        case 1: {
          const _HDict = _bind;
          const _entries = _HDict._0;
          const res = new _M0TPB5ArrayGURP320qinshoudada666_2dsvg10moonpickle5types5ValueRP320qinshoudada666_2dsvg10moonpickle5types5ValueEE([], 0);
          const _bind$2 = _entries.len;
          const _bind$3 = _entries.buf;
          let _tmp$6 = 0;
          while (true) {
            const _ = _tmp$6;
            if (_ < _bind$2) {
              const p = _bind$3[_];
              _M0MPC15array5Array4pushGlE(res, { _0: _M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(p._0, arena, visiting, next, cycle_flag), _1: _M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(p._1, arena, visiting, next, cycle_flag) });
              _tmp$6 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          out = new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value5PDict(res);
          break;
        }
        case 2: {
          const _HSet = _bind;
          const _xs$4 = _HSet._0;
          const _p$16 = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(_xs$4.len);
          const _p$17 = _xs$4.len;
          const _p$18 = _xs$4.buf;
          let _tmp$7 = 0;
          while (true) {
            const _p$19 = _tmp$7;
            if (_p$19 < _p$17) {
              const _p$20 = _p$18[_p$19];
              const _p$21 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(_p$20, arena, visiting, next, cycle_flag);
              _p$16.buf[_p$19] = _p$21;
              _tmp$7 = _p$19 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          out = new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value4PSet(_p$16);
          break;
        }
        default: {
          const _HMutObj = _bind;
          const _inner = _HMutObj._0;
          out = _M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(_inner, arena, visiting, next, cycle_flag);
        }
      }
      _M0MPB3Map6removeGibE(visiting, _id$2);
      return out;
    }
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle2vm16set__dict__items(target, pairs, arena, offset, op, limits) {
  if (target.$tag === 3) {
    const _HeapRef = target;
    const _id = _HeapRef._0;
    if (_id < 0 || _id >= arena.len) {
      $panic();
    }
    const _bind = arena.buf[_id];
    switch (_bind.$tag) {
      case 1: {
        const _HDict = _bind;
        const _entries = _HDict._0;
        if ((_entries.len + pairs.len | 0) > limits.max_container_items) {
          return new _M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eLimitExceeded(offset, "max_container_items", _entries.len + pairs.len | 0));
        }
        const _bind$2 = pairs.len;
        const _bind$3 = pairs.buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind$2) {
            const p = _bind$3[_];
            _M0MPC15array5Array4pushGlE(_entries, p);
            _tmp = _ + 1 | 0;
            continue;
          } else {
            return new _M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(undefined);
          }
        }
      }
      case 3: {
        const _HMutObj = _bind;
        const _inner = _HMutObj._0;
        const kv_list = new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE([], 0);
        const _bind$4 = pairs.len;
        const _bind$5 = pairs.buf;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$4) {
            const p = _bind$5[_];
            _M0MPC15array5Array4pushGlE(kv_list, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal8TupleVal(new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE([p._0, p._1], 2)));
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _HMutObj._0 = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal8BuildVal(_inner, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal8TupleVal(kv_list), -1);
        return new _M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(undefined);
      }
      default: {
        return new _M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error74qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidStackType(offset, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(op), "expected dict below stack top"));
      }
    }
  } else {
    return new _M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error74qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidStackType(offset, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(op), "expected dict below stack top"));
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, v, offset) {
  const metastack = _env._3;
  const limits = _env._2;
  const stack = _env._1;
  const max_stack = _env._0;
  _M0MPC15array5Array4pushGlE(stack, v);
  let n = stack.len;
  const _bind = metastack.len;
  const _bind$2 = metastack.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const frame = _bind$2[_];
      n = n + frame.len | 0;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const depth = n;
  if (depth > max_stack.val) {
    max_stack.val = depth;
  }
  if (depth > limits.max_stack_depth) {
    return new _M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eLimitExceeded(offset, "max_stack_depth", depth));
  } else {
    return new _M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(undefined);
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, offset, op) {
  const _bind = _M0MPC15array5Array3popGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(stack);
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error72qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eStackUnderflow(offset, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(op)));
  } else {
    const _Some = _bind;
    const _v = _Some;
    return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(_v);
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9peek__valS3377(stack, offset, op) {
  if (stack.len === 0) {
    return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error72qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eStackUnderflow(offset, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(op)));
  }
  const _bind = stack.len - 1 | 0;
  if (_bind < 0 || _bind >= stack.len) {
    $panic();
  }
  return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(stack.buf[_bind]);
}
function _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9pop__markS3378(_env, offset, op) {
  const metastack = _env._1;
  const stack = _env._0;
  const _bind = _M0MPC15array5Array3popGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(metastack);
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error69qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eMissingMark(offset, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(op)));
  } else {
    const _Some = _bind;
    const _prev = _Some;
    const items = new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE([], 0);
    const _bind$2 = stack.len;
    const _bind$3 = stack.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const x = _bind$3[_];
        _M0MPC15array5Array4pushGlE(items, x);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC15array5Array5clearGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(stack);
    const _bind$4 = _prev.len;
    const _bind$5 = _prev.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const x = _bind$5[_];
        _M0MPC15array5Array4pushGlE(stack, x);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValERP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(items);
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN11alloc__heapS3379(_env, obj, offset) {
  const arena = _env._1;
  const limits = _env._0;
  if (arena.len >= limits.max_container_items) {
    return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eLimitExceeded(offset, "max_container_items", arena.len));
  }
  const id = arena.len;
  _M0MPC15array5Array4pushGlE(arena, obj);
  return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal7HeapRef(id));
}
function _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9put__memoS3380(_env, key, v, offset) {
  const memo = _env._1;
  const limits = _env._0;
  if (!_M0MPB3Map8containsGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(memo, key) && memo.size >= limits.max_memo_entries) {
    return new _M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error71qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eLimitExceeded(offset, "max_memo_entries", memo.size));
  }
  return new _M0DTPC16result6ResultGuRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(_M0MPB3Map3setGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(memo, key, v));
}
function _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN15mark__discardedS3381(_env, v) {
  const arena = _env._1;
  const events = _env._0;
  let idx;
  _L: {
    switch (v.$tag) {
      case 3: {
        const _HeapRef = v;
        const _id = _HeapRef._0;
        if (_id < 0 || _id >= arena.len) {
          $panic();
        }
        const _bind = arena.buf[_id];
        if (_bind.$tag === 3) {
          const _HMutObj = _bind;
          const _event_idx = _HMutObj._1;
          if (_event_idx >= 0 && _event_idx < events.len) {
            if (_event_idx < 0 || _event_idx >= events.len) {
              $panic();
            }
            events.buf[_event_idx].discarded = true;
            return;
          } else {
            return;
          }
        } else {
          return;
        }
      }
      case 6: {
        const _ReduceVal = v;
        const _idx = _ReduceVal._2;
        idx = _idx;
        break _L;
      }
      case 7: {
        const _NewObjVal = v;
        const _idx$2 = _NewObjVal._2;
        idx = _idx$2;
        break _L;
      }
      case 8: {
        const _NewObjExVal = v;
        const _idx$3 = _NewObjExVal._3;
        idx = _idx$3;
        break _L;
      }
      case 9: {
        const _InstVal = v;
        const _idx$4 = _InstVal._3;
        idx = _idx$4;
        break _L;
      }
      case 10: {
        const _ObjVal = v;
        const _idx$5 = _ObjVal._2;
        idx = _idx$5;
        break _L;
      }
      case 11: {
        const _BuildVal = v;
        const _idx$6 = _BuildVal._2;
        idx = _idx$6;
        break _L;
      }
      default: {
        return;
      }
    }
  }
  if (idx >= 0 && idx < events.len) {
    if (idx < 0 || idx >= events.len) {
      $panic();
    }
    events.buf[idx].discarded = true;
    return;
  } else {
    return;
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN13record__eventS3382(_env, offset, opcode, kind, v) {
  const arena = _env._2;
  const events = _env._1;
  const limits = _env._0;
  const idx = events.len;
  const cycle_flag = new _M0TPC13ref3RefGbE(false);
  const _bind = [];
  const mat = _M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(v, arena, _M0MPB3Map3MapGibE(new _M0TPB9ArrayViewGUibEE(_bind, 0, 0), undefined), limits.max_nesting_depth, cycle_flag);
  _M0MPC15array5Array4pushGlE(events, new _M0TP320qinshoudada666_2dsvg10moonpickle2vm10TraceEvent(offset, opcode, kind, mat, false));
  return idx;
}
function _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einner(stream, limits) {
  const stack = new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE([], 0);
  const metastack = new _M0TPB5ArrayGRPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValEE([], 0);
  const _bind = [];
  const memo = _M0MPB3Map3MapGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(new _M0TPB9ArrayViewGUiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValEE(_bind, 0, 0), undefined);
  const arena = new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm7HeapObjE([], 0);
  const events = new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm10TraceEventE([], 0);
  const max_stack = new _M0TPB8MutLocalGiE(0);
  let buffer_idx = 0;
  const _env = { _0: max_stack, _1: stack, _2: limits, _3: metastack };
  const _env$2 = { _0: stack, _1: metastack };
  const _env$3 = { _0: limits, _1: arena };
  const _env$4 = { _0: limits, _1: memo };
  const _env$5 = { _0: events, _1: arena };
  const _env$6 = { _0: limits, _1: events, _2: arena };
  let stopped = false;
  const _bind$2 = stream.instructions;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  _L: while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const inst = _bind$4[_];
      const off = inst.offset;
      const op = inst.opcode;
      _L$2: {
        _L$3: {
          _L$4: {
            _L$5: {
              _L$6: {
                _L$7: {
                  _L$8: {
                    _L$9: {
                      _L$10: {
                        _L$11: {
                          _L$12: {
                            _L$13: {
                              _L$14: {
                                _L$15: {
                                  _L$16: {
                                    _L$17: {
                                      switch (op) {
                                        case 63: {
                                          break;
                                        }
                                        case 65: {
                                          break;
                                        }
                                        case 64: {
                                          stopped = true;
                                          break _L;
                                        }
                                        case 16: {
                                          const _bind$5 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal4Atom(_M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value5PNone__), off);
                                          if (_bind$5.$tag === 1) {
                                            const _ok = _bind$5;
                                            _ok._0;
                                          } else {
                                            return _bind$5;
                                          }
                                          break;
                                        }
                                        case 17: {
                                          const _bind$6 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN6constrS3384, off);
                                          if (_bind$6.$tag === 1) {
                                            const _ok = _bind$6;
                                            _ok._0;
                                          } else {
                                            return _bind$6;
                                          }
                                          break;
                                        }
                                        case 18: {
                                          const _bind$7 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN6constrS3386, off);
                                          if (_bind$7.$tag === 1) {
                                            const _ok = _bind$7;
                                            _ok._0;
                                          } else {
                                            return _bind$7;
                                          }
                                          break;
                                        }
                                        case 0: {
                                          const _bind$8 = inst.arg;
                                          switch (_bind$8.$tag) {
                                            case 5: {
                                              const _BoolArg = _bind$8;
                                              const _b = _BoolArg._0;
                                              const _bind$9 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal4Atom(new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value5PBool(_b)), off);
                                              if (_bind$9.$tag === 1) {
                                                const _ok = _bind$9;
                                                _ok._0;
                                              } else {
                                                return _bind$9;
                                              }
                                              break;
                                            }
                                            case 3: {
                                              const _BigIntArg = _bind$8;
                                              const _n = _BigIntArg._0;
                                              const _bind$10 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal4Atom(new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value4PInt(_n)), off);
                                              if (_bind$10.$tag === 1) {
                                                const _ok = _bind$10;
                                                _ok._0;
                                              } else {
                                                return _bind$10;
                                              }
                                              break;
                                            }
                                          }
                                          break;
                                        }
                                        case 1: {
                                          break _L$17;
                                        }
                                        case 2: {
                                          break _L$17;
                                        }
                                        case 3: {
                                          break _L$17;
                                        }
                                        case 4: {
                                          break _L$15;
                                        }
                                        case 5: {
                                          break _L$15;
                                        }
                                        case 6: {
                                          break _L$15;
                                        }
                                        case 23: {
                                          break _L$13;
                                        }
                                        case 24: {
                                          break _L$13;
                                        }
                                        case 7: {
                                          break _L$11;
                                        }
                                        case 8: {
                                          break _L$11;
                                        }
                                        case 9: {
                                          break _L$11;
                                        }
                                        case 19: {
                                          break _L$11;
                                        }
                                        case 20: {
                                          break _L$11;
                                        }
                                        case 21: {
                                          break _L$11;
                                        }
                                        case 22: {
                                          break _L$11;
                                        }
                                        case 11: {
                                          break _L$9;
                                        }
                                        case 10: {
                                          break _L$9;
                                        }
                                        case 12: {
                                          break _L$9;
                                        }
                                        case 13: {
                                          const _bind$11 = inst.arg;
                                          if (_bind$11.$tag === 7) {
                                            const _BytesArg = _bind$11;
                                            const _bs = _BytesArg._0;
                                            const _bind$12 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal4Atom(new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value10PByteArray(_bs)), off);
                                            if (_bind$12.$tag === 1) {
                                              const _ok = _bind$12;
                                              _ok._0;
                                            } else {
                                              return _bind$12;
                                            }
                                          }
                                          break;
                                        }
                                        case 14: {
                                          const idx = buffer_idx;
                                          buffer_idx = buffer_idx + 1 | 0;
                                          const v = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal4Atom(new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value16POutOfBandBuffer(idx, false));
                                          _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN13record__eventS3382(_env$6, off, op, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind15OutOfBandBuffer(idx), v);
                                          const _bind$12 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, v, off);
                                          if (_bind$12.$tag === 1) {
                                            const _ok = _bind$12;
                                            _ok._0;
                                          } else {
                                            return _bind$12;
                                          }
                                          break;
                                        }
                                        case 15: {
                                          const _bind$13 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                          let top;
                                          if (_bind$13.$tag === 1) {
                                            const _ok = _bind$13;
                                            top = _ok._0;
                                          } else {
                                            return _bind$13;
                                          }
                                          let updated;
                                          if (top.$tag === 0) {
                                            const _Atom = top;
                                            const _x = _Atom._0;
                                            if (_x.$tag === 16) {
                                              const _POutOfBandBuffer = _x;
                                              const _index = _POutOfBandBuffer._0;
                                              updated = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal4Atom(new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value16POutOfBandBuffer(_index, true));
                                            } else {
                                              updated = top;
                                            }
                                          } else {
                                            updated = top;
                                          }
                                          const _bind$14 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, updated, off);
                                          if (_bind$14.$tag === 1) {
                                            const _ok = _bind$14;
                                            _ok._0;
                                          } else {
                                            return _bind$14;
                                          }
                                          break;
                                        }
                                        case 43: {
                                          const saved = new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE([], 0);
                                          const _bind$15 = stack.len;
                                          const _bind$16 = stack.buf;
                                          let _tmp$2 = 0;
                                          while (true) {
                                            const _$2 = _tmp$2;
                                            if (_$2 < _bind$15) {
                                              const x = _bind$16[_$2];
                                              _M0MPC15array5Array4pushGlE(saved, x);
                                              _tmp$2 = _$2 + 1 | 0;
                                              continue;
                                            } else {
                                              break;
                                            }
                                          }
                                          _M0MPC15array5Array5clearGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(stack);
                                          _M0MPC15array5Array4pushGlE(metastack, saved);
                                          break;
                                        }
                                        case 41: {
                                          if (stack.len === 0) {
                                            const _bind$17 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9pop__markS3378(_env$2, off, op);
                                            let dropped;
                                            if (_bind$17.$tag === 1) {
                                              const _ok = _bind$17;
                                              dropped = _ok._0;
                                            } else {
                                              return _bind$17;
                                            }
                                            const _bind$18 = dropped.len;
                                            const _bind$19 = dropped.buf;
                                            let _tmp$3 = 0;
                                            while (true) {
                                              const _$2 = _tmp$3;
                                              if (_$2 < _bind$18) {
                                                const x = _bind$19[_$2];
                                                _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN15mark__discardedS3381(_env$5, x);
                                                _tmp$3 = _$2 + 1 | 0;
                                                continue;
                                              } else {
                                                break;
                                              }
                                            }
                                          } else {
                                            const _bind$17 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                            let dropped;
                                            if (_bind$17.$tag === 1) {
                                              const _ok = _bind$17;
                                              dropped = _ok._0;
                                            } else {
                                              return _bind$17;
                                            }
                                            _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN15mark__discardedS3381(_env$5, dropped);
                                          }
                                          break;
                                        }
                                        case 44: {
                                          const _bind$17 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9pop__markS3378(_env$2, off, op);
                                          let dropped;
                                          if (_bind$17.$tag === 1) {
                                            const _ok = _bind$17;
                                            dropped = _ok._0;
                                          } else {
                                            return _bind$17;
                                          }
                                          const _bind$18 = dropped.len;
                                          const _bind$19 = dropped.buf;
                                          let _tmp$3 = 0;
                                          while (true) {
                                            const _$2 = _tmp$3;
                                            if (_$2 < _bind$18) {
                                              const x = _bind$19[_$2];
                                              _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN15mark__discardedS3381(_env$5, x);
                                              _tmp$3 = _$2 + 1 | 0;
                                              continue;
                                            } else {
                                              break;
                                            }
                                          }
                                          break;
                                        }
                                        case 42: {
                                          const _bind$20 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9peek__valS3377(stack, off, op);
                                          let top$2;
                                          if (_bind$20.$tag === 1) {
                                            const _ok = _bind$20;
                                            top$2 = _ok._0;
                                          } else {
                                            return _bind$20;
                                          }
                                          const _bind$21 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, top$2, off);
                                          if (_bind$21.$tag === 1) {
                                            const _ok = _bind$21;
                                            _ok._0;
                                          } else {
                                            return _bind$21;
                                          }
                                          break;
                                        }
                                        case 25: {
                                          const _bind$22 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN11alloc__heapS3379(_env$3, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm7HeapObj5HList(new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE([], 0)), off);
                                          let _tmp$4;
                                          if (_bind$22.$tag === 1) {
                                            const _ok = _bind$22;
                                            _tmp$4 = _ok._0;
                                          } else {
                                            return _bind$22;
                                          }
                                          const _bind$23 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, _tmp$4, off);
                                          if (_bind$23.$tag === 1) {
                                            const _ok = _bind$23;
                                            _ok._0;
                                          } else {
                                            return _bind$23;
                                          }
                                          break;
                                        }
                                        case 28: {
                                          const _bind$24 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9pop__markS3378(_env$2, off, op);
                                          let items;
                                          if (_bind$24.$tag === 1) {
                                            const _ok = _bind$24;
                                            items = _ok._0;
                                          } else {
                                            return _bind$24;
                                          }
                                          const _bind$25 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN11alloc__heapS3379(_env$3, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm7HeapObj5HList(items), off);
                                          let _tmp$5;
                                          if (_bind$25.$tag === 1) {
                                            const _ok = _bind$25;
                                            _tmp$5 = _ok._0;
                                          } else {
                                            return _bind$25;
                                          }
                                          const _bind$26 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, _tmp$5, off);
                                          if (_bind$26.$tag === 1) {
                                            const _ok = _bind$26;
                                            _ok._0;
                                          } else {
                                            return _bind$26;
                                          }
                                          break;
                                        }
                                        case 26: {
                                          const _bind$27 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                          let item;
                                          if (_bind$27.$tag === 1) {
                                            const _ok = _bind$27;
                                            item = _ok._0;
                                          } else {
                                            return _bind$27;
                                          }
                                          const _bind$28 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9peek__valS3377(stack, off, op);
                                          let target;
                                          if (_bind$28.$tag === 1) {
                                            const _ok = _bind$28;
                                            target = _ok._0;
                                          } else {
                                            return _bind$28;
                                          }
                                          const _bind$29 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm16append__to__list(target, new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE([item], 1), arena, off, op, limits);
                                          if (_bind$29.$tag === 1) {
                                            const _ok = _bind$29;
                                            _ok._0;
                                          } else {
                                            return _bind$29;
                                          }
                                          break;
                                        }
                                        case 27: {
                                          const _bind$30 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9pop__markS3378(_env$2, off, op);
                                          let items$2;
                                          if (_bind$30.$tag === 1) {
                                            const _ok = _bind$30;
                                            items$2 = _ok._0;
                                          } else {
                                            return _bind$30;
                                          }
                                          const _bind$31 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9peek__valS3377(stack, off, op);
                                          let target$2;
                                          if (_bind$31.$tag === 1) {
                                            const _ok = _bind$31;
                                            target$2 = _ok._0;
                                          } else {
                                            return _bind$31;
                                          }
                                          const _bind$32 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm16append__to__list(target$2, items$2, arena, off, op, limits);
                                          if (_bind$32.$tag === 1) {
                                            const _ok = _bind$32;
                                            _ok._0;
                                          } else {
                                            return _bind$32;
                                          }
                                          break;
                                        }
                                        case 29: {
                                          const _bind$33 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal8TupleVal(new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE([], 0)), off);
                                          if (_bind$33.$tag === 1) {
                                            const _ok = _bind$33;
                                            _ok._0;
                                          } else {
                                            return _bind$33;
                                          }
                                          break;
                                        }
                                        case 30: {
                                          const _bind$34 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9pop__markS3378(_env$2, off, op);
                                          let items$3;
                                          if (_bind$34.$tag === 1) {
                                            const _ok = _bind$34;
                                            items$3 = _ok._0;
                                          } else {
                                            return _bind$34;
                                          }
                                          const _bind$35 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal8TupleVal(items$3), off);
                                          if (_bind$35.$tag === 1) {
                                            const _ok = _bind$35;
                                            _ok._0;
                                          } else {
                                            return _bind$35;
                                          }
                                          break;
                                        }
                                        case 31: {
                                          const _bind$36 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                          let a;
                                          if (_bind$36.$tag === 1) {
                                            const _ok = _bind$36;
                                            a = _ok._0;
                                          } else {
                                            return _bind$36;
                                          }
                                          const _bind$37 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal8TupleVal(new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE([a], 1)), off);
                                          if (_bind$37.$tag === 1) {
                                            const _ok = _bind$37;
                                            _ok._0;
                                          } else {
                                            return _bind$37;
                                          }
                                          break;
                                        }
                                        case 32: {
                                          const _bind$38 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                          let b;
                                          if (_bind$38.$tag === 1) {
                                            const _ok = _bind$38;
                                            b = _ok._0;
                                          } else {
                                            return _bind$38;
                                          }
                                          const _bind$39 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                          let a$2;
                                          if (_bind$39.$tag === 1) {
                                            const _ok = _bind$39;
                                            a$2 = _ok._0;
                                          } else {
                                            return _bind$39;
                                          }
                                          const _bind$40 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal8TupleVal(new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE([a$2, b], 2)), off);
                                          if (_bind$40.$tag === 1) {
                                            const _ok = _bind$40;
                                            _ok._0;
                                          } else {
                                            return _bind$40;
                                          }
                                          break;
                                        }
                                        case 33: {
                                          const _bind$41 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                          let c;
                                          if (_bind$41.$tag === 1) {
                                            const _ok = _bind$41;
                                            c = _ok._0;
                                          } else {
                                            return _bind$41;
                                          }
                                          const _bind$42 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                          let b$2;
                                          if (_bind$42.$tag === 1) {
                                            const _ok = _bind$42;
                                            b$2 = _ok._0;
                                          } else {
                                            return _bind$42;
                                          }
                                          const _bind$43 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                          let a$3;
                                          if (_bind$43.$tag === 1) {
                                            const _ok = _bind$43;
                                            a$3 = _ok._0;
                                          } else {
                                            return _bind$43;
                                          }
                                          const _bind$44 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal8TupleVal(new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE([a$3, b$2, c], 3)), off);
                                          if (_bind$44.$tag === 1) {
                                            const _ok = _bind$44;
                                            _ok._0;
                                          } else {
                                            return _bind$44;
                                          }
                                          break;
                                        }
                                        case 34: {
                                          const _bind$45 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN11alloc__heapS3379(_env$3, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm7HeapObj5HDict(new _M0TPB5ArrayGURP320qinshoudada666_2dsvg10moonpickle2vm5VmValRP320qinshoudada666_2dsvg10moonpickle2vm5VmValEE([], 0)), off);
                                          let _tmp$6;
                                          if (_bind$45.$tag === 1) {
                                            const _ok = _bind$45;
                                            _tmp$6 = _ok._0;
                                          } else {
                                            return _bind$45;
                                          }
                                          const _bind$46 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, _tmp$6, off);
                                          if (_bind$46.$tag === 1) {
                                            const _ok = _bind$46;
                                            _ok._0;
                                          } else {
                                            return _bind$46;
                                          }
                                          break;
                                        }
                                        case 35: {
                                          const _bind$47 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9pop__markS3378(_env$2, off, op);
                                          let items$4;
                                          if (_bind$47.$tag === 1) {
                                            const _ok = _bind$47;
                                            items$4 = _ok._0;
                                          } else {
                                            return _bind$47;
                                          }
                                          if ((items$4.len % 2 | 0) !== 0) {
                                            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                                            const _p = "odd number of stack items (";
                                            _string_builder.val = `${_string_builder.val}${_p}`;
                                            _M0MPB13StringBuilder13write__objectGiE(_string_builder, items$4.len);
                                            const _p$2 = ")";
                                            _string_builder.val = `${_string_builder.val}${_p$2}`;
                                            return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle2vm10ExecResultRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error74qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidStackType(off, "DICT", _string_builder.val));
                                          }
                                          const pairs = new _M0TPB5ArrayGURP320qinshoudada666_2dsvg10moonpickle2vm5VmValRP320qinshoudada666_2dsvg10moonpickle2vm5VmValEE([], 0);
                                          let i = 0;
                                          while (true) {
                                            if ((i + 1 | 0) < items$4.len) {
                                              const _bind$48 = i;
                                              if (_bind$48 < 0 || _bind$48 >= items$4.len) {
                                                $panic();
                                              }
                                              const _tmp$7 = items$4.buf[_bind$48];
                                              const _bind$49 = i + 1 | 0;
                                              if (_bind$49 < 0 || _bind$49 >= items$4.len) {
                                                $panic();
                                              }
                                              _M0MPC15array5Array4pushGlE(pairs, { _0: _tmp$7, _1: items$4.buf[_bind$49] });
                                              i = i + 2 | 0;
                                              continue;
                                            } else {
                                              break;
                                            }
                                          }
                                          const _bind$48 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN11alloc__heapS3379(_env$3, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm7HeapObj5HDict(pairs), off);
                                          let _tmp$7;
                                          if (_bind$48.$tag === 1) {
                                            const _ok = _bind$48;
                                            _tmp$7 = _ok._0;
                                          } else {
                                            return _bind$48;
                                          }
                                          const _bind$49 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, _tmp$7, off);
                                          if (_bind$49.$tag === 1) {
                                            const _ok = _bind$49;
                                            _ok._0;
                                          } else {
                                            return _bind$49;
                                          }
                                          break;
                                        }
                                        case 36: {
                                          const _bind$50 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                          let val;
                                          if (_bind$50.$tag === 1) {
                                            const _ok = _bind$50;
                                            val = _ok._0;
                                          } else {
                                            return _bind$50;
                                          }
                                          const _bind$51 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                          let key;
                                          if (_bind$51.$tag === 1) {
                                            const _ok = _bind$51;
                                            key = _ok._0;
                                          } else {
                                            return _bind$51;
                                          }
                                          const _bind$52 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9peek__valS3377(stack, off, op);
                                          let target$3;
                                          if (_bind$52.$tag === 1) {
                                            const _ok = _bind$52;
                                            target$3 = _ok._0;
                                          } else {
                                            return _bind$52;
                                          }
                                          const _bind$53 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm16set__dict__items(target$3, new _M0TPB5ArrayGURP320qinshoudada666_2dsvg10moonpickle2vm5VmValRP320qinshoudada666_2dsvg10moonpickle2vm5VmValEE([{ _0: key, _1: val }], 1), arena, off, op, limits);
                                          if (_bind$53.$tag === 1) {
                                            const _ok = _bind$53;
                                            _ok._0;
                                          } else {
                                            return _bind$53;
                                          }
                                          break;
                                        }
                                        case 37: {
                                          const _bind$54 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9pop__markS3378(_env$2, off, op);
                                          let items$5;
                                          if (_bind$54.$tag === 1) {
                                            const _ok = _bind$54;
                                            items$5 = _ok._0;
                                          } else {
                                            return _bind$54;
                                          }
                                          if ((items$5.len % 2 | 0) !== 0) {
                                            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                                            const _p = "odd number of stack items (";
                                            _string_builder.val = `${_string_builder.val}${_p}`;
                                            _M0MPB13StringBuilder13write__objectGiE(_string_builder, items$5.len);
                                            const _p$2 = ")";
                                            _string_builder.val = `${_string_builder.val}${_p$2}`;
                                            return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle2vm10ExecResultRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error74qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eInvalidStackType(off, "SETITEMS", _string_builder.val));
                                          }
                                          const pairs$2 = new _M0TPB5ArrayGURP320qinshoudada666_2dsvg10moonpickle2vm5VmValRP320qinshoudada666_2dsvg10moonpickle2vm5VmValEE([], 0);
                                          let i$2 = 0;
                                          while (true) {
                                            if ((i$2 + 1 | 0) < items$5.len) {
                                              const _bind$55 = i$2;
                                              if (_bind$55 < 0 || _bind$55 >= items$5.len) {
                                                $panic();
                                              }
                                              const _tmp$8 = items$5.buf[_bind$55];
                                              const _bind$56 = i$2 + 1 | 0;
                                              if (_bind$56 < 0 || _bind$56 >= items$5.len) {
                                                $panic();
                                              }
                                              _M0MPC15array5Array4pushGlE(pairs$2, { _0: _tmp$8, _1: items$5.buf[_bind$56] });
                                              i$2 = i$2 + 2 | 0;
                                              continue;
                                            } else {
                                              break;
                                            }
                                          }
                                          const _bind$55 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9peek__valS3377(stack, off, op);
                                          let target$4;
                                          if (_bind$55.$tag === 1) {
                                            const _ok = _bind$55;
                                            target$4 = _ok._0;
                                          } else {
                                            return _bind$55;
                                          }
                                          const _bind$56 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm16set__dict__items(target$4, pairs$2, arena, off, op, limits);
                                          if (_bind$56.$tag === 1) {
                                            const _ok = _bind$56;
                                            _ok._0;
                                          } else {
                                            return _bind$56;
                                          }
                                          break;
                                        }
                                        case 38: {
                                          const _bind$57 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN11alloc__heapS3379(_env$3, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm7HeapObj4HSet(new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE([], 0)), off);
                                          let _tmp$8;
                                          if (_bind$57.$tag === 1) {
                                            const _ok = _bind$57;
                                            _tmp$8 = _ok._0;
                                          } else {
                                            return _bind$57;
                                          }
                                          const _bind$58 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, _tmp$8, off);
                                          if (_bind$58.$tag === 1) {
                                            const _ok = _bind$58;
                                            _ok._0;
                                          } else {
                                            return _bind$58;
                                          }
                                          break;
                                        }
                                        case 39: {
                                          const _bind$59 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9pop__markS3378(_env$2, off, op);
                                          let items$6;
                                          if (_bind$59.$tag === 1) {
                                            const _ok = _bind$59;
                                            items$6 = _ok._0;
                                          } else {
                                            return _bind$59;
                                          }
                                          const _bind$60 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9peek__valS3377(stack, off, op);
                                          let target$5;
                                          if (_bind$60.$tag === 1) {
                                            const _ok = _bind$60;
                                            target$5 = _ok._0;
                                          } else {
                                            return _bind$60;
                                          }
                                          const _bind$61 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm15add__set__items(target$5, items$6, arena, off, op, limits);
                                          if (_bind$61.$tag === 1) {
                                            const _ok = _bind$61;
                                            _ok._0;
                                          } else {
                                            return _bind$61;
                                          }
                                          break;
                                        }
                                        case 40: {
                                          const _bind$62 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9pop__markS3378(_env$2, off, op);
                                          let items$7;
                                          if (_bind$62.$tag === 1) {
                                            const _ok = _bind$62;
                                            items$7 = _ok._0;
                                          } else {
                                            return _bind$62;
                                          }
                                          const _bind$63 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal12FrozenSetVal(items$7), off);
                                          if (_bind$63.$tag === 1) {
                                            const _ok = _bind$63;
                                            _ok._0;
                                          } else {
                                            return _bind$63;
                                          }
                                          break;
                                        }
                                        case 48: {
                                          break _L$7;
                                        }
                                        case 49: {
                                          break _L$7;
                                        }
                                        case 50: {
                                          break _L$7;
                                        }
                                        case 51: {
                                          const _bind$64 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9peek__valS3377(stack, off, op);
                                          let top$3;
                                          if (_bind$64.$tag === 1) {
                                            const _ok = _bind$64;
                                            top$3 = _ok._0;
                                          } else {
                                            return _bind$64;
                                          }
                                          const key$2 = memo.size;
                                          const _bind$65 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9put__memoS3380(_env$4, key$2, top$3, off);
                                          if (_bind$65.$tag === 1) {
                                            const _ok = _bind$65;
                                            _ok._0;
                                          } else {
                                            return _bind$65;
                                          }
                                          break;
                                        }
                                        case 45: {
                                          break _L$5;
                                        }
                                        case 46: {
                                          break _L$5;
                                        }
                                        case 47: {
                                          break _L$5;
                                        }
                                        case 52: {
                                          break _L$3;
                                        }
                                        case 53: {
                                          break _L$3;
                                        }
                                        case 54: {
                                          break _L$3;
                                        }
                                        case 55: {
                                          const _bind$66 = inst.arg;
                                          if (_bind$66.$tag === 8) {
                                            const _PairArg = _bind$66;
                                            const _mod_name = _PairArg._0;
                                            const _qual_name = _PairArg._1;
                                            const v$2 = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal4Atom(new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value7PGlobal(_mod_name, _qual_name));
                                            _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN13record__eventS3382(_env$6, off, op, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind12GlobalImport(_mod_name, _qual_name), v$2);
                                            const _bind$67 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, v$2, off);
                                            if (_bind$67.$tag === 1) {
                                              const _ok = _bind$67;
                                              _ok._0;
                                            } else {
                                              return _bind$67;
                                            }
                                          }
                                          break;
                                        }
                                        case 56: {
                                          const _bind$67 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                          let name_v;
                                          if (_bind$67.$tag === 1) {
                                            const _ok = _bind$67;
                                            name_v = _ok._0;
                                          } else {
                                            return _bind$67;
                                          }
                                          const _bind$68 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                          let mod_v;
                                          if (_bind$68.$tag === 1) {
                                            const _ok = _bind$68;
                                            mod_v = _ok._0;
                                          } else {
                                            return _bind$68;
                                          }
                                          _L$18: {
                                            _L$19: {
                                              if (mod_v.$tag === 0) {
                                                const _Atom = mod_v;
                                                const _x = _Atom._0;
                                                if (_x.$tag === 4) {
                                                  const _PStr = _x;
                                                  const _m = _PStr._0;
                                                  if (name_v.$tag === 0) {
                                                    const _Atom$2 = name_v;
                                                    const _x$2 = _Atom$2._0;
                                                    if (_x$2.$tag === 4) {
                                                      const _PStr$2 = _x$2;
                                                      const _n$2 = _PStr$2._0;
                                                      const v$2 = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal4Atom(new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value7PGlobal(_m, _n$2));
                                                      _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN13record__eventS3382(_env$6, off, op, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind12GlobalImport(_m, _n$2), v$2);
                                                      const _bind$69 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, v$2, off);
                                                      if (_bind$69.$tag === 1) {
                                                        const _ok = _bind$69;
                                                        _ok._0;
                                                      } else {
                                                        return _bind$69;
                                                      }
                                                    } else {
                                                      break _L$19;
                                                    }
                                                  } else {
                                                    break _L$19;
                                                  }
                                                } else {
                                                  break _L$19;
                                                }
                                              } else {
                                                break _L$19;
                                              }
                                              break _L$18;
                                            }
                                            const v$2 = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal14StackGlobalVal(mod_v, name_v);
                                            _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN13record__eventS3382(_env$6, off, op, _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind18DynamicStackGlobal__, v$2);
                                            const _bind$69 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, v$2, off);
                                            if (_bind$69.$tag === 1) {
                                              const _ok = _bind$69;
                                              _ok._0;
                                            } else {
                                              return _bind$69;
                                            }
                                          }
                                          break;
                                        }
                                        case 57: {
                                          const _bind$69 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                          let args;
                                          if (_bind$69.$tag === 1) {
                                            const _ok = _bind$69;
                                            args = _ok._0;
                                          } else {
                                            return _bind$69;
                                          }
                                          const _bind$70 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                          let callable;
                                          if (_bind$70.$tag === 1) {
                                            const _ok = _bind$70;
                                            callable = _ok._0;
                                          } else {
                                            return _bind$70;
                                          }
                                          const temp = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal9ReduceVal(callable, args, -1);
                                          const ev_idx = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN13record__eventS3382(_env$6, off, op, _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind10CallReduce__, temp);
                                          const node = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal9ReduceVal(callable, args, ev_idx);
                                          const _bind$71 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN11alloc__heapS3379(_env$3, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm7HeapObj7HMutObj(node, ev_idx), off);
                                          let handle;
                                          if (_bind$71.$tag === 1) {
                                            const _ok = _bind$71;
                                            handle = _ok._0;
                                          } else {
                                            return _bind$71;
                                          }
                                          const _bind$72 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, handle, off);
                                          if (_bind$72.$tag === 1) {
                                            const _ok = _bind$72;
                                            _ok._0;
                                          } else {
                                            return _bind$72;
                                          }
                                          break;
                                        }
                                        case 61: {
                                          const _bind$73 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                          let args$2;
                                          if (_bind$73.$tag === 1) {
                                            const _ok = _bind$73;
                                            args$2 = _ok._0;
                                          } else {
                                            return _bind$73;
                                          }
                                          const _bind$74 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                          let cls;
                                          if (_bind$74.$tag === 1) {
                                            const _ok = _bind$74;
                                            cls = _ok._0;
                                          } else {
                                            return _bind$74;
                                          }
                                          const temp$2 = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal9NewObjVal(cls, args$2, -1);
                                          const ev_idx$2 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN13record__eventS3382(_env$6, off, op, _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind10CallNewObj__, temp$2);
                                          const node$2 = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal9NewObjVal(cls, args$2, ev_idx$2);
                                          const _bind$75 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN11alloc__heapS3379(_env$3, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm7HeapObj7HMutObj(node$2, ev_idx$2), off);
                                          let handle$2;
                                          if (_bind$75.$tag === 1) {
                                            const _ok = _bind$75;
                                            handle$2 = _ok._0;
                                          } else {
                                            return _bind$75;
                                          }
                                          const _bind$76 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, handle$2, off);
                                          if (_bind$76.$tag === 1) {
                                            const _ok = _bind$76;
                                            _ok._0;
                                          } else {
                                            return _bind$76;
                                          }
                                          break;
                                        }
                                        case 62: {
                                          const _bind$77 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                          let kwargs;
                                          if (_bind$77.$tag === 1) {
                                            const _ok = _bind$77;
                                            kwargs = _ok._0;
                                          } else {
                                            return _bind$77;
                                          }
                                          const _bind$78 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                          let args$3;
                                          if (_bind$78.$tag === 1) {
                                            const _ok = _bind$78;
                                            args$3 = _ok._0;
                                          } else {
                                            return _bind$78;
                                          }
                                          const _bind$79 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                          let cls$2;
                                          if (_bind$79.$tag === 1) {
                                            const _ok = _bind$79;
                                            cls$2 = _ok._0;
                                          } else {
                                            return _bind$79;
                                          }
                                          const temp$3 = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal11NewObjExVal(cls$2, args$3, kwargs, -1);
                                          const ev_idx$3 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN13record__eventS3382(_env$6, off, op, _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind12CallNewObjEx__, temp$3);
                                          const node$3 = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal11NewObjExVal(cls$2, args$3, kwargs, ev_idx$3);
                                          const _bind$80 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN11alloc__heapS3379(_env$3, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm7HeapObj7HMutObj(node$3, ev_idx$3), off);
                                          let handle$3;
                                          if (_bind$80.$tag === 1) {
                                            const _ok = _bind$80;
                                            handle$3 = _ok._0;
                                          } else {
                                            return _bind$80;
                                          }
                                          const _bind$81 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, handle$3, off);
                                          if (_bind$81.$tag === 1) {
                                            const _ok = _bind$81;
                                            _ok._0;
                                          } else {
                                            return _bind$81;
                                          }
                                          break;
                                        }
                                        case 59: {
                                          const _bind$82 = inst.arg;
                                          if (_bind$82.$tag === 8) {
                                            const _PairArg = _bind$82;
                                            const _mod_name = _PairArg._0;
                                            const _cls_name = _PairArg._1;
                                            const _bind$83 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9pop__markS3378(_env$2, off, op);
                                            let args$4;
                                            if (_bind$83.$tag === 1) {
                                              const _ok = _bind$83;
                                              args$4 = _ok._0;
                                            } else {
                                              return _bind$83;
                                            }
                                            const temp$4 = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal7InstVal(_mod_name, _cls_name, args$4, -1);
                                            const ev_idx$4 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN13record__eventS3382(_env$6, off, op, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind8CallInst(_mod_name, _cls_name), temp$4);
                                            const node$4 = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal7InstVal(_mod_name, _cls_name, args$4, ev_idx$4);
                                            const _bind$84 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN11alloc__heapS3379(_env$3, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm7HeapObj7HMutObj(node$4, ev_idx$4), off);
                                            let handle$4;
                                            if (_bind$84.$tag === 1) {
                                              const _ok = _bind$84;
                                              handle$4 = _ok._0;
                                            } else {
                                              return _bind$84;
                                            }
                                            const _bind$85 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, handle$4, off);
                                            if (_bind$85.$tag === 1) {
                                              const _ok = _bind$85;
                                              _ok._0;
                                            } else {
                                              return _bind$85;
                                            }
                                          }
                                          break;
                                        }
                                        case 60: {
                                          const _bind$83 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9pop__markS3378(_env$2, off, op);
                                          let items$8;
                                          if (_bind$83.$tag === 1) {
                                            const _ok = _bind$83;
                                            items$8 = _ok._0;
                                          } else {
                                            return _bind$83;
                                          }
                                          if (items$8.len === 0) {
                                            return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle2vm10ExecResultRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error72qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eStackUnderflow(off, "OBJ"));
                                          }
                                          if (0 >= items$8.len) {
                                            $panic();
                                          }
                                          const cls$3 = items$8.buf[0];
                                          const args$4 = new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE([], 0);
                                          const _bind$84 = items$8.len;
                                          let _tmp$9 = 1;
                                          while (true) {
                                            const i$3 = _tmp$9;
                                            if (i$3 < _bind$84) {
                                              if (i$3 < 0 || i$3 >= items$8.len) {
                                                $panic();
                                              }
                                              _M0MPC15array5Array4pushGlE(args$4, items$8.buf[i$3]);
                                              _tmp$9 = i$3 + 1 | 0;
                                              continue;
                                            } else {
                                              break;
                                            }
                                          }
                                          const temp$4 = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal6ObjVal(cls$3, args$4, -1);
                                          const ev_idx$4 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN13record__eventS3382(_env$6, off, op, _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind7CallObj__, temp$4);
                                          const node$4 = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal6ObjVal(cls$3, args$4, ev_idx$4);
                                          const _bind$85 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN11alloc__heapS3379(_env$3, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm7HeapObj7HMutObj(node$4, ev_idx$4), off);
                                          let handle$4;
                                          if (_bind$85.$tag === 1) {
                                            const _ok = _bind$85;
                                            handle$4 = _ok._0;
                                          } else {
                                            return _bind$85;
                                          }
                                          const _bind$86 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, handle$4, off);
                                          if (_bind$86.$tag === 1) {
                                            const _ok = _bind$86;
                                            _ok._0;
                                          } else {
                                            return _bind$86;
                                          }
                                          break;
                                        }
                                        case 58: {
                                          const _bind$87 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                          let state;
                                          if (_bind$87.$tag === 1) {
                                            const _ok = _bind$87;
                                            state = _ok._0;
                                          } else {
                                            return _bind$87;
                                          }
                                          const _bind$88 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9peek__valS3377(stack, off, op);
                                          let target$6;
                                          if (_bind$88.$tag === 1) {
                                            const _ok = _bind$88;
                                            target$6 = _ok._0;
                                          } else {
                                            return _bind$88;
                                          }
                                          const temp$5 = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal8BuildVal(target$6, state, -1);
                                          const ev_idx$5 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN13record__eventS3382(_env$6, off, op, _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind10ApplyBuild__, temp$5);
                                          if (target$6.$tag === 3) {
                                            const _HeapRef = target$6;
                                            const _id = _HeapRef._0;
                                            if (_id < 0 || _id >= arena.len) {
                                              $panic();
                                            }
                                            const _bind$89 = arena.buf[_id];
                                            if (_bind$89.$tag === 3) {
                                              const _HMutObj = _bind$89;
                                              const _inner = _HMutObj._0;
                                              _HMutObj._0 = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal8BuildVal(_inner, state, ev_idx$5);
                                            } else {
                                              const _bind$90 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                              if (_bind$90.$tag === 1) {
                                                const _ok = _bind$90;
                                                _ok._0;
                                              } else {
                                                return _bind$90;
                                              }
                                              const _bind$91 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal8BuildVal(target$6, state, ev_idx$5), off);
                                              if (_bind$91.$tag === 1) {
                                                const _ok = _bind$91;
                                                _ok._0;
                                              } else {
                                                return _bind$91;
                                              }
                                            }
                                          } else {
                                            const _bind$89 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                            if (_bind$89.$tag === 1) {
                                              const _ok = _bind$89;
                                              _ok._0;
                                            } else {
                                              return _bind$89;
                                            }
                                            const _bind$90 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal8BuildVal(target$6, state, ev_idx$5), off);
                                            if (_bind$90.$tag === 1) {
                                              const _ok = _bind$90;
                                              _ok._0;
                                            } else {
                                              return _bind$90;
                                            }
                                          }
                                          break;
                                        }
                                        case 66: {
                                          const _bind$89 = inst.arg;
                                          if (_bind$89.$tag === 6) {
                                            const _StrArg = _bind$89;
                                            const _s = _StrArg._0;
                                            const v$2 = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal9PersIdVal(new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal4Atom(new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value4PStr(_s)));
                                            _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN13record__eventS3382(_env$6, off, op, _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind14PersistentLoad__, v$2);
                                            const _bind$90 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, v$2, off);
                                            if (_bind$90.$tag === 1) {
                                              const _ok = _bind$90;
                                              _ok._0;
                                            } else {
                                              return _bind$90;
                                            }
                                          }
                                          break;
                                        }
                                        default: {
                                          const _bind$90 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN8pop__valS3376(stack, off, op);
                                          let id;
                                          if (_bind$90.$tag === 1) {
                                            const _ok = _bind$90;
                                            id = _ok._0;
                                          } else {
                                            return _bind$90;
                                          }
                                          const v$2 = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal9PersIdVal(id);
                                          _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN13record__eventS3382(_env$6, off, op, _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind14PersistentLoad__, v$2);
                                          const _bind$91 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, v$2, off);
                                          if (_bind$91.$tag === 1) {
                                            const _ok = _bind$91;
                                            _ok._0;
                                          } else {
                                            return _bind$91;
                                          }
                                        }
                                      }
                                      break _L$16;
                                    }
                                    const _bind$5 = inst.arg;
                                    if (_bind$5.$tag === 1) {
                                      const _IntArg = _bind$5;
                                      const _n = _IntArg._0;
                                      const _bind$6 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal4Atom(_M0MP320qinshoudada666_2dsvg10moonpickle5types5Value3int(_n)), off);
                                      if (_bind$6.$tag === 1) {
                                        const _ok = _bind$6;
                                        _ok._0;
                                      } else {
                                        return _bind$6;
                                      }
                                    }
                                  }
                                  break _L$14;
                                }
                                const _bind$5 = inst.arg;
                                if (_bind$5.$tag === 3) {
                                  const _BigIntArg = _bind$5;
                                  const _n = _BigIntArg._0;
                                  const _bind$6 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal4Atom(new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value4PInt(_n)), off);
                                  if (_bind$6.$tag === 1) {
                                    const _ok = _bind$6;
                                    _ok._0;
                                  } else {
                                    return _bind$6;
                                  }
                                }
                              }
                              break _L$12;
                            }
                            const _bind$5 = inst.arg;
                            if (_bind$5.$tag === 4) {
                              const _FloatArg = _bind$5;
                              const _f = _FloatArg._0;
                              const _bind$6 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal4Atom(new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value6PFloat(_f)), off);
                              if (_bind$6.$tag === 1) {
                                const _ok = _bind$6;
                                _ok._0;
                              } else {
                                return _bind$6;
                              }
                            }
                          }
                          break _L$10;
                        }
                        const _bind$5 = inst.arg;
                        if (_bind$5.$tag === 6) {
                          const _StrArg = _bind$5;
                          const _s = _StrArg._0;
                          const _bind$6 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal4Atom(new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value4PStr(_s)), off);
                          if (_bind$6.$tag === 1) {
                            const _ok = _bind$6;
                            _ok._0;
                          } else {
                            return _bind$6;
                          }
                        }
                      }
                      break _L$8;
                    }
                    const _bind$5 = inst.arg;
                    if (_bind$5.$tag === 7) {
                      const _BytesArg = _bind$5;
                      const _bs = _BytesArg._0;
                      const _bind$6 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal4Atom(new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value6PBytes(_bs)), off);
                      if (_bind$6.$tag === 1) {
                        const _ok = _bind$6;
                        _ok._0;
                      } else {
                        return _bind$6;
                      }
                    }
                  }
                  break _L$6;
                }
                const _bind$5 = inst.arg;
                if (_bind$5.$tag === 1) {
                  const _IntArg = _bind$5;
                  const _key = _IntArg._0;
                  const _bind$6 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9peek__valS3377(stack, off, op);
                  let top;
                  if (_bind$6.$tag === 1) {
                    const _ok = _bind$6;
                    top = _ok._0;
                  } else {
                    return _bind$6;
                  }
                  const _bind$7 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9put__memoS3380(_env$4, _key, top, off);
                  if (_bind$7.$tag === 1) {
                    const _ok = _bind$7;
                    _ok._0;
                  } else {
                    return _bind$7;
                  }
                }
              }
              break _L$4;
            }
            const _bind$5 = inst.arg;
            if (_bind$5.$tag === 1) {
              const _IntArg = _bind$5;
              const _key = _IntArg._0;
              const _bind$6 = _M0MPB3Map3getGiRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(memo, _key);
              if (_bind$6 === undefined) {
                return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle2vm10ExecResultRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error69qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eMissingMemo(off, _key));
              } else {
                const _Some = _bind$6;
                const _v = _Some;
                const _bind$7 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, _v, off);
                if (_bind$7.$tag === 1) {
                  const _ok = _bind$7;
                  _ok._0;
                } else {
                  return _bind$7;
                }
              }
            }
          }
          break _L$2;
        }
        const _bind$5 = inst.arg;
        if (_bind$5.$tag === 1) {
          const _IntArg = _bind$5;
          const _code = _IntArg._0;
          const v = new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm5VmVal4Atom(new _M0DTP320qinshoudada666_2dsvg10moonpickle5types5Value4PExt(_code));
          _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN13record__eventS3382(_env$6, off, op, new _M0DTP320qinshoudada666_2dsvg10moonpickle2vm9EventKind11ExtRegistry(_code), v);
          const _bind$6 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einnerN9push__valS3375(_env, v, off);
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (!stopped) {
    return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle2vm10ExecResultRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error69qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eMissingStop(stream.bytes_consumed));
  }
  const _bind$5 = _M0MPC15array5Array3popGRP320qinshoudada666_2dsvg10moonpickle2vm5VmValE(stack);
  let top;
  if (_bind$5 === undefined) {
    return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle2vm10ExecResultRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(new _M0DTPC15error5Error72qinshoudada666_2dsvg_2fmoonpickle_2ftypes_2ePickleError_2eStackUnderflow(stream.bytes_consumed, "STOP"));
  } else {
    const _Some = _bind$5;
    top = _Some;
  }
  const cycle_flag = new _M0TPC13ref3RefGbE(false);
  const _bind$6 = [];
  const value = _M0FP320qinshoudada666_2dsvg10moonpickle2vm11materialize(top, arena, _M0MPB3Map3MapGibE(new _M0TPB9ArrayViewGUibEE(_bind$6, 0, 0), undefined), limits.max_nesting_depth, cycle_flag);
  let discarded_calls = 0;
  const _bind$7 = events.len;
  const _bind$8 = events.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$7) {
      const ev = _bind$8[_];
      if (ev.discarded) {
        discarded_calls = discarded_calls + 1 | 0;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle2vm10ExecResultRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(new _M0TP320qinshoudada666_2dsvg10moonpickle2vm10ExecResult(value, stream, events, memo.size, max_stack.val, cycle_flag.val, discarded_calls));
}
function _M0FP320qinshoudada666_2dsvg10moonpickle2vm14extract__int64(v) {
  if (v.$tag === 2) {
    const _PInt = v;
    const _n = _PInt._0;
    return _M0MPC16bigint6BigInt9to__int64(_n);
  } else {
    return undefined;
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle2vm19extract__int64__seq(v) {
  const out = new _M0TPB5ArrayGlE([], 0);
  let xs;
  _L: {
    _L$2: {
      switch (v.$tag) {
        case 8: {
          const _PTuple = v;
          const _xs = _PTuple._0;
          xs = _xs;
          break _L$2;
        }
        case 7: {
          const _PList = v;
          const _xs$2 = _PList._0;
          xs = _xs$2;
          break _L$2;
        }
      }
      break _L;
    }
    const _bind = xs.len;
    const _bind$2 = xs.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const x = _bind$2[_];
        const _bind$3 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm14extract__int64(x);
        if (_bind$3 === undefined) {
        } else {
          const _Some = _bind$3;
          const _n = _Some;
          _M0MPC15array5Array4pushGlE(out, _n);
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return out;
}
function _M0FP320qinshoudada666_2dsvg10moonpickle2vm22parse__storage__persid(v) {
  let other;
  _L: {
    if (v.$tag === 15) {
      const _PPersId = v;
      const _x = _PPersId._0;
      if (_x.$tag === 8) {
        const _PTuple = _x;
        const _parts = _PTuple._0;
        if (_parts.len >= 5) {
          if (1 >= _parts.len) {
            $panic();
          }
          const _bind = _parts.buf[1];
          let st;
          if (_bind.$tag === 12) {
            const _PGlobal = _bind;
            const _module_name = _PGlobal._0;
            const _qualname = _PGlobal._1;
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, _module_name);
            const _p = ".";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, _qualname);
            st = _string_builder.val;
          } else {
            st = _M0MP320qinshoudada666_2dsvg10moonpickle5types5Value24to__python__repr_2einner(_bind, 16);
          }
          if (2 >= _parts.len) {
            $panic();
          }
          const _bind$2 = _parts.buf[2];
          let key;
          if (_bind$2.$tag === 4) {
            const _PStr = _bind$2;
            key = _PStr._0;
          } else {
            key = _M0MP320qinshoudada666_2dsvg10moonpickle5types5Value24to__python__repr_2einner(_bind$2, 16);
          }
          if (3 >= _parts.len) {
            $panic();
          }
          const _bind$3 = _parts.buf[3];
          let dev;
          if (_bind$3.$tag === 4) {
            const _PStr = _bind$3;
            dev = _PStr._0;
          } else {
            dev = _M0MP320qinshoudada666_2dsvg10moonpickle5types5Value24to__python__repr_2einner(_bind$3, 16);
          }
          if (4 >= _parts.len) {
            $panic();
          }
          const numel = _M0MPC16option6Option10unwrap__orGlE(_M0FP320qinshoudada666_2dsvg10moonpickle2vm14extract__int64(_parts.buf[4]), 0n);
          return { _0: st, _1: key, _2: dev, _3: numel };
        } else {
          other = v;
          break _L;
        }
      } else {
        other = v;
        break _L;
      }
    } else {
      other = v;
      break _L;
    }
  }
  return { _0: _M0MP320qinshoudada666_2dsvg10moonpickle5types5Value24to__python__repr_2einner(other, 16), _1: "", _2: "unknown", _3: 0n };
}
function _M0FP320qinshoudada666_2dsvg10moonpickle2vm18try__parse__tensor(v, name) {
  _L: {
    if (v.$tag === 17) {
      const _PReduce = v;
      const _x = _PReduce._0;
      if (_x.$tag === 12) {
        const _PGlobal = _x;
        const _x$2 = _PGlobal._0;
        if (_x$2 === "torch._utils") {
          const _qn = _PGlobal._1;
          const _x$3 = _PReduce._1;
          if (_x$3.$tag === 8) {
            const _PTuple = _x$3;
            const _args = _PTuple._0;
            if (_qn === "_rebuild_tensor_v2" || _qn === "_rebuild_tensor") {
              if (_args.len < 4) {
                return undefined;
              }
              if (0 >= _args.len) {
                $panic();
              }
              const _bind = _M0FP320qinshoudada666_2dsvg10moonpickle2vm22parse__storage__persid(_args.buf[0]);
              const _storage_type = _bind._0;
              const _storage_key = _bind._1;
              const _device = _bind._2;
              const _storage_numel = _bind._3;
              if (1 >= _args.len) {
                $panic();
              }
              const storage_offset = _M0MPC16option6Option10unwrap__orGlE(_M0FP320qinshoudada666_2dsvg10moonpickle2vm14extract__int64(_args.buf[1]), 0n);
              if (2 >= _args.len) {
                $panic();
              }
              const shape = _M0FP320qinshoudada666_2dsvg10moonpickle2vm19extract__int64__seq(_args.buf[2]);
              if (3 >= _args.len) {
                $panic();
              }
              const stride = _M0FP320qinshoudada666_2dsvg10moonpickle2vm19extract__int64__seq(_args.buf[3]);
              let requires_grad;
              if (_args.len >= 5) {
                if (4 >= _args.len) {
                  $panic();
                }
                const _bind$2 = _args.buf[4];
                if (_bind$2.$tag === 1) {
                  const _PBool = _bind$2;
                  requires_grad = _PBool._0;
                } else {
                  requires_grad = false;
                }
              } else {
                requires_grad = false;
              }
              return new _M0TP320qinshoudada666_2dsvg10moonpickle2vm16TensorDescriptor(name === "" ? "<root>" : name, _storage_type, _storage_key, _device, _storage_numel, storage_offset, shape, stride, requires_grad);
            } else {
              break _L;
            }
          } else {
            break _L;
          }
        } else {
          break _L;
        }
      } else {
        break _L;
      }
    } else {
      break _L;
    }
  }
  return undefined;
}
function _M0FP320qinshoudada666_2dsvg10moonpickle2vm13walk__tensors(v, prefix, out, depth) {
  let _tmp = v;
  let _tmp$2 = depth;
  _L: while (true) {
    const v$2 = _tmp;
    const depth$2 = _tmp$2;
    if (depth$2 <= 0) {
      return undefined;
    }
    const _bind = _M0FP320qinshoudada666_2dsvg10moonpickle2vm18try__parse__tensor(v$2, prefix);
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _desc = _Some;
      _M0MPC15array5Array4pushGlE(out, _desc);
      return undefined;
    }
    const next = depth$2 - 1 | 0;
    let xs;
    _L$2: {
      switch (v$2.$tag) {
        case 9: {
          const _PDict = v$2;
          const _entries = _PDict._0;
          const _bind$2 = _entries.len;
          const _bind$3 = _entries.buf;
          let _tmp$3 = 0;
          while (true) {
            const _ = _tmp$3;
            if (_ < _bind$2) {
              const pair = _bind$3[_];
              const _bind$4 = pair._0;
              let key;
              if (_bind$4.$tag === 4) {
                const _PStr = _bind$4;
                const _k = _PStr._0;
                if (prefix === "") {
                  key = _k;
                } else {
                  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                  _M0MPB13StringBuilder13write__objectGsE(_string_builder, prefix);
                  const _p = ".";
                  _string_builder.val = `${_string_builder.val}${_p}`;
                  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _k);
                  key = _string_builder.val;
                }
              } else {
                if (prefix === "") {
                  key = _M0MP320qinshoudada666_2dsvg10moonpickle5types5Value24to__python__repr_2einner(_bind$4, 16);
                } else {
                  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                  _M0MPB13StringBuilder13write__objectGsE(_string_builder, prefix);
                  const _p = ".";
                  _string_builder.val = `${_string_builder.val}${_p}`;
                  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0MP320qinshoudada666_2dsvg10moonpickle5types5Value24to__python__repr_2einner(_bind$4, 16));
                  key = _string_builder.val;
                }
              }
              _M0FP320qinshoudada666_2dsvg10moonpickle2vm13walk__tensors(pair._1, key, out, next);
              _tmp$3 = _ + 1 | 0;
              continue;
            } else {
              return;
            }
          }
        }
        case 7: {
          const _PList = v$2;
          const _xs = _PList._0;
          xs = _xs;
          break _L$2;
        }
        case 8: {
          const _PTuple = v$2;
          const _xs$2 = _PTuple._0;
          xs = _xs$2;
          break _L$2;
        }
        case 22: {
          const _PBuild = v$2;
          const _target = _PBuild._0;
          const _state = _PBuild._1;
          if (_state.$tag === 8) {
            const _PTuple$2 = _state;
            const _items = _PTuple$2._0;
            const _bind$4 = _items.len;
            const _bind$5 = _items.buf;
            let _tmp$4 = 0;
            while (true) {
              const _ = _tmp$4;
              if (_ < _bind$4) {
                const item = _bind$5[_];
                _L$3: {
                  _L$4: {
                    if (item.$tag === 8) {
                      const _PTuple$3 = item;
                      const _x = _PTuple$3._0;
                      if (_x.len === 2) {
                        const _x$2 = _x.buf[0];
                        if (_x$2.$tag === 4) {
                          const _PStr = _x$2;
                          const _k = _PStr._0;
                          const _val = _x.buf[1];
                          let key;
                          if (prefix === "") {
                            key = _k;
                          } else {
                            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                            _M0MPB13StringBuilder13write__objectGsE(_string_builder, prefix);
                            const _p = ".";
                            _string_builder.val = `${_string_builder.val}${_p}`;
                            _M0MPB13StringBuilder13write__objectGsE(_string_builder, _k);
                            key = _string_builder.val;
                          }
                          _M0FP320qinshoudada666_2dsvg10moonpickle2vm13walk__tensors(_val, key, out, next);
                        } else {
                          break _L$4;
                        }
                      } else {
                        break _L$4;
                      }
                    } else {
                      break _L$4;
                    }
                    break _L$3;
                  }
                  _M0FP320qinshoudada666_2dsvg10moonpickle2vm13walk__tensors(item, prefix, out, next);
                }
                _tmp$4 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            _M0FP320qinshoudada666_2dsvg10moonpickle2vm13walk__tensors(_state, prefix, out, next);
          }
          _tmp = _target;
          _tmp$2 = next;
          continue _L;
        }
        case 17: {
          const _PReduce = v$2;
          const _callable = _PReduce._0;
          const _args = _PReduce._1;
          _L$3: {
            if (_callable.$tag === 12) {
              const _PGlobal = _callable;
              const _x = _PGlobal._0;
              if (_x === "collections") {
                const _x$2 = _PGlobal._1;
                if (_x$2 === "OrderedDict") {
                  _L$4: {
                    if (_args.$tag === 8) {
                      const _PTuple$2 = _args;
                      const _x$3 = _PTuple$2._0;
                      if (_x$3.len === 1) {
                        const _x$4 = _x$3.buf[0];
                        if (_x$4.$tag === 7) {
                          const _PList$2 = _x$4;
                          const _pairs = _PList$2._0;
                          const _bind$4 = _pairs.len;
                          const _bind$5 = _pairs.buf;
                          let _tmp$4 = 0;
                          while (true) {
                            const _ = _tmp$4;
                            if (_ < _bind$4) {
                              const pair = _bind$5[_];
                              if (pair.$tag === 8) {
                                const _PTuple$3 = pair;
                                const _x$5 = _PTuple$3._0;
                                if (_x$5.len === 2) {
                                  const _x$6 = _x$5.buf[0];
                                  if (_x$6.$tag === 4) {
                                    const _PStr = _x$6;
                                    const _k = _PStr._0;
                                    const _val = _x$5.buf[1];
                                    let key;
                                    if (prefix === "") {
                                      key = _k;
                                    } else {
                                      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                                      _M0MPB13StringBuilder13write__objectGsE(_string_builder, prefix);
                                      const _p = ".";
                                      _string_builder.val = `${_string_builder.val}${_p}`;
                                      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _k);
                                      key = _string_builder.val;
                                    }
                                    _M0FP320qinshoudada666_2dsvg10moonpickle2vm13walk__tensors(_val, key, out, next);
                                  }
                                }
                              }
                              _tmp$4 = _ + 1 | 0;
                              continue;
                            } else {
                              return;
                            }
                          }
                        } else {
                          break _L$4;
                        }
                      } else {
                        break _L$4;
                      }
                    } else {
                      break _L$4;
                    }
                  }
                  _tmp = _args;
                  _tmp$2 = next;
                  continue _L;
                } else {
                  break _L$3;
                }
              } else {
                break _L$3;
              }
            } else {
              break _L$3;
            }
          }
          _tmp = _args;
          _tmp$2 = next;
          continue _L;
        }
        default: {
          return;
        }
      }
    }
    const _bind$2 = xs.len;
    const _bind$3 = xs.buf;
    let _tmp$3 = 0;
    while (true) {
      const i = _tmp$3;
      if (i < _bind$2) {
        const item = _bind$3[i];
        let key;
        if (prefix === "") {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "[";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, i);
          const _p$2 = "]";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          key = _string_builder.val;
        } else {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, prefix);
          const _p = "[";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, i);
          const _p$2 = "]";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          key = _string_builder.val;
        }
        _M0FP320qinshoudada666_2dsvg10moonpickle2vm13walk__tensors(item, key, out, next);
        _tmp$3 = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle2vm25extract__pytorch__tensors(root) {
  const out = new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm16TensorDescriptorE([], 0);
  _M0FP320qinshoudada666_2dsvg10moonpickle2vm13walk__tensors(root, "", out, 32);
  return out;
}
function _M0IP320qinshoudada666_2dsvg10moonpickle7scanner12GlobalThreatPB2Eq5equal(_x_190, _x_191) {
  switch (_x_190) {
    case 0: {
      if (_x_191 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_191 === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_191 === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      if (_x_191 === 3) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_191 === 4) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0MP320qinshoudada666_2dsvg10moonpickle7scanner8Severity7as__str(self) {
  switch (self) {
    case 0: {
      return "INFO";
    }
    case 1: {
      return "MEDIUM";
    }
    case 2: {
      return "HIGH";
    }
    default: {
      return "CRITICAL";
    }
  }
}
function _M0MP320qinshoudada666_2dsvg10moonpickle7scanner7Verdict7as__str(self) {
  switch (self) {
    case 0: {
      return "SAFE";
    }
    case 1: {
      return "SUSPICIOUS";
    }
    default: {
      return "MALICIOUS";
    }
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7scanner23is__basic__stdlib__safe(m, q) {
  if (m === "collections" && (q === "OrderedDict" || (q === "defaultdict" || q === "deque"))) {
    return true;
  }
  if ((m === "builtins" || m === "__builtin__") && (q === "set" || (q === "frozenset" || (q === "slice" || (q === "bytearray" || (q === "bytes" || (q === "complex" || (q === "range" || (q === "dict" || (q === "list" || q === "tuple")))))))))) {
    return true;
  }
  if ((m === "_codecs" || m === "codecs") && q === "encode") {
    return true;
  }
  return false;
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7scanner15is__numpy__safe(m, q) {
  if ((m === "numpy.core.multiarray" || m === "numpy._core.multiarray") && (q === "_reconstruct" || q === "scalar")) {
    return true;
  }
  if (m === "numpy" && (q === "ndarray" || q === "dtype")) {
    return true;
  }
  return false;
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7scanner17is__pytorch__safe(m, q) {
  if (m === "torch._utils" && (q === "_rebuild_tensor" || (q === "_rebuild_tensor_v2" || (q === "_rebuild_tensor_v3" || (q === "_rebuild_parameter" || (q === "_rebuild_qtensor" || q === "_rebuild_device_tensor_from_numpy")))))) {
    return true;
  }
  if (m === "torch" && (q === "Size" || (q === "FloatStorage" || (q === "DoubleStorage" || (q === "HalfStorage" || (q === "BFloat16Storage" || (q === "IntStorage" || (q === "LongStorage" || (q === "ShortStorage" || (q === "CharStorage" || (q === "ByteStorage" || (q === "BoolStorage" || (q === "ComplexFloatStorage" || (q === "ComplexDoubleStorage" || (q === "QUInt8Storage" || (q === "QInt8Storage" || (q === "QInt32Storage" || (q === "UntypedStorage" || (q === "float32" || (q === "float16" || (q === "bfloat16" || (q === "float64" || (q === "int64" || (q === "int32" || (q === "int16" || (q === "int8" || (q === "uint8" || q === "bool"))))))))))))))))))))))))))) {
    return true;
  }
  if (m === "torch.storage" && q === "_TypedStorage") {
    return true;
  }
  return false;
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7scanner14pair__in__list(m, q, list) {
  const _bind = list.len;
  const _bind$2 = list.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const item = _bind$2[_];
      if ((item._0 === m || item._0 === "*") && (item._1 === q || item._1 === "*")) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7scanner23is__allowed__by__policy(m, q, policy) {
  switch (policy.$tag) {
    case 0: {
      return false;
    }
    case 2: {
      return _M0FP320qinshoudada666_2dsvg10moonpickle7scanner15is__numpy__safe(m, q) || _M0FP320qinshoudada666_2dsvg10moonpickle7scanner23is__basic__stdlib__safe(m, q);
    }
    case 1: {
      return _M0FP320qinshoudada666_2dsvg10moonpickle7scanner17is__pytorch__safe(m, q) || (_M0FP320qinshoudada666_2dsvg10moonpickle7scanner15is__numpy__safe(m, q) || _M0FP320qinshoudada666_2dsvg10moonpickle7scanner23is__basic__stdlib__safe(m, q));
    }
    default: {
      const _Custom = policy;
      const _allow = _Custom._0;
      return _M0FP320qinshoudada666_2dsvg10moonpickle7scanner14pair__in__list(m, q, _allow);
    }
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7scanner18is__critical__exec(m, q) {
  if (m === "os" || (m === "posix" || (m === "nt" || (m === "subprocess" || (m === "commands" || m === "pty"))))) {
    if (m === "subprocess" || (m === "commands" || m === "pty")) {
      return true;
    }
    if (q === "system" || (q === "popen" || (_M0MPC16string6String11has__prefix(q, _M0FP320qinshoudada666_2dsvg10moonpickle7scanner18is__critical__execN6recordS3864) || (_M0MPC16string6String11has__prefix(q, _M0FP320qinshoudada666_2dsvg10moonpickle7scanner18is__critical__execN6recordS3865) || (q === "fork" || q === "kill"))))) {
      return true;
    }
  }
  if (m === "builtins" || m === "__builtin__") {
    if (q === "eval" || (q === "exec" || (q === "compile" || (q === "__import__" || (q === "breakpoint" || q === "input"))))) {
      return true;
    }
  }
  if (m === "importlib" || (_M0MPC16string6String11has__prefix(m, _M0FP320qinshoudada666_2dsvg10moonpickle7scanner18is__critical__execN6recordS3866) || (m === "runpy" || (m === "marshal" || (m === "ctypes" || (_M0MPC16string6String11has__prefix(m, _M0FP320qinshoudada666_2dsvg10moonpickle7scanner18is__critical__execN6recordS3867) || (m === "cffi" || (m === "pdb" || (m === "code" || (m === "codeop" || (m === "pip" || (_M0MPC16string6String11has__prefix(m, _M0FP320qinshoudada666_2dsvg10moonpickle7scanner18is__critical__execN6recordS3868) || (m === "dill" || (_M0MPC16string6String11has__prefix(m, _M0FP320qinshoudada666_2dsvg10moonpickle7scanner18is__critical__execN6recordS3869) || (m === "cloudpickle" || (_M0MPC16string6String11has__prefix(m, _M0FP320qinshoudada666_2dsvg10moonpickle7scanner18is__critical__execN6recordS3870) || (m === "asyncio" || (_M0MPC16string6String11has__prefix(m, _M0FP320qinshoudada666_2dsvg10moonpickle7scanner18is__critical__execN6recordS3871) || (m === "multiprocessing" || _M0MPC16string6String11has__prefix(m, _M0FP320qinshoudada666_2dsvg10moonpickle7scanner18is__critical__execN6recordS3872)))))))))))))))))))) {
    return true;
  }
  if (m === "types" && (q === "CodeType" || (q === "FunctionType" || q === "ModuleType"))) {
    return true;
  }
  if ((m === "torch.hub" || m === "torch.serialization") && (q === "load" || q === "load_state_dict_from_url")) {
    return true;
  }
  if ((m === "yaml" || (m === "pickle" || m === "_pickle")) && (q === "load" || (q === "unsafe_load" || q === "loads"))) {
    return true;
  }
  if (m === "numpy.testing._private.utils" || m === "distutils.spawn") {
    return true;
  }
  return false;
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7scanner17is__exfil__or__io(m, q) {
  if (m === "socket" || (m === "ssl" || (m === "http" || (_M0MPC16string6String11has__prefix(m, _M0FP320qinshoudada666_2dsvg10moonpickle7scanner17is__exfil__or__ioN6recordS3875) || (m === "urllib" || (_M0MPC16string6String11has__prefix(m, _M0FP320qinshoudada666_2dsvg10moonpickle7scanner17is__exfil__or__ioN6recordS3876) || (m === "requests" || (_M0MPC16string6String11has__prefix(m, _M0FP320qinshoudada666_2dsvg10moonpickle7scanner17is__exfil__or__ioN6recordS3877) || (m === "httpx" || (m === "aiohttp" || (m === "ftplib" || (m === "smtplib" || (m === "webbrowser" || (m === "shutil" || (m === "pathlib" || (m === "tempfile" || m === "glob")))))))))))))))) {
    return true;
  }
  if ((m === "builtins" || (m === "__builtin__" || m === "io")) && q === "open") {
    return true;
  }
  if ((m === "os" || (m === "posix" || m === "nt")) && (q === "remove" || (q === "unlink" || (q === "rmdir" || (q === "chmod" || (q === "chown" || (q === "rename" || (q === "environ" || (q === "getenv" || (q === "listdir" || q === "walk")))))))))) {
    return true;
  }
  return false;
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7scanner22is__reflection__gadget(m, q) {
  if (m === "builtins" || m === "__builtin__") {
    if (q === "getattr" || (q === "setattr" || (q === "delattr" || (q === "globals" || (q === "locals" || (q === "vars" || (q === "type" || q === "object"))))))) {
      return true;
    }
  }
  if (m === "operator" && (q === "attrgetter" || (q === "methodcaller" || q === "itemgetter"))) {
    return true;
  }
  if (m === "functools" && (q === "partial" || q === "reduce")) {
    return true;
  }
  if (m === "sys" && (q === "modules" || (q === "exit" || q === "settrace"))) {
    return true;
  }
  if (m === "inspect" || m === "gc") {
    return true;
  }
  return false;
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7scanner16classify__global(module_name, qualname, policy) {
  if (policy.$tag === 3) {
    const _Custom = policy;
    const _deny = _Custom._1;
    if (_M0FP320qinshoudada666_2dsvg10moonpickle7scanner14pair__in__list(module_name, qualname, _deny)) {
      return 0;
    }
  }
  if (_M0FP320qinshoudada666_2dsvg10moonpickle7scanner18is__critical__exec(module_name, qualname)) {
    return 0;
  }
  if (_M0FP320qinshoudada666_2dsvg10moonpickle7scanner22is__reflection__gadget(module_name, qualname)) {
    return 1;
  }
  if (_M0FP320qinshoudada666_2dsvg10moonpickle7scanner17is__exfil__or__io(module_name, qualname)) {
    return 2;
  }
  if (_M0FP320qinshoudada666_2dsvg10moonpickle7scanner23is__allowed__by__policy(module_name, qualname, policy)) {
    return 3;
  }
  return 4;
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7scanner16compute__verdict(findings, risk_score) {
  const _bind = findings.len;
  const _bind$2 = findings.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const f = _bind$2[_];
      const _bind$3 = f.severity;
      if (_bind$3 === 3) {
        return 2;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return risk_score >= 60 ? 2 : !(findings.len === 0) ? 1 : 0;
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7scanner21emit__global__finding(threat, offset, opcode, full_name, expr, source_entry, findings) {
  switch (threat) {
    case 3: {
      return 0;
    }
    case 0: {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "Arbitrary code/command execution global: ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, full_name);
      const _tmp = _string_builder.val;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$2 = "Importing '";
      _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, full_name);
      const _p$3 = "' enables immediate remote code execution during pickle.loads() (CWE-502).";
      _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
      _M0MPC15array5Array4pushGlE(findings, new _M0TP320qinshoudada666_2dsvg10moonpickle7scanner7Finding("MPK001", 3, offset, opcode, _tmp, _string_builder$2.val, expr, source_entry));
      return 90;
    }
    case 1: {
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$4 = "Reflection / indirection gadget import: ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, full_name);
      const _tmp$2 = _string_builder$3.val;
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$5 = "Importing '";
      _string_builder$4.val = `${_string_builder$4.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, full_name);
      const _p$6 = "' allows resolving arbitrary attributes/callables to bypass static global blocklists.";
      _string_builder$4.val = `${_string_builder$4.val}${_p$6}`;
      _M0MPC15array5Array4pushGlE(findings, new _M0TP320qinshoudada666_2dsvg10moonpickle7scanner7Finding("MPK002", 2, offset, opcode, _tmp$2, _string_builder$4.val, expr, source_entry));
      return 70;
    }
    case 2: {
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$7 = "Network or filesystem access global: ";
      _string_builder$5.val = `${_string_builder$5.val}${_p$7}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, full_name);
      const _tmp$3 = _string_builder$5.val;
      const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$8 = "Importing '";
      _string_builder$6.val = `${_string_builder$6.val}${_p$8}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, full_name);
      const _p$9 = "' enables data exfiltration or local file tampering during deserialization.";
      _string_builder$6.val = `${_string_builder$6.val}${_p$9}`;
      _M0MPC15array5Array4pushGlE(findings, new _M0TP320qinshoudada666_2dsvg10moonpickle7scanner7Finding("MPK003", 2, offset, opcode, _tmp$3, _string_builder$6.val, expr, source_entry));
      return 65;
    }
    default: {
      const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$10 = "Unallowed global import outside active policy: ";
      _string_builder$7.val = `${_string_builder$7.val}${_p$10}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, full_name);
      const _tmp$4 = _string_builder$7.val;
      const _string_builder$8 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$11 = "Global '";
      _string_builder$8.val = `${_string_builder$8.val}${_p$11}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$8, full_name);
      const _p$12 = "' is not permitted under the selected deserialization policy.";
      _string_builder$8.val = `${_string_builder$8.val}${_p$12}`;
      _M0MPC15array5Array4pushGlE(findings, new _M0TP320qinshoudada666_2dsvg10moonpickle7scanner7Finding("MPK006", 2, offset, opcode, _tmp$4, _string_builder$8.val, expr, source_entry));
      return 55;
    }
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7scanner22has__dynamic__callable(v) {
  let callable;
  _L: {
    switch (v.$tag) {
      case 17: {
        const _PReduce = v;
        const _callable = _PReduce._0;
        callable = _callable;
        break _L;
      }
      case 18: {
        const _PNewObj = v;
        const _callable$2 = _PNewObj._0;
        callable = _callable$2;
        break _L;
      }
      case 19: {
        const _PNewObjEx = v;
        const _callable$3 = _PNewObjEx._0;
        callable = _callable$3;
        break _L;
      }
      case 21: {
        const _PObj = v;
        const _callable$4 = _PObj._0;
        callable = _callable$4;
        break _L;
      }
      default: {
        return false;
      }
    }
  }
  if (callable.$tag === 12) {
    return false;
  } else {
    return true;
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7scanner19is__allowed__persid(v, policy) {
  if (policy.$tag === 1) {
    if (v.$tag === 15) {
      const _PPersId = v;
      const _x = _PPersId._0;
      if (_x.$tag === 8) {
        const _PTuple = _x;
        const _x$2 = _PTuple._0;
        if (_x$2.len >= 1) {
          const _x$3 = _x$2.buf[0];
          if (_x$3.$tag === 4) {
            const _PStr = _x$3;
            const _x$4 = _PStr._0;
            if (_x$4 === "storage") {
              return true;
            } else {
              return false;
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      } else {
        return false;
      }
    } else {
      return false;
    }
  } else {
    return false;
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7scanner21contains__dunder__key(v) {
  switch (v.$tag) {
    case 9: {
      const _PDict = v;
      const _entries = _PDict._0;
      const _bind = _entries.len;
      const _bind$2 = _entries.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const pair = _bind$2[_];
          const _bind$3 = pair._0;
          if (_bind$3.$tag === 4) {
            const _PStr = _bind$3;
            const _k = _PStr._0;
            if (_k === "__setstate__" || (_k === "__reduce__" || (_k === "__reduce_ex__" || (_k === "__class__" || (_k === "__globals__" || (_k === "__builtins__" || _k === "__dict__")))))) {
              return true;
            }
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return false;
    }
    case 8: {
      const _PTuple = v;
      const _xs = _PTuple._0;
      const _bind$3 = _xs.len;
      const _bind$4 = _xs.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$3) {
          const x = _bind$4[_];
          if (_M0FP320qinshoudada666_2dsvg10moonpickle7scanner21contains__dunder__key(x)) {
            return true;
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return false;
    }
    default: {
      return false;
    }
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7scanner21is__suspicious__build(v, policy) {
  if (v.$tag === 22) {
    const _PBuild = v;
    const _target = _PBuild._0;
    const _state = _PBuild._1;
    if (_M0FP320qinshoudada666_2dsvg10moonpickle7scanner21contains__dunder__key(_state)) {
      return true;
    }
    if (policy.$tag === 0) {
      return true;
    } else {
      switch (_target.$tag) {
        case 17: {
          const _PReduce = _target;
          const _x = _PReduce._0;
          if (_x.$tag === 12) {
            const _PGlobal = _x;
            const _module_name = _PGlobal._0;
            const _qualname = _PGlobal._1;
            return _M0IP016_24default__implPB2Eq10not__equalGRP320qinshoudada666_2dsvg10moonpickle7scanner12GlobalThreatE(_M0FP320qinshoudada666_2dsvg10moonpickle7scanner16classify__global(_module_name, _qualname, policy), 3);
          } else {
            return true;
          }
        }
        case 18: {
          const _PNewObj = _target;
          const _x$2 = _PNewObj._0;
          if (_x$2.$tag === 12) {
            const _PGlobal = _x$2;
            const _module_name = _PGlobal._0;
            const _qualname = _PGlobal._1;
            return _M0IP016_24default__implPB2Eq10not__equalGRP320qinshoudada666_2dsvg10moonpickle7scanner12GlobalThreatE(_M0FP320qinshoudada666_2dsvg10moonpickle7scanner16classify__global(_module_name, _qualname, policy), 3);
          } else {
            return true;
          }
        }
        default: {
          return true;
        }
      }
    }
  } else {
    return false;
  }
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7scanner27scan__pickle__bytes_2einner(data, policy, limits, source_entry) {
  const findings = new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle7scanner7FindingE([], 0);
  const globals_found = new _M0TPB5ArrayGsE([], 0);
  const _bind = [];
  const seen_globals = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
  const tensors = new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm16TensorDescriptorE([], 0);
  let max_proto = 0;
  let total_insts = 0;
  let streams_scanned = 0;
  let any_cycle = false;
  let raw_score = 0;
  let offset = 0;
  const len = data.end - data.start | 0;
  while (true) {
    if (offset < len) {
      if (streams_scanned > 0) {
        const _tmp = offset;
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "Additional Pickle stream starts at byte ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, offset);
        const _p$2 = " after an earlier STOP opcode; multi-stream payloads are commonly used to hide secondary exploits.";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        const _tmp$2 = _string_builder.val;
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$3 = "<stream #";
        _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, streams_scanned + 1 | 0);
        const _p$4 = ">";
        _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
        _M0MPC15array5Array4pushGlE(findings, new _M0TP320qinshoudada666_2dsvg10moonpickle7scanner7Finding("MPK009", 2, _tmp, "STOP", "Concatenated multi-stream Pickle payload detected", _tmp$2, _string_builder$2.val, source_entry));
        raw_score = raw_score + 45 | 0;
      }
      let stream;
      let _try_err;
      _L: {
        _L$2: {
          const _bind$2 = _M0FP320qinshoudada666_2dsvg10moonpickle5codec22decode__stream_2einner(data, limits, offset);
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            stream = _ok._0;
          } else {
            const _err = _bind$2;
            _try_err = _err._0;
            break _L$2;
          }
          break _L;
        }
        if (streams_scanned > 0) {
          const _tmp = offset;
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, len - offset | 0);
          const _p = " trailing bytes follow STOP opcode (";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE(_string_builder, _try_err);
          const _p$2 = ")";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          const _tmp$2 = _string_builder.val;
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$3 = "<trailing ";
          _string_builder$2.val = `${_string_builder$2.val}${_p$3}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, len - offset | 0);
          const _p$4 = "B>";
          _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
          _M0MPC15array5Array4pushGlE(findings, new _M0TP320qinshoudada666_2dsvg10moonpickle7scanner7Finding("MPK009", 1, _tmp, "STOP", "Trailing non-Pickle bytes after STOP", _tmp$2, _string_builder$2.val, source_entry));
          raw_score = raw_score + 35 | 0;
          break;
        } else {
          return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle7scanner10ScanReportRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE3Err(_try_err);
        }
      }
      const _bind$2 = _M0FP320qinshoudada666_2dsvg10moonpickle2vm23execute__stream_2einner(stream, limits);
      let exec;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        exec = _ok._0;
      } else {
        return _bind$2;
      }
      streams_scanned = streams_scanned + 1 | 0;
      total_insts = total_insts + stream.instructions.len | 0;
      if (_M0MP320qinshoudada666_2dsvg10moonpickle5codec13DecodedStream19effective__protocol(stream) > max_proto) {
        max_proto = _M0MP320qinshoudada666_2dsvg10moonpickle5codec13DecodedStream19effective__protocol(stream);
      }
      if (exec.cycle_detected) {
        any_cycle = true;
      }
      const found_tensors = _M0FP320qinshoudada666_2dsvg10moonpickle2vm25extract__pytorch__tensors(exec.value);
      const _bind$3 = found_tensors.len;
      const _bind$4 = found_tensors.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$3) {
          const t = _bind$4[_];
          _M0MPC15array5Array4pushGlE(tensors, t);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$5 = exec.events;
      const _bind$6 = _bind$5.len;
      const _bind$7 = _bind$5.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$6) {
          const ev = _bind$7[_];
          const expr_str = _M0MP320qinshoudada666_2dsvg10moonpickle5types5Value24to__python__repr_2einner(ev.expr, 8);
          if (ev.discarded) {
            _M0MPC15array5Array4pushGlE(findings, new _M0TP320qinshoudada666_2dsvg10moonpickle7scanner7Finding("MPK004", 3, ev.offset, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(ev.opcode), "Hidden side-effect call discarded via POP/POP_MARK", "A callable result was computed and immediately popped off the stack so the final return value appears benign (classic CWE-502 stealth payload).", expr_str, source_entry));
            raw_score = raw_score + 85 | 0;
          }
          _L$2: {
            _L$3: {
              const _bind$8 = ev.kind;
              switch (_bind$8.$tag) {
                case 0: {
                  const _GlobalImport = _bind$8;
                  const _module_name = _GlobalImport._0;
                  const _qualname = _GlobalImport._1;
                  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _module_name);
                  const _p = ".";
                  _string_builder.val = `${_string_builder.val}${_p}`;
                  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _qualname);
                  const full = _string_builder.val;
                  if (!_M0MPB3Map8containsGsbE(seen_globals, full)) {
                    _M0MPB3Map3setGsbE(seen_globals, full, true);
                    _M0MPC15array5Array4pushGlE(globals_found, full);
                  }
                  const threat = _M0FP320qinshoudada666_2dsvg10moonpickle7scanner16classify__global(_module_name, _qualname, policy);
                  raw_score = raw_score + _M0FP320qinshoudada666_2dsvg10moonpickle7scanner21emit__global__finding(threat, ev.offset, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(ev.opcode), full, expr_str, source_entry, findings) | 0;
                  break;
                }
                case 5: {
                  const _CallInst = _bind$8;
                  const _module_name$2 = _CallInst._0;
                  const _class_name = _CallInst._1;
                  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _module_name$2);
                  const _p$2 = ".";
                  _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
                  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _class_name);
                  const full$2 = _string_builder$2.val;
                  if (!_M0MPB3Map8containsGsbE(seen_globals, full$2)) {
                    _M0MPB3Map3setGsbE(seen_globals, full$2, true);
                    _M0MPC15array5Array4pushGlE(globals_found, full$2);
                  }
                  const threat$2 = _M0FP320qinshoudada666_2dsvg10moonpickle7scanner16classify__global(_module_name$2, _class_name, policy);
                  raw_score = raw_score + _M0FP320qinshoudada666_2dsvg10moonpickle7scanner21emit__global__finding(threat$2, ev.offset, "INST", full$2, expr_str, source_entry, findings) | 0;
                  break;
                }
                case 1: {
                  _M0MPC15array5Array4pushGlE(findings, new _M0TP320qinshoudada666_2dsvg10moonpickle7scanner7Finding("MPK005", 3, ev.offset, "STACK_GLOBAL", "Dynamic/obfuscated STACK_GLOBAL import", "STACK_GLOBAL received non-literal module or symbol operands constructed at runtime, a high-confidence evasion technique.", expr_str, source_entry));
                  raw_score = raw_score + 85 | 0;
                  break;
                }
                case 8: {
                  const _ExtRegistry = _bind$8;
                  const _code = _ExtRegistry._0;
                  const _tmp$3 = ev.offset;
                  const _tmp$4 = _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(ev.opcode);
                  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                  const _p$3 = "Extension code ";
                  _string_builder$3.val = `${_string_builder$3.val}${_p$3}`;
                  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, _code);
                  const _p$4 = " resolves an external registered callable without naming it in the stream.";
                  _string_builder$3.val = `${_string_builder$3.val}${_p$4}`;
                  _M0MPC15array5Array4pushGlE(findings, new _M0TP320qinshoudada666_2dsvg10moonpickle7scanner7Finding("MPK007", 2, _tmp$3, _tmp$4, "Opaque copyreg extension registry reference", _string_builder$3.val, expr_str, source_entry));
                  raw_score = raw_score + 50 | 0;
                  break;
                }
                case 7: {
                  if (_M0FP320qinshoudada666_2dsvg10moonpickle7scanner21is__suspicious__build(ev.expr, policy)) {
                    _M0MPC15array5Array4pushGlE(findings, new _M0TP320qinshoudada666_2dsvg10moonpickle7scanner7Finding("MPK008", 2, ev.offset, "BUILD", "Suspicious BUILD state overwrite or __setstate__ gadget", "BUILD mutates an object's attributes/state with sensitive dunder keys or an unallowed target type.", expr_str, source_entry));
                    raw_score = raw_score + 55 | 0;
                  }
                  break;
                }
                case 9: {
                  if (!_M0FP320qinshoudada666_2dsvg10moonpickle7scanner19is__allowed__persid(ev.expr, policy)) {
                    _M0MPC15array5Array4pushGlE(findings, new _M0TP320qinshoudada666_2dsvg10moonpickle7scanner7Finding("MPK010", 1, ev.offset, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(ev.opcode), "Unrecognized persistent ID hook (PERSID/BINPERSID)", "Stream invokes custom persistent_load() callback outside recognized PyTorch tensor storage format.", expr_str, source_entry));
                    raw_score = raw_score + 30 | 0;
                  }
                  break;
                }
                case 2: {
                  break _L$3;
                }
                case 3: {
                  break _L$3;
                }
                case 4: {
                  break _L$3;
                }
                case 6: {
                  break _L$3;
                }
              }
              break _L$2;
            }
            if (_M0FP320qinshoudada666_2dsvg10moonpickle7scanner22has__dynamic__callable(ev.expr)) {
              const _tmp$3 = ev.offset;
              const _tmp$4 = _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(ev.opcode);
              const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p = "Dynamic callable chain invoked via ";
              _string_builder.val = `${_string_builder.val}${_p}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0MP320qinshoudada666_2dsvg10moonpickle5types6Opcode4name(ev.opcode));
              _M0MPC15array5Array4pushGlE(findings, new _M0TP320qinshoudada666_2dsvg10moonpickle7scanner7Finding("MPK002", 3, _tmp$3, _tmp$4, _string_builder.val, "The callee is itself produced by another call/gadget (e.g., getattr/attrgetter/partial), enabling indirect arbitrary code execution.", expr_str, source_entry));
              raw_score = raw_score + 85 | 0;
            }
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      offset = offset + stream.bytes_consumed | 0;
      continue;
    } else {
      break;
    }
  }
  const risk_score = raw_score > 100 ? 100 : raw_score;
  const verdict = _M0FP320qinshoudada666_2dsvg10moonpickle7scanner16compute__verdict(findings, risk_score);
  return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle7scanner10ScanReportRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(new _M0TP320qinshoudada666_2dsvg10moonpickle7scanner10ScanReport(verdict, risk_score, max_proto, false, streams_scanned, total_insts, any_cycle, globals_found, findings, tensors));
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7scanner18scan__zip__archive(data, policy, limits) {
  const _bind = _M0FP320qinshoudada666_2dsvg10moonpickle7archive10parse__zip(data);
  let zip;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    zip = _ok._0;
  } else {
    return _bind;
  }
  const findings = new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle7scanner7FindingE([], 0);
  const globals_found = new _M0TPB5ArrayGsE([], 0);
  const _bind$2 = [];
  const seen_globals = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$2, 0, 0), undefined);
  const tensors = new _M0TPB5ArrayGRP320qinshoudada666_2dsvg10moonpickle2vm16TensorDescriptorE([], 0);
  let max_proto = 0;
  let total_insts = 0;
  let streams_scanned = 0;
  let any_cycle = false;
  let raw_score = 0;
  const _bind$3 = zip.anomalies;
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$4) {
      const anomaly = _bind$5[_];
      _M0MPC15array5Array4pushGlE(findings, new _M0TP320qinshoudada666_2dsvg10moonpickle7scanner7Finding("MPK010", 2, 0, "ZIP", "ZIP archive structural anomaly", anomaly, "<zip>", "<archive>"));
      raw_score = raw_score + 45 | 0;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const pkl_entries = _M0MP320qinshoudada666_2dsvg10moonpickle7archive10ZipArchive15pickle__entries(zip);
  const _bind$6 = pkl_entries.len;
  const _bind$7 = pkl_entries.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$6) {
      const entry = _bind$7[_];
      _L: {
        if (entry.compression_method !== 0) {
          const _tmp$3 = entry.local_header_offset;
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "Entry '";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, entry.name);
          const _p$2 = "' uses compression method ";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, entry.compression_method);
          const _p$3 = "; decompress before scanning.";
          _string_builder.val = `${_string_builder.val}${_p$3}`;
          _M0MPC15array5Array4pushGlE(findings, new _M0TP320qinshoudada666_2dsvg10moonpickle7scanner7Finding("MPK010", 1, _tmp$3, "ZIP", "Compressed Pickle entry in archive", _string_builder.val, entry.name, entry.name));
          raw_score = raw_score + 25 | 0;
          break _L;
        }
        const _bind$8 = _M0MP320qinshoudada666_2dsvg10moonpickle7archive8ZipEntry12read__stored(entry, data);
        let payload;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          payload = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0FP320qinshoudada666_2dsvg10moonpickle7scanner27scan__pickle__bytes_2einner(payload, policy, limits, entry.name);
        let sub;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          sub = _ok._0;
        } else {
          return _bind$9;
        }
        if (sub.protocol > max_proto) {
          max_proto = sub.protocol;
        }
        total_insts = total_insts + sub.instruction_count | 0;
        streams_scanned = streams_scanned + sub.streams_scanned | 0;
        if (sub.cycle_detected) {
          any_cycle = true;
        }
        raw_score = raw_score + sub.risk_score | 0;
        const _bind$10 = sub.globals_found;
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$3 = 0;
        while (true) {
          const _$2 = _tmp$3;
          if (_$2 < _bind$11) {
            const g = _bind$12[_$2];
            if (!_M0MPB3Map8containsGsbE(seen_globals, g)) {
              _M0MPB3Map3setGsbE(seen_globals, g, true);
              _M0MPC15array5Array4pushGlE(globals_found, g);
            }
            _tmp$3 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$13 = sub.findings;
        const _bind$14 = _bind$13.len;
        const _bind$15 = _bind$13.buf;
        let _tmp$4 = 0;
        while (true) {
          const _$2 = _tmp$4;
          if (_$2 < _bind$14) {
            const f = _bind$15[_$2];
            _M0MPC15array5Array4pushGlE(findings, f);
            _tmp$4 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$16 = sub.tensors;
        const _bind$17 = _bind$16.len;
        const _bind$18 = _bind$16.buf;
        let _tmp$5 = 0;
        while (true) {
          const _$2 = _tmp$5;
          if (_$2 < _bind$17) {
            const t = _bind$18[_$2];
            _M0MPC15array5Array4pushGlE(tensors, t);
            _tmp$5 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break _L;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const risk_score = raw_score > 100 ? 100 : raw_score;
  const verdict = _M0FP320qinshoudada666_2dsvg10moonpickle7scanner16compute__verdict(findings, risk_score);
  return new _M0DTPC16result6ResultGRP320qinshoudada666_2dsvg10moonpickle7scanner10ScanReportRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(new _M0TP320qinshoudada666_2dsvg10moonpickle7scanner10ScanReport(verdict, risk_score, max_proto, true, streams_scanned, total_insts, any_cycle, globals_found, findings, tensors));
}
function _M0FP320qinshoudada666_2dsvg10moonpickle7scanner12scan_2einner(data, policy, limits) {
  return _M0FP320qinshoudada666_2dsvg10moonpickle7archive7is__zip(data) ? _M0FP320qinshoudada666_2dsvg10moonpickle7scanner18scan__zip__archive(data, policy, limits) : _M0FP320qinshoudada666_2dsvg10moonpickle7scanner27scan__pickle__bytes_2einner(data, policy, limits, "<stream>");
}
function _M0MP320qinshoudada666_2dsvg10moonpickle7scanner10ScanReport15to__json__value(self) {
  const findings_json = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  const _bind = self.findings;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const f = _bind$3[_];
      const _p = f.rule_id;
      const _tmp$2 = { _0: "rule_id", _1: new _M0DTPC14json4Json6String(_p) };
      const _p$2 = _M0MP320qinshoudada666_2dsvg10moonpickle7scanner8Severity7as__str(f.severity);
      const _tmp$3 = { _0: "severity", _1: new _M0DTPC14json4Json6String(_p$2) };
      const _p$3 = f.offset + 0;
      const _p$4 = undefined;
      const _tmp$4 = { _0: "offset", _1: new _M0DTPC14json4Json6Number(_p$3, _p$4) };
      const _p$5 = f.opcode;
      const _tmp$5 = { _0: "opcode", _1: new _M0DTPC14json4Json6String(_p$5) };
      const _p$6 = f.title;
      const _tmp$6 = { _0: "title", _1: new _M0DTPC14json4Json6String(_p$6) };
      const _p$7 = f.detail;
      const _tmp$7 = { _0: "detail", _1: new _M0DTPC14json4Json6String(_p$7) };
      const _p$8 = f.expression;
      const _tmp$8 = { _0: "expression", _1: new _M0DTPC14json4Json6String(_p$8) };
      const _p$9 = f.source_entry;
      const _bind$4 = [_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, { _0: "source_entry", _1: new _M0DTPC14json4Json6String(_p$9) }];
      const _p$10 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 8), undefined);
      _M0MPC15array5Array4pushGlE(findings_json, new _M0DTPC14json4Json6Object(_p$10));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const tensors_json = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  const _bind$4 = self.tensors;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const t = _bind$6[_];
      _M0MPC15array5Array4pushGlE(tensors_json, _M0IP320qinshoudada666_2dsvg10moonpickle2vm16TensorDescriptorPC14json6ToJson8to__json(t));
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p = _M0MP320qinshoudada666_2dsvg10moonpickle7scanner7Verdict7as__str(self.verdict);
  const _tmp$3 = { _0: "verdict", _1: new _M0DTPC14json4Json6String(_p) };
  const _p$2 = self.risk_score + 0;
  const _p$3 = undefined;
  const _tmp$4 = { _0: "risk_score", _1: new _M0DTPC14json4Json6Number(_p$2, _p$3) };
  const _p$4 = self.protocol + 0;
  const _p$5 = undefined;
  const _tmp$5 = { _0: "protocol", _1: new _M0DTPC14json4Json6Number(_p$4, _p$5) };
  const _p$6 = self.is_archive;
  const _tmp$6 = { _0: "is_archive", _1: _p$6 ? _M0DTPC14json4Json4True__ : _M0DTPC14json4Json5False__ };
  const _p$7 = self.streams_scanned + 0;
  const _p$8 = undefined;
  const _tmp$7 = { _0: "streams_scanned", _1: new _M0DTPC14json4Json6Number(_p$7, _p$8) };
  const _p$9 = self.instruction_count + 0;
  const _p$10 = undefined;
  const _tmp$8 = { _0: "instruction_count", _1: new _M0DTPC14json4Json6Number(_p$9, _p$10) };
  const _p$11 = self.cycle_detected;
  const _tmp$9 = { _0: "cycle_detected", _1: _p$11 ? _M0DTPC14json4Json4True__ : _M0DTPC14json4Json5False__ };
  const _p$12 = self.globals_found;
  const _p$13 = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(_p$12.len);
  const _p$14 = _p$12.len;
  const _p$15 = _p$12.buf;
  let _tmp$10 = 0;
  while (true) {
    const _p$16 = _tmp$10;
    if (_p$16 < _p$14) {
      const _p$17 = _p$15[_p$16];
      const _p$18 = new _M0DTPC14json4Json6String(_p$17);
      _p$13.buf[_p$16] = _p$18;
      _tmp$10 = _p$16 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$16 = _p$13;
  const _bind$7 = [_tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, { _0: "globals_found", _1: new _M0DTPC14json4Json5Array(_p$16) }, { _0: "findings", _1: new _M0DTPC14json4Json5Array(findings_json) }, { _0: "tensors", _1: new _M0DTPC14json4Json5Array(tensors_json) }];
  const _p$17 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$7, 0, 10), undefined);
  return new _M0DTPC14json4Json6Object(_p$17);
}
function _M0FP220qinshoudada666_2dsvg10moonpickle19disassemble_2einner(data, limits) {
  const _bind = _M0FP320qinshoudada666_2dsvg10moonpickle5codec22decode__stream_2einner(data, limits, 0);
  let _tmp;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _tmp = _ok._0;
  } else {
    return _bind;
  }
  return new _M0DTPC16result6ResultGsRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE2Ok(_M0FP320qinshoudada666_2dsvg10moonpickle5codec11disassemble(_tmp));
}
function _M0FP220qinshoudada666_2dsvg10moonpickle12scan_2einner(data, policy, limits) {
  return _M0FP320qinshoudada666_2dsvg10moonpickle7scanner12scan_2einner(data, policy, limits);
}
function _M0FP320qinshoudada666_2dsvg10moonpickle9wasm__api17parse__hex__bytes(hex) {
  const nibbles = new _M0TPB5ArrayGiE([], 0);
  const _bind = hex.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      _L: {
        const ch = i >>> 0 < hex.length ? hex.charCodeAt(i) : $oob();
        if (ch === 32 || (ch === 10 || (ch === 13 || ch === 9))) {
          break _L;
        }
        let v;
        if (ch >= 48 && ch <= 57) {
          v = ch - 48 | 0;
        } else {
          if (ch >= 97 && ch <= 102) {
            v = (ch - 97 | 0) + 10 | 0;
          } else {
            if (ch >= 65 && ch <= 70) {
              v = (ch - 65 | 0) + 10 | 0;
            } else {
              return undefined;
            }
          }
        }
        _M0MPC15array5Array4pushGiE(nibbles, v);
        break _L;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if ((nibbles.len % 2 | 0) !== 0) {
    return undefined;
  }
  const out = new _M0TPB5ArrayGyE(new Uint8Array([]), 0);
  let i = 0;
  while (true) {
    if (i < nibbles.len) {
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= nibbles.len) {
        $panic();
      }
      const _tmp$2 = nibbles.buf[_bind$2] << 4;
      const _bind$3 = i + 1 | 0;
      if (_bind$3 < 0 || _bind$3 >= nibbles.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGyE(out, (_tmp$2 | nibbles.buf[_bind$3]) & 255);
      i = i + 2 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MPC15bytes5Bytes11from__array(new _M0TPB9ArrayViewGyE(out.buf, 0, out.len));
}
function _M0FP320qinshoudada666_2dsvg10moonpickle9wasm__api21moonpickle__scan__hex(hex_input, policy_name) {
  const _bind = _M0FP320qinshoudada666_2dsvg10moonpickle9wasm__api17parse__hex__bytes(hex_input);
  let bytes;
  if (_bind === undefined) {
    return "{\"error\":\"invalid hex input\"}";
  } else {
    const _Some = _bind;
    bytes = _Some;
  }
  let policy;
  switch (policy_name) {
    case "strict": {
      policy = _M0DTP320qinshoudada666_2dsvg10moonpickle7scanner6Policy10StrictData__;
      break;
    }
    case "numpy": {
      policy = _M0DTP320qinshoudada666_2dsvg10moonpickle7scanner6Policy9NumPySafe__;
      break;
    }
    default: {
      policy = _M0DTP320qinshoudada666_2dsvg10moonpickle7scanner6Policy11PyTorchSafe__;
    }
  }
  let report;
  let _try_err;
  _L: {
    _L$2: {
      const _bind$2 = _M0FP220qinshoudada666_2dsvg10moonpickle12scan_2einner(new _M0TPC15bytes9BytesView(bytes, 0, bytes.length), policy, _M0MP320qinshoudada666_2dsvg10moonpickle5types12DecodeLimits6strictN6recordS2702);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        report = _ok._0;
      } else {
        const _err = _bind$2;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    const _p = _M0IP016_24default__implPB4Show10to__stringGRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE(_try_err);
    const _bind$2 = [{ _0: "error", _1: new _M0DTPC14json4Json6String(_p) }];
    const _p$2 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$2, 0, 1), undefined);
    return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(_p$2), false, 0, undefined);
  }
  return _M0MPC14json4Json17stringify_2einner(_M0MP320qinshoudada666_2dsvg10moonpickle7scanner10ScanReport15to__json__value(report), false, 0, undefined);
}
function _M0FP320qinshoudada666_2dsvg10moonpickle9wasm__api28moonpickle__disassemble__hex(hex_input) {
  const _bind = _M0FP320qinshoudada666_2dsvg10moonpickle9wasm__api17parse__hex__bytes(hex_input);
  let bytes;
  if (_bind === undefined) {
    return "ERROR: invalid hex input";
  } else {
    const _Some = _bind;
    bytes = _Some;
  }
  let _try_err;
  _L: {
    const _bind$2 = _M0FP220qinshoudada666_2dsvg10moonpickle19disassemble_2einner(new _M0TPC15bytes9BytesView(bytes, 0, bytes.length), _M0MP320qinshoudada666_2dsvg10moonpickle5types12DecodeLimits6strictN6recordS2702);
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      return _ok._0;
    } else {
      const _err = _bind$2;
      _try_err = _err._0;
      break _L;
    }
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "ERROR: ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGRP320qinshoudada666_2dsvg10moonpickle5types11PickleErrorE(_string_builder, _try_err);
  return _string_builder.val;
}
export { _M0FP320qinshoudada666_2dsvg10moonpickle9wasm__api21moonpickle__scan__hex as moonpickle_scan_hex, _M0FP320qinshoudada666_2dsvg10moonpickle9wasm__api28moonpickle__disassemble__hex as moonpickle_disassemble_hex }
