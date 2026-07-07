import { Component, ViewChild } from '@angular/core';
import { SnackbarComponent } from 'src/app/components/snackbar/snackbar.component';
import { PredictionService, PredictionResult } from 'src/app/services/prediction.service';
import {
  getBase64ImageFromBlob,
  getEncodedBase64Image,
  saveImage,
} from 'src/app/utils';

@Component({
  selector: 'app-lock',
  templateUrl: './lock.component.html',
  styleUrls: ['./lock.component.scss'],
})
export class LockComponent {
  previewImageSource = '';
  encodedImageSource = '';
  isOutputVisible = false;
  isAnalyzing = false;
  prediction: PredictionResult | null = null;

  @ViewChild(SnackbarComponent)
  snackbar!: SnackbarComponent;

  constructor(private predictionService: PredictionService) {}

  handlePreview(event: Event) {
    const target = event.target as HTMLInputElement;
    const files = target.files as FileList;

    const imageFile = files.item(0);

    if (imageFile) {
      this.isAnalyzing = true;
      getBase64ImageFromBlob(imageFile)
        .then((src) => {
          this.previewImageSource = src;
          return this.predictionService.predictCapacity(src);
        })
        .then((result) => {
          this.prediction = result;
          this.isAnalyzing = false;
        })
        .catch((err) => {
          this.isAnalyzing = false;
          this.snackbar.show(err.message);
        });
    } else {
      this.previewImageSource = '';
      this.prediction = null;
    }
  }

  handleSubmit(event: Event) {
    event.preventDefault();

    const target = event.target as HTMLFormElement;
    const message = target['message'].value as string;
    const password = target['password'].value as string;

    getEncodedBase64Image(this.previewImageSource, message, password)
      .then((src) => {
        this.encodedImageSource = src;
        this.isOutputVisible = true;
      })
      .catch((err) => {
        this.snackbar.show(err.message);
      });
  }

  handleSave() {
    saveImage(this.encodedImageSource);
  }
}
