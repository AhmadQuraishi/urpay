package com.urpay.consumer.module.ar;

// import android.animation.ValueAnimator;
// import android.content.Context;
// import android.net.Uri;
// import android.util.Log;
// import android.widget.Toast;

// import androidx.annotation.NonNull;

// import com.facebook.react.bridge.Arguments;
// import com.facebook.react.bridge.WritableMap;
// import com.google.ar.sceneform.Node;
// import com.google.ar.sceneform.math.Quaternion;
// import com.google.ar.sceneform.math.Vector3;
// import com.google.ar.sceneform.rendering.Color;
// import com.google.ar.sceneform.rendering.Light;
// import com.google.ar.sceneform.rendering.ModelRenderable;
// import com.google.ar.sceneform.rendering.Renderable;
import com.google.ar.sceneform.ux.ArFragment;
// import com.urpay.consumer.module.emitter.EventEmitter;

// import java.lang.ref.WeakReference;
// import java.util.HashMap;
// import java.util.Map;

public class ARGameFragment extends ArFragment {

    private static final String TAG = "ARGameView";
    private Renderable topModel;
    private Renderable bottomModel;
    private Node topObjectNode;
    private Node bottomObjectNode;

    private ValueAnimator topAnimation;
    private ValueAnimator bottomAnimation;
    private ValueAnimator openBoxAnimation;

    private boolean lightsAdded = false;
    private boolean tapEnabled = true;  // Flag to control tap events

    // @Override
    // public void onAttach(@NonNull Context context) {
    //     Log.d(TAG, "onAttach");
    //     super.onAttach(context);
    //     start();
    // }


    // @Override
    // public void onDestroyView() {
    //     Log.d(TAG, "onDestroyView");
    //     dispose();
    //     super.onDestroyView();

    // }

    // public void start() {
    //     try {
    //         Log.d(TAG, "start");
    //         setOnSessionConfigurationListener((session, config) -> {
    //             try {
    //                 Log.d(TAG, "start.setOnSessionConfigurationListener");
    //                 if (session.isDepthModeSupported(com.google.ar.core.Config.DepthMode.AUTOMATIC)) {
    //                     config.setDepthMode(com.google.ar.core.Config.DepthMode.AUTOMATIC);
    //                 }
    //                 config.setPlaneFindingMode(com.google.ar.core.Config.PlaneFindingMode.DISABLED);
    //                 config.setLightEstimationMode(com.google.ar.core.Config.LightEstimationMode.ENVIRONMENTAL_HDR);
    //             } catch (Exception e) {
    //                 Log.e(TAG, "Error setOnSessionConfigurationListener: " + e.getMessage());
    //             }
    //         });
    //     } catch (Exception e) {
    //         Log.e(TAG, "Error during AR session configuration: " + e.getMessage());
    //     }
    // }


    // private void loadModels(Context context) {
    //     try {
    //         Log.d(TAG, "loadModels");
    //         WeakReference<ARGameFragment> weakActivity = new WeakReference<>(this);

    //         ModelRenderable.builder()
    //                 .setSource(context, Uri.parse("models/top-gift-box.glb"))
    //                 .setIsFilamentGltf(true)
    //                 .setAsyncLoadEnabled(true)
    //                 .build()
    //                 .thenAccept(model -> {
    //                     try {
    //                         ARGameFragment activity = weakActivity.get();
    //                         if (activity != null) {
    //                             activity.topModel = model;
    //                             activity.updateLocationObject();
    //                         }
    //                     } catch (Exception e) {
    //                         Log.e(TAG, "Error in loadModels.ModelRenderable1: " + e.getMessage());
    //                     }
    //                 })
    //                 .exceptionally(throwable -> {
    //                    //                        Toast.makeText(context, "Unable to load top model", Toast.LENGTH_LONG).show();
    //                     return null;
    //                 });

