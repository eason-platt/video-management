class Video {
    constructor(title = "") {
        //Basic Metadata
        this.id = "";
        this.title = title;
        this.status = "";
        this.length = "";
        this.kalturaID = "";
        this.courseCode = [];
        this.department = "";
        this.designer = "";
        this.notes = "";

        //Video Dates
        this.requestDate = new Date();
        this.captionsCompleteDate = "";
        this.completeDate = "";

        //Links
        this.originalLink = "";
        this.canvasLink = "";
        this.kalturaLink = "";
        this.embedCode = "";
        this.transcriptEditLink = "";
        this.transcriptPublishLink = "";

        //User Assignments
        this.kalturaSpecialist = "";
        this.embedSpecialist = "";
        this.transcriptionist = "";
        this.fileCreator = "";
        this.captionSpecialist = "";

        //Milestones
        this.videoInCourse = false;
        this.transcriptCreated = false;
        this.transcriptInCorrectFolder = false;
        this.transcriptInCourse = false;

        //Problem Information
        this.problemType = "";
    }

    genEmbedCode() {
        this.embedCode = new EmbedCode(this.kalturaID).build();
    }
}

class EmbedCode {
    constructor(kalturaID) {
        this.kalturaID = kalturaID;
        this.width = 600;
        this.height = 400;
        this.downloadable = true;
        this.uiconfID = 57429403;
    }

    size(width, height) {
        this.width = width;
        this.height = height;

        return this;
    }

    notDownloadable() {
        this.downloadable = false;
        this.uiconfID = 56813562;

        return this;
    }

    build() {
        return `<iframe
            type="test/javascript"
            src='https://cdnapisec.kaltura.com/p/1157612/embedPlaykitJs/uiconf_id/${this.uiconfID}?iframeembed=true&entry_id=${this.kalturaID}'
            style="width: ${this.width}px; height: ${this.height}px;"
            allowfullscreen webkitallowfullscreen mozAllowFullScreen allow="autoplay *; fullscreen *; encrypted-media *" frameborder="0" 
            title="Kaltura video player"></iframe>`
    }
}
