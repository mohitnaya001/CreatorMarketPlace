/** @type {import('tailwindcss').Config} */
export default {darkMode:'class',content:['./index.html','./src/**/*.{js,jsx}'],theme:{extend:{
colors:{brand:{50:'#FFF5F9',100:'#FFEAF3',200:'#FFD6E8',300:'#FFB7D5',400:'#FF8FBE',500:'#F45B9B',600:'#E04484',700:'#C2336E'},ink:'#1F2430',line:'#F1E4EA'},
fontFamily:{display:['"Plus Jakarta Sans"','sans-serif'],body:['Inter','sans-serif']},
boxShadow:{soft:'0 10px 35px rgba(244,91,155,.12)',card:'0 4px 24px rgba(31,36,48,.07)'},
borderRadius:{'4xl':'2rem'}}},plugins:[]}