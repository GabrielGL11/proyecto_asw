import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddDocumentFile1792200000000 implements MigrationInterface {
  name = 'AddDocumentFile1792200000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('ALTER TABLE "documents" ADD "file" bytea');
    await queryRunner.query('ALTER TABLE "documents" ADD "fileType" character varying');
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('ALTER TABLE "documents" DROP COLUMN "fileType"');
    await queryRunner.query('ALTER TABLE "documents" DROP COLUMN "file"');
  }
}
