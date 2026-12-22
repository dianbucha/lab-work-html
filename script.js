function validateSubscribe() {
    const name = document.getElementById('subName').value.trim();
    const email = document.getElementById('subEmail').value.trim();
    const topic = document.getElementById('subTopic').value;
    let errors = [];

    if (name.length < 2) errors.push('Имя должно быть длиннее 2 символов');
    if (!/@/.test(email) || !/\./.test(email)) errors.push('Введите корректный E-mail');
    if (!topic) errors.push('Выберите тему рассылки');

    const resultBox = document.getElementById('resultBox');
    
    if (errors.length > 0) {
        resultBox.style.color = 'red';
        resultBox.innerHTML = '<p>' + errors.join('<br>') + '</p>';
    } else {
        alert(`Успешно!\nИмя: ${name}\nEmail: ${email}\nТема: ${topic}`);
        resultBox.style.color = 'green';
        resultBox.innerHTML = '<p>Спасибо за подписку!</p>';
        document.getElementById('subscribeForm').reset();
    }
}

document.querySelector('.logo img').addEventListener('click', function() {
    this.style.filter = this.style.filter === 'invert(1)' ? '' : 'invert(1)';
});

const orderBtn = document.querySelector('.btn--yellow');
if (orderBtn) {
    orderBtn.addEventListener('click', function(event) {
        event.preventDefault(); 

        this.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        this.style.opacity = '0';
        this.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            this.style.display = 'none';
            
            const successMsg = document.createElement('p');
            successMsg.textContent = 'Заявка успешно отправлена! Мы свяжемся с вами.';
            successMsg.style.cssText = `
                color: #4CAF50;
                font-weight: bold;
                text-align: center;
                margin-top: 15px;
                animation: fadeIn 0.5s ease;
            `;
            
            const style = document.createElement('style');
            style.innerHTML = `
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `;
            document.head.appendChild(style);
            
            this.parentNode.appendChild(successMsg);
        }, 500);
    });
}