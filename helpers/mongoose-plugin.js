export const addCommonVirtuals = (schema) => {

  schema.virtual('id').get(function () {
    return this._id.toHexString();
  });

  schema.set('toJSON', {
    virtuals: true,

    transform: function (doc, ret) {

      delete ret._id;
      delete ret.__v;
      delete ret.password;

      return ret;
    },
  });

};