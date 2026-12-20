// Slide copy, palette, media paths, and collage coordinates.

const photos = {
  "early-crowd": "assets/early-crowd.webp",
  "showcase-group-dec11": "assets/showcase-group-dec11.webp",
  "swe-present": "assets/swe-present.webp",
  "build-poster": "assets/build-poster.webp",
  "gwc-oct15-flyer": "assets/gwc-oct15-flyer.webp",
  "studio-poster": "assets/studio-poster.webp",
  "cuinforms-dec12-flyer": "assets/cuinforms-dec12-flyer.webp",
  "swe-poster": "assets/swe-poster.webp",
  "showcase-poster": "assets/showcase-poster.webp",
  "pizza": "assets/pizza.webp",
  "recap-offer": "assets/recap-offer.webp",
  "early-wide": "assets/early-wide.webp",
  "early-laptop": "assets/early-laptop.webp",
  "early-room": "assets/early-room.webp",
  "lion-thrift-demo": "assets/lion-thrift-demo.webp",
  "adi-game": "assets/adi-game.webp",
  "adi-audience": "assets/adi-audience.webp",
  "adi-room": "assets/adi-room.webp",
  "swe-room": "assets/swe-room.webp",
  "swe-demo": "assets/swe-demo.webp",
  "showcase-presentation": "assets/showcase-presentation.webp",
  "showcase-room": "assets/showcase-room.webp",
  "recap-sounds": "assets/recap-sounds.webp",
  "recap-liberty": "assets/recap-liberty.webp",
  "recap-daily": "assets/recap-daily.webp",
  "recap-thrift": "assets/recap-thrift.webp",
  "study-hall-room": "assets/study-hall-room.webp",
  "study-hall-demo": "assets/study-hall-demo.webp",
  "study-hall-setup": "assets/study-hall-setup.webp",
  "recap-connect": "assets/recap-connect.webp",
  "swe-leads": "assets/swe-leads.webp"
};
const slides=[
['Columbia University • Fall 2026','Fall ’26|Wrapped.','A semester of building together, in photos, projects, and pizza slices.','early-crowd showcase-group-dec11 swe-present','The first build|Showcase night|Built in NYC'],
['The semester in numbers','10 ways to|build together.','','gwc-oct15-flyer build-poster swe-poster studio-poster showcase-poster cuinforms-dec12-flyer','',['4 Workshops','5 Studio Hours','1 Showcase']],
['The fuel','Pizza to|pixels.','','pizza','',['9 Pizzas','40+ Portions of Chipotle','$330 In Amazon gift cards','12,500 Codex credits','200+ Months of free ChatGPT Plus']],
['Early fall / The student offer','Four months.|On us.','We kicked off the semester by getting the word out about four free months of ChatGPT Work for eligible U.S. college students. Then we brought students together to try it out in our first hands-on workshop.<p>Fall 2026 offer • Claim deadline was October 31','recap-offer','Fall ’26 archive'],
['Oct. 15 / Girls Who Code','The first|build.','We showed students how to make a job application agent in ChatGPT Work. One team went a completely different direction: they built a tool to pick a Columbia dining hall based on where you are, what you like, and how much time you have.<p>Also built: a job research agent & a first-year job finder','early-wide early-laptop early-room gwc-oct15-flyer'],
['Nov. 9 / Application Development Initiative','Build it.|Use it.','The prompt: build something a Columbia student could use every day. Students came up with everything from Lion Thrift, a campus secondhand marketplace, to a club finder.<p>Emily Ginzberg was the first to demo. Her game, Sounds Legit, asks friends to invent fake definitions for obscure words and guess which one is real. The workshop demo word was <i>zarf</i>.<p><a href="https://sounds-legit-party.ableverbena4.chatgpt.site/">Play Sounds Legit</a><a href="https://lion-thrift.vercel.app/">Explore Lion Thrift</a>','adi-game lion-thrift-demo adi-audience adi-room'],
['Nov. 19 / Society of Women Engineers','Only in|New York.','We gave teams 20 minutes to start building something inspired by NYC. We got pigeon dodging, subway navigation, borough trivia, a brownstone-inspired hangout app, and more.','swe-room swe-demo swe-present swe-poster','',['10 teams presented']],
['Studio Hours / Open build time','What are you|working on?','Studio Hours gave people a place to bring whatever they were already making. When finals came around, we also teamed up with CUINFORMS for a study-with-ChatGPT workshop and Studio Hours.<p><b>Dec. 6 • Skyward</b><br>Scroll from a meadow to Andromeda and see how long its light takes to reach us.<p><a href="https://zoeyzhu2.github.io/skyward/">Visit Skyward</a>','studio-poster'],
['Dec. 11 / Campus Showcase','Showcase','At the Campus Showcase with Girls Who Code, we put student builds on the big screen. Sounds Legit went from a first demo at the ADI workshop to a published game and a spot in the showcase lineup.<p>On the lineup: Sounds Legit · Lion Daily · Lion Thrift · Liberty Dash','showcase-group-dec11 showcase-presentation showcase-room'],
['Dec. 11 / From the presenters’ slides','What students|built.','<b>Sounds Legit</b> · Emily Ginzberg<br>A word game for bluffing with friends.<p><b>Liberty Dash</b> · Miley-Victoria King & Marlin Rojas<br>A pixel-art quiz about NYC history.<p><b>Lion Thrift</b> · Sophia Huang & Anna Freitag<br>Buy, sell, and swap on campus.<p><b>Lion Daily</b> · Amrita Choudhary<br>Your campus day in one place.','recap-sounds recap-liberty recap-thrift recap-daily','Sounds Legit ↗|Liberty Dash ↗|Lion Thrift ↗|Lion Daily ↗'],
['Dec. 12 / CUINFORMS','Holiday social|& study hall.','Our last workshop of the semester teamed up with CUINFORMS for finals prep with ChatGPT Work, followed by Studio Hours. There was boba and a table full of gingerbread house kits, too.<p><b>3–4 p.m.</b> Study with ChatGPT Work workshop<br><b>4–5 p.m.</b> Studio Hours','study-hall-demo study-hall-room study-hall-setup cuinforms-dec12-flyer'],
['Keep in touch / Spring 2027','Stay|connected.','Follow Columbia’s calendar for the next workshop or Studio Hours, or subscribe to see what students are building across the Collective.<p><a href="https://luma.com/openai-collective-columbia?k=c">Follow the Columbia calendar</a><a href="https://openaistudentcollective.substack.com/">Subscribe to the newsletter</a>','recap-connect'],
['A note from Columbia','See you|next semester.','Thanks to everyone who came to build, try someone else’s demo, or show us an idea they’d just made work.<p>Girls Who Code · ADI · SWE · CUINFORMS','showcase-group-dec11 swe-leads','Columbia • Fall ’26|See you in ’27']
];
const colors=["#3041C5 #FFF6E3 #E0F880", "#E0F880 #191931 #392679", "#FFB6C9 #291934 #8C2047", "#24205A #FFF6E3 #FFAF88", "#BBDFFF #152349 #2B39AD", "#3041C5 #FFF6E3 #BBDFFF", "#482363 #FFF6E3 #FFD35B", "#D8CDFF #24205A #3C2BA3", "#941F46 #FFF6E3 #FFDB80", "#191931 #FFF6E3 #E0F880", "#FFBE90 #291934 #821C4C", "#BBDFFF #152349 #2B39AD", "#3041C5 #FFF6E3 #E0F880"];
const links=['https://sounds-legit-party.ableverbena4.chatgpt.site/','https://liberty-dash-five-boroughs.niftyvine32.chatgpt.site/','https://lion-thrift.vercel.app/','https://lion-daily-campus.dimpledbegonia2.chatgpt.site/'];
const ids='cover numbers fuel kickoff first-build adi swe studio showcase projects dec-12-workshop connected outro'.split(' ');
const aspects={"swe-room": 0.7503225806451613, "studio-poster": 1.2457627118644068, "early-wide": 0.7503225806451613, "swe-poster": 1.249554367201426, "gwc-oct15-flyer": 1.2422802850356294, "showcase-presentation": 1.3333333333333333, "study-hall-room": 0.75, "early-crowd": 0.7503225806451613, "recap-thrift": 0.6758620689655173, "showcase-room": 0.7503225806451613, "recap-daily": 0.5131034482758621, "showcase-group-dec11": 0.7497297297297297, "swe-leads": 0.7503225806451613, "recap-sounds": 0.6496551724137931, "adi-audience": 0.7503225806451613, "adi-game": 0.7503225806451613, "early-laptop": 1.333907056798623, "pizza": 0.7503225806451613, "recap-liberty": 0.42689655172413793, "recap-connect": 0.3, "recap-offer": 1.2934879571810882, "early-room": 1.333907056798623, "showcase-poster": 1.249554367201426, "cuinforms-dec12-flyer": 1.294236602628918, "study-hall-setup": 0.75, "lion-thrift-demo": 0.75, "build-poster": 1.5, "adi-room": 0.7503225806451613, "swe-demo": 0.7503225806451613, "swe-present": 0.7503225806451613, "study-hall-demo": 0.75};
const arrangements=[
 [[25,23,48,-5],[53,74,71,3],[75,20,44,5]],
 [[17,24,31,-5],[50,24,30,2],[83,24,30,-3],[17,68,31,3],[50,68,31,-4],[83,68,31,5]],
 [[50,40,94,-4]],[[50,50,72,3]],
 [[31,24,61,-3],[22,74,38,3],[72,75,39,-3],[81,26,30,5]],
 [[30,24,57,-4],[79,26,39,4],[24,70,45,3],[73,69,52,-4]],
 [[31,25,61,-4],[25,72,46,4],[73,72,48,-3],[80,23,27,5]],
 [[50,50,76,-4]],
 [[33,24,64,-3],[82,29,34,5],[50,71,51,4]],
 [[25,23,52,-2],[76,25,52,3],[26,66,52,3],[76,59,52,-2]],
 [[30,25,61,-4],[26,71,51,4],[76,74,53,-4],[79,25,37,5]],
 [[50,30,95,-3]],[[40,30,81,-3],[64,86,74,4]]
];
