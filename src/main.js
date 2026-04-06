import './style.css';
import { fetchGit , handleSearch } from './api.js';
import { debounce } from './utils.js';

const input  = document.querySelector('.searchInput');
const btn    = document.querySelector('.searchBtn');
const loader = document.querySelector('.loader');
const card   = document.querySelector('.gitCard');
const status = document.querySelector('.statusMsg');





btn.addEventListener('click', handleSearch(input,loader,status,card));
input.addEventListener('input', debounce(handleSearch(input,loader,status,card), 500));
input.addEventListener('keydown', e => { if (e.key === 'Enter') handleSearch(input,loader,status,card); });