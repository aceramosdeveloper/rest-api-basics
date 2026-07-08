require('dotenv').config();

const Platform = require('../../../../services/platform');

const Service = {
    getAll: async () => {
        var access = await Platform.v2.login(process.env.PLATFORM_ENCODEDCREDENTIALS);
        var records = await Platform.v2.customMethods("record", "GET", access.JWT, {
            object: "WV_objCustomer",
            fields: "id,name"
        }, null );

        return records;
    },

    getById: async (id) => {

    },

    create: async (data) => {
        var access = await Platform.v2.login(process.env.PLATFORM_ENCODEDCREDENTIALS);
        var records = await Platform.v2.customMethods("record", "POST", access.JWT, {
            object: "WV_objCustomer",
        }, data);

        return records;
    },

    update: async (id, data) => {
        var access = await Platform.v2.login(process.env.PLATFORM_ENCODEDCREDENTIALS);
        var records = await Platform.v2.customMethods("record", "PUT", access.JWT, {
            id: id,
            object: "WV_objCustomer",
        }, data);

        return records;
    },

    delete: async (id) => {
       var access = await Platform.v2.login(process.env.PLATFORM_ENCODEDCREDENTIALS);
        var records = await Platform.v2.customMethods("record", "DELETE", access.JWT, {
            id: id,
            object: "WV_objCustomer",
        }, null);

        return records;
    }

}


module.exports = Service;