    //         ModelRenderable.builder()
    //                 .setSource(context, Uri.parse("models/bottom-gift-box.glb"))
    //                 .setIsFilamentGltf(true)
    //                 .setAsyncLoadEnabled(true)
    //                 .build()
    //                 .thenAccept(model -> {
    //                     try {
    //                         ARGameFragment activity = weakActivity.get();
    //                         if (activity != null) {
    //                             activity.bottomModel = model;
    //                             activity.updateLocationObject();
    //                         }
    //                     } catch (Exception e) {
    //                         Log.e(TAG, "Error in loadModels.ModelRenderable2: " + e.getMessage());
    //                     }
    //                 })
    //                 .exceptionally(throwable -> {
    //                     Toast.makeText(context, "Unable to load bottom model", Toast.LENGTH_LONG).show();
    //                     return null;
    //                 });
    //     } catch (Exception e) {
    //         Log.e(TAG, "Error in loadModels: " + e.getMessage());
    //     }
    // }

// public void updateLocationAndPlaceObject(Boolean show) {
//         try {
//             Log.d(TAG, "updateLocationAndPlaceObject: " + show);
//             if (!show) {
//                 // Hide and remove the object
//                 removeObjects();
//                 lightsAdded = false;
//             } else {
//                 removeObjects();
//                 tapEnabled=true;
//                 loadModels(getContext());

// //                getArSceneView().getScene().addOnUpdateListener(frameTime -> {
// //                    try {
// //                        if (topModel == null || bottomModel == null) {
// //                            loadModels(getContext());
// //                        } else {
// //                            getArSceneView().getScene().removeOnUpdateListener(this);
// ////                            updateLocationObject();
// ////                            addLightsAroundObject(new Vector3(0, 0, -2));
// //
// //                        }
// //                    } catch (Exception e) {
// //                        Log.e(TAG, "Error: " + e.getMessage());
// //                    }
// //                });
//             }
//         } catch (Exception e) {
//             Log.e(TAG, "Error in updateLocationAndPlaceObject: " + e.getMessage());
//         }
//     }

    // public void updateLocationObject() {
    //     try {
    //         Log.d(TAG, "updateLocationObject");
    //         if (getArSceneView() == null || getArSceneView().getScene() == null) {
    //             return; // Safeguard to ensure the scene is initialized
    //         }

    //         // Lower the vertical position by decreasing the y-coordinate value
    //         float lowerAmount = -0.5f; // Adjust this value to make the object lower

    //         // Positioning for the bottom part of the gift box
    //         Vector3 bottomPosition = new Vector3(0, lowerAmount, -2);  // Lowered the y value

    //         if (bottomObjectNode == null && bottomModel != null) {
    //             bottomObjectNode = new Node();
    //             bottomObjectNode.setRenderable(this.bottomModel);
    //             bottomObjectNode.setLocalScale(new Vector3(0.2f, 0.2f, 0.2f));
    //             bottomObjectNode.setLocalPosition(bottomPosition);
    //             bottomObjectNode.setOnTapListener((hitTestResult, motionEvent) -> {
    //                 handleTapEvent();
    //             });
    //             addLightsAroundObject(bottomPosition);
    //             getArSceneView().getScene().addChild(bottomObjectNode);
    //             startJumpingAnimation(bottomObjectNode);
    //         }

    //         // Positioning for the top part of the gift box (slightly above the bottom part)
    //         Vector3 topPosition = new Vector3(0, lowerAmount + 0.2f, -2);  // Adjusted the y value to be slightly above

    //         if (topObjectNode == null && topModel != null) {
    //             topObjectNode = new Node();
    //             topObjectNode.setRenderable(this.topModel);
    //             topObjectNode.setLocalScale(new Vector3(0.2f, 0.2f, 0.2f));
    //             topObjectNode.setLocalPosition(topPosition);
    //             topObjectNode.setOnTapListener((hitTestResult, motionEvent) -> {
    //                 handleTapEvent();
    //             });
    //             addLightsAroundObject(topPosition);
    //             getArSceneView().getScene().addChild(topObjectNode);
    //         }
    //     } catch (Exception e) {
    //         Log.e(TAG, "Error in updateLocationObject: " + e.getMessage());
    //     }
    // }


