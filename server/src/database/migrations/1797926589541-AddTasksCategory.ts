import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddTasksCategory1797926589541 implements MigrationInterface {
  name = 'AddTasksCategory1797926589541';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "task_categories" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, CONSTRAINT "UQ_314405f9b5865b703de1d7617c6" UNIQUE ("name"), CONSTRAINT "PK_40776b70c03a33e93c8c0165f87" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(`ALTER TABLE "tasks" ADD "category_id" integer`);
    await queryRunner.query(
      `ALTER TABLE "tasks" ADD CONSTRAINT "FK_d94d89c9ec19bc4470e3368c905" FOREIGN KEY ("category_id") REFERENCES "task_categories"("id") ON DELETE SET NULL ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "tasks" DROP CONSTRAINT "FK_d94d89c9ec19bc4470e3368c905"`,
    );
    await queryRunner.query(`ALTER TABLE "tasks" DROP COLUMN "category_id"`);
    await queryRunner.query(`DROP TABLE "task_categories"`);
  }
}
