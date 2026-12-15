'use client';

import { useEffect, useMemo, useState } from 'react';
import styles from './page.module.css';
import { gallery, profile, photoUrl, thumbUrl } from './gallery-data.mjs';

const ALBUM_URL='https://ditto.fm/my-heart-was-full';
const FACEBOOK_URL='https://www.facebook.com/djcoolradio';
const PHOTOS=[profile,...gallery];
const VISIBLE=7;

export default function DjCoolRadioPage(){
  const [bio,setBio]=useState('');
  const [start,setStart]=useState(0);
  const [modal,setModal]=useState(null);

  useEffect(()=>{
    fetch('/djcoolradio/bio.txt',{cache:'no-store'})
      .then(r=>r.ok?r.text():'')
      .then(t=>setBio(t.trim()))
      .catch(()=>{});
  },[]);

  const visible=useMemo(
    ()=>Array.from({length:PHOTOS.length},(_,i)=>PHOTOS[(start+i)%PHOTOS.length]),
    [start]
  );

  return <main className={styles.page}>
    <div className={styles.background} aria-hidden="true"/>
    <div className={styles.shell}>
      <img className={styles.brand} src="/djcoolradio/brand-header.svg" alt="Dj Sukhi Singh — Book, Listen, Follow"/>

      <section className={styles.musicSection} aria-label="Music releases">
        <h2>Music</h2>
        <div className={styles.releaseGrid}>
          <a className={styles.musicCard} href={ALBUM_URL} target="_blank" rel="noopener noreferrer">
            <img src="/djcoolradio/album-art-approved-20261205.jpg" alt="My Heart Was Full — official album artwork"/>
            <strong>My Heart Was Full</strong><span>Album · Listen now ↗</span>
          </a>
          <a className={styles.musicCard} href="https://ditto.fm/love-in-circles-dj-sukhi-singh" target="_blank" rel="noopener noreferrer">
            <img src="https://i.ffmcdn.com/v1/ffm-delivery-1/QtDmkURsUu9vfHbHXIasFy2H4wQhtw-7/w_1108,h_1108,c_lfill,f_jpg/link/6a8703f72e00003a007d2745/6a8703f93800002800b480ed_992c099d74461ddde27bc1417f40effe.jpeg.img" alt="Love in Circles — official single artwork"/>
            <strong>Love in Circles</strong><span>Single · Seven versions · Listen now ↗</span>
          </a>
          <a className={styles.musicCard} href="https://soundcloud.com/djcoolradio" target="_blank" rel="noopener noreferrer">
            <img src="https://i1.sndcdn.com/avatars-000034361732-g9zofg-t500x500.jpg" alt="Official djcoolradio SoundCloud profile thumbnail"/>
            <strong>SoundCloud</strong><span>Explore the full djcoolradio channel ↗</span>
          </a>
        </div>
      </section>

      <section className={styles.musicSection} aria-label="Featured DJ mixes">
        <h2>Featured Mixes</h2>
        <div className={styles.featuredGrid}>
          <a className={styles.musicCard} href="https://drive.google.com/file/d/1lw771JK92bO-nYja41syWTikojVwp64A/view?usp=sharing" target="_blank" rel="noopener noreferrer">
            <img src="/djcoolradio/titb-2026-approved.webp" alt="Tech in the Bassment 2026 — green and orange official poster"/>
            <strong>Tech in the Bassment 2026</strong><span>Listen now ↗</span>
          </a>
          <a className={styles.musicCard} href="https://drive.google.com/file/d/1hWeYrQp8R4LDc3Wx5UOwUXIf8lg-jHoM/view?usp=sharing" target="_blank" rel="noopener noreferrer">
            <img src="/djcoolradio/waa-2026-approved.webp" alt="Weekend @ Assassin’s 2026 — gold moon artwork"/>
            <strong>Weekend @ Assassin’s 2026</strong><span>Listen now ↗</span>
          </a>
          <a className={styles.musicCard} href="https://drive.google.com/file/d/1SorePOeJ1uN3Yjavfy4M9cdTzkk1X9_w/view?usp=sharing" target="_blank" rel="noopener noreferrer">
            <img src="/djcoolradio/amber-valley-2025-approved.jpg" alt="Amber Valley Electronic Music Festival May 2025 — original lightning artwork"/>
            <strong>Amber Valley Festival 2025</strong><span>Listen now ↗</span>
          </a>
        </div>
      </section>

      <section className={styles.gallery}>
        <h2>Gallery</h2>
        <button className={styles.prev} type="button" onClick={()=>setStart(s=>(s-1+PHOTOS.length)%PHOTOS.length)} aria-label="Previous gallery photos">‹</button>
        <div className={styles.galleryRail}>
          {visible.map((photo,i)=>(
            <button key={photo.index} type="button" className={styles.thumb}
              data-overflow={i>=VISIBLE?'true':undefined} onClick={()=>setModal(photo)} aria-label={'Open '+photo.alt}>
              <picture><source srcSet={thumbUrl(photo)}/><img src={photoUrl(photo)} alt={photo.alt} loading={i<VISIBLE?'eager':'lazy'} className={photo.index===-1?undefined:styles.galleryTile}/></picture>
            </button>
          ))}
        </div>
        <button className={styles.next} type="button" onClick={()=>setStart(s=>(s+1)%PHOTOS.length)} aria-label="Next gallery photos">›</button>
      </section>

      <section className={styles.contactRow}>
        <a href="mailto:singh@fifm.ca?subject=Booking%20Inquiry%20-%20Dj%20Sukhi%20Singh">
          <img src="/djcoolradio/email-button.svg" alt="Booking — singh@fifm.ca"/>
        </a>
        <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
          <img src="/djcoolradio/facebook-button.svg" alt="Follow djcoolradio on Facebook"/>
        </a>
      </section>

      <section className={styles.bio}>
        <strong>BIO</strong>
        <p>{bio}</p>
      </section>
    </div>

    {modal!==null&&(
      <div className={styles.lightbox} role="dialog" aria-modal="true" onClick={()=>setModal(null)}>
        <img className={modal.index===-1?styles.profileLightbox:styles.galleryLightbox} src={photoUrl(modal)} alt={modal.alt} onClick={e=>e.stopPropagation()}/>
        <button className={styles.close} type="button" onClick={()=>setModal(null)} aria-label="Close">×</button>
      </div>
    )}
  </main>;
}
