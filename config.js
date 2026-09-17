class Video {
    constructor(title = "") {
        //Basic Metadata
        this.title = title;
        this.status = "";
        this.length = "";
        this.kalturaID = "";
        this.notes = "";
        this.courseCode = [];
        this.department = "";
        this.designer = "";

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
}
