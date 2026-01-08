const { Pool } = require('pg');
const DbConfig = {
    user: 'postgres',
    host: 'localhost',
    database: 'zombieplus',
    password: 'pwd123',
    port: 5432,
};

export async function executeQuery(query, params = []) {
    const pool = new Pool(DbConfig);
    const client = await pool.connect();
    try {
        const result = await client.query(query, params);
        return result.rows;
    } catch (error) {
        console.error('Erro ao executar a consulta:', error);
        throw error;
    } finally {
        client.release();
        await pool.end();
    }
}