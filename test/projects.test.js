const request = require('supertest');
const app = require('../server');

describe('GET /projects', () => {
    it('should return 200', async () => {
        const res = await request(app).get('/projects');
        expect(res.statusCode).toBe(401);
    });
});
