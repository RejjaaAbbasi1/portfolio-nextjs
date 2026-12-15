const G='https://github.com/RejjaaAbbasi1/',H='https://raw.githack.com/RejjaaAbbasi1/web-design-and-development/main/';
const IMG={"crema": "/images/crema.jpg", "estore": "/images/estore.jpg", "news": "/images/news.jpg"};
Object.assign(IMG,{"app_tt":"/images/app_tt.jpg","web_clientramp": "/images/web_clientramp.jpg", "web_responsive": "/images/web_responsive.jpg", "web_account": "/images/web_account.jpg", "web_grid": "/images/web_grid.jpg", "ml_oel": "/images/ml_oel.jpg", "ml_lin": "/images/ml_lin.jpg", "ml_log": "/images/ml_log.jpg", "ml_knn": "/images/ml_knn.jpg", "ml_dt": "/images/ml_dt.jpg", "ml_nb": "/images/ml_nb.jpg", "ml_km": "/images/ml_km.jpg", "ml_mlp": "/images/ml_mlp.jpg", "ml_eda": "/images/ml_eda.jpg"});const MAP={"Client Ramp landing page": "web_clientramp", "Responsive design study": "web_responsive", "Create account form": "web_account", "CSS grid layout": "web_grid", "Model comparison (OEL)": "ml_oel", "Linear Regression": "ml_lin", "Logistic Regression": "ml_log", "K-Nearest Neighbors": "ml_knn", "Decision Tree": "ml_dt", "Naïve Bayes on advertising data": "ml_nb", "K-Means clustering": "ml_km", "Neural network (MLP)": "ml_mlp", "Restaurant data analysis": "ml_eda", "PhysioNet ECG Image Digitization": "cv_ecg", "Object detection with YOLO": "cv_yolo", "Image classifier": "cv_cls"};
const D=[
{k:'web',a:'Web Design',b:'& Development',n:'Web Design & Development',d:'WordPress sites plus HTML, CSS, JavaScript, PHP and MySQL work. Live pages open in a new tab.',repo:'web-design-and-development',p:[
 ['Crema & Co. coffee shop website','Specialty coffee shop site with an animated hero, menu, live order cart with quantity controls and pickup details, an Our Story timeline and a table reservation form.',['HTML','CSS','JavaScript'],null,0,'crema',1],
 ['eStore: WordPress e-commerce site','An online store built in WordPress with the tagline Click. Shop. Smile. It has a category search bar, a sliding sale banner, product cards with sale badges and prices, Add to cart buttons and a cart total.',['WordPress','E-commerce','Customisation'],null,0,'estore',1],
 ['News website: WordPress news portal','A news portal built in WordPress with a live date and time bar, category menu, Latest, Popular and Trending tabs, a featured story grid, a You missed section and a WhatsApp chat button.',['WordPress','News portal','Customisation'],null,0,'news',1],
 ['Client Ramp landing page','A responsive marketing landing page with sections, pricing and comparison logos.',['HTML','CSS','Responsive'],H+'lab%203%20ROLL%20NO%2004.html'],
 ['Responsive design study','One layout that adapts cleanly from phone to desktop using flexible grids and media queries.',['HTML','CSS','Media queries'],H+'LAB5%20ROLL%20NO%2004.html'],
 ['Blog cards with JavaScript','Blog cards built in vanilla JavaScript from a dummy JSON API using fetch.',['JavaScript','API','DOM'],H+'lab%208roll%20no%2004.html'],
 ['Create account form','A styled sign-up form with input validation.',['HTML','CSS','Forms'],H+'lab%209%20roll%20no%2004.html'],
 ['CSS grid layout','A grid-based page layout exercise.',['CSS Grid'],H+'lab%204%20roll%20no%2004.html'],
 ['City Explorer','A city search app: JavaScript front end calling a PHP API. My OEL project.',['JavaScript','PHP','API']],
 ['Student Management Dashboard','A PHP and MySQL app to add and view students from a dashboard.',['PHP','MySQL','CRUD']],
 ['Modular PHP site','A multi-section site built from reusable PHP header, footer and hero includes.',['PHP','Includes']]]},
{k:'ml',a:'Machine',b:'Learning',n:'Machine Learning',d:'Python, scikit-learn and pandas. Notebooks from my ML labs and open-ended lab.',repo:'Lab-task-1-2022-SE-04-',p:[
 ['Model comparison (OEL)','Compared Logistic Regression, KNN, Decision Tree and a neural network, and tuned them with grid search.',['scikit-learn','GridSearchCV','MLP'],null,1],
 ['Linear Regression','Linear regression predicting prices, compared against actual values and scored with R².',['Regression','R²']],
 ['Logistic Regression','Logistic regression on a loan dataset: cleaning, outlier box plots and a confusion matrix (about 88% accuracy).',['Classification']],
 ['K-Nearest Neighbors','A KNN classifier on a heart-health dataset. I tested K from 1 to 49 to find the best value.',['KNN','Accuracy']],
 ['Decision Tree','A decision tree classifier, plotted as a full tree and scored with accuracy.',['Decision tree']],
 ['Naïve Bayes on advertising data','Gaussian Naïve Bayes classification on an advertising dataset.',['Naïve Bayes','seaborn']],
 ['K-Means clustering','K-Means clustering, using the elbow method to choose the number of clusters.',['K-Means','Clustering']],
 ['Neural network (MLP)','A multi-layer perceptron classifier evaluated with a confusion matrix.',['Neural network']],
 ['Restaurant data analysis','Exploratory analysis: top cities by restaurant count and price range versus rating.',['pandas','Matplotlib','EDA']]]},
{k:'app',a:'App',b:'Development',n:'App Development',d:'Mobile apps built for real workflows.',repo:null,p:[
 ['Trash Tracker worker app','The field worker’s mobile app from my final year project. Workers log in, see their assigned cleanup tasks with status, open the exact site on a Google Map, and must capture a live camera photo as proof of cleanup, which the admin then reviews. Built with React Native and Expo, and connected to a FastAPI backend.',['React Native','Expo','Google Maps','Camera','FastAPI'],'https://lnkd.in/p/dynsBwBW',1,'app_tt']]},
{k:'ui',a:'UI/UX',b:'Design',n:'UI/UX Design',d:'App and website interfaces designed in Figma. Open any card to see the file.',repo:null,p:[
 ['Calendar mobile app','A mobile calendar app interface designed in Figma. Open the file to see the screens.',['Figma','Mobile app','UI design'],'https://www.figma.com/design/tfutBCUfMiFShdD2N2tF7i/Calendar-mobile-app--2022-SE-04-?node-id=1-176'],
 ['Banking website','A banking website interface designed in Figma.',['Figma','Web design','UI design'],'https://www.figma.com/design/VDAzYS2Nl2NqSjnII00kog/Banking-Website--2022-SE-04-?node-id=0-1'],
 ['Tasky: task and time dashboard','A task and time management dashboard designed in Figma.',['Figma','Dashboard','UX'],'https://www.figma.com/design/UGiTqIFSmIXglMo3WyGtHo/Tasky---Task-and-Time-Management-Dashboard--2022-SE-04-?node-id=0-1'],
 ['Coffee shop mobile app','A coffee shop mobile app UI studied and practised from a Figma Community file.',['Figma','Mobile app','Practice'],'https://www.figma.com/design/BvOX1bagtbaUnXSaFlqN6J/Coffee-Shop-Mobile-App-Design--Community-?node-id=0-1'],
 ['Uber UI design','A ride-hailing app UI studied and practised from a Figma Community file.',['Figma','Mobile app','Practice'],'https://www.figma.com/design/VWPPQE3cF1gTrFJiqewkrs/Uber-UI-Design--Community-?node-id=10-3255']]}];
D.forEach(d=>d.p.forEach(p=>{if(!p[5]&&MAP[p[0]])p[5]=MAP[p[0]]}));

export { G, IMG, D };
