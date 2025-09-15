// src/transactions/transactions.controller.ts
import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

@Controller('transactions')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class TransactionsController {
  @Get('all')
  @Roles('admin') // ✅ only admin can access
  findAll() {
    return { message: 'This route is only for admins' };
  }

  @Get('school')
  @Roles('school', 'admin') // ✅ school + admin allowed
  findBySchool() {
    return { message: 'School transactions' };
  }
}
