// DATABASE
const Records = [
    {
        id: 1,
        name: "Book 1"
    },
    {
        id: 2,
        name: "Book 2"
    },
    {
        id: 3,
        name: "Book 3"
    }
]


const Service = {
    getAll: async () => {
        // Connection sa DB or ibang api
        // Select query sa DB or ibang api
        const result = Records;


        return result;
    },

    getById: async (id) => {
        // Connection sa DB or ibang api
        // Select query sa DB or ibang api
        console.log("Records", Records);

        const result = Records.find((record) => String(record.id) === String(id));

        console.log("result", result)

        return result;

    },

    create: async (data) => {
        const record = {
            ...data,
            id: Records.length + 1
        }

        Records.push(record);

        return record;
    },

    update: async (id, data) => {
        const record = {
            id: Number(id),
            ...data,
        }
        const index = Records.findIndex((record) => String(record.id) === String(id));

        Records[index] = record;

        return record;
    },

    delete: async (id) => {
        const index = Records.findIndex((record) => String(record.id) === String(id));
        const record = Records.find((record) => String(record.id) === String(id));
        
        Records.splice(index, 1);

        return record;
    }

}


module.exports = Service;