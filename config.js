export class Video {
    constructor(values = {}) {
        //Basic Metadata
        this.id = values.id ?? "";
        this.title = values.title ?? "";
        this.status = values.status ?? "";
        this.length = values.length ?? "";
        this.kalturaID = values.kalturaID ?? "";
        this.courseCode = values.courseCode ?? [];
        this.department = values.department ?? "";
        this.designer = values.designer ?? "";
        this.notes = values.notes ?? "";

        //Video Dates
        this.requestDate = values.requestDate
            ? new Date(values.requestDate)
            : new Date();
        this.captionsCompleteDate = values.captionsCompleteDate ?? "";
        this.completeDate = values.completeDate ?? "";

        //Links
        this.originalLink = values.originalLink ?? null;
        this.canvasLink = values.canvasLink ?? null;
        this.kalturaLink = values.kalturaLink ?? null;
        this.embedCode = values.embedCode ?? null;
        this.transcriptEditLink = values.transcriptEditLink ?? null;
        this.transcriptPublishLink = values.transcriptPublishLink ?? null;

        //User Assignments
        this.kalturaSpecialist = values.kalturaSpecialist ?? "";
        this.embedSpecialist = values.embedSpecialist ?? "";
        this.transcriptionist = values.transcriptionist ?? "";
        this.fileCreator = values.fileCreator ?? "";
        this.captionSpecialist = values.captionSpecialist ?? "";

        //Milestones
        this.videoInCourse = values.videoInCourse ?? false;
        this.transcriptCreated = values.transcriptCreated ?? false;
        this.transcriptInCorrectFolder = values.transcriptInCorrectFolder ?? false;
        this.transcriptInCourse = values.transcriptInCourse ?? false;

        //Problem Information
        this.problemType = values.problemType ?? "";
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
            type="text/javascript"
            src='https://cdnapisec.kaltura.com/p/1157612/embedPlaykitJs/uiconf_id/${this.uiconfID}?iframeembed=true&entry_id=${this.kalturaID}'
            style="width: ${this.width}px; height: ${this.height}px;"
            allowfullscreen webkitallowfullscreen mozAllowFullScreen allow="autoplay *; fullscreen *; encrypted-media *" frameborder="0" 
            title="Kaltura video player"></iframe>`
    }
}
