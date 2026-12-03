let new_emotions = document.querySelectorAll(".new-emotions");
let emotion_btn = document.querySelectorAll(".sub-btn");
let grow_btn = document.querySelector("#grow-btn");
let return_btn = document.querySelector("#return-btn");

grow_btn.addEventListener("click", function() {
	console.log("Load new emotions");
	new_emotions.forEach((element) => {
    element.style.display = "grid";
 	});
	emotion_btn.forEach((button) => {
		button.style.display = "none";
	});
	document.getElementById("joy-txt").innerHTML = 'Joy is back and ready to tackle teenagerhood – the joyous highs, the tearful lows, the blistering frustrations, nauseating changes and frighteningly awkward moments that Riley’s new teenage world has to offer. With Riley’s happiness as her first priority, Joy is determined to protect Riley’s Sense of Self and help her stay the same happy kid she knows and loves. Optimistic, lighthearted and bubbling with bright ideas for their girl’s future, nothing will derail Joy’s plan for Headquarters - that is, until new emotions move in.';
	document.getElementById("sadness-txt").innerHTML = 'Sadness was just getting the hang of things before a group of new emotions arrived. Everyone understands how important her role is in Riley’s life, so Sadness is feeling more comfortable in her melancholy shoes these days. Though she may not have a lot of pep in her step, she’s all in when it comes to helping their girl endure the changes coming her way—even if that means taking on a crucial mission.' ;
	document.getElementById("anger-txt").innerHTML = 'Hotheaded and stubborn, Anger is ready and willing to fight for what’s fair when it comes to Riley. He’s certainly passionate but can be overreactive at times — explosive even. Anger believes in setting boundaries, but isn’t afraid to steamroll over obstacles if that’s what he thinks is best for Riley.';
	document.getElementById("fear-txt").innerHTML = 'Fear protects Riley and keeps her safe from visible hazards both big and small – from rogue hockey pucks to papercuts. A walking caution sign, Fear dutifully steers her away from risky situations, imminent danger and serious threats. So, what if he’s overprotective? Someone has to stick to safety protocols!';
	document.getElementById("disgust-txt").innerHTML = 'Now that Riley’s a teenager, Disgust’s radar for the painfully uncool is sharper than ever. Opinionated, brutally honest and committed to keeping Riley away from all things icky, Disgust is quick to turn up her nose at the first whiff of funky food, cringy comments, and refuses to partake in any activity that could lead to certain social death.';

})

return_btn.addEventListener("click", function() {
	console.log("Hide new emotions");
	new_emotions.forEach((element) => {
    element.style.display = "none";
 	});
	emotion_btn.forEach((button) => {
		button.style.display = "block";
	});
	document.getElementById("joy-txt").innerHTML = 'Joy’s goal has always been to make sure Riley stays happy. She is lighthearted, optimistic and determined to find the fun in every situation. Joy sees challenges in Riley’s life as opportunities, and the less happy moments as hiccups on the way back to something great. As long as Riley is happy, so is Joy.';
	document.getElementById("sadness-txt").innerHTML = 'None of the other Emotions really understand what Sadness’s role is. Sadness would love to be more optimistic and helpful in keeping Riley happy, but she finds it so hard to be positive. Sometimes it seems like the best thing to do is just lie on the floor and have a good cry.';
	document.getElementById("anger-txt").innerHTML = 'Anger feels very passionately about making sure things are fair for Riley. He has a fiery spirit and tends to explode (literally) when things don’t go as planned. He is quick to overreact and has little patience for life’s imperfections.';
	document.getElementById("fear-txt").innerHTML = 'Fear’s main job is to protect Riley and keep her safe. He is constantly on the lookout for potential disasters, and spends time evaluating the possible dangers, pitfalls and risk involved in Riley’s everyday activities. There are very few activities and events that Fear does not find to be dangerous and possibly fatal.';
	document.getElementById("disgust-txt").innerHTML = 'Disgust is highly opinionated, extremely honest and prevents Riley from getting poisoned – both physically and socially. She keeps a careful eye on the people, places and things that Riley comes into contact with – whether that’s broccoli or last year’s fashion trend. Disgust always has the best of intentions and refuses to lower her standards.';

})

document.getElementById("joy-btn").addEventListener("click", function() {
	document.getElementById("joy-txt").innerHTML = 'Joy is back and ready to tackle teenagerhood – the joyous highs, the tearful lows, the blistering frustrations, nauseating changes and frighteningly awkward moments that Riley’s new teenage world has to offer. With Riley’s happiness as her first priority, Joy is determined to protect Riley’s Sense of Self and help her stay the same happy kid she knows and loves. Optimistic, lighthearted and bubbling with bright ideas for their girl’s future, nothing will derail Joy’s plan for Headquarters - that is, until new emotions move in.';
})

document.getElementById("sadness-btn").addEventListener("click", function() {
	document.getElementById("sadness-txt").innerHTML = 'Sadness was just getting the hang of things before a group of new emotions arrived. Everyone understands how important her role is in Riley’s life, so Sadness is feeling more comfortable in her melancholy shoes these days. Though she may not have a lot of pep in her step, she’s all in when it comes to helping their girl endure the changes coming her way—even if that means taking on a crucial mission.' ;
})

document.getElementById("anger-btn").addEventListener("click", function() {
	document.getElementById("anger-txt").innerHTML = 'Hotheaded and stubborn, Anger is ready and willing to fight for what’s fair when it comes to Riley. He’s certainly passionate but can be overreactive at times — explosive even. Anger believes in setting boundaries, but isn’t afraid to steamroll over obstacles if that’s what he thinks is best for Riley.';
})

document.getElementById("fear-btn").addEventListener("click", function() {
	document.getElementById("fear-txt").innerHTML = 'Fear protects Riley and keeps her safe from visible hazards both big and small – from rogue hockey pucks to papercuts. A walking caution sign, Fear dutifully steers her away from risky situations, imminent danger and serious threats. So, what if he’s overprotective? Someone has to stick to safety protocols!';
})

document.getElementById("disgust-btn").addEventListener("click", function() {
	document.getElementById("disgust-txt").innerHTML = 'Now that Riley’s a teenager, Disgust’s radar for the painfully uncool is sharper than ever. Opinionated, brutally honest and committed to keeping Riley away from all things icky, Disgust is quick to turn up her nose at the first whiff of funky food, cringy comments, and refuses to partake in any activity that could lead to certain social death.';
})