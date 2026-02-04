import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Core
import { HeaderComponent } from './core/layout/header/header.component';
import { FooterComponent } from './core/layout/footer/footer.component';

// Shared UI Components
import { ButtonComponent } from './shared/ui/button/button.component';
import { CardComponent } from './shared/ui/card/card.component';

// Page Components
import { HomeComponent } from './pages/home/home.component';
import { HeroComponent } from './pages/home/hero/hero.component';
import { ServicesComponent } from './pages/home/services/services.component';
import { IndustriesComponent } from './pages/home/industries/industries.component';
import { CaseStudiesComponent } from './pages/home/case-studies/case-studies.component';
import { InsightsComponent } from './pages/home/insights/insights.component';
import { TestimonialsComponent } from './pages/home/testimonials/testimonials.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    ButtonComponent,
    CardComponent,
    HomeComponent,
    HeroComponent,
    ServicesComponent,
    IndustriesComponent,
    CaseStudiesComponent,
    InsightsComponent,
    TestimonialsComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
