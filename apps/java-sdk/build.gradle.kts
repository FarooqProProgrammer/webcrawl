plugins {
    `java-library`
    id("com.vanniktech.maven.publish") version "0.30.0"
}

group = "com.webcrawl"
version = "1.20.0"

java {
    sourceCompatibility = JavaVersion.VERSION_11
    targetCompatibility = JavaVersion.VERSION_11
}

repositories {
    mavenCentral()
}

dependencies {
    api("com.squareup.okhttp3:okhttp:4.12.0")
    api("com.fasterxml.jackson.core:jackson-databind:2.17.2")
    api("com.fasterxml.jackson.core:jackson-annotations:2.17.2")
    api("com.fasterxml.jackson.datatype:jackson-datatype-jdk8:2.17.2")

    testImplementation("org.junit.jupiter:junit-jupiter:5.10.3")
    testRuntimeOnly("org.junit.platform:junit-platform-launcher:1.10.3")
}

tasks.test {
    useJUnitPlatform()
}

tasks.withType<Javadoc> {
    options {
        (this as StandardJavadocDocletOptions).apply {
            addStringOption("Xdoclint:none", "-quiet")
        }
    }
}

mavenPublishing {
    publishToMavenCentral(com.vanniktech.maven.publish.SonatypeHost.CENTRAL_PORTAL)
    signAllPublications()

    coordinates("com.webcrawl", "webcrawl-java", version.toString())

    pom {
        name.set("Webcrawl Java SDK")
        description.set("Java SDK for Webcrawl, the knowledge infrastructure to make your agents smarter. Search, scrape and interact with the web, and use Webcrawl Alexandria data providers through Agent runs.")
        url.set("https://github.com/webcrawl/webcrawl")

        licenses {
            license {
                name.set("MIT License")
                url.set("https://opensource.org/licenses/MIT")
            }
        }

        developers {
            developer {
                name.set("Webcrawl")
                url.set("https://webcrawl.dev")
            }
        }

        scm {
            url.set("https://github.com/webcrawl/webcrawl")
            connection.set("scm:git:git://github.com/webcrawl/webcrawl.git")
            developerConnection.set("scm:git:ssh://github.com/webcrawl/webcrawl.git")
        }
    }
}
