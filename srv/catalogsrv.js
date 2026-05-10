const cds = require('@sap/cds');
const { SELECT, INSERT, UPDATE, DELETE } = require('@sap/cds/lib/ql/cds-ql');
const { results } = require('@sap/cds/lib/utils/cds-utils');
const {Books} = cds.entities;

module.exports = srv => {
    const db =cds.db;

    //READ
    srv.on('READ','BooksSet', async(req, resp) => {
        let query = SELECT.from(Books).where({ID: req.data.ID})
        if(req.data.ID === '' || req.data.ID=== undefined) {
            query = SELECT.from(Books)
        }
        let results = [];
        results = await db.run([
            query
        ]);

        return results;
    });

    //CREATE
    /*srv.on('CREATE','BooksSet', async(req, resp) => {
        let results = [];
        results = await db.run([
            INSERT.into(Books).entries(req.data)
        ])
        .then((resolve, response) => {
            if(resolve) {
                return req.data;
            } else {
                return req.error(400, "Failed to create.");
            }
        })
        .catch(err => {
            return req.error(500,'Server Denied, Try Again' + err.toString());
        })

        return results;
    });*/

    //UPDATE
    srv.on('UPDATE','BooksSet', async(req, resp) => {
        let results = [];
        results = await db.run([
            UPDATE(Books).set(req.data).where({ID: req.data.ID})
        ])
        .then((resolve, response) => {
            if(resolve) {
                return req.data;
            } else {
                return req.error(400, "Failed to Update.");
            }
        })
        .catch(err => {
            return req.error(500,'Server Denied, Try Again' + err.toString());
        })

        return results;
    });

    //DELETE
    srv.on('DELETE','BooksSet', async(req, resp) => {
        let results = [];
        return results = await db.run([
            DELETE.from(Books).where({ID: req.data.ID})
        ])
        .then((resolve, response) => {
            if(resolve) {
                return req.data;
            } else {
                return req.error(400, "Failed to Delete.");
            }
        })
        .catch(err => {
            return req.error(500,'Server Denied, Try Again' + err.toString());
        })
    });

    //CREATE using Before
    srv.before('CREATE','Books', async(req, resp) => {
        console.log('Before',req.data)
        if(req.data.price <= 0) {
            req.error(400, 'Price can not be negative.');
        }
        /*let results = [];
        results = await db.run([
            INSERT.into(Books).entries(req.data)
        ])
        .then((resolve, response) => {
            if(resolve) {
                return req.data;
            } else {
                return req.error(400, "Failed to create.");
            }
        })
        .catch(err => {
            return req.error(500,'Server Denied, Try Again' + err.toString());
        })

        return results;*/
    });

    /*just to chec git commit*/

}