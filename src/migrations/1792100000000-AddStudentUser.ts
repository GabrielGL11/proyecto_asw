import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddStudentUser1792100000000 implements MigrationInterface {
  name = 'AddStudentUser1792100000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('ALTER TABLE "students" ADD "userId" integer');
    await queryRunner.query('ALTER TABLE "students" ADD CONSTRAINT "UQ_students_userId" UNIQUE ("userId")');
    await queryRunner.query(
      'ALTER TABLE "students" ADD CONSTRAINT "FK_students_userId" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL',
    );
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('ALTER TABLE "students" DROP COLUMN "userId"');
  }
}
