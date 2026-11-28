const client = require("../config/db.config");

exports.getEmployees = async (req, res) => {
  try {
    // let query = `select * from employees`
    let query = `select e.id, e.ename, e.email, e.salary, d.id as department_id, d.department_name
                      from employees e inner join department d
                      on e.department_id = d.id`

    const {search, ename, email, salary, sort, by='asc'} = req.query;
    
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    let condition = [];
    let value = []
    let index = 1;

    if(search){
      condition.push((`e.ename ilike $${index} or e.email ilike $${index}`))
      value.push(`%${search}%`)
      index++;
    }
    if(ename){
      condition.push(`e.ename = $${index}`)
      value.push(ename)
      index++;
    }
    if(email){
      condition.push(`e.email = $${index}`)
      value.push(email)
      index++;
    }
    if(salary){
      condition.push(`e.salary = $${index}`)
      value.push(salary)
      index++;
    }
    if(condition.length>0){
      query += ` where `+ condition.join(" and ")
    }

    let countQuery = `select count(*) from employees e inner join department d 
    on e.department_id = d.id 
    ${condition.length > 0 ? 'where '+ condition.join(" AND ") : ""}`
    
    const countValues = [...value];
    
    if(sort){
      query += ` order by e.${sort} ${by}`
    }
    if(limit){
      query += ` limit $${index}`
      value.push(limit)
      index++;
    }
    if(offset){
      query += ` offset $${index}`
      value.push(offset)
      index++
    }
    
    const result = await client.query(
     query,value
    );

    const totalCount = await client.query(
      countQuery,countValues
    );

    let pagination = {
      total_records : totalCount.rows[0].count,
      page : page,
      limit : limit,
      total_page : Math.ceil(totalCount.rows[0].count/limit)
    };

    const finalRes = result.rows.map((emp)=>{      
      return {
        id: emp.id,
        ename: emp.ename,
        email: emp.email,
        salary: emp.salary,
        department: {
            id: emp.department_id,
            name: emp.department_name
        }
      } 
    })

    res.status(200).json({
      data:finalRes,
      pagination:pagination,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Error fetching employees",
    });
  }
};

exports.createEmployees = async (req, res) => {
  try {
    const { ename, email, salary, department_id } = req.body;
    const params= [ename, email, salary, department_id];
    const query = `
      INSERT INTO employees(ename, email, salary, department_id)
      VALUES($1, $2, $3, $4)
      RETURNING *;
   `;
    const result = await client.query(
      query,params
    );
    
    res.status(200).json({
      message: "Employee Created Successfully",
      employee: result.rows[0]
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Error creating employee",
    });
  }
};

exports.updateEmployees = async (req, res) => {
  try {
    const id = req.params.id;
    const { ename, email, salary, department_id } = req.body;
    const params= [ename,email,salary, department_id];
    
    const query = `
      update employees
      set ename=$1, email=$2, salary=$3, department_id=$4
      where id=${id}
      RETURNING *;
    `;
    
    const result = await client.query(
      query,params
    );
    
    res.status(200).json({
      message: "Employee updated Successfully",
      employee: result.rows[0]
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Error updating employee",
    });
  }
};

exports.deleteEmployees = async (req, res) => {
  try {
    const id = req.params.id;    
    const query = `
      delete from employees
      where id= $1
      RETURNING *;
    `;
    
    const result = await client.query(
      query,[id]
    );
    
    res.status(200).json({
      message: "Employee deleted Successfully",
      employee: result.rows[0]
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Error deleting employee",
    });
  }
};

exports.getEmployeeById = async (req, res)=>{
  try{
    const id = req.params.id;
    const query = `
      select * from employees
      where id=$1
    `
    const result = await client.query(query,[id]);
    res.status(200).json({
      status: true,
      message: "Employee fetched by ID",
      employee: result.rows[0]
    })
  } catch{
    res.status(500).json({
      status: false,
      message: "Error on fetching"
    })
  }
}