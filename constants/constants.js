module.exports = {
  getInfo: { code: 200, status: 'success' },
  postInfo: { code: 201, status: 'created' },
  putInfo: { code: 200, status: 'updated' },
  deleteInfo: { code: 204, status: 'deleted' },
  unauthorized: { code: 401, status: 'error' },
  failure: { code: 404, status: 'error' }
};