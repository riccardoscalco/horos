## horos

A small web app to put a frame around your images. Upload a photo or an artwork, choose a frame in wood or in a solid color, adjust its width and the background, then download the result as a PNG. Everything happens in your browser: your images are never uploaded to a server.

Try it at [addaframe.vercel.app](https://addaframe.vercel.app).

![Screenshot of the horos app: a black-and-white photo inside a black frame, with frame, color and background controls on the left](public/assets/app.jpg)

### Privacy

Your images never leave your device. The app frames them and builds the PNG right in your browser, without sending them anywhere, and it has no analytics or tracking. Like any website, the host ([Vercel](https://vercel.com)) only sees the request for the page itself. The code is all here, so you can check it yourself.

### Known issues

In Safari on macOS, and in every browser on iOS (they all run on WebKit), the downloaded PNG can come out incomplete. For now, please use Chrome or Firefox on a computer to download your framed images.

### Why the name horos?

*Horos* (ὅρος) is one of the ancient Greek words for "boundary". It meant the border between two lands, and also the stone set in the ground to mark that border. By extension, it came to mean whatever defines something: the criterion or rule that separates one thing from another and gives it a shape. In Greek and Latin thought, setting a limit is what brings order out of chaos. A boundary marks a difference, but it is also a threshold that can be crossed.

A frame does the same for an image: it draws the line between the picture and the world around it.

For a fuller discussion (in Italian), see Roberta Ioli, [*Confine, limite, soglia*](https://aulalettere.scuola.zanichelli.it/sezioni-lettere/il-passato-ci-parla/confine-limite-soglia/), Aula di lettere, Zanichelli, 2016.

## License

The source code is released under the [MIT License](LICENSE).

The wood textures in `public/assets/textures/` are **not** covered by the MIT License. They are third-party images used in this project with the permission of their owner. You may not reuse or redistribute them without obtaining permission from the owner yourself.