    // private void handleTapEvent() {
    //     Log.d(TAG, "handleTapEvent");
    //     if (!tapEnabled) {
    //         return;
    //     }
    //     try {
    //         // Stop the current animation
    //         if (topAnimation != null) topAnimation.cancel();
    //         if (bottomAnimation != null) bottomAnimation.cancel();

    //         // Animate the top object to move upward
    //         animateOpenBox();

    //         // Emit event to React Native using EventEmitter
    //         WritableMap params = Arguments.createMap(); // add here the data you want to send
    //         params.putString("status", "success"); // <- example
    //         EventEmitter.sendEvent("onBoxTapped", params);  // Ensure this is called
    //     } catch (Exception e) {
    //         Log.e(TAG, "Error in handleTapEvent: " + e.getMessage());
    //     }
    // }

    // private void animateOpenBox() {
    //     Log.d(TAG, "animateOpenBox");
    //     // Disable further taps
    //     tapEnabled = false;
    //     try {
    //         if (openBoxAnimation != null) {
    //             openBoxAnimation.cancel();
    //             openBoxAnimation = null;
    //         }
    //         // Modify the starting and ending positions for the animation to control how much the box opens
    //         float startingY = 0.08f;  // Lower the starting Y position
    //         float endingY = 0.2f;     // Define how high the object should move

    //         // Create the ValueAnimator with the new starting and ending values
    //         openBoxAnimation = ValueAnimator.ofFloat(startingY, endingY);
    //         openBoxAnimation.addUpdateListener(animation -> {
    //             try {
    //                 if (topObjectNode == null) {
    //                     openBoxAnimation.cancel();
    //                     return;
    //                 }
    //                 float animatedValue = (float) animation.getAnimatedValue();
    //                 Vector3 position = topObjectNode.getLocalPosition();
    //                 position.y = animatedValue;
    //                 topObjectNode.setLocalPosition(position);  // Update the position of the node during animation
    //             } catch (Exception e) {
    //                 Log.e(TAG, "Error in openBoxAnimation.listener: " + e.getMessage());
    //             }
    //         });

    //         openBoxAnimation.setDuration(1000);  // Duration of the animation
    //         openBoxAnimation.start();
    //     } catch (Exception e) {
    //         Log.e(TAG, "Error in animateOpenBox: " + e.getMessage());
    //     }
    // }


    // public void startJumpingAnimation(Node anchorNode) {
    //     try {
    //         Log.d(TAG, "startJumpingAnimation");
    //         if (bottomAnimation != null) {
    //             bottomAnimation.cancel();
    //             bottomAnimation = null;
    //         }
    //         Vector3 v = anchorNode.getLocalPosition();
    //         ValueAnimator jumpingAnimation = ValueAnimator.ofFloat(-0.05f, 0.05f);
    //         jumpingAnimation.addUpdateListener(animation1 -> {
    //             try {
    //                 if (anchorNode == null) {
    //                     jumpingAnimation.cancel();
    //                     return;
    //                 }
    //                 float animatedValue = (float) animation1.getAnimatedValue();
    //                 v.y = animatedValue;
    //                 anchorNode.setLocalPosition(v);
    //                 if (topObjectNode != null) topObjectNode.setLocalPosition(v);
    //             } catch (Exception e) {
    //                 Log.e(TAG, "Error in startJumpingAnimation.listener: " + e.getMessage());
    //             }
    //         });
    //         jumpingAnimation.setDuration(500);
    //         jumpingAnimation.setRepeatCount(ValueAnimator.INFINITE);
    //         jumpingAnimation.setRepeatMode(ValueAnimator.REVERSE);
    //         jumpingAnimation.start();

    //         bottomAnimation = jumpingAnimation;
    //     } catch (Exception e) {
    //         Log.e(TAG, "Error in startJumpingAnimation: " + e.getMessage());
    //     }
    // }

    // private void addSpotLight(Vector3 objectPosition, Vector3 offset, Vector3 rotation) {
    //     try {
    //         Log.d(TAG, "addSpotLight");
    //         Node lightNode = new Node();
    //         lightNode.setLocalPosition(addVectors(objectPosition, offset));

