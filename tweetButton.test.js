import { tweetButton } from "./tweetButton";

test("tweetButton returns a truthy value", () => {
  expect(tweetButton(35, "React YouTube Playlist")).toBeTruthy();
});
