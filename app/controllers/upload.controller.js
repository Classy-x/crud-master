const client = require("../config/db.config");

exports.uploadFile = async (req, res)=>{
    try{
        const { name } = req.body;
        const { path, size } = req.file;

        const query = `insert into fileUpload(doc_name, doc_path, doc_size)
                        values($1, $2, $3) returning *`;

        const result = await client.query(query,[name, path, size]);

        res.status(200).json({
            message : "file uploaded successfully",
            data : result.rows[0]
        })
    }catch(error){
        res.status(500).json({
            message : "Internal server error",
            error : error
        })
    }
}