    //         Light light = Light.builder(Light.Type.DIRECTIONAL)
    //                 .setColor(new Color(android.graphics.Color.WHITE))
    //                 .setIntensity(4000)
    //                 .setShadowCastingEnabled(true)
    //                 .setFalloffRadius(1.0f)
    //                 .setInnerConeAngle(30f)
    //                 .setOuterConeAngle(80f)
    //                 .build();

    //         lightNode.setLight(light);
    //         lightNode.setLocalRotation(new Quaternion(rotation.x, rotation.y, rotation.z, 1.0f));
    //         getArSceneView().getScene().addChild(lightNode);
    //     } catch (Exception e) {
    //         Log.e(TAG, "Error in animateOpenBox: " + e.getMessage());
    //     }
    // }

    private void addLightsAroundObject(Vector3 objectPosition) {
//        Log.d("ARGAMR","addLightsAroundObject");
//        if (lightsAdded) return; // Skip adding lights if already added
//
//        addSpotLight(objectPosition, new Vector3(0f, 2.0f, 0f), new Vector3(-90f, 0f, 0f));
//        addSpotLight(objectPosition, new Vector3(0f, -2.0f, 0f), new Vector3(90f, 0f, 0f));
//        addSpotLight(objectPosition, new Vector3(0f, 0f, -2.0f), new Vector3(0f, 0f, 0f));
//        addSpotLight(objectPosition, new Vector3(0f, 0f, 2.0f), new Vector3(180f, 0f, 0f));
//        addSpotLight(objectPosition, new Vector3(-2.0f, 0f, 0f), new Vector3(0f, 0f, 90f));
//        addSpotLight(objectPosition, new Vector3(2.0f, 0f, 0f), new Vector3(0f, 0f, -90f));
//
//        lightsAdded = true;  // Mark that lights have been added
    }

    // private Vector3 addVectors(Vector3 v1, Vector3 v2) {
    //     return new Vector3(v1.x + v2.x, v1.y + v2.y, v1.z + v2.z);
    // }

    // private void removeObjects() {
    //     try {
    //         if (topObjectNode != null) {
    //             getArSceneView().getScene().removeChild(topObjectNode);
    //             topObjectNode.setRenderable(null);
    //             topObjectNode = null;
    //         }

    //         if (bottomObjectNode != null) {
    //             getArSceneView().getScene().removeChild(bottomObjectNode);
    //             bottomObjectNode.setRenderable(null);
    //             bottomObjectNode = null;
    //         }
    //     } catch (Exception e) {
    //         Log.e(TAG, "Error in animateOpenBox: " + e.getMessage());
    //     }
    // }


    // public void dispose() {
    //     try {
    //         Log.d(TAG, "dispose");
    //         // Cancel any ongoing animations
    //         if (topAnimation != null) {
    //             topAnimation.cancel();
    //             topAnimation = null;
    //         }
    //         if (bottomAnimation != null) {
    //             bottomAnimation.cancel();
    //             bottomAnimation = null;
    //         }
    //         if (openBoxAnimation != null) {
    //             openBoxAnimation.cancel();
    //             openBoxAnimation = null;
    //         }
    //         // Destroy the top and bottom object nodes
    //         if (topObjectNode != null) {
    //             topObjectNode.setRenderable(null);
    //             topObjectNode = null;
    //         }
    //         if (bottomObjectNode != null) {
    //             bottomObjectNode.setRenderable(null);
    //             bottomObjectNode = null;
    //         }

    //         // Close the AR session
    //         if (getArSceneView().getSession() != null) {
    //             getArSceneView().getSession().close();
    //         }

    //         if (getArSceneView() != null) {
    //             getArSceneView().destroy();
    //         }
    //     } catch (Exception e) {
    //         Log.e(TAG, "Error during AR session detachment: " + e.getMessage());
    //     }
    // }

    // @Override
    // public void onDetach() {
    //     dispose();
    //     super.onDetach();
    // }
}
