import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CoursesModule } from './courses/courses.module';
import { CoursesService } from './courses/courses.service';
import { CursoModule } from './curso/curso.module';


@Module({
  imports: [CoursesModule, CursoModule],
  controllers: [AppController],
  providers: [AppService, CoursesService],
})
export class AppModule {}
