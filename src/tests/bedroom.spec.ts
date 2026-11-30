import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { app } from '../server'; // super test démarre le serveur pour nous par magie! (<3)

describe('POST /api/bedroom/create', () => {
  it('retourne 401 si personne est connecté', async () => {
    const response = await request(app)
      .post('/api/bedroom/create')
      .send({ id: '5a50beb9-4cd9-44fd-bff6-32f572c0818a', 
              bedroomNumber: 1, 
              bedroomType: 'e4a69c28-98e2-4f76-bc30-74e768b35541' , 
              description: 'une chambre de est', 
              nbMaxClients: 4, 
              sizeInMeterSquare: 28, 
              bed1: '9c2a474d-a5bf-4f18-8af2-4f9c4af7b581', 
              bed2: '9c2a474d-a5bf-4f18-8af2-4f9c4af7b581', 
              price: 225, 
              hotelName: 'hotel', 
              created_at: '2026-11-15 14:23:32', 
              updated_at: '2026-11-15 14:23:32'
            })
      .expect(401);
    assert.equal(response.body.error, "Vous devez être connecté pour exécuter cette action");
  });
});


