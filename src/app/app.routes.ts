/*
* File: app.routes.ts
* Author: Baukó Boján
* Copyright: 2026, Baukó Boján
* Group: Szoft II-E
* Date: 2026-12-09
* Github: https://github.com/baukobojan
* Licenc: MIT
*/

import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Album } from './album/album';

export const routes: Routes = [

    { path: '', component: Home },
    { path: 'home', component: Home },
    { path: 'album', component: Album },
    { path: 'about', component: About },

];
