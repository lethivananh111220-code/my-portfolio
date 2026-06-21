    <script>
    const folderContainer = document.getElementById('folderContainer');
    const imageModal = document.getElementById('imageModal');
    const modalFolderName = document.getElementById('modalFolderName');
    const modalImageContainer = document.getElementById('modalImageContainer');
    const backToFoldersBtn = document.getElementById('backToFoldersBtn');

    function initGallery() {
        galleryData.forEach((folder, index) => {
            const folderCard = document.createElement('div');
            folderCard.className = 'folder-card';
            folderCard.innerHTML = 
                <div class="folder-icon">📁</div>
                <div class="folder-name"> + '' + </div>
                <div class="folder-count"> + '' +  items</div>
            ;
            folderCard.addEventListener('click', () => openFolder(index));
            folderContainer.appendChild(folderCard);
        });
    }

    function openFolder(index) {
        const folder = galleryData[index];
        modalFolderName.textContent = folder.folderName;
        modalImageContainer.innerHTML = '';
        
        folder.images.forEach(img => {
            const item = document.createElement('div');
            item.className = 'image-item';
            let mediaHtml = '';
            if (img.file.toLowerCase().endsWith('.mp4')) {
                mediaHtml = <video src="./Ảnh/ + '/' + " controls></video>;
            } else {
                mediaHtml = <img src="./Ảnh/ + '/' + " alt=" + '' + ">;
            }
            item.innerHTML = 
                 + '' + 
                <div class="image-caption"> + '' + </div>
            ;
            modalImageContainer.appendChild(item);
        });
        
        imageModal.style.display = "block";
        document.body.style.overflow = "hidden";
    }

    function closeModal() {
        imageModal.style.display = "none";
        document.body.style.overflow = "auto";
    }

    backToFoldersBtn.onclick = closeModal;
    window.onclick = function(event) { if (event.target == imageModal) closeModal(); }

    document.addEventListener('DOMContentLoaded', initGallery);
    </script>
</body>
</html>
