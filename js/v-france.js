/* Atlas historique du Pacifique · Atlas d’histoire — Collège — © 2026 Nicolas BOUZA. Idée, conception et réalisation : Nicolas BOUZA,
   avec l’assistance de Claude (Anthropic). Licence CC BY-NC-ND 4.0. https://github.com/nicobouza2-creator/atlas-historique-du-pacifique */
/* Volet 9 — Histoire de France (1789 – aujourd’hui), écrit le 16/12/2026 pour couvrir le programme calédonien du cycle 3 :
   CM1, thème 3 « De la monarchie absolue à la République (1789-1914) » (chapitres 1 à 7) ;
   CM2, thème 2 « L’âge industriel en France » (chapitre 8) et thème 3 « La France de 1914 à nos jours » (chapitres 9 à 11).
   Planisphère « plan ». Les pays actuels (js/pays.js) servent de schéma ; l’Europe de 1811 et l’Alsace-Moselle sont tracées à grands traits.
   Les textes faciles (FACILE) et les mauvaises réponses du quiz (QCM) sont déclarés ici, avant A.add. */
(function(){
'use strict';
var A=window.ATLAS,r=A.r,L=A.L,Pu=A.Pu,Ph=A.Ph,Sh=A.Sh,Rg=A.Rg,PY=window.PAYS||{};
function cam(t,lon,lat,z){return {t:t,lon:lon,lat:lat,z:z};}
function FR(t){return cam(t,2.5,46.6,4.2);}
function PAR(t){return cam(t,2.25,48.83,60);}
function EU(t){return cam(t,12,48,1.7);}
function W(t){return cam(t,20,12,0.46);}
function NC(t){return cam(t,165.6,-21.2,13);}
function Z(codes,col,t0,al){var rings=[];codes.split(' ').forEach(function(c){if(PY[c])rings=rings.concat(PY[c]);});return rings.length?Rg(rings,col,t0,al==null?0.6:al,2):null;}
function ZS(l){return l.filter(Boolean);}
function ext(o,x){Object.keys(x).forEach(function(k){o[k]=x[k];});return o;}
/* contour de la France qui s’efface pendant un zoom sur Paris (vu de près, la teinte couvrirait tout l’écran), puis revient */
function FRz(col,a,t2,t3,t4){return [ext(Rg(FRANCE,col,1,a,2),{t2:t2,t3:t3}),Rg(FRANCE,col,t4,a,2)];}
function C(lon,lat,ray,col,t0,al){return Rg([lon,lat,ray],col,t0,al==null?0.6:al,2);}
var GRIS='#5b6779';
var PARIS=[2.35,48.86];
/* France métropolitaine (contour actuel, repris du volet EMC) */
var FRANCE=[[-0.323,42.843],[-0.424,42.791],[-0.534,42.808],[-0.536,42.784],[-0.569,42.773],[-0.648,42.85],[-0.74,42.885],[-0.76,42.947],[-0.943,42.948],[-1.028,42.987],[-1.15,43.006],[-1.294,43.055],[-1.315,43.083],[-1.286,43.109],[-1.348,43.093],[-1.366,43.033],[-1.435,43.036],[-1.488,43.082],[-1.426,43.135],[-1.4,43.207],[-1.404,43.243],[-1.432,43.265],[-1.559,43.284],[-1.588,43.252],[-1.622,43.247],[-1.639,43.256],[-1.645,43.292],[-1.683,43.305],[-1.747,43.291],[-1.756,43.319],[-1.797,43.341],[-1.794,43.386],[-1.776,43.376],[-1.661,43.4],[-1.597,43.443],[-1.477,43.58],[-1.346,44.019],[-1.282,44.302],[-1.247,44.505],[-1.257,44.556],[-1.187,44.665],[-1.1,44.655],[-1.045,44.669],[-1.065,44.717],[-1.172,44.778],[-1.234,44.707],[-1.26,44.627],[-1.199,45.121],[-1.158,45.279],[-1.14,45.49],[-1.085,45.569],[-1.059,45.57],[-1.062,45.532],[-1.04,45.507],[-0.915,45.45],[-0.766,45.326],[-0.716,45.135],[-0.682,45.076],[-0.569,44.998],[-0.557,44.919],[-0.535,44.895],[-0.548,44.95],[-0.539,44.977],[-0.596,45.025],[-0.494,44.998],[-0.519,45.029],[-0.602,45.053],[-0.656,45.099],[-0.72,45.361],[-0.795,45.477],[-1.084,45.66],[-1.149,45.679],[-1.194,45.71],[-1.247,45.71],[-1.23,45.792],[-1.164,45.807],[-1.057,45.74],[-0.987,45.717],[-1.125,45.808],[-1.152,45.868],[-1.073,45.904],[-1.07,45.926],[-1.09,45.951],[-1.069,45.964],[-1.111,46.018],[-1.073,46.007],[-1.049,46.039],[-1.084,46.057],[-1.097,46.102],[-1.129,46.116],[-1.117,46.128],[-1.211,46.175],[-1.185,46.197],[-1.18,46.229],[-1.111,46.259],[-1.111,46.303],[-1.132,46.324],[-1.177,46.326],[-1.214,46.311],[-1.213,46.279],[-1.24,46.284],[-1.277,46.32],[-1.37,46.354],[-1.449,46.343],[-1.481,46.408],[-1.626,46.431],[-1.617,46.444],[-1.633,46.454],[-1.761,46.492],[-1.789,46.533],[-1.782,46.495],[-1.795,46.495],[-1.823,46.594],[-1.91,46.692],[-1.956,46.704],[-2.05,46.792],[-2.119,46.82],[-2.129,46.893],[-2.096,46.916],[-2.102,46.931],[-2.049,46.957],[-1.991,47.035],[-2.03,47.092],[-2.241,47.142],[-2.165,47.168],[-2.161,47.271],[-2.015,47.3],[-1.917,47.284],[-1.898,47.273],[-1.919,47.266],[-1.804,47.219],[-1.727,47.211],[-1.788,47.226],[-1.906,47.294],[-2.01,47.32],[-2.148,47.313],[-2.278,47.246],[-2.316,47.252],[-2.371,47.286],[-2.448,47.267],[-2.542,47.3],[-2.476,47.291],[-2.436,47.307],[-2.481,47.348],[-2.502,47.321],[-2.515,47.365],[-2.556,47.383],[-2.477,47.416],[-2.439,47.41],[-2.439,47.396],[-2.392,47.424],[-2.448,47.431],[-2.439,47.445],[-2.489,47.459],[-2.481,47.478],[-2.495,47.491],[-2.364,47.506],[-2.517,47.528],[-2.632,47.52],[-2.599,47.529],[-2.577,47.554],[-2.638,47.54],[-2.618,47.527],[-2.666,47.534],[-2.681,47.504],[-2.817,47.499],[-2.909,47.558],[-2.865,47.567],[-2.851,47.547],[-2.816,47.547],[-2.81,47.568],[-2.741,47.551],[-2.689,47.604],[-2.684,47.623],[-2.707,47.643],[-2.696,47.623],[-2.714,47.616],[-2.7,47.609],[-2.709,47.602],[-2.775,47.629],[-2.734,47.622],[-2.746,47.634],[-2.789,47.643],[-2.775,47.637],[-2.919,47.596],[-2.913,47.609],[-2.94,47.602],[-2.933,47.637],[-2.975,47.664],[-2.964,47.603],[-2.933,47.574],[-2.94,47.561],[-2.994,47.596],[-2.989,47.582],[-3.003,47.579],[-3.012,47.607],[-3.016,47.581],[-3.074,47.576],[-3.123,47.599],[-3.123,47.519],[-3.085,47.478],[-3.132,47.478],[-3.145,47.516],[-3.132,47.557],[-3.141,47.598],[-3.201,47.64],[-3.186,47.681],[-3.111,47.704],[-3.118,47.732],[-3.139,47.725],[-3.139,47.753],[-3.193,47.746],[-3.159,47.711],[-3.207,47.697],[-3.193,47.684],[-3.224,47.656],[-3.262,47.684],[-3.358,47.697],[-3.283,47.691],[-3.358,47.711],[-3.283,47.787],[-3.383,47.737],[-3.364,47.718],[-3.446,47.705],[-3.528,47.78],[-3.625,47.78],[-3.706,47.797],[-3.723,47.813],[-3.775,47.794],[-3.852,47.801],[-3.886,47.855],[-3.962,47.9],[-3.988,47.903],[-3.979,47.883],[-4.009,47.851],[-4.029,47.855],[-4.002,47.869],[-4.037,47.855],[-4.107,47.88],[-4.132,47.924],[-4.143,47.912],[-4.111,47.869],[-4.153,47.855],[-4.186,47.874],[-4.18,47.842],[-4.153,47.842],[-4.185,47.813],[-4.372,47.807],[-4.372,47.834],[-4.348,47.838],[-4.347,47.863],[-4.372,47.916],[-4.435,47.976],[-4.533,48.026],[-4.572,48.006],[-4.602,48.026],[-4.728,48.041],[-4.701,48.075],[-4.285,48.115],[-4.276,48.144],[-4.302,48.196],[-4.366,48.215],[-4.379,48.232],[-4.485,48.243],[-4.532,48.183],[-4.557,48.177],[-4.544,48.205],[-4.564,48.232],[-4.547,48.253],[-4.626,48.267],[-4.626,48.287],[-4.575,48.29],[-4.547,48.347],[-4.53,48.342],[-4.543,48.305],[-4.516,48.296],[-4.427,48.3],[-4.389,48.287],[-4.263,48.3],[-4.29,48.294],[-4.269,48.288],[-4.187,48.308],[-4.325,48.322],[-4.269,48.363],[-4.454,48.335],[-4.397,48.388],[-4.29,48.432],[-4.599,48.35],[-4.691,48.363],[-4.704,48.342],[-4.768,48.345],[-4.783,48.376],[-4.765,48.378],[-4.766,48.39],[-4.785,48.436],[-4.749,48.479],[-4.775,48.491],[-4.722,48.568],[-4.701,48.561],[-4.708,48.568],[-4.692,48.576],[-4.642,48.582],[-4.577,48.568],[-4.608,48.603],[-4.53,48.602],[-4.557,48.609],[-4.564,48.63],[-4.407,48.643],[-4.427,48.658],[-4.343,48.679],[-4.299,48.664],[-4.307,48.642],[-4.242,48.658],[-4.194,48.65],[-4.213,48.661],[-4.174,48.691],[-4.079,48.697],[-4.064,48.685],[-4.057,48.712],[-3.974,48.733],[-3.955,48.658],[-3.892,48.678],[-3.906,48.664],[-3.852,48.63],[-3.858,48.685],[-3.837,48.671],[-3.837,48.707],[-3.817,48.712],[-3.81,48.733],[-3.687,48.699],[-3.638,48.705],[-3.639,48.688],[-3.614,48.683],[-3.571,48.688],[-3.58,48.733],[-3.528,48.739],[-3.582,48.791],[-3.543,48.808],[-3.515,48.842],[-3.398,48.807],[-3.214,48.87],[-3.221,48.794],[-3.179,48.841],[-3.104,48.877],[-3.084,48.862],[-3.091,48.836],[-3.077,48.828],[-3.125,48.76],[-3.066,48.824],[-3.008,48.821],[-3.042,48.788],[-2.933,48.767],[-2.947,48.733],[-2.827,48.658],[-2.813,48.599],[-2.714,48.561],[-2.734,48.534],[-2.682,48.509],[-2.676,48.54],[-2.62,48.544],[-2.569,48.589],[-2.46,48.636],[-2.487,48.65],[-2.386,48.65],[-2.316,48.699],[-2.282,48.671],[-2.33,48.63],[-2.313,48.62],[-2.251,48.65],[-2.214,48.582],[-2.193,48.616],[-2.174,48.583],[-2.159,48.589],[-2.172,48.602],[-2.161,48.613],[-2.124,48.609],[-2.145,48.636],[-2.052,48.65],[-2.001,48.589],[-2.008,48.575],[-1.976,48.536],[-1.98,48.514],[-1.939,48.534],[-1.967,48.547],[-1.98,48.589],[-1.953,48.575],[-2.0,48.601],[-2.029,48.643],[-1.986,48.688],[-1.946,48.699],[-1.844,48.712],[-1.836,48.691],[-1.861,48.664],[-1.861,48.641],[-1.796,48.616],[-1.644,48.623],[-1.58,48.643],[-1.357,48.643],[-1.395,48.668],[-1.443,48.663],[-1.456,48.683],[-1.503,48.696],[-1.516,48.725],[-1.554,48.747],[-1.567,48.822],[-1.603,48.849],[-1.579,48.863],[-1.564,48.922],[-1.543,48.935],[-1.563,48.958],[-1.546,49.03],[-1.508,49.034],[-1.55,49.04],[-1.579,49.013],[-1.594,49.029],[-1.589,49.082],[-1.608,49.103],[-1.569,49.144],[-1.589,49.144],[-1.61,49.216],[-1.548,49.225],[-1.617,49.238],[-1.625,49.219],[-1.672,49.28],[-1.658,49.288],[-1.699,49.314],[-1.707,49.329],[-1.686,49.335],[-1.699,49.356],[-1.715,49.339],[-1.776,49.37],[-1.768,49.384],[-1.816,49.384],[-1.819,49.452],[-1.885,49.531],[-1.844,49.572],[-1.84,49.62],[-1.869,49.662],[-1.946,49.678],[-1.935,49.724],[-1.839,49.715],[-1.816,49.692],[-1.617,49.664],[-1.607,49.65],[-1.511,49.663],[-1.456,49.702],[-1.409,49.712],[-1.263,49.696],[-1.228,49.624],[-1.264,49.589],[-1.301,49.582],[-1.306,49.558],[-1.262,49.493],[-1.176,49.415],[-1.182,49.356],[-1.152,49.363],[-1.123,49.345],[-1.103,49.349],[-1.106,49.379],[-1.072,49.397],[-0.94,49.392],[-0.822,49.363],[-0.411,49.343],[-0.219,49.28],[0.013,49.335],[0.162,49.415],[0.411,49.452],[0.493,49.494],[0.422,49.464],[0.257,49.464],[0.104,49.494],[0.077,49.535],[0.131,49.604],[0.171,49.692],[0.236,49.729],[0.597,49.857],[0.675,49.876],[0.761,49.875],[1.221,49.979],[1.456,50.124],[1.487,50.185],[1.521,50.215],[1.673,50.193],[1.645,50.212],[1.665,50.22],[1.625,50.224],[1.542,50.278],[1.552,50.349],[1.572,50.376],[1.61,50.371],[1.555,50.405],[1.573,50.445],[1.579,50.533],[1.61,50.548],[1.578,50.589],[1.563,50.678],[1.606,50.79],[1.581,50.869],[1.653,50.889],[1.73,50.944],[1.921,50.997],[2.134,51.02],[2.316,51.059],[2.384,51.055],[2.522,51.088],[2.557,51.001],[2.608,50.961],[2.612,50.941],[2.577,50.912],[2.597,50.868],[2.587,50.845],[2.62,50.816],[2.692,50.809],[2.787,50.723],[2.887,50.697],[2.971,50.758],[3.129,50.779],[3.189,50.715],[3.232,50.696],[3.244,50.672],[3.23,50.655],[3.271,50.527],[3.361,50.49],[3.477,50.52],[3.498,50.512],[3.487,50.493],[3.499,50.487],[3.608,50.477],[3.644,50.446],[3.662,50.319],[3.697,50.298],[3.755,50.346],[3.84,50.345],[3.896,50.325],[4.003,50.344],[4.098,50.295],[4.125,50.257],[4.144,50.252],[4.163,50.273],[4.198,50.258],[4.201,50.242],[4.153,50.205],[4.126,50.128],[4.181,50.127],[4.21,50.06],[4.137,50.025],[4.132,49.975],[4.201,49.953],[4.278,49.96],[4.435,49.932],[4.646,49.984],[4.673,50.016],[4.682,50.084],[4.816,50.161],[4.82,50.146],[4.872,50.14],[4.863,50.084],[4.846,50.091],[4.827,50.064],[4.827,50.036],[4.784,49.958],[4.86,49.913],[4.835,49.853],[4.849,49.794],[4.884,49.784],[4.971,49.797],[5.082,49.753],[5.169,49.687],[5.259,49.691],[5.299,49.662],[5.298,49.613],[5.335,49.626],[5.402,49.602],[5.45,49.546],[5.456,49.499],[5.548,49.523],[5.602,49.514],[5.645,49.544],[5.71,49.531],[5.746,49.549],[5.791,49.538],[5.84,49.5],[5.928,49.482],[5.961,49.441],[6.078,49.452],[6.107,49.483],[6.143,49.486],[6.136,49.495],[6.194,49.499],[6.325,49.457],[6.403,49.465],[6.512,49.425],[6.519,49.402],[6.578,49.356],[6.556,49.347],[6.556,49.326],[6.64,49.271],[6.681,49.207],[6.703,49.214],[6.714,49.159],[6.822,49.148],[6.839,49.163],[6.833,49.209],[6.914,49.207],[7.009,49.182],[7.021,49.119],[7.043,49.108],[7.073,49.12],[7.08,49.142],[7.155,49.114],[7.274,49.105],[7.297,49.128],[7.334,49.134],[7.351,49.159],[7.41,49.169],[7.476,49.152],[7.471,49.128],[7.521,49.084],[7.609,49.062],[7.635,49.038],[7.774,49.048],[7.932,49.035],[8.09,48.979],[8.2,48.959],[8.09,48.808],[8.039,48.791],[8.017,48.762],[7.97,48.757],[7.959,48.721],[7.852,48.659],[7.81,48.615],[7.802,48.548],[7.813,48.519],[7.776,48.498],[7.738,48.407],[7.751,48.341],[7.702,48.311],[7.687,48.253],[7.613,48.179],[7.586,48.13],[7.576,48.054],[7.619,48.003],[7.621,47.971],[7.585,47.94],[7.559,47.883],[7.562,47.839],[7.543,47.829],[7.526,47.783],[7.538,47.732],[7.512,47.707],[7.518,47.675],[7.59,47.608],[7.586,47.585],[7.483,47.542],[7.505,47.533],[7.501,47.517],[7.477,47.515],[7.484,47.493],[7.467,47.482],[7.414,47.49],[7.426,47.456],[7.379,47.431],[7.238,47.417],[7.168,47.444],[7.181,47.488],[7.01,47.499],[6.973,47.489],[6.991,47.452],[6.926,47.425],[6.925,47.406],[6.867,47.354],[7.004,47.368],[7.044,47.34],[7.037,47.33],[6.959,47.291],[6.956,47.245],[6.69,47.078],[6.676,47.062],[6.688,47.044],[6.665,47.021],[6.599,46.987],[6.443,46.944],[6.428,46.909],[6.447,46.858],[6.417,46.802],[6.433,46.786],[6.429,46.761],[6.266,46.68],[6.118,46.583],[6.146,46.552],[6.064,46.471],[6.068,46.434],[6.054,46.419],[6.135,46.37],[6.094,46.253],[5.983,46.223],[5.955,46.2],[5.983,46.171],[5.959,46.13],[6.14,46.15],[6.281,46.24],[6.276,46.263],[6.238,46.268],[6.214,46.315],[6.269,46.375],[6.302,46.394],[6.398,46.408],[6.483,46.449],[6.614,46.456],[6.787,46.414],[6.782,46.378],[6.75,46.346],[6.828,46.269],[6.766,46.152],[6.774,46.135],[6.869,46.112],[6.849,46.085],[6.851,46.05],[6.915,46.049],[6.988,45.993],[7.022,45.925],[6.949,45.858],[6.873,45.845],[6.864,45.827],[6.843,45.839],[6.801,45.826],[6.783,45.795],[6.796,45.718],[6.843,45.683],[6.963,45.641],[6.953,45.594],[6.983,45.511],[7.072,45.47],[7.097,45.435],[7.161,45.411],[7.16,45.398],[7.093,45.324],[7.108,45.259],[7.055,45.214],[7.03,45.228],[6.959,45.21],[6.914,45.17],[6.873,45.166],[6.877,45.141],[6.844,45.13],[6.736,45.157],[6.603,45.103],[6.637,45.074],[6.652,45.036],[6.723,45.013],[6.728,44.929],[6.745,44.908],[6.847,44.859],[6.933,44.862],[7.005,44.828],[6.998,44.794],[7.055,44.685],[6.96,44.683],[6.934,44.647],[6.946,44.625],[6.836,44.534],[6.861,44.475],[6.918,44.436],[6.877,44.414],[6.87,44.363],[6.973,44.249],[7.145,44.207],[7.341,44.124],[7.656,44.176],[7.642,44.144],[7.692,44.085],[7.69,44.067],[7.653,44.04],[7.631,43.994],[7.478,43.866],[7.502,43.792],[7.476,43.784],[7.476,43.765],[7.437,43.743],[7.407,43.764],[7.388,43.758],[7.331,43.686],[7.257,43.692],[7.204,43.644],[7.197,43.657],[7.152,43.655],[7.126,43.606],[7.139,43.554],[7.088,43.569],[7.037,43.536],[7.031,43.548],[6.962,43.54],[6.941,43.512],[6.954,43.5],[6.894,43.428],[6.863,43.439],[6.847,43.413],[6.783,43.409],[6.757,43.423],[6.731,43.408],[6.718,43.351],[6.675,43.346],[6.591,43.269],[6.693,43.273],[6.668,43.24],[6.68,43.202],[6.66,43.19],[6.61,43.173],[6.593,43.188],[6.54,43.182],[6.506,43.151],[6.402,43.147],[6.366,43.119],[6.375,43.091],[6.28,43.119],[6.193,43.109],[6.153,43.072],[6.153,43.048],[6.185,43.045],[6.154,43.034],[6.089,43.035],[6.132,43.053],[6.129,43.071],[6.11,43.084],[6.027,43.078],[6.017,43.099],[5.934,43.114],[5.941,43.134],[5.879,43.12],[5.951,43.08],[5.875,43.069],[5.857,43.045],[5.782,43.079],[5.818,43.099],[5.811,43.107],[5.776,43.131],[5.696,43.147],[5.674,43.18],[5.634,43.187],[5.612,43.16],[5.573,43.169],[5.525,43.213],[5.347,43.216],[5.369,43.27],[5.339,43.334],[5.294,43.355],[5.238,43.328],[5.034,43.335],[5.006,43.382],[5.026,43.409],[5.174,43.428],[5.226,43.48],[5.223,43.504],[5.14,43.486],[5.106,43.533],[5.054,43.538],[5.029,43.559],[5.009,43.518],[5.062,43.452],[5.051,43.429],[4.998,43.415],[4.928,43.44],[4.868,43.421],[4.85,43.401],[4.868,43.365],[4.901,43.367],[4.856,43.342],[4.833,43.382],[4.758,43.422],[4.742,43.449],[4.742,43.524],[4.695,43.579],[4.729,43.528],[4.743,43.423],[4.823,43.367],[4.82,43.346],[4.592,43.36],[4.566,43.371],[4.586,43.404],[4.58,43.43],[4.513,43.456],[4.409,43.448],[4.182,43.464],[4.133,43.487],[4.117,43.51],[4.133,43.533],[4.105,43.552],[3.953,43.54],[3.74,43.413],[3.622,43.375],[3.513,43.281],[3.385,43.284],[3.318,43.263],[3.244,43.219],[3.114,43.106],[3.039,42.943],[3.056,42.907],[3.042,42.629],[3.052,42.555],[3.137,42.525],[3.181,42.431],[3.086,42.427],[3.03,42.466],[2.934,42.47],[2.851,42.448],[2.789,42.412],[2.69,42.406],[2.64,42.373],[2.662,42.339],[2.548,42.352],[2.515,42.326],[2.446,42.352],[2.423,42.384],[2.277,42.429],[2.137,42.416],[2.052,42.352],[1.996,42.349],[1.964,42.367],[1.927,42.437],[1.712,42.494],[1.722,42.549],[1.765,42.563],[1.713,42.59],[1.722,42.61],[1.608,42.618],[1.543,42.649],[1.467,42.641],[1.451,42.602],[1.429,42.595],[1.361,42.687],[1.338,42.694],[1.343,42.709],[1.151,42.707],[1.089,42.771],[0.95,42.796],[0.921,42.784],[0.813,42.832],[0.707,42.847],[0.656,42.838],[0.64,42.775],[0.651,42.763],[0.633,42.745],[0.666,42.715],[0.657,42.688],[0.409,42.682],[0.354,42.717],[0.275,42.669],[0.238,42.71],[0.169,42.726],[-0.039,42.685],[-0.119,42.717],[-0.158,42.761],[-0.161,42.795],[-0.235,42.786],[-0.247,42.805],[-0.323,42.843]];
/* zone occupée de 1940 (reprise du volet collège « Les guerres mondiales ») et front ouest de 1914-1918 */
var ZO=[[-1.78,43.37],[-1.25,44.6],[-1.2,46.15],[-2.5,47.3],[-4.7,48],[-4.6,48.6],[-3,48.85],[-1.6,48.65],[-1.6,49.65],[-.2,49.3],[.2,49.7],[1.6,50.2],[1.6,50.9],[2.55,51.09],[4.2,50],[5.8,49.5],[8.2,49],[7.6,47.6],[7,47.4],[6.1,46.3],[5.5,47.1],[4.85,46.78],[3.33,46.56],[2.07,47.22],[.9,47.2],[.6,46.5],[.15,45.65],[-.5,43.9],[-1.2,43.1]],FO=[[2.6,51.1],[2.9,50.4],[2.8,49.9],[3.4,49.4],[4,49.3],[5.4,49.2],[6.7,48.6],[7.1,47.8],[7.3,47.4]];
/* Alsace-Moselle, annexée par l’Allemagne de 1871 à 1918 (schéma) */
var ALS=[[5.9,49.5],[6.4,49.47],[7.0,49.2],[8.2,48.98],[7.6,47.6],[7.1,47.45],[6.85,47.8],[7.05,48.3],[6.75,48.55],[6.45,48.75],[6.1,49.0]];
/* Europe de 1811 : schémas */
var EMPIRE=[[10.9,54.1],[10.6,53.3],[9.2,52.7],[8.3,52.4],[7.2,51.75],[6.6,51.62],[6.7,51.3],[7.0,50.9],[7.6,50.4],[8.0,50.0],[8.35,49.9],[8.4,49.0],[7.9,48.5],[7.6,47.6],[6.9,47.4],[6.1,46.55],[6.8,46.4],[7.5,46.25],[8.4,46.3],[8.5,45.6],[9.1,45.1],[9.9,44.75],[10.4,44.3],[11.0,44.1],[11.8,43.9],[12.6,43.3],[13.2,42.8],[13.8,42.0],[13.4,41.25],[12.6,40.9],[10.6,42.0],[9.6,41.0],[8.2,41.3],[7.6,43.6],[5.0,43.0],[3.3,42.4],[1.5,42.4],[-0.5,42.7],[-1.8,43.3],[-3.0,44.6],[-5.0,46.5],[-5.6,48.3],[-3.0,49.0],[-1.5,49.8],[0.5,50.2],[1.6,51.0],[2.6,51.3],[3.5,51.6],[4.2,52.5],[4.6,53.25],[6.5,53.7],[8.0,54.0],[9.0,54.3]];
var ILLYRIE=[[13.5,46.5],[16.0,46.4],[16.6,45.2],[19.1,42.5],[18.5,42.3],[15.2,43.9],[13.6,45.1]];
var ESPAGNE=[[-9.3,43.9],[-1.8,43.4],[3.3,42.5],[3.3,41.8],[0.2,38.7],[-1.8,36.7],[-6.3,36.6],[-7.4,37.2],[-7.0,39.0],[-6.9,41.9],[-8.8,42.0]];
var ITALIE=[[8.6,46.45],[10.4,46.7],[12.4,46.75],[13.6,46.05],[13.0,45.0],[12.4,44.2],[13.7,43.5],[14.5,42.3],[16.0,41.85],[18.6,40.2],[17.0,39.0],[16.0,37.85],[15.6,38.3],[15.6,40.0],[14.3,40.6],[13.5,41.3],[13.8,42.0],[13.2,42.8],[12.6,43.3],[11.8,43.9],[11.0,44.1],[10.4,44.3],[9.8,44.7],[9.2,45.1],[8.6,45.5]];
var RHIN=[[6.6,51.62],[8.3,52.4],[10.6,53.3],[11.0,54.0],[12.3,54.3],[12.5,53.2],[12.0,52.3],[12.5,51.8],[14.8,51.5],[15.0,50.9],[13.0,50.3],[13.8,48.6],[13.0,47.5],[12.3,47.6],[10.5,47.4],[9.6,47.5],[7.6,47.6],[8.4,49.0],[8.35,49.9],[8.0,50.0],[7.6,50.4],[7.0,50.9],[6.7,51.3]];
var VARSOVIE=[[15.8,52.6],[17.0,53.2],[19.5,53.2],[21.5,53.4],[23.5,53.0],[23.9,51.5],[24.1,50.6],[22.0,50.3],[19.5,49.8],[18.2,50.3],[17.0,51.3],[15.9,51.8]];
/* chemins de fer : grandes lignes au départ de Paris (schéma) */
var RAILS=[[[2.35,48.86],[2.8,49.9],[3.06,50.63]],[[2.35,48.86],[4.03,48.95],[6.2,48.7],[7.75,48.58]],[[2.35,48.86],[3.6,47.8],[4.84,46.8],[4.84,45.76],[4.8,44.0],[5.37,43.3]],
  [[2.35,48.86],[1.9,47.9],[0.69,47.39],[0.34,46.58],[-0.58,44.84]],[[2.35,48.86],[0.2,48.0],[-1.68,48.11],[-4.49,48.39]],[[2.35,48.86],[1.1,49.44],[0.11,49.49]],[[-0.58,44.84],[1.44,43.6],[3.88,43.6],[5.37,43.3]]];
function rails(t0,col){return RAILS.map(function(p,i){return r(col||GRIS,t0+i*0.5,t0+i*0.5+3,2.2,p,{nohead:true,straight:true,step:0.08});});}
var UE27='AUT BEL BGR HRV CYP CZE DNK EST FIN DEU GRC HUN IRL ITA LVA LTU LUX MLT NLD POL PRT ROU SVK SVN ESP SWE';

var CH=[

/* 1 --------------------------------------------------------------- */
{short:'1789 : la Révolution française',col:'fra',dur:56,when:[1789,1791],dates:'1789 – 1791',
 cam:[FR(0),FR(7),PAR(9),PAR(30),FR(32),FR(47),cam(48,166,-16.5,3.6),cam(56,166,-16.5,3.6)],
 zones:FRz('fra',0.45,8,9.5,31),
 routes:[r('ame',19,24,3,[[2.12,48.8],[2.35,48.86],[2.369,48.853]],{straight:true,step:0.002})],
 labels:[
  L(1,2.5,46.6,'Royaume de France',{nomark:true,big:true,end:8}),
  L(9,2.12,48.805,'Versailles',{mark:'site',sub:'le roi, les états généraux',dx:-10,al:'right',gold:true,zmin:20}),
  L(10,2.35,48.86,'Paris',{mark:'ville',dx:10,dy:-8,al:'left',zmin:20}),
  L(21,2.369,48.853,'La Bastille',{mark:'site',sub:'14 juillet 1789',dx:10,dy:10,al:'left',gold:true,zmin:20}),
  L(38,2.5,46.6,'83 départements (1790)',{nomark:true,big:true,end:47}),
  L(39,4.84,45.76,'Lyon',{mark:'ville',dx:8,al:'left',zmax:20,end:47}),L(39.4,-0.58,44.84,'Bordeaux',{mark:'ville',dx:-8,al:'right',zmax:20,end:47}),
  L(39.8,5.37,43.3,'Marseille',{mark:'ville',dy:14,zmax:20,end:47}),L(40.2,-1.68,48.11,'Rennes',{mark:'ville',dx:-8,al:'right',zmax:20,end:47}),
  L(49,166.9,-11.65,'Vanikoro',{sub:'La Pérouse disparaît (1788)',dx:10,al:'left'}),L(50,165.6,-21.3,'Nouvelle-Calédonie',{nomark:true,sub:'d’Entrecasteaux, 1792-1793',dx:14,dy:12,al:'left'})
 ],
 pulses:[Pu(9,2.12,48.805,'#ffd166'),Pu(21,2.369,48.853,'#fb7185',true)],
 ph:[
  Ph(0,'Avant 1789 : un roi tout-puissant','La France est un royaume. Le roi Louis XVI gouverne seul, depuis le château de Versailles : c’est la monarchie absolue. La société est partagée en trois ordres : le clergé, la noblesse et le tiers état, qui paie presque tous les impôts.','fra'),
  Ph(9,'Mai – juin 1789 : les états généraux','Les caisses du royaume sont vides. Le 5 mai 1789, le roi réunit à Versailles des députés des trois ordres. Le 20 juin, ceux du tiers état jurent de donner une Constitution à la France : c’est le serment du Jeu de paume.','fra'),
  Ph(19,'14 juillet 1789 : la Bastille','À Paris, le peuple craint que le roi fasse donner l’armée. Il prend la Bastille, une prison-forteresse, symbole du pouvoir royal. Le 14 juillet est devenu la fête nationale.','ame'),
  Ph(28,'Août 1789 : la fin des privilèges','Dans la nuit du 4 août, les députés abolissent les privilèges. Le 26 août, ils votent la Déclaration des droits de l’homme et du citoyen : « Les hommes naissent et demeurent libres et égaux en droits. »','eur'),
  Ph(37,'1790 : les départements','La France est découpée en 83 départements. Chacun a un chef-lieu que l’on doit pouvoir atteindre à cheval dans la journée. En 1791, une Constitution limite le pouvoir du roi.','fra'),
  Ph(47,'Pendant ce temps, dans le Pacifique','Les Kanak ne savent rien de ces événements. La Pérouse, envoyé par Louis XVI, a disparu en 1788 ; d’Entrecasteaux, parti à sa recherche en 1791, longera la Nouvelle-Calédonie.','kan')
 ],
 photos:[Sh('louis16',1,8,'tr',2,'contain'),Sh('bastille',19,27,'tr',2,'contain'),Sh('ddhc',28,36,'bl',-2,'contain')],
 legend:[['fra','Royaume de France (contour actuel)'],['ame','Le peuple de Paris (14 juillet 1789)']],
 mots:[['Monarchie absolue','Régime où le roi a tous les pouvoirs.'],['Tiers état','Tous ceux qui ne sont ni nobles ni membres du clergé : paysans, artisans, bourgeois.'],['Privilège','Avantage réservé à quelques-uns (ne pas payer certains impôts, par exemple).'],['Département','Division du territoire créée en 1790 ; il y en a 83 au départ.']],
 q:[['Qui gouverne la France avant 1789 ?','Le roi Louis XVI, seul : c’est la monarchie absolue.'],['Que se passe-t-il le 14 juillet 1789 ?','Le peuple de Paris prend la Bastille.'],['Quel texte les députés votent-ils le 26 août 1789 ?','La Déclaration des droits de l’homme et du citoyen.'],['En combien de départements la France est-elle découpée en 1790 ?','En 83 départements.']],
 wiki:['Révolution française','Prise de la Bastille','Déclaration des droits de l\'homme et du citoyen de 1789','Département français'],
 src:[['Déclaration des droits de l’homme et du citoyen de 1789 — Conseil constitutionnel','https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/declaration-des-droits-de-l-homme-et-du-citoyen-de-1789'],['La Déclaration des droits de l’homme et du citoyen : des états généraux à la fin de la monarchie absolue — Éduscol','https://eduscol.education.fr/document/25273/download'],['Les départements : la juste proximité depuis 230 ans (83 départements, décret du 26 février 1790) — FranceArchives','https://francearchives.gouv.fr/article/256318841'],['Organisation territoriale : les apports de la Révolution française — Vie-publique.fr','https://www.vie-publique.fr/fiches/19606-collectivites-les-apports-de-la-revolution-francaise']]},

/* 2 --------------------------------------------------------------- */
{short:'1792 : la Ire République',col:'ame',dur:54,when:[1792,1799],dates:'1792 – 1799',
 cam:[EU(0),EU(8),FR(9),FR(28),cam(29,-40,25,0.62),cam(44,-40,25,0.62),FR(45),FR(54)],
 zones:ZS([Rg(FRANCE,'fra',1,0.45,2),Z('AUT',GRIS,1.5,0.5),Z('DEU POL',GRIS,2,0.35),C(-1.1,46.75,0.55,'ame',22,0.6),Z('HTI','ame',30,0.6)]),
 routes:[r(GRIS,2,7,3,[[8.5,50.3],[6.2,49.6],[4.77,49.08]]),r('fra',6,8.5,3,[[4.2,48.95],[4.77,49.08]],{straight:true,step:0.02})],
 labels:[
  L(2,10.5,51,'Prusse',{nomark:true,dx:8,al:'left',end:9}),L(2.5,15.5,47.8,'Autriche',{nomark:true,end:9}),
  L(6,4.77,49.08,'Valmy',{mark:'site',sub:'20 septembre 1792',dx:10,al:'left',gold:true}),
  L(10,2.35,48.86,'Paris',{mark:'ville',sub:'la Convention',dx:10,al:'left'}),
  L(14,7.75,48.58,'Strasbourg',{mark:'ville',sub:'La Marseillaise (avril 1792)',dx:-10,al:'right',end:28}),
  L(22,-1.1,46.75,'Vendée',{sub:'révolte, 1793',dx:-10,al:'right',end:28}),
  L(31,-72.3,19.0,'Saint-Domingue',{sub:'révolte des esclaves, 1791 (aujourd’hui Haïti)',dy:-14}),
  L(35,-61.55,16.25,'Guadeloupe',{dx:8,al:'left',zmin:0.5}),L(35.5,-61.0,14.6,'Martinique',{dx:8,al:'left',zmin:0.5}),L(36,-53.1,3.9,'Guyane',{dx:8,al:'left',zmin:0.5})
 ],
 pulses:[Pu(6,4.77,49.08,'#ffd166',true),Pu(31,-72.3,19.0,'#fb7185',true)],
 ph:[
  Ph(0,'1792 : la guerre','Les rois d’Europe veulent arrêter la Révolution. La France entre en guerre contre l’Autriche et la Prusse. Le 20 septembre 1792, l’armée française les arrête à Valmy.','fra'),
  Ph(9,'21 septembre 1792 : la République','Une nouvelle assemblée, la Convention, abolit la royauté. Le 22 septembre 1792 devient le premier jour de « l’an I de la République ».','fra'),
  Ph(15,'21 janvier 1793 : la mort du roi','Louis XVI est jugé pour trahison et guillotiné à Paris. D’autres pays d’Europe entrent en guerre contre la France.','ame'),
  Ph(20,'1793 – 1794 : la Terreur','En guerre, menacée par des révoltes comme celle de la Vendée, la République fait arrêter et exécuter ses ennemis, vrais ou supposés : c’est la Terreur. Elle s’arrête en juillet 1794, à la chute de Robespierre.','ame'),
  Ph(29,'1794 : première abolition de l’esclavage','À Saint-Domingue, les esclaves se révoltent en 1791. Le 4 février 1794, la Convention abolit l’esclavage dans toutes les colonies françaises. Napoléon le rétablira en 1802.','ame'),
  Ph(45,'Des symboles qui restent','Le drapeau bleu, blanc, rouge, La Marseillaise et la devise « Liberté, Égalité, Fraternité » viennent de la Révolution. Ce sont aujourd’hui les symboles de la République.','fra')
 ],
 photos:[Sh('louverture',30,38,'tr',2,'contain'),Sh('rf',45,51,'tr',2,'contain'),Sh('devise',47,54,'bl',-2)],
 legend:[['fra','France'],[GRIS,'Pays en guerre contre la France (contours actuels)'],['ame','Révoltes : Vendée, Saint-Domingue']],
 mots:[['République','Régime sans roi, où le pouvoir vient des citoyens.'],['Convention','Assemblée élue en 1792, qui abolit la royauté.'],['Terreur','Période (1793-1794) où la République fait exécuter ses ennemis, vrais ou supposés.'],['Abolition','Suppression d’une loi ou d’une pratique, comme l’esclavage.']],
 q:[['Quand la royauté est-elle abolie en France ?','Le 21 septembre 1792, par la Convention.'],['Que devient Louis XVI ?','Il est jugé et guillotiné le 21 janvier 1793.'],['Quand l’esclavage est-il aboli pour la première fois ?','Le 4 février 1794 (il est rétabli par Napoléon en 1802).'],['Cite un symbole de la République né pendant la Révolution.','Le drapeau tricolore, La Marseillaise, la devise « Liberté, Égalité, Fraternité ».']],
 wiki:['Première République (France)','Bataille de Valmy','Terreur (Révolution française)','Révolution haïtienne'],
 src:[['21 septembre 1792 : ouverture de la Convention, abolition de la royauté — Hérodote.net','https://www.herodote.net/almanach-ID-1768.php'],['La bataille de Valmy, 20 septembre 1792 — Deutsches Historisches Museum','https://www.dhm.de/mediathek/ida0/ida/basel-valmy-fr/'],['Frise : la République, la guerre et la Terreur (1792-1795) — académie de Versailles','https://lettres-histoire.ac-versailles.fr/IMG/pdf/frise_2_etape_2_corrige.pdf'],['4 février 1794 : première abolition, rétablie en 1802 — Hérodote.net','https://www.herodote.net/4_fevrier_1794-evenement-17940204.php']]},

/* 3 --------------------------------------------------------------- */
{short:'Napoléon Bonaparte',col:'esp',dur:60,when:[1799,1815],dates:'1799 – 1815',
 cam:[FR(0),FR(17),EU(19),EU(30),cam(31,22,52,1.25),cam(46,22,52,1.25),cam(48,-10,10,0.5),cam(54,-10,10,0.5),FR(56),FR(60)],
 zones:[Rg(FRANCE,'esp',1,0.5,2),Rg(EMPIRE,'esp',20,0.6,2),Rg(ILLYRIE,'esp',21,0.6,2),Rg(ESPAGNE,'ere',23,0.5,2),Rg(ITALIE,'ere',23.5,0.5,2),Rg(RHIN,'ere',24,0.5,2),Rg(VARSOVIE,'ere',24.5,0.5,2)],
 routes:[
  r('ame',32,38,3.4,[[2.35,48.86],[8.4,49.0],[13.4,52.5],[20.5,54.7],[23.9,54.9],[27.6,54.6],[32.05,54.78],[37.6,55.75]]),
  r('ame',39,44,2.6,[[37.6,55.75],[32.05,54.78],[28.4,54.3],[23.9,54.9],[19.9,54.4]],{dash:true})
 ],
 labels:[
  L(1,8.74,41.92,'Ajaccio',{mark:'ville',sub:'naissance, 1769',dx:10,al:'left',end:17}),
  L(4,2.35,48.86,'Paris',{mark:'ville',sub:'sacre, 2 décembre 1804',dx:10,al:'left',gold:true,end:17}),
  L(20,4,47,'Empire français',{nomark:true,big:true,end:46}),
  L(21,9.99,53.55,'Hambourg',{mark:'ville',dx:8,al:'left',end:30}),L(21.5,12.5,41.9,'Rome',{mark:'ville',dx:8,al:'left',end:30}),
  L(23,-3.7,40.4,'Espagne',{mark:'ville',sub:'Joseph, frère de Napoléon',dy:14,end:30}),L(23.5,14.25,40.85,'Naples',{mark:'ville',sub:'Murat, beau-frère',dx:8,al:'left',end:30}),
  L(24,10.5,50.3,'Confédération du Rhin',{nomark:true,end:30}),L(24.5,21.0,52.23,'Varsovie',{mark:'ville',sub:'duché allié',dx:8,al:'left',end:46}),
  L(26,16.76,49.15,'Austerlitz',{mark:'site',sub:'victoire, 1805',dy:-14,gold:true,end:30}),
  L(36,37.6,55.75,'Moscou',{mark:'ville',sub:'septembre 1812',dx:-10,al:'right',gold:true,end:46}),
  L(41,28.5,54.3,'La Bérézina',{sub:'novembre 1812',dy:16,end:46}),
  L(49,4.4,50.68,'Waterloo',{mark:'site',sub:'18 juin 1815',dx:8,al:'left',zmin:0.9}),
  L(50,-5.7,-15.95,'Sainte-Hélène',{mark:'site',sub:'exil, mort en 1821',dx:10,al:'left',gold:true})
 ],
 pulses:[Pu(26,16.76,49.15,'#ffd166'),Pu(36,37.6,55.75,'#fb7185',true),Pu(50,-5.7,-15.95,'#ffd166',true)],
 ph:[
  Ph(0,'1799 : un général prend le pouvoir','Le général Napoléon Bonaparte, né à Ajaccio en 1769, est devenu célèbre pendant les campagnes d’Italie et d’Égypte. En novembre 1799, il prend le pouvoir par un coup d’État.','esp'),
  Ph(8,'1804 : l’Empire','Le 2 décembre 1804, Napoléon est sacré empereur des Français à Notre-Dame de Paris. Il gouverne seul ; les journaux sont surveillés.','esp'),
  Ph(12,'Ce qui reste de Napoléon','Il crée des institutions qui existent encore : les préfets dans chaque département (1800), la Banque de France (1800), la Légion d’honneur et les lycées (1802), le Code civil (1804), le baccalauréat (1808).','esp'),
  Ph(19,'1811 : le Grand Empire','Après ses victoires, comme Austerlitz en 1805, Napoléon domine une grande partie de l’Europe. L’Empire va de Hambourg à Rome. Ses frères et ses alliés gouvernent les pays voisins.','esp'),
  Ph(31,'1812 : la campagne de Russie','Napoléon entre à Moscou avec une immense armée. La ville brûle, l’hiver arrive : la retraite est un désastre. La plupart des soldats ne reviennent pas.','ame'),
  Ph(47,'1815 : Waterloo','Napoléon abdique en 1814, revient pour « cent jours », puis il est battu à Waterloo le 18 juin 1815. Exilé sur l’île de Sainte-Hélène, au milieu de l’Atlantique, il y meurt en 1821.','esp')
 ],
 photos:[Sh('napoleon',8,18,'tr',2,'contain'),Sh('concordat',13,18,'bl',-2,'contain')],
 legend:[['esp','Empire français (1811)'],['ere','États alliés ou dominés (1811)'],['ame','Campagne de Russie (1812)']],
 mots:[['Coup d’État','Prise du pouvoir par la force.'],['Empereur','Souverain d’un empire ; Napoléon se fait sacrer en 1804.'],['Code civil','Recueil des lois de 1804 sur les personnes, les familles et les biens ; la même loi pour tous.'],['Préfet','Représentant de l’État dans un département, créé en 1800.']],
 q:[['En quelle année Napoléon devient-il empereur ?','En 1804.'],['Cite une institution créée par Napoléon qui existe encore.','Le Code civil, les préfets, les lycées, le baccalauréat, la Légion d’honneur, la Banque de France.'],['Comment se termine la campagne de Russie ?','Par une retraite désastreuse : la plupart des soldats ne reviennent pas.'],['Où Napoléon est-il battu en 1815 ?','À Waterloo, en Belgique.']],
 wiki:['Napoléon Ier','Premier Empire','Code civil des Français','Campagne de Russie'],
 src:[['Le Code civil des Français, 21 mars 1804 : quelques points de repère — Fondation Napoléon','https://www.napoleon.org/histoire-des-2-empires/articles/le-code-civil/'],['Les « masses de granit » : de nouvelles institutions napoléoniennes (préfets, lycées, Banque de France) — Fondation Napoléon','https://www.napoleon.org/jeunes-historiens/napodoc/masses-de-granit-de-nouvelles-institutions-napoleoniennes/'],['2021, l’année Napoléon (création des préfets, loi du 17 février 1800) — Éduscol','https://eduscol.education.fr/document/6143/download']]},

/* 4 --------------------------------------------------------------- */
{short:'Rois, révolutions et IIe République',col:'pap',dur:56,when:[1815,1851],dates:'1815 – 1851',
 cam:[FR(0),FR(9),cam(10,3,42,2.6),cam(18,3,42,2.6),FR(19),FR(37),cam(38,-25,5,0.55),cam(47,-25,5,0.55),FR(48),FR(56)],
 zones:ZS([Rg(FRANCE,'pap',1,0.45,2),Z('DZA','pap',13,0.45),C(-61.3,15.6,1.4,'pap',40,0.7),C(-53.1,3.9,1.5,'pap',40.5,0.6),C(55.5,-21.1,1.0,'pap',41,0.7),C(-16.4,15.6,1.2,'pap',41.5,0.6)]),
 routes:[],
 labels:[
  L(1,2.35,48.86,'Paris',{mark:'ville',sub:'les rois reviennent (1815)',dx:10,al:'left',gold:true}),
  L(13,3.06,36.75,'Alger',{mark:'ville',sub:'prise en 1830',dy:-12,end:18}),
  L(20,2.5,46.6,'Plus de 9 millions d’électeurs (1848)',{nomark:true,big:true,end:37}),
  L(40,-61.4,16.2,'Guadeloupe, Martinique',{dx:-10,al:'right'}),L(40.5,-53.1,3.9,'Guyane',{dx:10,al:'left'}),
  L(41,55.5,-21.1,'La Réunion',{dx:10,al:'left'}),L(41.5,-16.5,16.03,'Saint-Louis (Sénégal)',{dx:10,al:'left'})
 ],
 pulses:[Pu(1,2.35,48.86,'#ffd166'),Pu(40,-61.4,16.2,'#ff9ecb',true)],
 ph:[
  Ph(0,'1815 : le retour des rois','Après Napoléon, les frères de Louis XVI reviennent : Louis XVIII, puis Charles X. Seuls les hommes riches peuvent voter : environ 100 000 électeurs pour tout le pays.','pap'),
  Ph(9,'1830 : les Trois Glorieuses','En juillet 1830, Paris se soulève contre Charles X. Louis-Philippe devient « roi des Français ». La même année, l’armée française prend Alger : c’est le début de la conquête de l’Algérie.','pap'),
  Ph(19,'Février 1848 : la IIe République','Une nouvelle révolution chasse Louis-Philippe. La République est proclamée à Paris, le 24 février 1848.','pap'),
  Ph(26,'Mars 1848 : le suffrage universel masculin','Tous les hommes de 21 ans et plus obtiennent le droit de vote : la France passe d’environ 250 000 électeurs à plus de 9 millions. Les femmes devront attendre 1944.','pap'),
  Ph(37,'27 avril 1848 : l’abolition de l’esclavage','Grâce à Victor Schœlcher, l’esclavage est aboli dans toutes les colonies françaises, cette fois pour toujours. Environ 250 000 personnes deviennent libres, aux Antilles, en Guyane, à La Réunion et au Sénégal.','pap'),
  Ph(48,'1851 : la fin de la IIe République','Élu président en décembre 1848, Louis-Napoléon Bonaparte, neveu de Napoléon, fait un coup d’État le 2 décembre 1851. Un an plus tard, il devient l’empereur Napoléon III.','pap')
 ],
 photos:[Sh('liberte1830',9,18,'tr',2,'contain'),Sh('suffrage1848',26,36,'tr',2,'contain'),Sh('schoelcher',37,42,'bl',-2,'contain'),Sh('biard',42,47,'tr',2,'contain')],
 legend:[['pap','France et colonies où l’esclavage est aboli en 1848']],
 mots:[['Suffrage universel','Droit de vote pour tous les citoyens adultes ; en 1848, seulement pour les hommes.'],['Esclavage','Situation d’une personne qui appartient à une autre et qu’on peut vendre.'],['Abolition','Suppression d’une loi ou d’une pratique.']],
 q:[['Qui peut voter à partir de mars 1848 ?','Tous les hommes de 21 ans et plus (pas les femmes).'],['Que se passe-t-il le 27 avril 1848 ?','L’esclavage est aboli dans toutes les colonies françaises.'],['Quel homme a fait abolir l’esclavage en 1848 ?','Victor Schœlcher.'],['Qui devient empereur en 1852 ?','Louis-Napoléon Bonaparte, sous le nom de Napoléon III.']],
 wiki:['Restauration (histoire de France)','Révolution de Juillet','Deuxième République (France)','Décret d\'abolition de l\'esclavage du 27 avril 1848'],
 src:[['Décret du 27 avril 1848 relatif à l’abolition de l’esclavage — Légifrance','https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000295898'],['Les grandes étapes de la conquête du droit de vote — Vie-publique.fr','https://www.vie-publique.fr/fiches/23925-grandes-etapes-de-la-conquete-du-droit-de-vote-des-femmes'],['10 mai, journée nationale des mémoires de l’esclavage — Vie-publique.fr','https://www.vie-publique.fr/questions-reponses/279717-10-mai-journee-nationale-des-memoires-de-lesclavage']]},

/* 5 --------------------------------------------------------------- */
{short:'Napoléon III et le Second Empire',col:'epi',dur:58,when:[1852,1870],dates:'1852 – 1870',
 cam:[FR(0),FR(18),PAR(19),PAR(27),cam(28,135,-5,0.62),cam(32,165.6,-21.2,10),cam(39,165.6,-21.2,10),FR(40),FR(58)],
 zones:FRz('epi',0.45,18,19.5,40).concat([C(6.4,45.4,0.75,'neo',41,0.7),C(7.15,43.85,0.3,'neo',41.5,0.7)]),
 routes:rails(9,'#7a5b2a').concat([r('epi',29,33,3,[[155,-10],[158,-13],[163.5,-18.8],[164.3,-20.1]],{ship:true,sp:'vapeur'})]),
 labels:[
  L(1,2.35,48.86,'Paris',{mark:'ville',sub:'Napoléon III, empereur',dx:10,al:'left',gold:true,zmax:20,end:18}),
  L(9,3.06,50.63,'Lille',{mark:'ville',dx:8,al:'left',zmax:20,end:18}),L(9.5,7.75,48.58,'Strasbourg',{mark:'ville',dx:-8,dy:10,al:'right',zmax:20,end:18}),
  L(10,5.37,43.3,'Marseille',{mark:'ville',dy:14,zmax:20,end:18}),L(10.5,-0.58,44.84,'Bordeaux',{mark:'ville',dx:-8,al:'right',zmax:20,end:18}),
  L(11,-4.49,48.39,'Brest',{mark:'port',dx:-8,al:'right',zmax:20,end:18}),
  L(20,2.33,48.87,'Grands boulevards, gares, égouts',{nomark:true,zmin:20,end:27}),
  L(33,164.5,-20.3,'Balade',{mark:'site',sub:'24 septembre 1853',dx:-10,al:'right',gold:true,zmin:6}),
  L(35,166.44,-22.27,'Port-de-France',{mark:'port',sub:'1854, aujourd’hui Nouméa',dx:10,al:'left',zmin:6}),
  L(41,6.4,45.4,'Savoie',{sub:'française en 1860',dx:10,al:'left'}),L(41.5,7.26,43.7,'Nice',{mark:'ville',sub:'1860',dy:14}),
  L(49,4.94,49.7,'Sedan',{mark:'site',sub:'2 septembre 1870',dx:10,al:'left',gold:true})
 ],
 pulses:[Pu(33,164.5,-20.3,'#ffd166',true),Pu(49,4.94,49.7,'#fb7185',true)],
 ph:[
  Ph(0,'1852 : Napoléon III, empereur','Napoléon III gouverne avec autorité. Les opposants sont surveillés, emprisonnés ou chassés de France, comme l’écrivain Victor Hugo.','epi'),
  Ph(8,'Le temps du chemin de fer','La France se couvre de voies ferrées : environ 3 200 km en 1851, plus de 16 000 km en 1869. Le train rapproche les villes et transporte charbon, blé et voyageurs.','epi'),
  Ph(19,'Paris transformé','Le préfet Haussmann fait percer de larges avenues, construire des égouts, des parcs et des gares. Paris devient une ville moderne.','epi'),
  Ph(28,'24 septembre 1853 : la Nouvelle-Calédonie','Napoléon III veut une base pour sa marine dans le Pacifique, avant les Anglais. Le contre-amiral Febvrier-Despointes prend possession de la Nouvelle-Calédonie à Balade. Le bagne ne viendra que dix ans plus tard.','kan'),
  Ph(40,'1860 : Nice et la Savoie','La Savoie et le comté de Nice deviennent français. Dans le monde, la France s’installe aussi en Cochinchine, autour de Saïgon (1859-1862).','neo'),
  Ph(47,'1870 : la défaite','La France entre en guerre contre la Prusse. Le 2 septembre 1870, Napoléon III est fait prisonnier à Sedan : le Second Empire s’effondre.','ame')
 ],
 photos:[Sh('napoleon3',1,7,'tr',2,'contain'),Sh('gare',9,18,'bl',-2,'contain'),Sh('prise1853',32,39,'tr',2,'contain')],
 legend:[['epi','France'],['#7a5b2a','Grandes lignes de chemin de fer (schéma)'],['neo','Savoie et Nice (1860)']],
 mots:[['Second Empire','Régime de Napoléon III, de 1852 à 1870.'],['Chemin de fer','Voie ferrée où roulent des trains, tirés par des locomotives à vapeur.'],['Prise de possession','Acte par lequel la France déclare qu’un territoire lui appartient.']],
 q:[['Que fait le préfet Haussmann à Paris ?','Il perce de larges avenues, construit des égouts, des parcs et des gares.'],['Quand la France prend-elle possession de la Nouvelle-Calédonie ?','Le 24 septembre 1853, à Balade.'],['Quelles régions deviennent françaises en 1860 ?','La Savoie et le comté de Nice.'],['Pourquoi le Second Empire s’effondre-t-il en 1870 ?','Napoléon III est battu et fait prisonnier à Sedan.']],
 wiki:['Second Empire','Napoléon III','Travaux haussmanniens','Prise de possession de la Nouvelle-Calédonie'],
 src:[['La gare du Nord : le réseau passe de 3 248 km en 1851 à 16 465 km en 1869 — Fondation Napoléon','https://www.napoleon.org/fr/magazine/musee/files/Gare_Nord.asp'],['La France sous Napoléon III : l’essor économique et l’évolution sociale — Fondation Napoléon','https://www.napoleon.org/enseignants/documents/la-france-sous-napoleon-iii-lessor-economique-synthese']]},

/* 6 --------------------------------------------------------------- */
{short:'La IIIe République s’installe',col:'fra',dur:60,when:[1870,1914],dates:'1870 – 1914',
 cam:[FR(0),FR(8),PAR(9),PAR(14),cam(15,166.6,-22.3,30),cam(21,166.6,-22.3,30),FR(22),FR(60)],
 zones:FRz('fra',0.45,8,9.5,22).concat([Rg(ALS,GRIS,4,0.7,2)]),
 routes:[],
 labels:[
  L(1,2.35,48.86,'Paris',{mark:'ville',sub:'4 septembre 1870 : la République',dx:10,al:'left',gold:true,zmax:20}),
  L(4,7.4,48.4,'Alsace-Moselle',{sub:'allemande de 1871 à 1918',dx:10,al:'left',end:30}),
  L(10,2.35,48.87,'La Commune',{nomark:true,sub:'mars-mai 1871',zmin:20,end:14}),
  L(16,166.42,-22.24,'Presqu’île Ducos',{mark:'site',sub:'déportés de la Commune',dx:10,al:'left',zmin:20}),
  L(17,167.48,-22.6,'Île des Pins',{mark:'site',sub:'déportés',dx:10,al:'left',zmin:10}),
  L(34,2.5,46.6,'Une école dans chaque commune',{nomark:true,big:true,end:44})
 ],
 pulses:[Pu(1,2.35,48.86,'#ffd166'),Pu(16,166.42,-22.24,'#fb7185',true)],
 ph:[
  Ph(0,'4 septembre 1870 : la République','À Paris, la République est proclamée. Mais la guerre est perdue : en 1871, la France doit céder l’Alsace et une partie de la Lorraine à l’Allemagne.','fra'),
  Ph(9,'1871 : la Commune de Paris','Des Parisiens refusent la défaite et forment leur propre gouvernement, la Commune. L’armée l’écrase en mai 1871 : des milliers de morts. Plus de 4 000 communards sont déportés en Nouvelle-Calédonie, comme Louise Michel.','ame'),
  Ph(22,'Les républicains l’emportent','Peu à peu, les électeurs choisissent une majorité de républicains. En 1879, La Marseillaise devient l’hymne national ; en 1880, le 14 juillet devient la fête nationale. Les communards sont amnistiés et rentrent en France.','fra'),
  Ph(33,'1881 – 1882 : l’école de Jules Ferry','Les lois de Jules Ferry rendent l’école primaire gratuite (1881), puis obligatoire de 6 à 13 ans et laïque (1882). Les instituteurs apprennent aux enfants à lire, écrire, compter… et à aimer la République.','fra'),
  Ph(44,'1905 : la séparation des Églises et de l’État','La République garantit la liberté de croire ou de ne pas croire, mais elle ne paie plus aucun culte. Cette loi ne s’applique pas partout : ni en Alsace-Moselle, ni en Nouvelle-Calédonie, qui ont d’autres règles.','fra'),
  Ph(52,'Et en Nouvelle-Calédonie ?','Les écoles publiques accueillent surtout les enfants des colons. La plupart des enfants kanak, soumis à l’indigénat à partir de 1887, sont instruits dans les écoles des missions, catholiques ou protestantes.','kan')
 ],
 photos:[Sh('communards',15,21,'tr',2),Sh('marianne',23,32,'tr',2,'contain'),Sh('ferry',33,38,'tr',2,'contain'),Sh('classe1912',38,44,'bl',-2),Sh('strasbourg',45,51,'tr',2,'contain')],
 legend:[['fra','France'],[GRIS,'Alsace-Moselle, annexée par l’Allemagne (1871-1918)']],
 mots:[['Commune de Paris','Gouvernement révolutionnaire de Paris, de mars à mai 1871.'],['Déporté','Personne condamnée à être envoyée loin de son pays, comme les communards en Nouvelle-Calédonie.'],['Laïcité','Principe qui sépare les religions et l’État, et garantit la liberté de croire ou de ne pas croire.'],['Instituteur','Enseignant de l’école primaire.']],
 q:[['Que perd la France en 1871 ?','L’Alsace et une partie de la Lorraine (la Moselle), données à l’Allemagne.'],['Où sont déportés des communards ?','En Nouvelle-Calédonie : presqu’île Ducos et île des Pins.'],['Que décident les lois de Jules Ferry (1881-1882) ?','L’école primaire devient gratuite, obligatoire et laïque.'],['Que dit la loi de 1905 ?','Les Églises et l’État sont séparés : la République ne paie plus aucun culte.']],
 wiki:['Troisième République (France)','Commune de Paris','Lois Jules Ferry','Loi de séparation des Églises et de l\'État'],
 src:[['Loi de séparation des Églises et de l’État (9 décembre 1905) — Larousse','https://www.larousse.fr/encyclopedie/divers/loi_de_s%C3%A9paration_des_%C3%89glises_et_de_l%C3%89tat/143934'],['Les exceptions au droit des cultes issu de la loi de 1905 — Vie-publique.fr','https://www.vie-publique.fr/eclairage/20210-les-exceptions-au-droit-des-cultes-issu-de-la-loi-de-1905'],['Un colonialisme « glottophage » ? L’enseignement du français dans les écoles indigènes en Nouvelle-Calédonie (1863-1945) — Histoire de l’éducation, OpenEdition','https://journals.openedition.org/histoire-education/2264'],['Atlas de la Nouvelle-Calédonie, planche 48 : historique de l’enseignement — IRD','https://horizon.documentation.ird.fr/exl-doc/pleins_textes/divers16-08/010023282.pdf']]},

/* 7 --------------------------------------------------------------- */
{short:'Une République coloniale',col:'aus',dur:58,when:[1880,1914],dates:'1880 – 1914',
 cam:[W(0),W(9),cam(10,8,40,2.2),cam(20,8,40,2.2),cam(21,40,10,0.62),cam(33,40,10,0.62),W(34),W(50),NC(51),NC(58)],
 zones:ZS([Z('FRA','aus',0.5,0.5),Z('DZA','aus',1.5),Rg([-16.6,15.3,2],'aus',2.5,0.6),Z('VNM','aus',3),Rg([-149.5,-17.6,1.8],'aus',3.5,0.6),Z('NCL','aus',4),
  Z('TUN','aus',22),Z('LAO KHM','aus',24),Z('SEN MRT MLI GIN CIV BFA NER BEN','aus',26),Z('GAB COG CAF TCD','aus',28),Z('MDG COM','aus',29),Z('DJI','aus',29.5),Z('MAR','aus',31)]),
 routes:[],
 labels:[
  L(2,3.06,36.75,'Alger',{mark:'ville',sub:'depuis 1830',dy:-12,end:33}),L(4,165.6,-21.3,'Nouvelle-Calédonie',{mark:'star',gold:true,sub:'depuis 1853',dx:10,al:'left'}),
  L(11,2.35,48.86,'Paris',{mark:'ville',sub:'Jules Ferry, président du Conseil',dx:10,al:'left',end:20}),
  L(22,10.18,36.8,'Tunisie',{sub:'1881',dx:10,al:'left',end:33}),L(24,105.85,21.03,'Indochine',{sub:'Tonkin, 1883-1885',dx:10,al:'left'}),
  L(26,-4,15,'Afrique de l’Ouest',{nomark:true,big:true,end:50}),L(27,1.99,7.18,'Dahomey',{mark:'site',sub:'Béhanzin, 1894',dy:16,end:33}),
  L(29,47.5,-18.9,'Madagascar',{sub:'1895-1896',dx:10,al:'left'}),L(31,-6,32,'Maroc',{sub:'1912',dx:-10,al:'right'}),
  L(52,166.0,-21.5,'Réserves kanak, indigénat (1887)',{nomark:true,zmin:8})
 ],
 pulses:[Pu(4,165.6,-21.3,'#ffd166',true),Pu(11,2.35,48.86,'#ffd166')],
 ph:[
  Ph(0,'Un empire déjà commencé','En 1880, la France possède déjà l’Algérie (depuis 1830), une partie du Sénégal, la Cochinchine, Tahiti et la Nouvelle-Calédonie.','aus'),
  Ph(10,'Pourquoi conquérir ?','Jules Ferry et d’autres républicains veulent des colonies pour la richesse (matières premières, nouveaux marchés), la puissance de la France et, disent-ils, pour « civiliser » d’autres peuples. Des députés, comme Clemenceau, s’y opposent.','aus'),
  Ph(21,'Des conquêtes par la guerre','Tunisie (1881), Tonkin (1883-1885), Afrique de l’Ouest et Afrique centrale, Madagascar (1895-1896), Maroc (1912). Des peuples résistent, comme le roi Béhanzin au Dahomey ou l’almami Samory Touré.','aus'),
  Ph(34,'Des sujets, pas des citoyens','Dans les colonies, les colonisés ne sont pas citoyens. Le régime de l’indigénat leur impose des règles et des punitions spéciales, et souvent le travail forcé.','ame'),
  Ph(42,'1914 : le deuxième empire du monde','En 1914, l’empire colonial français est presque vingt fois plus grand que la France et compte environ 50 millions d’habitants. Seul l’Empire britannique est plus vaste.','aus'),
  Ph(50,'La Nouvelle-Calédonie dans l’empire','La Nouvelle-Calédonie est une colonie de peuplement : bagnards, colons et travailleurs venus d’Asie s’y installent, pendant que les Kanak sont regroupés dans des réserves et soumis à l’indigénat.','kan')
 ],
 photos:[Sh('ferry',10,18,'tr',2,'contain'),Sh('behanzin',21,27,'tr',2,'contain'),Sh('brazza',27,33,'bl',-2,'contain'),Sh('expo1900',42,50,'tr',2)],
 legend:[['aus','Territoires sous domination française (frontières actuelles)']],
 mots:[['Colonie','Territoire dominé et administré par un pays étranger.'],['Empire colonial','Ensemble des colonies d’un pays.'],['Indigénat','Règles spéciales et punitions imposées aux colonisés, sans jugement (en Nouvelle-Calédonie de 1887 à 1946).'],['Colonie de peuplement','Colonie où s’installent beaucoup d’habitants venus d’ailleurs.']],
 q:[['Quel homme politique défend la conquête de colonies dans les années 1880 ?','Jules Ferry.'],['Cite un chef qui a résisté à la conquête française.','Béhanzin (Dahomey), Samory Touré.'],['Les colonisés sont-ils des citoyens ?','Non : ils sont soumis au régime de l’indigénat.'],['Combien d’habitants compte l’empire colonial français en 1914 ?','Environ 50 millions.']],
 wiki:['Empire colonial français','Jules Ferry','Code de l\'indigénat','Afrique-Occidentale française'],
 src:[['Population et superficie des colonies françaises vers 1911 (Michel Huber) — Journal de la Société de statistique de Paris (1914), Numdam','https://www.numdam.org/item/JSFS_1914__55__213_0/'],['Georges Clemenceau, discours du 31 juillet 1885 contre la politique coloniale — Assemblée nationale','https://www2.assemblee-nationale.fr/decouvrir-l-assemblee/histoire/grands-moments-d-eloquence/georges-clemenceau-31-juillet-1885'],['Le code de l’indigénat (1881, 1887) — Université Laval (CEFAN)','https://axl.cefan.ulaval.ca/afrique/indigenat_code.htm'],['Histoire, module 2, chapitre 16 : indigénat (1887-1946), cantonnement — DENC','https://denc.gouv.nc/sites/default/files/documents/histoire_module2_chapitre16.pdf']]},

/* 8 --------------------------------------------------------------- */
{short:'L’âge industriel en France',col:'ere',dur:58,when:[1830,1914],dates:'1830 – 1914',
 cam:[FR(0),FR(48),NC(49),NC(58)],
 zones:[Rg(FRANCE,'ere',1,0.35,2),C(2.9,50.45,0.55,GRIS,10,0.75),C(4.35,45.45,0.3,GRIS,11,0.75),C(4.43,46.8,0.2,'ame',12,0.8)],
 routes:rails(3,'#7a5b2a').concat([r('jade',52,57,3,[[166.42,-22.3],[166.1,-22.65],[164.5,-23.6],[160,-26]],{ship:true,sp:'vapeur',exit:400})]),
 labels:[
  L(10,2.83,50.43,'Bassin minier du Nord',{sub:'charbon',dx:10,al:'left'}),L(11,4.39,45.43,'Saint-Étienne',{mark:'ville',sub:'charbon',dx:-10,al:'right'}),
  L(12,4.43,46.8,'Le Creusot',{mark:'site',sub:'acier, locomotives (Schneider)',dx:10,al:'left',gold:true}),
  L(20,3.17,50.69,'Roubaix, Lille',{mark:'ville',sub:'laine, coton',dx:10,dy:-10,al:'left'}),L(21,7.34,47.75,'Mulhouse',{mark:'ville',sub:'coton',dx:10,al:'left'}),
  L(22,4.84,45.76,'Lyon',{mark:'ville',sub:'soie',dx:10,al:'left'}),
  L(41,2.35,48.86,'Paris',{mark:'ville',sub:'métro (1900), cinéma (1895)',dx:10,al:'left',gold:true}),
  L(50,166.2,-21.6,'Thio',{mark:'site',sub:'mines de nickel',dx:10,al:'left'}),L(52,166.44,-22.27,'Nouméa',{mark:'port',sub:'le nickel part vers l’Europe',dx:10,al:'left'})
 ],
 pulses:[Pu(12,4.43,46.8,'#fb7185',true),Pu(50,166.2,-21.6,'#5eead4',true)],
 ph:[
  Ph(0,'La machine à vapeur','Au XIXe siècle, la machine à vapeur, qui brûle du charbon, fait tourner les usines et avancer les trains et les navires. C’est la révolution industrielle, venue d’Angleterre.','ere'),
  Ph(9,'Le charbon et le fer','Les mines du Nord, du Pas-de-Calais et de la Loire fournissent le charbon. Au Creusot, la famille Schneider fabrique de l’acier, des rails et des locomotives.','ere'),
  Ph(19,'Les usines et les villes','À Lille, Roubaix, Mulhouse ou Lyon, des milliers d’ouvriers travaillent dans de grandes usines textiles. Beaucoup de paysans quittent les campagnes pour la ville : c’est l’exode rural.','ere'),
  Ph(29,'La vie des ouvriers','Des journées de 12 heures ou plus, des salaires bas, des logements insalubres. Jusqu’à la loi de 1841, des enfants de moins de 8 ans travaillent à l’usine. Les ouvriers s’organisent : grèves, syndicats (autorisés en 1884).','ame'),
  Ph(39,'De nouvelles énergies','À la fin du siècle arrivent l’électricité, le pétrole et le moteur : le téléphone, l’automobile, le cinéma (1895), le métro de Paris (1900).','ere'),
  Ph(48,'Et en Nouvelle-Calédonie ?','Le nickel, découvert par Jules Garnier en 1864, est exploité à partir des années 1870 ; la Société Le Nickel naît en 1880. Il part vers les usines d’Europe. Des travailleurs viennent d’Asie et d’Océanie pour les mines.','jade')
 ],
 photos:[Sh('gare',1,8,'tr',2,'contain'),Sh('filature1835',19,28,'tr',2,'contain'),Sh('expo1900',39,47,'bl',-2),Sh('thio1900',49,58,'tr',2)],
 legend:[['ere','France'],[GRIS,'Bassins houillers (charbon)'],['#7a5b2a','Grandes lignes de chemin de fer (schéma)'],['jade','Le nickel calédonien']],
 mots:[['Révolution industrielle','Grand changement : les machines et les usines remplacent le travail à la main.'],['Ouvrier','Personne qui travaille dans une usine ou une mine contre un salaire.'],['Exode rural','Départ des habitants des campagnes vers les villes.'],['Syndicat','Association de travailleurs qui défendent leurs droits.']],
 q:[['Quelle énergie fait marcher la machine à vapeur ?','Le charbon.'],['Que fabrique-t-on au Creusot ?','De l’acier, des rails et des locomotives.'],['Que change la loi de 1841 ?','Elle interdit de faire travailler à l’usine les enfants de moins de 8 ans.'],['Qu’est-ce qui part de Nouvelle-Calédonie vers les usines d’Europe ?','Le nickel.']],
 wiki:['Révolution industrielle','Le Creusot','Exode rural','Société Le Nickel'],
 src:[['22 mars 1841 : limitation législative du travail des enfants — Hérodote.net','https://www.herodote.net/almanach-ID-555.php'],['Le travail des enfants et des filles mineures en Anjou (1841-1892) — Archives départementales de Maine-et-Loire','https://archives.maine-et-loire.fr/fileadmin/decouvrir_apprendre/offre_pedagogique/fiches_pedagogiques/28_Travail_enfants_BD.pdf'],['La France sous Napoléon III : l’essor économique et l’évolution sociale — Fondation Napoléon','https://www.napoleon.org/enseignants/documents/la-france-sous-napoleon-iii-lessor-economique-synthese']]},

/* 9 --------------------------------------------------------------- */
{short:'La Grande Guerre (1914 – 1918)',col:'fra',dur:60,when:[1914,1918],dates:'1914 – 1918',
 cam:[EU(0),EU(8),cam(9,4.5,49.4,5.5),cam(28,4.5,49.4,5.5),FR(29),FR(38),NC(39),NC(48),cam(49,4.5,49.4,5.5),cam(60,4.5,49.4,5.5)],
 zones:ZS([Z('FRA GBR','fra',1),Z('RUS','fra',1.5,0.45),Z('DEU AUT HUN CZE SVK',GRIS,2),Z('BEL','fra',9,0.45)]),
 routes:[r(GRIS,9,13,3.4,[[6.5,50.8],[4.4,50.4],[3.4,49.4],[3.2,48.95]]),r('fra',13,15,3.4,[[2.5,48.6],[3.5,48.95]],{straight:true,step:0.02}),r('#7a5b2a',15,19,2.6,FO,{nohead:true,dash:true})],
 labels:[
  L(1,18.41,43.86,'Sarajevo',{mark:'site',sub:'28 juin 1914',dy:-12,end:8}),L(3,10.5,51.5,'Allemagne',{nomark:true,end:8}),L(3.5,16,47.8,'Autriche-Hongrie',{nomark:true,end:8}),L(4,37,56,'Russie',{nomark:true,end:8}),
  L(13,3.5,48.95,'La Marne',{mark:'site',sub:'septembre 1914',dx:10,dy:14,al:'left'}),L(16,2.6,51.05,'Le front',{nomark:true,sub:'de la mer du Nord à la Suisse',dx:-10,al:'right',end:28}),
  L(20,5.39,49.16,'Verdun',{mark:'site',sub:'1916',dx:10,al:'left',gold:true}),L(22,2.7,49.97,'Somme',{mark:'site',sub:'1916',dy:-14}),
  L(40,166.44,-22.27,'Nouméa',{mark:'port',sub:'départ des soldats',dx:10,al:'left'}),L(44,165.2,-21.0,'Révolte kanak, 1917',{nomark:true,dx:-10,al:'right',zmin:8}),
  L(50,2.9,49.43,'Rethondes',{mark:'site',sub:'11 novembre 1918',dx:-10,al:'right',gold:true})
 ],
 pulses:[Pu(20,5.39,49.16,'#fb7185',true),Pu(50,2.9,49.43,'#ffd166',true)],
 ph:[
  Ph(0,'Été 1914 : la guerre','Après l’assassinat de l’héritier d’Autriche-Hongrie à Sarajevo, l’Allemagne et l’Autriche-Hongrie affrontent la France, le Royaume-Uni et la Russie. Les soldats partent en pensant rentrer avant Noël.','fra'),
  Ph(9,'Une guerre de tranchées','L’armée allemande traverse la Belgique, mais elle est arrêtée sur la Marne en septembre 1914. Le front s’immobilise : de la mer du Nord à la Suisse, les soldats vivent dans des tranchées, dans la boue, sous les obus.','fra'),
  Ph(19,'1916 : Verdun et la Somme','Pendant dix mois, Français et Allemands se battent à Verdun : plus de 300 000 soldats y meurent. La même année, la bataille de la Somme fait encore plus de victimes.','ame'),
  Ph(29,'Toute la société en guerre','À l’arrière, les femmes remplacent les hommes aux champs et dans les usines d’armes. Des soldats viennent des colonies : d’Afrique, d’Indochine, du Pacifique.','fra'),
  Ph(38,'Les Calédoniens dans la guerre','Environ 2 000 Calédoniens partent se battre en France, dont plus d’un millier de tirailleurs kanak, qui ne sont pourtant pas citoyens. Près de 600 ne reviendront pas. En 1917, une révolte kanak éclate dans le Nord.','kan'),
  Ph(48,'11 novembre 1918 : l’armistice','Les combats s’arrêtent. La France a perdu 1,4 million de soldats. Dans chaque commune, un monument aux morts rappelle leurs noms. L’Alsace et la Moselle redeviennent françaises.','fra')
 ],
 photos:[Sh('sarajevo1914',1,8,'tr',2,'contain'),Sh('tranchee1918',15,22,'bl',-2),Sh('munitionnettes',29,34,'tr',2),Sh('senegalais1914',34,38,'bl',-2),Sh('tirailleurs',40,47,'tr',2,'contain'),Sh('armistice1918',49,57,'tr',2)],
 legend:[['fra','France et ses alliés (contours actuels)'],[GRIS,'Allemagne, Autriche-Hongrie'],['#7a5b2a','Le front (1914-1918)']],
 mots:[['Tranchée','Fossé creusé pour s’abriter des tirs ennemis.'],['Front','Ligne où les deux armées s’affrontent.'],['Poilu','Surnom des soldats français de 14-18.'],['Armistice','Accord pour arrêter les combats.']],
 q:[['Contre qui la France se bat-elle en 1914 ?','Contre l’Allemagne et l’Autriche-Hongrie.'],['Quelle grande bataille a lieu à Verdun ?','En 1916, Français et Allemands s’y battent pendant dix mois ; plus de 300 000 soldats meurent.'],['Combien de Calédoniens partent se battre ?','Environ 2 000, dont plus d’un millier de tirailleurs kanak.'],['Que se passe-t-il le 11 novembre 1918 ?','L’armistice : les combats s’arrêtent.']],
 wiki:['Première Guerre mondiale','Bataille de Verdun','Armistice du 11 novembre 1918','Monument aux morts'],
 src:[['Les causes de la Grande Guerre — ministère des Armées, Chemins de mémoire','https://www.defense.gouv.fr/chemins-memoire/histoire-memoires/ressources-historiques/premiere-guerre-mondiale/marche-guerre/causes-grande'],['Un deuil national — ministère des Armées, Chemins de mémoire','https://www.defense.gouv.fr/chemins-memoire/histoire-memoires/ressources-historiques/premiere-guerre-mondiale/sorties-guerre/deuil-national'],['Les Calédoniens dans la Grande Guerre — Musée de la Ville de Nouméa','https://www.noumea.nc/sites/default/files/lieux/musee-ville/caledoniens-grande-guerre.pdf'],['La Nouvelle-Calédonie dans les deux guerres mondiales — Chemins de mémoire','https://www.cheminsdememoire.gouv.fr/en/new-caledonia-two-world-wars']]},

/* 10 -------------------------------------------------------------- */
{short:'La France dans la Seconde Guerre mondiale',col:'ame',dur:60,when:[1939,1945],dates:'1939 – 1945',
 cam:[FR(0),FR(7),cam(8,0,49,3.4),cam(13,0,49,3.4),FR(14),FR(27),NC(28),NC(37),cam(38,20,30,1.6),cam(44,20,30,1.6),FR(46),FR(60)],
 zones:ZS([Rg(FRANCE,'fra',0.5,0.4,2),Rg(ZO,GRIS,3,0.6,2),Z('GBR','gbr',9,0.5),Z('NCL','kan',29,0.7)]),
 routes:[r(GRIS,0.5,4,3.4,[[6.8,50.2],[4.94,49.7],[3.0,49.4],[2.35,48.86]]),r('lap',48,52,3.4,[[-1.2,50.4],[-0.8,49.35]],{straight:true,step:0.02}),r('lap',52,54,3.2,[[6.3,42.3],[6.6,43.2]],{straight:true,step:0.02})],
 labels:[
  L(1,4.94,49.7,'Sedan',{mark:'site',sub:'mai 1940',dx:10,al:'left',end:13}),
  L(5,1.5,48.2,'Zone occupée',{nomark:true,big:true,end:27}),L(5.5,4.4,44.4,'Zone « libre »',{nomark:true,big:true,sub:'occupée à son tour en 1942',end:27}),
  L(9,-0.13,51.5,'Londres',{mark:'ville',sub:'appel du 18 juin 1940',dx:10,al:'left',gold:true,end:13}),
  L(15,3.43,46.13,'Vichy',{mark:'ville',sub:'gouvernement de Pétain',dx:-10,al:'right',end:27}),L(20,2.45,48.92,'Drancy',{mark:'site',sub:'camp d’internement',dx:-10,dy:-10,al:'right',end:27}),
  L(29,166.44,-22.27,'Nouméa',{mark:'port',sub:'ralliement, 19 septembre 1940',dx:10,al:'left',gold:true}),
  L(39,23.47,31.6,'Bir Hakeim',{mark:'site',sub:'1942, Bataillon du Pacifique',dx:10,al:'left',gold:true}),
  L(49,-0.8,49.35,'Normandie',{mark:'site',sub:'6 juin 1944',dy:-14}),L(53,6.6,43.2,'Provence',{mark:'site',sub:'15 août 1944',dx:10,al:'left'}),
  L(55,2.35,48.86,'Paris libéré',{mark:'ville',sub:'25 août 1944',dx:10,al:'left',gold:true})
 ],
 pulses:[Pu(9,-0.13,51.5,'#ffd166',true),Pu(29,166.44,-22.27,'#ffd166',true),Pu(55,2.35,48.86,'#ffd166',true)],
 ph:[
  Ph(0,'1940 : la défaite','En mai-juin 1940, l’armée allemande envahit la France en six semaines. Des millions de personnes fuient sur les routes : c’est l’exode.','ame'),
  Ph(8,'18 juin 1940 : l’appel','Depuis Londres, à la radio, le général de Gaulle appelle les Français à continuer le combat : c’est le début de la France libre.','fra'),
  Ph(14,'Occupation et collaboration','Le maréchal Pétain signe l’armistice et gouverne depuis Vichy. La France est coupée en deux. Le régime de Vichy collabore avec l’Allemagne nazie : environ 76 000 juifs sont déportés de France vers les camps de la mort ; très peu reviennent.','ame'),
  Ph(28,'La Nouvelle-Calédonie choisit la France libre','Le 19 septembre 1940, la Nouvelle-Calédonie se rallie au général de Gaulle. En 1942, des milliers de soldats américains s’y installent : le pays devient une grande base alliée.','kan'),
  Ph(38,'Résister','En France, des résistants cachent des personnes poursuivies, sabotent, renseignent les Alliés. Le Bataillon du Pacifique, avec des Calédoniens et des Tahitiens, se bat à Bir Hakeim, en Libye, en 1942.','fra'),
  Ph(46,'1944 – 1945 : la Libération','Les Alliés débarquent en Normandie (6 juin 1944) puis en Provence (15 août). Paris est libéré le 25 août 1944. L’Allemagne capitule le 8 mai 1945.','lap')
 ],
 photos:[Sh('exode1940',1,7,'tr',2),Sh('degaulle1943',8,13,'tr',2,'contain'),Sh('montoire1940',15,24,'tr',2),Sh('troupesnc1942',30,37,'bl',-2),Sh('birhakeim1942',39,45,'tr',2),Sh('normandie1944',48,53,'bl',-2),Sh('champs1944',54,60,'tr',2)],
 legend:[['fra','France'],[GRIS,'Zone occupée par l’Allemagne (1940)'],['gbr','Royaume-Uni'],['kan','Nouvelle-Calédonie, ralliée à la France libre'],['lap','Débarquements alliés (1944)']],
 mots:[['Occupation','Présence et contrôle d’un pays par une armée étrangère.'],['Collaboration','Politique du gouvernement de Vichy qui aide l’Allemagne nazie.'],['Résistance','Action de ceux qui luttent contre l’occupant et contre Vichy.'],['Libération','Fin de l’occupation, grâce aux Alliés et aux résistants.']],
 q:[['Qui lance l’appel du 18 juin 1940 ?','Le général de Gaulle, depuis Londres.'],['Qui gouverne à Vichy ?','Le maréchal Pétain, qui collabore avec l’Allemagne nazie.'],['Quel camp la Nouvelle-Calédonie choisit-elle en 1940 ?','La France libre du général de Gaulle (19 septembre 1940).'],['Quand Paris est-il libéré ?','Le 25 août 1944.']],
 wiki:['Seconde Guerre mondiale','Appel du 18 Juin','Régime de Vichy','Libération de Paris'],
 src:[['Aux origines de la France libre : l’appel du 18 juin — ministère des Armées, Chemins de mémoire','https://www.defense.gouv.fr/chemins-memoire/histoire-memoires/ressources-historiques/seconde-guerre-mondiale/resister/france-libre/aux'],['Les grandes rafles de Juifs en France — Chemins de mémoire','https://www.cheminsdememoire.gouv.fr/en/les-grandes-rafles-de-juifs-en-france'],['1939-1945 : la Nouvelle-Calédonie dans le second conflit mondial — Musée de la Ville de Nouméa','https://www.noumea.nc/sites/default/files/lieux/musee-seconde-guerre-mondiale/1939-1945-nouvelle-caledonie-second-conflit-mondial.pdf'],['L’invasion (mai-juin 1940) — ministère des Armées, Chemins de mémoire','https://www.defense.gouv.fr/chemins-memoire/histoire-memoires/ressources-historiques/seconde-guerre-mondiale/operations-militaires/1939-13']]},

/* 11 -------------------------------------------------------------- */
{short:'La Ve République',col:'fra',dur:58,when:[1945,2026],dates:'1945 – aujourd’hui',
 cam:[FR(0),FR(18),cam(19,3,40,2.4),cam(28,3,40,2.4),FR(29),FR(38),EU(39),EU(48),NC(49),NC(58)],
 zones:ZS([Rg(FRANCE,'fra',0.5,0.45,2),(function(z){return z?ext(z,{t2:28,t3:29.5}):null;})(Z('DZA','ame',20,0.5)),Z(UE27,'mis',41,0.45),Z('NCL','kan',50,0.7)]),
 routes:[],
 labels:[
  L(1,2.35,48.86,'Paris',{mark:'ville',sub:'les femmes votent (1945)',dx:10,al:'left',gold:true,end:18}),
  L(10,2.32,48.87,'Élysée',{nomark:true,sub:'président de la République',dy:16,end:18}),
  L(20,3,29,'Algérie',{nomark:true,big:true,sub:'indépendante en 1962',end:28}),
  L(30,2.5,46.6,'Président élu par tous (depuis 1965)',{nomark:true,big:true,end:38}),
  L(41,7.75,48.58,'Strasbourg',{mark:'ville',sub:'Parlement européen',dx:10,al:'left',end:48}),L(42,4.35,50.85,'Bruxelles',{mark:'ville',dx:10,dy:-8,al:'left',end:48}),
  L(50,165.9,-21.6,'Nouvelle-Calédonie',{nomark:true,big:true,sub:'statut particulier',zmin:8})
 ],
 pulses:[Pu(1,2.35,48.86,'#ffd166'),Pu(50,165.9,-21.6,'#ffd166',true)],
 ph:[
  Ph(0,'1945 – 1946 : reconstruire','À la Libération, les femmes votent pour la première fois (1945). La IVe République naît en 1946. L’indigénat est supprimé dans les colonies : la Nouvelle-Calédonie devient un territoire d’outre-mer.','fra'),
  Ph(9,'1958 : la Ve République','Pendant la guerre d’Algérie, le général de Gaulle revient au pouvoir. Une nouvelle Constitution, approuvée par référendum le 28 septembre 1958, donne beaucoup de pouvoir au président de la République.','fra'),
  Ph(19,'1962 : l’Algérie indépendante','Après huit ans de guerre, l’Algérie devient indépendante en 1962. La même année, les Français décident par référendum que le président sera élu par tous les électeurs ; c’est fait pour la première fois en 1965.','ame'),
  Ph(29,'Une société qui change','Télévision, voitures, logements modernes : la France change très vite. Le droit de vote passe à 18 ans (1974), la peine de mort est abolie (1981), la loi sur la parité entre femmes et hommes est votée en 2000.','fra'),
  Ph(39,'La France et l’Europe','La France fonde avec ses voisins la Communauté européenne (1957), devenue l’Union européenne. Depuis 2002, on paie en euros en France métropolitaine ; en Nouvelle-Calédonie, on garde le franc pacifique.','mis'),
  Ph(49,'Et la Nouvelle-Calédonie ?','La Constitution de la Ve République donne à la Nouvelle-Calédonie un statut particulier, prévu par les accords de Matignon-Oudinot (1988) et de Nouméa (1998). Voir le dernier chapitre du volet « Histoire de la Nouvelle-Calédonie ».','kan')
 ],
 photos:[Sh('vote1945',1,8,'tr',2,'contain'),Sh('degaulle1963',9,18,'tr',2,'contain'),Sh('urne',30,38,'bl',-2),Sh('parlementeu',40,48,'tr',2),Sh('drapeauxnc',50,58,'tr',2,'contain')],
 legend:[['fra','France'],['ame','Algérie (indépendante en 1962)'],['mis','Union européenne aujourd’hui'],['kan','Nouvelle-Calédonie']],
 mots:[['Constitution','Texte qui fixe les règles de fonctionnement de l’État.'],['Référendum','Vote où les électeurs répondent par oui ou par non à une question.'],['Président de la République','Chef de l’État, élu au suffrage universel direct pour 5 ans.'],['Union européenne','Groupe de 27 pays européens qui travaillent ensemble.']],
 q:[['En quelle année les femmes votent-elles pour la première fois en France ?','En 1945.'],['Qui fonde la Ve République en 1958 ?','Le général de Gaulle (Constitution approuvée par référendum le 28 septembre 1958).'],['Comment le président est-il élu depuis 1965 ?','Par tous les électeurs, au suffrage universel direct.'],['Quelle monnaie utilise-t-on en Nouvelle-Calédonie ?','Le franc pacifique (en métropole, l’euro).']],
 wiki:['Cinquième République (France)','Constitution française du 4 octobre 1958','Guerre d\'Algérie','Union européenne'],
 src:[['Naissance de la Constitution de 1958 — Élysée','https://www.elysee.fr/la-presidence/naissance-de-la-constitution-de-1958'],['Les référendums de la Ve République et leurs résultats — Vie-publique.fr','https://www.vie-publique.fr/fiches/23970-les-referendums-de-la-ve-republique-et-leurs-resultats'],['Le 29 avril 1945, les Françaises votent — Éduscol','https://eduscol.education.gouv.fr/6594/le-29-avril-1945-les-francaises-votent'],['La Constitution du 27 octobre 1946 — Élysée','https://www.elysee.fr/la-presidence/la-constitution-du-27-octobre-1946']]}
];

/* textes « Facile » (une phrase par étape) et mauvaises réponses du quiz */
window.FACILE=window.FACILE||{};window.QCM=window.QCM||{};
window.FACILE.france=[
['👑 Avant 1789, le *roi Louis XVI* a *tous les pouvoirs*. Le *tiers état* paie presque tous les impôts.',
 '🏛️ En *1789*, le roi réunit les *états généraux* à *Versailles*. Les députés veulent une *Constitution*.',
 '🏰 Le *14 juillet 1789*, le peuple de Paris prend la *Bastille*.',
 '📜 Le *26 août 1789* : la *Déclaration des droits de l’homme*. « Les hommes naissent *libres et égaux* en droits. »',
 '🗺️ En *1790*, la France est découpée en *83 départements*.',
 '🌊 Les *Kanak* ne savent rien de tout cela. *La Pérouse* a disparu dans le Pacifique.'],
['⚔️ La France est en *guerre* contre l’Autriche et la Prusse. Elle gagne à *Valmy* en *1792*.',
 '🇫🇷 Le *21 septembre 1792*, la royauté est abolie : c’est la *République*.',
 '⚖️ En *1793*, *Louis XVI* est jugé et *guillotiné*.',
 '😨 *1793-1794* : la *Terreur*. On exécute les ennemis de la République.',
 '⛓️ En *1794*, l’*esclavage* est aboli. *Napoléon* le rétablira en 1802.',
 '🎶 Le *drapeau tricolore*, *La Marseillaise* et la *devise* viennent de la Révolution.'],
['⚔️ Le général *Napoléon Bonaparte* prend le pouvoir en *1799*.',
 '👑 En *1804*, il devient *empereur* des Français.',
 '📘 Il crée le *Code civil*, les *préfets*, les *lycées*. Ils existent encore.',
 '🗺️ En *1811*, l’*Empire* de Napoléon va de *Hambourg* à *Rome*.',
 '❄️ En *1812*, la *campagne de Russie* est un *désastre*.',
 '🏝️ Battu à *Waterloo* en *1815*, Napoléon meurt en exil à *Sainte-Hélène*.'],
['👑 En *1815*, les *rois* reviennent. Seuls les hommes *riches* votent.',
 '✊ En *1830*, Paris se révolte : *Louis-Philippe* devient roi. La France prend *Alger*.',
 '🇫🇷 En *février 1848*, c’est la *IIe République*.',
 '🗳️ En *1848*, *tous les hommes* de 21 ans peuvent *voter*. Les femmes, en 1944.',
 '⛓️ Le *27 avril 1848*, *Victor Schœlcher* fait *abolir l’esclavage* pour toujours.',
 '👑 En *1852*, *Louis-Napoléon Bonaparte* devient l’empereur *Napoléon III*.'],
['👑 *Napoléon III* gouverne avec autorité. *Victor Hugo* doit quitter la France.',
 '🚂 Le *train* arrive partout : *3 200 km* de rails en 1851, plus de *16 000 km* en 1869.',
 '🏙️ *Haussmann* transforme *Paris* : grandes avenues, égouts, parcs.',
 '🚩 Le *24 septembre 1853*, la France *prend possession* de la *Nouvelle-Calédonie*, à *Balade*.',
 '🏔️ En *1860*, la *Savoie* et *Nice* deviennent françaises.',
 '💥 En *1870*, Napoléon III est battu à *Sedan*. L’Empire *s’effondre*.'],
['🇫🇷 Le *4 septembre 1870*, la *République* revient. La France perd l’*Alsace-Moselle*.',
 '✊ En *1871*, la *Commune de Paris* est écrasée. Des communards sont *déportés en Nouvelle-Calédonie*.',
 '🎶 *La Marseillaise* devient l’hymne (1879), le *14 juillet* la fête nationale (1880).',
 '🏫 *Jules Ferry* : l’école devient *gratuite*, *obligatoire* et *laïque* (1881-1882).',
 '⛪ En *1905*, la loi *sépare les Églises et l’État*.',
 '📖 En Nouvelle-Calédonie, les enfants *kanak* vont surtout à l’école des *missions*.'],
['🌍 En 1880, la France a déjà des *colonies* : *Algérie*, *Tahiti*, *Nouvelle-Calédonie*…',
 '💰 *Jules Ferry* veut des colonies pour la *richesse* et la *puissance* de la France.',
 '⚔️ La France *conquiert* par la guerre en *Afrique* et en *Asie*. Des peuples *résistent*.',
 '🚫 Les colonisés ne sont *pas citoyens*. Ils subissent l’*indigénat*.',
 '🗺️ En *1914*, l’empire français a *50 millions* d’habitants.',
 '🏝️ En Nouvelle-Calédonie, les *Kanak* sont regroupés dans des *réserves*.'],
['🚂 La *machine à vapeur*, qui brûle du *charbon*, fait marcher les *usines* et les *trains*.',
 '⛏️ Le *charbon* vient des *mines* du Nord. Au *Creusot*, on fabrique des *locomotives*.',
 '🏭 Des *ouvriers* travaillent dans de grandes *usines*. Les paysans partent en *ville*.',
 '😓 Les ouvriers travaillent *12 heures par jour*. Des *enfants* aussi, avant la loi de *1841*.',
 '💡 Puis arrivent l’*électricité*, l’*automobile*, le *cinéma* et le *métro*.',
 '⛏️ Le *nickel* de Nouvelle-Calédonie part vers les *usines d’Europe*.'],
['⚔️ En *1914*, la *guerre* éclate : la France contre l’*Allemagne* et l’*Autriche-Hongrie*.',
 '🕳️ Les soldats vivent dans des *tranchées*, dans la *boue*, sous les *obus*.',
 '💀 En *1916*, à *Verdun*, plus de *300 000 soldats* meurent.',
 '👩‍🏭 Les *femmes* travaillent dans les *usines*. Des soldats viennent des *colonies*.',
 '🏝️ *2 000 Calédoniens* partent, dont des *tirailleurs kanak*. Près de *600* ne reviennent pas.',
 '🕊️ Le *11 novembre 1918*, c’est l’*armistice*. La guerre est finie.'],
['💥 En *1940*, l’*Allemagne* envahit la France. Les gens fuient : c’est l’*exode*.',
 '📻 Le *18 juin 1940*, *de Gaulle* appelle à continuer le combat, depuis *Londres*.',
 '⚫ *Pétain* gouverne à *Vichy* et *collabore* avec les nazis. Des *juifs* sont déportés.',
 '🏝️ Le *19 septembre 1940*, la *Nouvelle-Calédonie* choisit la *France libre*.',
 '✊ Des *résistants* luttent. Le *Bataillon du Pacifique* se bat à *Bir Hakeim*.',
 '🎉 *Juin 1944* : débarquement en *Normandie*. *Paris* est libéré le *25 août 1944*.'],
['🗳️ En *1945*, les *femmes* votent pour la première fois. L’*indigénat* est supprimé.',
 '🇫🇷 En *1958*, *de Gaulle* fonde la *Ve République*.',
 '🌍 En *1962*, l’*Algérie* devient *indépendante*.',
 '📺 La France change : *télévision*, *voitures*. On vote à *18 ans* depuis 1974.',
 '🇪🇺 La France construit l’*Europe*. En Nouvelle-Calédonie, on garde le *franc pacifique*.',
 '🏝️ La *Nouvelle-Calédonie* a un *statut particulier*.']
];
window.QCM.france=[
[['Les députés, élus par tous.','Le pape.'],['Le roi prend la fuite en Angleterre.','La première école publique ouvre.'],['Le Code civil.','La Constitution de 1958.'],['En 13 régions.','En 33 communes.']],
[['Le 14 juillet 1789.','Le 2 décembre 1804.'],['Il devient empereur.','Il part en exil à Sainte-Hélène.'],['Le 27 avril 1848.','Le 11 novembre 1918.'],['La Tour Eiffel.','Le Code civil.']],
[['En 1789.','En 1848.'],['Les départements.','La Sécurité sociale.'],['Par une victoire : la Russie devient française.','Par un traité de paix signé à Moscou.'],['À Austerlitz.','À Valmy.']],
[['Seulement les hommes riches.','Tous les hommes et toutes les femmes.'],['La Bastille est prise.','La IIIe République est proclamée.'],['Jules Ferry.','Napoléon Ier.'],['Louis-Philippe.','Charles X.']],
[['Il fait construire le métro.','Il fait creuser le canal de Suez.'],['Le 4 septembre 1774, à Balade.','Le 14 juillet 1789, à Nouméa.'],['L’Alsace et la Lorraine.','La Corse et la Bretagne.'],['Une révolution à Paris le chasse.','Il meurt de maladie.']],
[['La Savoie et Nice.','L’Algérie.'],['En Algérie.','À Tahiti.'],['L’école devient payante et réservée aux garçons.','L’école devient obligatoire jusqu’à 16 ans.'],['Tous les Français doivent avoir la même religion.','L’État paie les prêtres et les pasteurs.']],
[['Victor Hugo.','Napoléon III.'],['Louis XVI, Robespierre.','Jules Garnier, Febvrier-Despointes.'],['Oui, comme les Français.','Oui, depuis 1848.'],['Environ 5 millions.','Environ 500 millions.']],
[['Le pétrole.','Le vent.'],['Des tissus de soie.','Du nickel.'],['Elle crée les congés payés.','Elle rend l’école obligatoire.'],['Le charbon.','La soie.']],
[['Contre le Royaume-Uni et la Russie.','Contre le Japon.'],['Le débarquement allié de 1944.','Une victoire de Napoléon.'],['Environ 200.','Environ 20 000.'],['La guerre commence.','Paris est libéré.']],
[['Le maréchal Pétain, depuis Vichy.','Jules Ferry, depuis Paris.'],['Le général de Gaulle.','Le président américain.'],['Le gouvernement de Vichy.','Le Japon.'],['Le 18 juin 1940.','Le 11 novembre 1918.']],
[['En 1848.','En 1981.'],['Napoléon III.','Jules Ferry.'],['Par les députés seulement.','Il est nommé par le roi.'],['L’euro.','Le dollar australien.']]
];

A.add({id:'france',title:'Histoire de France (1789 – aujourd’hui)',tag:'11 chapitres · Révolution, Empire, Républiques, industrie, guerres mondiales',col:'fra',proj:'plan',
 sub:'De la Révolution à la Ve République : ce que vit la France pendant que s’écrit, de l’autre côté du monde, l’histoire de la Nouvelle-Calédonie.',
 frise:{from:1780,to:2026,lin:true,ticks:[[1789,'1789'],[1804,'1804',1],[1848,'1848'],[1870,'1870',1],[1882,'1882'],[1914,'1914',1],[1940,'1940'],[1958,'1958',1]]},
 info:'<p><b>Cycle 3, programmes adaptés à la Nouvelle-Calédonie</b> (repères de progressivité DENC) : CM1, thème 3 « De la monarchie absolue à la République (1789-1914) » — la Révolution, Napoléon, 1848, l’école de Jules Ferry, la IIIe République coloniale (chapitres 1 à 7) ; CM2, thème 2 « L’âge industriel en France et en Nouvelle-Calédonie » (chapitre 8, avec le chapitre 7 du volet « Histoire de la Nouvelle-Calédonie » et le volet nickel) ; CM2, thème 3 « La France et la Nouvelle-Calédonie de 1914 à nos jours » (chapitres 9 à 11, avec les chapitres 8 et 9 du volet calédonien).</p><p><b>Un pont avec le Pacifique</b> : chaque chapitre se termine, quand c’est possible, par ce qui se passe au même moment en Nouvelle-Calédonie (La Pérouse, 1853, la Commune et la déportation, l’indigénat, le nickel, les tirailleurs kanak, le ralliement de 1940).</p><p><b>Schémas</b> : les pays sont coloriés avec leurs frontières actuelles ; l’Europe de 1811, l’Alsace-Moselle, la zone occupée et le réseau ferré sont tracés à grands traits. Les effectifs sont des ordres de grandeur.</p><p><b>Neutralité</b> : le dernier chapitre s’en tient aux faits et ne prend pas position sur l’avenir institutionnel de la Nouvelle-Calédonie.</p>',
 chapters:CH});
})();
