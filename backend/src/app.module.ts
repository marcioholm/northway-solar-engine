import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { clientIp } from './common/utils/client-ip.util';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduleModule } from '@nestjs/schedule';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { InventoryModule } from './modules/inventory/inventory.module';
import { IrradiationModule } from './modules/irradiation/irradiation.module';
import { SolarEngineModule } from './modules/solar-engine/solar-engine.module';
import { CompaniesModule } from './modules/companies/companies.module';
import { ProposalsModule } from './modules/proposals/proposals.module';
import { UsersModule } from './modules/users/users.module';
import { LeadsModule } from './modules/leads/leads.module';
import { TimelineModule } from './modules/timeline/timeline.module';
import { TasksModule } from './modules/tasks/tasks.module';
import { CrmDashboardModule } from './modules/crm-dashboard/crm-dashboard.module';
import { SupabaseModule } from './supabase/supabase.module';
import { SolarProjectModule } from './modules/solar-project/solar-project.module';
import { CatalogModule } from './modules/catalog/catalog.module';
import { PricingEngineModule } from './modules/pricing-engine/pricing-engine.module';
import { ProposalTrackingModule } from './modules/proposal-tracking/proposal-tracking.module';
import { WhatsappModule } from './modules/whatsapp/whatsapp.module';
import { MetaAdsModule } from './modules/meta-ads/meta-ads.module';
import { ProjectsModule } from './modules/projects/projects.module';
import { IntelligenceModule } from './modules/intelligence/intelligence.module';
import { FinanceModule } from './modules/finance/finance.module';
import { TeamsModule } from './modules/teams/teams.module';
import { TeamModule } from './modules/team/team.module';
import { ProposalSettingsModule } from './modules/proposal-settings/proposal-settings.module';
import { GeoModule } from './modules/geo/geo.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ScheduleModule.forRoot(),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        url: configService.get('DATABASE_URL'),
        autoLoadEntities: true,
        // O esquema vem de backend/migrations. Só ligue em banco descartável.
        synchronize: configService.get('DB_SYNCHRONIZE') === 'true',
        ssl:
          configService.get('DB_SSL') === 'false'
            ? false
            : { rejectUnauthorized: false },
      }),
      inject: [ConfigService],
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 10,
        // Este getTracker tem precedência sobre o do guard (throttler v6), então
        // precisa usar o mesmo clientIp(): atrás da Vercel, req.ip é o do proxy.
        getTracker: (req) => {
          const userId = req.user?.userId || req.user?.id || req.user?.sub;
          return userId ? `user-${userId}` : clientIp(req) || 'unknown';
        },
      },
    ]),
    AuthModule,
    InventoryModule,
    IrradiationModule,
    SolarEngineModule,
    CompaniesModule,
    ProposalsModule,
    UsersModule,
    LeadsModule,
    TimelineModule,
    TasksModule,
    CrmDashboardModule,
    SupabaseModule,
    SolarProjectModule,
    CatalogModule,
    PricingEngineModule,
    ProposalTrackingModule,
    WhatsappModule,
    MetaAdsModule,
    ProjectsModule,
    IntelligenceModule,
    FinanceModule,
    TeamsModule,
    TeamModule,
    ProposalSettingsModule,
    GeoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
