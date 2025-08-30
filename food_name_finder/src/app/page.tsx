"use client";
import Button1Image from "@/assets/icon/artificial-intelligence.png";
import CrossIcon from "@/assets/icon/cross-small-svgrepo-com.png";
import Button5Image from "@/assets/icon/icons8-gemini-ai-500.png";
import Button2Image from "@/assets/icon/inbox.png";
import Button3Image from "@/assets/icon/json.png";
import MenuIcon from "@/assets/icon/menu-svgrepo-com.png";
import Button4Image from "@/assets/icon/trash-bin.png";
import DefaultImage from "@/assets/logo/food-finder-icon.jpg";
import deleteModel from "@/request/delete/delete";
import getInfo from "@/request/getInfo/get";
import uploadModel, { uploadImage } from "@/request/uploadmodel/upload";
import Image from "next/image";
import { useEffect, useState } from "react";
import ImageItems from "./components/ImageItems/ImageItems";
export default function Home() {
  const [modelInfo, setModelInfo] = useState(null);
  const [showMenu, setShowMenu] = useState(false);
  const [fileUploadAccess, setFileUploadAccess] = useState(false);
  const [toastInfo, setToastInfo] = useState(null);
  function onChangeMenuShowStatus() {
    setShowMenu(!showMenu);
  }
  useEffect(() => {
    getInfo((data) => {
      if (data?.done && data.data) {
        if (data?.data?.model && data?.data?.items) {
          setModelInfo(data?.data);
        } else if (data?.data?.model) {
          setModelInfo(data?.data);
          setFileUploadAccess(true);
        } else {
          setFileUploadAccess(true);
        }
      }
    });
  }, []);
  return (
    <div className="w-full h-[100vh] relative ">
      {toastInfo ? (
        <div className=" fixed h-full w-full top-0 left-0 z-[99999999999999] bg-[#ffffff51] flex  justify-center items-center">
          <div className="bg-white rounded-b-md h-[350px] max-w-[450px] md:max-w-[800px] w-[100%] flex flex-col items-center justify-evenly relative">
            {toastInfo?.no == 2 ? (
              <div
                className="h-8 aspect-square   cursor-pointer absolute right-1 top-1 z-50"
                onClick={() => {
                  setToastInfo(null);
                }}
              >
                <Image src={CrossIcon} alt=""></Image>
              </div>
            ) : null}
            {toastInfo?.no == 0 ? (
              <div className="h-[150px] aspect-square">
                <Image src={Button5Image} alt="button"></Image>
              </div>
            ) : null}
            {toastInfo?.no == 1 ? (
              <div className="h-[150px] aspect-square">
                <Image src={Button2Image} alt="button"></Image>
              </div>
            ) : null}

            {toastInfo?.no == 2 ? (
              <div className="h-[150px] aspect-square relative rounded-md overflow-hidden">
                <Image
                  src={toastInfo?.image}
                  fill
                  priority
                  alt="button"
                  style={{
                    objectFit: "cover",
                    objectPosition: "center",
                  }}
                ></Image>
              </div>
            ) : null}
            <div className="font-extrabold font-sans text-2xl">
              {toastInfo?.title ?? "Uploding..."}
            </div>
          </div>
        </div>
      ) : null}
      <ImageItems />
      <div className="h-full relative z-10 w-full flex justify-center items-center">
        <div className="max-w-[900px] w-full relative aspect-video h-[500px] md:h-auto md:aspect-video bg-white overflow-hidden rounded-md p-10 flex items-center ml-1 mr-1 md:m-0 ">
          <div className="item w-full md:w-1/2 relative h-full flex flex-col items-center justify-evenly">
            <div
              className="aspect-square h-8 cursor-pointer md:hidden  absolute z-20 right-6 top-6"
              onClick={onChangeMenuShowStatus}
            >
              <Image src={MenuIcon} alt=""></Image>
            </div>

            <div className="aspect-square w-[200px] bg-amber-300">
              <Image src={DefaultImage} alt="logo" />
            </div>
            {!(modelInfo?.items && modelInfo?.model) ? (
              <label>
                <div className="h-12 w-60 bg-amber-50 border-amber-200 border-2 flex justify-center items-center rounded-md cursor-pointer font-bold">
                  Upload
                </div>
              </label>
            ) : null}
            {modelInfo?.items && modelInfo?.model ? (
              <label htmlFor="file-up">
                <div className="h-12 w-60 bg-amber-50 border-amber-200 border-2 flex justify-center items-center rounded-md cursor-pointer font-bold">
                  <input
                    className="hidden"
                    type="file"
                    name=""
                    id="file-up"
                    onChange={(file) => {
                      if (!file?.target?.files[0]) {
                        return;
                      }
                      setToastInfo({
                        no: 0,
                        title: "Image Processing...",
                      });
                      uploadImage(file?.target?.files[0], (res) => {
                        if (res.rate) {
                          // console.log(res.rate);
                          return;
                        }
                        if (res.done) {
                          if (res?.data) {
                            setToastInfo({
                              no: 2,
                              title: res?.data.item_name.toLocaleUpperCase(),
                              image: URL.createObjectURL(
                                file?.target?.files[0]
                              ),
                            });
                          }
                          return;
                        }
                        if (res?.error) {
                          setToastInfo({
                            no: 1,
                            title: res?.error,
                          });
                          setTimeout(() => {
                            setToastInfo(null);
                          }, 4000);
                        }
                      });
                    }}
                  />
                  Upload
                </div>
              </label>
            ) : null}
          </div>
          <div
            className={`item z-50  bg-white left-0 w-full md:w-1/2  absolute md:relative h-full  items-center flex-col justify-center ${
              showMenu ? "flex  md:flex" : " hidden md:flex"
            } `}
          >
            <div
              className="aspect-square h-8 cursor-pointer md:hidden absolute z-20 right-6 top-6"
              onClick={onChangeMenuShowStatus}
            >
              <Image src={CrossIcon} alt=""></Image>
            </div>

            <h2 className="font-serif text-2xl mt-8 font-extrabold ">
              Pic Classifier
            </h2>
            <div className="w-[320px] aspect-square grid   grid-cols-2 grid-rows-2 gap-4 p-4">
              <div className="flex  flex-col items-center justify-evenly cursor-pointer">
                <div
                  className={`w-[50%] aspect-square font-extrabold uppercase  p-1  transition ${
                    modelInfo?.model ? `opacity-100` : `opacity-50`
                  }`}
                >
                  <Image src={Button1Image} alt="button"></Image>
                </div>
                <div className="font-bold">AI-Model</div>
              </div>
              <div className="flex  flex-col items-center justify-evenly cursor-pointer ">
                <div
                  className={`w-[50%] aspect-square font-extrabold uppercase  p-1  transition ${
                    modelInfo?.items ? `opacity-100` : `opacity-50`
                  }`}
                >
                  <Image src={Button3Image} alt="button"></Image>
                </div>
                <div className="font-bold">JSON</div>
              </div>

              {fileUploadAccess ? (
                <label
                  htmlFor="model-upload"
                  className="flex  flex-col items-center justify-evenly cursor-pointer "
                >
                  <div
                    className={`w-[50%] aspect-square font-extrabold uppercase  p transition -1 ${
                      !(modelInfo?.items && modelInfo?.model)
                        ? `opacity-100`
                        : `opacity-50`
                    }`}
                  >
                    <Image src={Button2Image} alt="button"></Image>
                  </div>
                  <div className="font-bold">Upload</div>

                  <input
                    className="hidden"
                    type="file"
                    name=""
                    id="model-upload"
                    onChange={(file: unknown) => {
                      if (file?.target?.files[0]) {
                        setToastInfo({ no: 1 });
                        uploadModel(file?.target?.files[0], (res) => {
                          if (res.rate) {
                            // console.log(res.rate);
                            return;
                          }
                          if (res.done) {
                            if (res?.data) {
                              setToastInfo({
                                no: 1,
                                title: "Upload Successfully",
                              });
                              setTimeout(() => {
                                setToastInfo(null);
                              }, 4000);
                              setModelInfo(res?.data);
                              if (res?.data.items && modelInfo?.model) {
                                setFileUploadAccess(false);
                              }
                            }
                            return;
                          }
                          if (res?.error) {
                            setToastInfo({
                              no: 1,
                              title: res?.error,
                            });
                            setTimeout(() => {
                              setToastInfo(null);
                            }, 4000);
                          }
                        });
                      }
                    }}
                  />
                </label>
              ) : null}

              {!fileUploadAccess ? (
                <div className="flex  flex-col items-center justify-evenly cursor-pointer ">
                  <div
                    className={`w-[50%] aspect-square font-extrabold uppercase  p transition -1 ${
                      !(modelInfo?.items && modelInfo?.model)
                        ? `opacity-100`
                        : `opacity-50`
                    }`}
                  >
                    <Image src={Button2Image} alt="button"></Image>
                  </div>
                  <div className="font-bold">Upload</div>
                </div>
              ) : null}

              <div
                className="flex  flex-col items-center justify-evenly cursor-pointer "
                onClick={() => {
                  deleteModel((res) => {
                    if (res.done) {
                      setModelInfo(null);
                      setFileUploadAccess(true);
                    }
                  });
                }}
              >
                <div
                  className={`w-[50%] aspect-square font-extrabold uppercase  p transition -1 ${
                    modelInfo ? `opacity-100` : `opacity-50`
                  }`}
                >
                  <Image src={Button4Image} alt="button"></Image>
                </div>
                <div className="font-bold">Delete</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
