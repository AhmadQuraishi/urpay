// @flow
import {Buffer} from 'buffer';
// import QRCode from 'qrcode';

// Final Buff Obj
let finalBuf = null;

// CAlcualtion for each value in the Taged list
function getTlvForValue(tagNum: number, tagValue: string) {
  var tagNumBuf = Buffer.from([tagNum], 'utf8');
  var tagValueLenBuf = Buffer.from([tagValue.length], 'utf8');
  var tagValueBuf = Buffer.from(tagValue, 'utf8');

  var arrBuff = [tagNumBuf, tagValueLenBuf, tagValueBuf];
  return Buffer.concat(arrBuff);
}

// Concat and get final buf
function setFinalBuf(obj) {
  let tagsBufs = [];
  for (var i = 0; i < Object.keys(obj).length; i++) {
    let key = Object.keys(obj)[i];
    tagsBufs.push(getTlvForValue(String(i + 1), obj[key]));
  }
  finalBuf = Buffer.concat(tagsBufs);
}

// Hex String
exports.toHex = function (obj) {
  if (!obj) {
    return null;
  }
  setFinalBuf(obj);
  return finalBuf.toString('hex');
};

// Base64 String
exports.toBase64 = function (obj) {
  if (!obj) {
    return null;
  }
  setFinalBuf(obj);
  return finalBuf.toString('base64');
};

// Base64 String
exports.toPDF = function (pdf: string) {
  return `data:application/pdf;base64,${pdf}`;
};
// exports.toQrCode = async function (obj) {
//   if (!obj) return null;
//   const base64 = exports.toBase64(obj);
//   let qr = await QRCode.toDataURL(base64).then((resolve, reject) => {});
//   return new Promise((res, rej) => {
//     res(qr);
//   });
// };
