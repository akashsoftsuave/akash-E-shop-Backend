// This file used to update the api response in a standard format

exports.responseHandler = (res, info, data, responseMsg = '', error = {}) => {
  return res.status(info.code).json({
    info: {
      code: info.code,
      status: info.status,
    },
    data,
    responseMsg: responseMsg,
    error
  });
};

