/*
* File: album.ts
* Author: Baukó Boján
* Copyright: 2026, Baukó Boján
* Group: Szoft II-E
* Date: 2026-12-09
* Github: https://github.com/baukobojan
* Licenc: MIT
*/

import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-album',
  styleUrl: './album.css',
  templateUrl: './album.html',
})
export class Album {
  albumok = [
    { eloado: 'Pink Floyd', cim: 'The Dark Side of the Moon', ev: 1973, mufaj: 'Progressive Rock', hossz: 43 },
    { eloado: 'Michael Jackson', cim: 'Thriller', ev: 1982, mufaj: 'Pop', hossz: 42 },
    { eloado: 'Miles Davis', cim: 'Kind of Blue', ev: 1959, mufaj: 'Jazz', hossz: 45 },
    { eloado: 'The Beatles', cim: 'Abbey Road', ev: 1969, mufaj: 'Rock', hossz: 47 },
    { eloado: 'Queen', cim: 'A Night at the Opera', ev: 1975, mufaj: 'Rock', hossz: 43 },
    { eloado: 'Adele', cim: '21', ev: 2011, mufaj: 'Pop', hossz: 48 },
    { eloado: 'Kendrick Lamar', cim: 'To Pimp a Butterfly', ev: 2015, mufaj: 'Hip Hop', hossz: 79 },
    { eloado: 'Led Zeppelin', cim: 'Led Zeppelin IV', ev: 1971, mufaj: 'Hard Rock', hossz: 42 }
  ];

  get osszesPerc() {
    let osszeg = 0;
    for (const elem of this.albumok) {
      osszeg += elem.hossz;
    }
    return osszeg;
  }
}

  