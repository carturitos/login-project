import { Test, TestingModule } from "@nestjs/testing";
import { AuthService } from "./auth.service.js";
import { DatabaseService } from "../database/database.service.js";
import { JwtService } from "@nestjs/jwt";
import {  NotFoundException } from "@nestjs/common"; 

describe('AuthService', () => {
  let service: AuthService;
  const query = vi.fn();

  beforeEach(async () => {
    query.mockReset();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: DatabaseService, useValue: { query } },
        { provide: JwtService, useValue: { signAsync: vi.fn() } }
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('returns the user when it exists', async () => {
    query.mockResolvedValueOnce({ 
      rows: [{ id: 1, email: 'a@b.com', nombre_usuario: 'user' }],
    });

    const result = await service.getMe(1);
    expect(result).toEqual({ id: 1, email: 'a@b.com', nombre_usuario: 'user' });
    expect(query).toHaveBeenCalledWith(expect.stringContaining('FROM usuarios'), [1]);
  });

  it('throws NotFoundException when user does not exist', async () => {
    query.mockResolvedValueOnce({ rows: [] });
    await expect(service.getMe(1)).rejects.toThrow(NotFoundException);
  });
});
