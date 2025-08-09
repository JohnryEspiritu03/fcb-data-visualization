// contain span element in a variable
const dateElement = document.getElementById('date');

// generate current date
let currentDate = new Date();

console.log(currentDate);

dateElement.innerHTML = currentDate.toLocaleDateString('en-US', {year: "numeric", month: "long", day: "numeric"});

// Twitter trends API:

const url = 'https://twitter-trends5.p.rapidapi.com/twitter/request.php';
const options = {
	method: 'POST',
	headers: {
		'x-rapidapi-key': '765bd16b0dmsh7b912d5712236b5p16f88fjsn93b93b81332a',
		'x-rapidapi-host': 'twitter-trends5.p.rapidapi.com',
		'Content-Type': 'application/x-www-form-urlencoded'
	},
	body: new URLSearchParams({woeid: "23424934"})

	// fetch method - used to send request to an API
};

fetch(url, options)
.then(res => res.json())
.then(result => {
	console.log(result.trends);
	let trendingTopics = [];

	for (let i = 0; i < 10; i++) {
		trendingTopics.push(result.trends[i]);
	}

	let topics = trendingTopics.map(topic => {
		return topic.name;
	})
	console.log(topics);
	let volumes = trendingTopics.map(topic => {
		return topic.volume;
	})

	console.log(volumes);

	const myChart = document.getElementById("myChart");

	let barChart = new Chart(myChart, {
	        type: 'bar',
	        data: {
	          labels: topics,
	          datasets: [{
	            label: '# of tweets/xeets',
	            data: volumes,
	            borderWidth: 2,
	            backgroundColor: [
	                'rgba(255, 99, 132, 0.2)',
	                'rgba(255, 159, 64, 0.2)',
	                'rgba(255, 205, 86, 0.2)',
	                'rgba(75, 192, 192, 0.2)',
	                'rgba(54, 162, 235, 0.2)',
	                'rgba(153, 102, 255, 0.2)',
	                'rgba(201, 203, 207, 0.2)'
	            ],
	            borderColor: [
	                'rgb(255, 99, 132)',
	                'rgb(255, 159, 64)',
	                'rgb(255, 205, 86)',
	                'rgb(75, 192, 192)',
	                'rgb(54, 162, 235)',
	                'rgb(153, 102, 255)',
	                'rgb(201, 203, 207)'
	            ],
	            hoverBackgroundColor: [
	                'rgb(255, 99, 132)',
	                'rgb(255, 159, 64)',
	                'rgb(255, 205, 86)',
	                'rgb(75, 192, 192)',
	                'rgb(54, 162, 235)',
	                'rgb(153, 102, 255)',
	                'rgb(201, 203, 207)'
	            ]
	          }]
	        },
	        options: {
	          indexAxis: 'y',
	          scales: {
	            y: {
	              beginAtZero: true
	            }
	          }
	        }
	    });
})

// let myPost = {
// 	name:"MAHALIMA LIMIT BREAKERS",
// 	query:"MAHALIMA+LIMIT+BREAKERS",
// 	url:"search?q=%22MAHALIMA+LIMIT+BREAKERS%22",
// 	volume:54400,
// 	volumeShort:"53.7K",
// 	domainContext:"Pop"
// }

// console.log(myPost.name);
// console.log(myPost.query);
// console.log(myPost.url);
// console.log(myPost.volume);

// let graphData = [
// 	{
// 		name:"MAHALIMA LIMIT BREAKERS",
// 		query:"MAHALIMA+LIMIT+BREAKERS",
// 		url:"search?q=%22MAHALIMA+LIMIT+BREAKERS%22",
// 		volume:54400,
// 		volumeShort:"53.7K",
// 		domainContext:"Pop"
// 	},
// 	{
// 		name:"WILLACE THE DAY",
// 		query:"WILLACE+THE+DAY",
// 		url:"search?q=%22WILLACE+THE+DAY%22",
// 		volume:18799,
// 		volumeShort:"18.4K",
// 		domainContext:"Only on X"
// 	},
// 	{
// 		name:"BINI",
// 		query:"BINI",
// 		url:"search?q=%BINI%22",
// 		volume:180799,
// 		volumeShort:"18.4K",
// 		domainContext:"Only on X"
// 	},
// 	{
// 		name:"AZa AT TOYOTAGR",
// 		query:"AZa+AT+TOYOTAGR",
// 		url:"search?q=%22AZa+AT+TOYOTAGR%22",
// 		volume:50200,
// 		volumeShort:"49.6K",
// 		domainContext:"Only on X"
// 	},
// 	{
// 		name:"mika debut single",
// 		query:"mika+debut+single",
// 		url:"search?q=%22mika+debut+single%22",
// 		volume:1000,
// 		volumeShort:"1k",
// 		domainContext:""
// 	}
// ]

// console.log(graphData[1].name);