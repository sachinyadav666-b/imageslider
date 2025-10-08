let slideImages = document.querySelectorAll('img')
        let nxt = document.querySelector('.next')
        let prv = document.querySelector('.prev')
        let dots = document.querySelectorAll('.dot')
        // console.log(slideImages[0]);

        var count = 0;

        //code for nxt button
        nxt.addEventListener('click', slideNxt);
        function slideNxt(){
            slideImages[count].style.animation = 'nxt1 0.5s ease-in forwards'
            if (count >= slideImages.length - 1){
                count = 0;
            }
            else{
                count++;
            }
            slideImages[count].style.animation = 'nxt2 0.5s ease-in forwards'
            indicators();
        }

        //code for prev button
        prv.addEventListener('click', slidePrv);
        function slidePrv(){
            slideImages[count].style.animation = 'prv1 1s ease-in forwards'
            if (count == 0){
                count = slideImages.length - 1;
            }
            else{
                count--;
            }
            slideImages[count].style.animation = 'prv2 1s ease-in forwards'
            indicators();
        }

        //Auto sliding
        function autoSliding(){
            dltinterval = setInterval(timer, 2200);
            function timer(){
                slideNxt();
                indicators();
            }
        }
        autoSliding();

        //stop autoSliding when mouse over
        const container = document.querySelector('.slide-container')
        container.addEventListener('mouseover',function(){
            clearInterval(dltinterval)
        })

        //Resume sliding when mouse is out
        container.addEventListener('mouseout', autoSliding)

        //Add and Remove active class from the indicators
        function indicators(){
            for( i =0; i < dots.length; i++){
                dots[i].className = dots[i].className.replace(' active', "");
            }
            dots[count].className += ' active';
        }

        // adding click event to the indicator
        function switchImages(currentImage){
            currentImage.classList.add('active');
            var imageId = currentImage.getAttribute('attr');
            if (imageId > count){
                slideImages[count].style.animation = 'nxt1 0.5s ease-in forwards'
                count = imageId;
                slideImages[count].style.animation = 'nxt2 0.5s ease-in forwards'
            }
            else if (imageId== count){
                return;
            }
            else{
                slideImages[count].style.animation = 'prv1 0.5s ease-in forwards'
                count = imageId;
                slideImages[count].style.animation = 'prv2 0.5s ease-in forwards'
          
            }
            indicators();
        }