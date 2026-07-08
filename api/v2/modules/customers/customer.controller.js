const Service = require('./customer.service');

const module_name = 'customer';

const Controller = {
    getAll: async (request, response) => {
        const records = await Service.getAll();

        return response.json({
            message: `Endpoint para makuha lahat ng mga ${module_name}`,
            records: records
        })
    },

    getById: async (request, response) => {
        const record = await Service.getById(request.params.id);

        return response.json({
            message: `Endpoint para makuha ${module_name} per id`,
            record: record
        })
    },

    create: async (request, response) => {
        const data = request.body;
        
        const record = await Service.create(data);

        return response.json({
            message: `Endpoint para makagawa ng ${module_name}`,
            record: record
        })
    },

    update: async (request, response) => {
        const id = request.params.id;
        const data = request.body;
        
        const record = await Service.update(id, data);

        return response.json({
            message: `Endpoint para mag update ng ${module_name} na id ay ${id}`,
            record: record
        })
    },

    delete: async (request, response) => {
        const id = request.params.id;

        const record = await Service.delete(id);

        return response.json({
            message: `Endpoint para mag delete ng ${module_name}`,
            record: record
        })
    },
}


module.exports = Controller;
