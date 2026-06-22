import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class AuthService {
  private readonly authServiceUrl = process.env.AUTH_SERVICE_URL || 'http://localhost:3001';

  async validateToken(token: string): Promise<any> {
    try {
      const query = `
        query {
          validateToken(token: "${token}") {
            id
            email
            createdAt
            updatedAt
          }
        }
      `;

      const response = await axios.post(`${this.authServiceUrl}/graphql`, {
        query,
      });

      if (response.data.errors) {
        throw new Error(response.data.errors[0].message);
      }

      return response.data.data.validateToken;
    } catch (error) {
      throw new Error(`Token validation failed: ${error.message}`);
    }
  }
}
